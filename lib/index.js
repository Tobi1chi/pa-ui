// src/node/index.ts
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import z from "@deepseek-ai/schemastery";

// src/shared/time.ts
var cache = /* @__PURE__ */ new Map();
function formatter(timeZone) {
  let f = cache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    cache.set(timeZone, f);
  }
  return f;
}
function zoned(ms, timeZone) {
  const p = {};
  for (const { type, value } of formatter(timeZone).formatToParts(ms)) p[type] = value;
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), minute: Number(p.minute), second: Number(p.second) };
}
var dateOf = (ms, timeZone) => zoned(ms, timeZone).date;
function zonedMs(date, time, timeZone) {
  const guess = Date.parse(`${date}T${time.length === 5 ? `${time}:00` : time}Z`);
  let ms = guess;
  for (let i = 0; i < 2; i++) {
    const z2 = zoned(ms, timeZone);
    const shown = Date.parse(`${z2.date}T${pad(z2.hour)}:${pad(z2.minute)}:${pad(z2.second)}Z`);
    ms += guess - shown;
  }
  return ms;
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function addDays(date, days) {
  const d = /* @__PURE__ */ new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function isDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}
function dayRange(date, timeZone) {
  const fromMs = zonedMs(date, "00:00", timeZone);
  const toMs = zonedMs(addDays(date, 1), "00:00", timeZone);
  return { from: new Date(fromMs).toISOString(), to: new Date(toMs).toISOString(), fromMs, toMs };
}

// src/node/day.ts
function part(read) {
  try {
    return read() ?? null;
  } catch (error) {
    console.warn("[pa-ui]", error);
    return null;
  }
}
function readDay(services, date, timeZone, now = Date.now()) {
  const { from, to } = dayRange(date, timeZone);
  return {
    date,
    timeZone,
    now,
    events: part(() => services.agenda()?.events({ from, to })),
    todos: part(() => services.agenda()?.todos({ includeDone: true })),
    cards: part(() => services.bus()?.openCards?.()),
    reminders: part(() => services.bus()?.reminders?.()),
    channels: part(() => services.gateway()?.status?.().map(({ id, state, detail, bound }) => ({
      id,
      state,
      ...detail === void 0 ? {} : { detail },
      ...bound === void 0 ? {} : { bound }
    })))
  };
}
var title = (value) => {
  const text = value?.trim();
  if (!text) throw new Error("\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A");
  return text;
};
function applyAction(agenda, action) {
  switch (action.op) {
    case "todo.add":
      return agenda.addTodo({
        title: title(action.title),
        ...action.notes ? { notes: action.notes } : {},
        ...action.due ? { due: action.due } : {}
      });
    case "todo.update":
      return agenda.updateTodo(action.id, action.patch);
    case "todo.remove":
      return agenda.removeTodo(action.id);
    case "event.add":
      return agenda.addEvent({ ...action.event, title: title(action.event.title) });
    case "event.update":
      return agenda.updateEvent(action.id, action.patch);
    case "event.remove":
      return action.once ? agenda.removeEvent(action.id, { occurrence: true }) : agenda.removeEvent(action.id);
    default:
      throw new Error("\u4E0D\u8BA4\u8BC6\u7684\u64CD\u4F5C");
  }
}

// src/node/index.ts
var name = "pa-ui";
var inject = ["webServer", "connection"];
var Config = z.object({
  mainSessionId: z.string().default("pa-main"),
  dataDir: z.string(),
  timeZone: z.string()
});
var MAX_BODY = 64 * 1024;
function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.end(JSON.stringify(payload));
}
async function body(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.byteLength;
    if (size > MAX_BODY) throw new Error("\u5185\u5BB9\u592A\u957F");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
function apply(ctx, config) {
  const dataDir = config.dataDir ?? process.env.PA_DATA_DIR ?? join(process.env.DSH_HOME ?? join(homedir(), ".dsh"), "pa");
  const cwd = resolve(dataDir, "workspace");
  const services = {
    agenda: () => ctx.get("paAgenda"),
    bus: () => ctx.get("paAgentmsg"),
    gateway: () => ctx.get("paImGateway")
  };
  const timeZone = () => services.agenda()?.timeZone ?? config.timeZone ?? process.env.TZ ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const rejected = (req, res) => {
    const connection = Reflect.get(ctx, "connection");
    const status = connection.requestRejection(req);
    if (status === void 0) return false;
    res.statusCode = status;
    res.end();
    return true;
  };
  const route = (path, method, handler) => {
    ctx.effect(() => ctx.webServer.register({
      kind: "exact",
      path,
      handler: async (req, res) => {
        if (rejected(req, res)) return;
        if (req.method !== method) {
          res.statusCode = 405;
          res.setHeader("allow", method);
          res.end();
          return;
        }
        try {
          await handler(req, res);
        } catch (error) {
          ctx.get("logger")?.("pa-ui").warn(error);
          if (!res.headersSent) json(res, 400, { error: error instanceof Error ? error.message : String(error) });
        }
      }
    }), `pa-ui: ${path}`);
  };
  route("/pa-ui/bootstrap", "GET", async (_req, res) => {
    await mkdir(cwd, { recursive: true });
    json(res, 200, { sessionId: config.mainSessionId ?? "pa-main", cwd, timeZone: timeZone() });
  });
  route("/pa-ui/day", "GET", (req, res) => {
    const date = new URL(req.url ?? "/", "http://x").searchParams.get("date") ?? "";
    const zone = timeZone();
    json(res, 200, readDay(services, isDate(date) ? date : dateOf(Date.now(), zone), zone));
  });
  route("/pa-ui/action", "POST", async (req, res) => {
    if (!req.headers["content-type"]?.startsWith("application/json")) {
      json(res, 415, { error: "\u9700\u8981 application/json" });
      return;
    }
    const agenda = services.agenda();
    if (!agenda) {
      json(res, 503, { error: "\u65E5\u7A0B\u670D\u52A1\u8FD8\u6CA1\u88C5\u597D" });
      return;
    }
    json(res, 200, { ok: true, result: applyAction(agenda, await body(req)) ?? null });
    notify();
  });
  const streams = /* @__PURE__ */ new Set();
  let pending;
  const notify = () => {
    pending ??= setTimeout(() => {
      pending = void 0;
      for (const res of streams) res.write("event: change\ndata: {}\n\n");
    }, 30);
  };
  route("/pa-ui/events", "GET", (req, res) => {
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store", "x-accel-buffering": "no" });
    res.write("retry: 3000\n\n");
    streams.add(res);
    const beat = setInterval(() => res.write(": beat\n\n"), 25e3);
    req.on("close", () => {
      clearInterval(beat);
      streams.delete(res);
    });
  });
  const watched = /* @__PURE__ */ new Map();
  const watch = (key) => {
    const service = key === "paAgenda" ? services.agenda() : services.bus();
    if (watched.get(key)?.service === service) return;
    watched.get(key)?.off?.();
    watched.set(key, { service, off: service?.onChange?.(notify) });
    notify();
  };
  ctx.on("internal/service", (key) => {
    if (key === "paAgenda" || key === "paAgentmsg") watch(key);
  });
  watch("paAgenda");
  watch("paAgentmsg");
  ctx.effect(() => () => {
    for (const { off } of watched.values()) off?.();
    clearTimeout(pending);
    for (const res of streams) res.end();
    streams.clear();
  }, "pa-ui: streams");
}
export {
  Config,
  apply,
  inject,
  name
};

# pa-ui

把 DSH（0.2.2-rc.5）的网页改成默认进入 Personal Agent 界面。左侧栏顶部可以在「PA」和「编程」之间切换；「编程」就是 DSH 原来的界面。

## 安装

```bash
npm install --ignore-scripts   # 只有要重新构建时才需要
npm run build                  # 产物在 lib/，仓库里已经带着
dsh plugin --profile <p> add ./
```

也可以放进一个上层仓库，用上层的 `node_modules` 构建：`npm run build --prefix modules/pa-ui`。

## 配置

在 profile 的 `cordis.patch.yml` 里改：

```yaml
- id: pa-ui
  config:
    mainSessionId: pa-main      # 主 agent 的会话
    dataDir: /path/to/pa        # 主会话不存在时，在这里的 workspace/ 下建
    timeZone: Asia/Shanghai     # 不填就跟日程服务，再不行跟系统
```

安装后界面默认中文（`locale.preference: zh`），在设置里改过语言的以设置为准。

## 数据从哪来

| 内容 | 服务 | 不在时 |
| --- | --- | --- |
| 日程、待办 | `paAgenda` | 显示「还没接上」 |
| 进行中的事、提醒 | `paAgentmsg` 的 `openCards()`、`reminders()` | 不显示这两块 |
| 通道状态 | `paImGateway` 的 `status()` | 不显示 |

网页接口 `/pa-ui/bootstrap`、`/pa-ui/day`、`/pa-ui/action`、`/pa-ui/events` 都走 DSH 网页自己的登录校验。

## 对话里怎么显示

- `im_send` 是 PA 对用户说的话，参数边到边显示成气泡；`options` 是按钮，用户之后又说过话就失效。
- 没用 `im_send` 的正文默认不显示。用户从网页说了话而整轮没有 `im_send` 时，留一行「这轮没有回你，点开看它写了什么」。
- 其余工具调用、收件箱、记忆、子任务通知等收成淡色的一行，可以展开。
- PA 正在跑的时候发的消息是插话，同一轮就能看到。

## 开发

```bash
npm run check                  # 类型检查、单测、构建
```

`test/fixtures/` 里有假模型（`fake-model.mjs <端口>`）和假服务插件。起测试用的 DSH 前，先从环境里去掉 `DEEPSEEK_API_KEY` 这类真 key：DSH 启动时会拿它去列模型。

## 许可

MIT，见 [LICENSE](LICENSE)。

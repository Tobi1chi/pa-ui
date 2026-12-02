# pa-ui

把 DSH（0.2.2-rc.5）的网页改成默认打开 PA 看板。侧栏可以在「助理」和「Work」之间切换，Work 使用 DSH 原来的界面。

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
    browserProxyTarget: http://127.0.0.1:6087 # 可省略，默认取 pa-browser 的 viewUrl origin
```

安装后界面默认中文（`locale.preference: zh`），在设置里改过语言的以设置为准。

设置中的名字、称呼、口吻、两个模式的名称、主题色及看板布局保存到 `pa-ui` 的配置，修改后立即生效。待机、忙碌和等你三张头像保存在 `dataDir/avatars/`。

## 数据从哪来

| 内容 | 服务 | 不在时 |
| --- | --- | --- |
| 日程、待办 | `paAgenda` | 显示「还没接上」 |
| 事件、提醒、热力图、最近活动、晨报待看 | `paAgentmsg` | 显示「还没接上」 |
| 事件关联邮件、邮件速览 | `paMailSource` | 关联邮件显示为文字 |
| 浏览器预览和接管 | `paBrowser` | 隐藏浏览器面板 |
| 通道状态 | `paImGateway` 的 `status()` | 显示「还没接上」 |

`/pa-ui/*` 和 `/pa-ui/browser/websockify` 使用 DSH 网页登录校验。事件页只打开卡片已引用的邮件，有 Gmail 链接时可以打开原信。

对话侧栏和事件里的「看浏览器」打开 `/pa-ui/browser`。默认只读，可在新标签页接管。接管等待浏览器操作停在步骤边界，交还或关闭接管连接后恢复。`browserProxyTarget` 指向 **DSH 宿主可达**的 noVNC origin，需提供 `/core/rfb.js` 和 `/websockify`。同机可沿用默认的 `http://127.0.0.1:6087`。

## 对话里怎么显示

- `im_send` 是 PA 对用户说的话，参数边到边显示成气泡；`options` 是按钮，用户之后又说过话就失效。
- 没用 `im_send` 的正文默认不显示。用户从网页说了话而整轮没有 `im_send` 时，留一行「这轮没有回你，点开看它写了什么」。
- 其余工具调用、收件箱、记忆、子任务通知等收成淡色的一行，可以展开。
- PA 正在跑的时候发的消息是插话，同一轮就能看到。
- 主动消息的「起因」优先显示 `paAgentmsg` 对这次 `im_send` 记录的理由。

## 开发

```bash
npm run check                  # 类型检查、单测、构建
```

`test/fixtures/` 里有假模型（`fake-model.mjs <端口>`）和假服务插件。起测试用的 DSH 前，先从环境里去掉 `DEEPSEEK_API_KEY` 这类真 key：DSH 启动时会拿它去列模型。

假服务包含关闭事件、日程和邮件引用、26 周活动、晨报和浏览器预览。主会话自动补入一条带起因的演示消息，已有该消息时跳过。启用 `FAKE_CONTROL_PORT` 后也可以用 `POST /proactive` 打开主会话并触发同一条演示。

Agent 可以调用随包安装的 [`pa-ui-extend`](assets/pa-ui-extend/SKILL.md) 技能，查看看板组件、手机视图和设置表单的注册示例。

## 许可

MIT，见 [LICENSE](LICENSE)。

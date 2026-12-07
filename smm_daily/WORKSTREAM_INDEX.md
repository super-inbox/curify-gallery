# SMM 发布工作索引

所有平台的发布文案统一使用最多 4 个 hashtag，标题和正文合计。跨平台可共用同一套标签。

各系列顶部的 Publication Schedule / Sequence Table 是发布状态的唯一记录。以条目和平台为单位记录计划时间、后台状态和可用的作品链接。

| 系列 | 中文发布表 | 英文发布表 |
|---|---|---|
| Retouching | [中文](2026-09-01-retouching/posts_rednote.md) | [英文](2026-09-01-retouching/posts_fb.md) |
| Souvenir Video | [中文](2026-09-10-fb-souvenir-video/posts_rednote_kuaishou.md) | [英文](2026-09-10-fb-souvenir-video/posts_fb.md) |
| E-commerce | [中文](2026-09-01-ecommerce/posts_rednote_kuaishou.md) | [英文](2026-09-01-ecommerce/posts_fb.md) |
| Use Case | [中文](2026-11-08-use-case-series/posts_rednote_kuaishou.md) | [英文](2026-11-08-use-case-series/posts_instagram_facebook.md) |
| ASL in Motion | — | [English](asl/posts_en.md) |

| 渠道 | 发布方式 | 当前范围 |
|---|---|---|
| YouTube | 默认通过 YouTube Data API 发布，复用后端 `youtube_client.upload_video`。定时发布使用 `publishAt`，由 YouTube 到点公开 | 按各系列队列执行。提交前核验 OAuth 上传权限和目标频道，确认后将视频 ID、排程时间及状态写回发布表 |
| 视频号、抖音、小红书 | 创作者后台浏览器操作 | 首批中文 Use Case，每个平台每天一条。计划时间见中文表 |
| 快手 | 浏览器操作 | 文案最多 4 个 hashtag，标题和正文合计 |
| Instagram | 浏览器操作 | 使用对应英文发布表 |
| Facebook | 通过现有后端代码发布 | 独立发布路线 |
| Pinterest | 独立工作线 | 单独管理 |
| DS AI | 手动发布 | 由账号负责人维护 |

每次按发布表读取待发布条目，核对语言、视频、文案和目标账号，再查后台现有作品与排程，避免重复上传。完成后按实际结果记录「已排程」「审核中」或「已发布」。无法登录、上传或核验时，记录具体阻塞，恢复后只重试受影响的条目。计划时间已过的条目先重新排期；后台时间以北京时间核对。

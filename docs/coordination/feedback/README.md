# 反馈收件箱

此目录用于外部测试反馈、本人未来玩法想法、缺陷、体验问题和待讨论事项。不是公开发布渠道。

## 收集方式

- 外部测试：把测试方提供的内容整理为一个或多个 `.json` 文件放入本目录。
- 本人想法：可以使用协调页表单保存并下载 JSON，再把文件移入本目录。表单原始内容保存在当前浏览器 `localStorage` 的 `coordination-local-feedback-v1` 键中；审核反馈时必须同时检查浏览器与 JSON 目录，不能只检查其中一处。
- agent：直接把结构化反馈写入本目录，构建脚本会自动收集。
- 支持单文件单个对象或对象数组；`_template.json` 等下划线开头文件不会上墙。

## 字段

| 字段 | 含义 |
|---|---|
| `id` | 唯一 ID，不复用 |
| `source` | `external-test` 外部测试、`user` 本人、`agent` 协作 agent |
| `type` | `bug` 缺陷、`idea` 新玩法、`experience` 体验、`question` 待讨论 |
| `title` | 简短标题 |
| `content` | 具体情况、复现、期待或灵感详情 |
| `status` | `new` 新收到、`triaged` 已分类、`planned` 已纳入方案、`done` 已处理 |
| `owner` | 负责人；未知时填“待分配” |
| `relatedArea` | 同住互动、剧情、排版、存档等 |
| `createdAt` | ISO 时间，用于倒序展示 |
| `taskUrl` | 可选，对应的优先级任务包路径，在反馈墙显示直达链接 |

不要写入账号、密钥、个人隐私或未获授权的内容。

## 自动更新

- `npm run coordination:build`：立即重建一次。
- `npm run coordination:watch`：持续监听并自动重建。
- 协调页在本地 HTTP 服务中每 15 秒检查新版本并自动刷新；离线双击打开时需手动刷新。

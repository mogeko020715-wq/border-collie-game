# 剧情池编辑台使用说明

## 打开

双击 `docs/story-pool/index.html`。网页内嵌当前 `story-pool.json` 快照，不需要网络或本地服务器。

- 搜索事件 ID、标题、正文、选项或备注。
- 按年龄、出生地、审核状态、返工情况筛选。
- 点击一行打开原稿／返工稿对照编辑器。
- 返工字段留空表示沿用原稿；审核备注单独保存。
- 数值、条件、审核键、指纹和源文件只读。

## 保存

### 通用方式

1. 修改后点击“保存 JSON”或按 Ctrl / ⌘ + S。
2. 浏览器下载新版 JSON。
3. 用下载文件替换 `docs/story-pool/story-pool.json`。
4. 在项目根目录运行 `npm run export:story-pool`，更新网页内嵌快照。

### 直接保存到文件

Chrome / Edge 可点击“连接并保存到文件”，选择 `story-pool.json` 并授权。之后保存会直接覆盖该文件。授权弹窗需要用户亲自确认。

浏览器 localStorage 只用于恢复未保存草稿，不是正式数据源。正式交付以 JSON 文件为准。

## 源码同步

剧情实际接入、素材状态变化和源码回填需要同时刷新两个网页时，统一运行：

```bash
npm run sync:story
```

只更新剧情池源码快照时，可运行：

```bash
npm run sync:story-pool
```

该命令只在本地执行：

1. 从当前源码生成 `source-review.json`。
2. 按审核键合并到 `story-pool.json`。
3. 重新生成离线网页。

它不会连接 Notion。同步前自动备份到 `docs/story-pool/snapshots/`。

## 数据安全规则

- 无人工返工：源码变化时更新原稿，状态回到未审。
- 有人工返工：保留返工字段并标记有冲突。
- 新变体：追加新审核键。
- 删除变体：标记暂缓并归档，不删除审核行。
- 不把浏览器草稿、聊天截图或网页内嵌快照当作唯一成品。

同住文本包需要人工审核与修改时，使用 `打开文本包审核.command` 或 `docs/tasks/companion-story-text-pack.html`。该审核台按活动和 outcome 展开，原候选稿与人工稿对照，保存后剧情负责人直接读取项目 Markdown。

详细状态流转与回填规则见 `docs/story-pool/SOP.md`。

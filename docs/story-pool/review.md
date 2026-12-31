# 本地剧情池编辑台交付评审

## 成品

- 离线编辑网页：`docs/story-pool/index.html`
- 审核数据：`docs/story-pool/story-pool.json`
- 源码快照：`docs/story-pool/source-review.json`
- 使用说明：`docs/story-pool/README.md`
- 当前 SOP：`docs/story-pool/SOP.md`
- 页面模板：`scripts/story-pool-editor.template.html`
- 网页生成：`scripts/export-story-pool.mjs`
- 源码差异同步：`scripts/sync-story-pool.mjs`

双击 HTML 即可查看和编辑，无外部脚本、图片、样式或网络依赖。正式成品保存在 JSON，不只存浏览器。

## 功能

- 202 行剧情变体表格，每页 25 行。
- 关键词、年龄段、出生地、审核状态、返工情况筛选。
- 原稿与返工稿左右对照，支持标题、正文、选项、提示、结果和备注。
- 数值、条件、审核键、源文件和指纹只读。
- 字数和语言风险提示，不自动替人工改稿。
- 未保存提示、浏览器草稿恢复、文件快照恢复、清空单行返工。
- JSON 导入、下载保存、Chrome / Edge 文件授权后直接保存。
- Ctrl / ⌘ + S 保存，桌面编辑与手机查看布局。

## Notion 迁移

最后一次迁移为只读操作，此后未再调用 Notion API。

- Notion：197 行。
- 当前源码：123 个事件、202 个文案变体。
- 本地合并：202 行，审核键无重复。
- 从源码补入五个旧狗前辈历史变体。
- 三条特殊人工稿逐字段一致：`potty-praise#1`、`first-duck-toy#1`、`no-petting-today#1`。
- 当前三行有人工返工。
- 状态统计：未审 193、待复核 6、待回填 3。
- 14 行检测到原文指纹变化，已保留人工字段并写入冲突原因；没有覆盖特殊人工稿。
- 迁移快照：`docs/story-pool/snapshots/2026-12-27T07-14-07.333Z-notion-retirement*`。

Notion 数据库和本地凭据文件未删除；旧 `docs/notion/` 文档已标为归档。

## 实际验证

### 网页

- 搜索 `first-duck-toy` 显示 1/202 行，状态“待回填”，人工返工完整显示。
- 打开 `first-duck-toy#1` 对照编辑器，原稿、返工正文、数值和指纹正确。
- 在临时数据中给 `green-dino-tug#1` 添加测试返工标题，表格与未保存状态即时更新。
- 下载保存得到 202 行 JSON，测试标题存在，特殊人工稿保持不变。
- 刷新后重新导入下载文件，搜索“保存测试”仍能找到该条，关闭重开的通用保存链路通过。
- 测试完成后临时文件、下载文件和测试文案均已清除，真实 JSON 不含“保存测试”。

### 同步保护

- 无变化执行 `npm run sync:story-pool`，前后 JSON SHA-256 完全一致。
- 受控测试验证：
  - 无返工行：原稿更新，状态未审。
  - 有返工行：原稿更新但人工稿保留，状态有冲突。
  - 新变体：追加审核键。
  - 源码缺失：暂缓归档，不删除审核行。
- 日常源码导出已迁移到 `docs/story-pool/source-review.json`，同步命令不访问 Notion。

### 构建

- `npm run check`、`npm run lint`、双版本 `npm run build` 全部通过。
- 仅有现存构建包体积提示。
- 本次未修改游戏剧情、存档、视觉或 Demo 内容。

## 截图

- 桌面表格：`docs/screenshots/story-pool/table-desktop.png`
- 桌面原稿／返工编辑器：`docs/screenshots/story-pool/editor-desktop.png`
- 手机表格与筛选：`docs/screenshots/story-pool/table-mobile.png`

## 用户需要验收的一项

“连接并保存到文件”会打开操作系统文件授权选择器。内置测试浏览器禁止自动回答该选择器，因此直接覆盖保存未能自动验收；通用导入、下载和重新导入已完整通过。

用户在本机 Chrome / Edge 中点击“连接并保存到文件”，选择 `story-pool.json` 并授权后，即可验收直接保存。Safari 使用已验证的导入／下载方式。

## 常用命令

```bash
# 修改或替换 story-pool.json 后更新网页内嵌快照
npm run export:story-pool

# 从源码导出原稿、差异合并人工字段并重新生成网页
npm run sync:story-pool
```

## 追加迁移：六条 Demo 直接改稿（2026-12-27）

用户指出多条 Demo 剧情处于“待复核”后，重新比较 Notion 原字段与本地源码，确认初次迁移存在遗漏：人工直接修改原字段的文本没有自动进入返工字段。

已补充同步：

- `red-nose#1`：4 个文本字段。
- `golden-corgi#1`：5 个文本字段。
- `panda-bw#1`：4 个文本字段。
- `tomato-taste#1`：4 个文本字段，B 数值单独记录。
- `meal-beg-puppy#1`：5 个文本字段，A／B 数值单独记录。
- `toilet-buddy#1`：7 个文本字段，A／B 数值单独记录。

合计 29 个文本字段与 Notion 完全一致，5 个数值变化写入人工数值与结构变更记录。六行继续保持“待复核”，未声称文本审核通过，未修改游戏源码数值。

本地人工返工行由 3 行增至 9 行。编辑器已增加源码数值、Notion 人工数值和结构变更提示；再次执行本地源码同步后字段仍完整。

- 追加前备份：`docs/story-pool/snapshots/2026-12-27T13-35-26.813Z-before-notion-direct-field-import.json`
- 字段报告：`docs/story-pool/snapshots/2026-12-27-notion-direct-field-import-report.json`
- 六行筛选截图：`docs/screenshots/story-pool/notion-late-six-demo.png`
- 数值与文本对照截图：`docs/screenshots/story-pool/notion-late-toilet-values.png`

## 双网页对接与快速灵感测试（2026-12-28）

- 正式灵感池现有 46 条记录；剧情池保持 123 个事件、202 个文案变体。
- 补齐六条已接入素材的对应事件与状态：`green-dino-tug`、`crosswalk-cuddle`、`mall-water-share`、`mall-water-ask`、`sheep-circle`、`sound-button-water`。其余候选经源码核对未按建议接入，不误标。
- 实测浏览器快速灵感：添加后显示 47 条（46 正式＋1 草稿），刷新后草稿仍在，Markdown 导出包含原文、备注、时间和待整理状态。
- 导出文件名原使用 UTC 日期，本地午夜后会偏一天；已改为本地日期并重新导出验证。
- 测试草稿未进入 `story-inbox.md`、剧情池或源码快照；删除草稿并再次刷新后恢复 46 条、0 草稿，测试下载文件已清理。
- 新增统一命令 `npm run sync:story`，同时刷新灵感池与剧情池。规则已写入共享 `AGENTS.md`、文本验收标准、剧情池 SOP、执行文件边界与剧情任务卡。
- 对接原则：快速草稿 → 正式灵感候选 → 文本包待接入 → 实际源码事件；只有最后一步才生成或更新剧情池事件变体。

双网页实图对照：`green-dino-tug` 在灵感池显示已接入及源文件，在剧情池显示同一事件审核变体。截图为 `docs/screenshots/inbox/final-sync-green.png` 与 `docs/screenshots/story-pool/final-sync-green.png`。

最终 `npm run sync:story` 与 `npm run lint` 通过；全项目 `npm run check` 被并行框架改动阻塞，错误已退回框架负责人，未代改。阻塞为归一化上下文新增字段未对齐及 `activityForChoice` 导出问题，因此本轮不签署游戏完整构建通过。

## 人工草稿项目共享修复（2026-12-28）

- 用户真实数据为 50 条：46 正式＋4 人工。此前测试浏览器 0 草稿只代表自身存储，验收口径错误。
- 四条真实草稿按截图原文恢复到 `docs/story-inbox-drafts.json`，未润色。
- 新增 `打开灵感池.command`、`npm run inbox:serve` 与 `scripts/story-inbox-server.mjs`；共享模式自动写入项目 JSON，离线双击仅作浏览器备份并明确提示不可直接被负责人读取。
- 实测新增第 51 条后，助手直接读取项目 JSON 看到原文；刷新后仍为 51。只删除测试稿后恢复 50，四条真实 ID、顺序和原文不变。
- API 仅绑定 `127.0.0.1:8780`，校验 Origin、Content-Type、草稿结构与数量；外部来源和无效写入均被拒绝，文件不变。
- 实图：`docs/screenshots/inbox/shared-four-drafts.png`。
- 后续负责人读取新人工灵感必须检查共享 JSON；快速草稿仍需整理为正式素材，不自动进入剧情池。

最终复验：`npm run sync:story`、`npm run lint`、`npm run check` 与双版本 `npm run build` 全部通过；仅有现存包体积提示。共享入口保持运行，当前真实数据为 46 正式＋4 人工＝50 条。

## 双池流程说明补充（2026-12-28）

- 完整本地流程文档：`docs/story-workflow.md`。
- 灵感池页面新增“草稿怎样进入正式素材与剧情池”，区分共享草稿、正式候选、文本包与源码接入。
- 剧情池页面新增“灵感池与剧情池如何对接”，明确只有真实源码事件变体进入审核，草稿与候选不自动生成剧情行。
- 补充边界：草稿允许留待或不采用；文本包交接不等于接入；源码后续变化需重新审核或标记冲突。
- 两个页面的完整流程链接均已点击验证，实图分别为 `docs/screenshots/inbox/workflow-note.png` 与 `docs/screenshots/story-pool/workflow-note.png`。
- 最终 `sync:story`、`lint`、`check` 与双版本构建通过。

## 四活动完整文本包（2026-12-29）

- 完整候选稿：`docs/tasks/companion-story-text-pack.md`，11 个 outcome 均有操作、即时反应、偏好与共同纪念，独宠主人线完整。
- 原结果修改覆盖前辈停球、猫让太阳和主人连续 rua；多狗等名字保留已兼容结果。后续四个事件按真实偏好替换指定第一段，无偏好保留原文。
- 灵感池新增 S047—S050，正式灵感 50 条，另有 4 条人工草稿；剧情池 JSON 未变，仍为 202 个变体，符合“文本包未接源码不生成事件行”的双池规则。
- 尚未进行源码回填、结果页视觉、减少动态效果、另外三路线或四方集成验收；本候选稿不代表四路线完成。

## 可编辑文本包审核台（2026-12-29）

- 成品：`docs/tasks/companion-story-text-pack.html`；启动器：`打开文本包审核.command`；共享地址：`http://127.0.0.1:8780/companion-story-text-pack.html`。
- 按活动和 outcome 展开，原候选稿与人工修改稿对照，支持搜索、单段／全部恢复、Markdown 下载及 Ctrl／⌘+S。
- 原始基线为 `companion-story-text-pack.original.md`，人工修改写回 `companion-story-text-pack.md`，滚动备份为 `companion-story-text-pack.backup.md`。
- 实测编辑后助手直接读取项目 Markdown；恢复本段后与原始基线逐字一致，无测试残留。序列化保持原始标题、章节空行和末尾换行。
- 灵感池和剧情池均有入口链接，截图：`docs/screenshots/inbox/companion-text-pack-editor.png`。

## 人工初审与真实伙伴名（2026-12-29）

- 保留用户 owner-touch 两处修改：耳后段删除“还”；退出段改为主动贴近主人，不摸也要待在主人身边。
- `name-wait` 文本包统一使用 `{{伙伴名字}}`，接入时由 `dogMentorFor(game)?.name` 替换真实同住伙伴，不显示固定“前辈”。
- 实测城市多狗为“奥利”、同窝牧场为“豆豆”，同一成长记录内稳定；正文及两个结果均无固定称呼残留。
- 原始基线未覆盖，审核台已更新；S047—S050 为人工初审完成、待源码接入，剧情池仍未新增活动事件行。

## 剧情源码与偏好回调回填（2026-12-29）

- 新增 `src/game/dog-activity-text.ts`，四活动与 11 个 outcome 的正式文本已落码，保留 owner-touch 人工修改与真实伙伴显示名。
- 原结果已统一蓝色骨头拔河、猫不固定让太阳、主人不固定连续 rua；Demo 猫剧情保留原句。
- 四个后续事件已接入真实偏好分支，无偏好保留原文；新旧拔河历史标签均正确兜底。
- 偏好变体进入审核导出，剧情池新增 17 行，现为 219 变体；无人工稿冲突。
- 正式灵感 51 条（含另一负责人 S051 调研合集），另有 4 条人工草稿。S047—S050 已标记源码回填、待视觉与集成验收。
- `ResultCard` 单次反馈及其他视觉和集成工作尚未完成，不宣称四路线整体可玩。


## 成年生活全文与多文本包审核台（2026-12-29）

### 候选全文与审核位置

- 16 个成年候选全文：`docs/tasks/adult-story-text-pack.md`；初始候选基线：`adult-story-text-pack.original.md`。
- 审核台：`docs/tasks/companion-story-text-pack.html?pack=adult`；共享地址为 `http://127.0.0.1:8780/companion-story-text-pack.html?pack=adult`。
- 同住互动包仍为 11/11 outcome。两个包分别保留 `.original.md`、`.md` 和 `.backup.md`，不能跨包恢复或保存。
- S052—S067 已进入灵感池，正式素材 67 条＋人工草稿 4 条。剧情池仍为 123 个事件／219 个变体，未接入候选不新增剧情行。

### 历史与逻辑修正对照

完整原稿与修改稿在审核台左右展示，以下为变更摘要，不代替原文：

| 事件 | 原稿问题 | 当前修改稿 |
|---|---|---|
| `adult-rest-choice` | 室内喝水后又写“回到家” | 水碗放回软垫旁，窗帘拉到一半，小狗直接入睡 |
| `adult-named-toy` | 通用稿套用绿恐龙、前辈和未获得的玩具 | 需要小黄鸭与蓝骨头真实记录；两件玩具闻味辨认，不再虚构前辈 |
| `adult-named-item` | 通用辨认课依赖蓝骨头 | 改为纸巾与拖鞋；两个选择均完整，不生成玩具记录 |
| `adult-old-friend-route` | “固定朋友”没有具体历史依据 | 必须有 `good-friend-street-reunion` 与 `good-friend-water-rest` |
| `adult-mentor-handoff` | 非平窝前辈家庭都可能在围栏赶羊 | 限定草原与非平窝前辈家庭，名字读取真实伙伴 |
| `adult-old-toy-new-game` | 通用稿出现前辈，且写骨头过去被扔出 | 限定真实前辈与蓝骨头记录；主人握一头后松开放中间，使用 `{{前辈名字}}` |
| `adult-six-years-album` | 通用稿固定旧骨头和匿名伙伴，带总结式收束 | 使用真实旧物；伙伴版读取真实名字，独宠版改为鼻尖放进主人手心，不写终结 |
| `adult-owner-new-habit` | 散步结尾又变回“一起出门” | 明确已在树下散步，理好绳子后继续往前走 |
| `adult-public-confidence` | 全年场景固定热风，结果带抽象勇敢评价 | 改为门内气味；主人递水、拎包同行，以尾巴和脚步收束 |

另对 `adult-annual-check`、`grassland-gate-position`、`adult-revisit-place`、`grassland-independent-task` 做了具体动作、重复句式和中性主人称呼复查。`grassland-shed-one`、`grassland-look-back`、`grassland-teamwork` 正文未改。

### 审核工具验证

- 保存请求补 `?pack=`，服务端校验请求标识与地址一致；错误提示持续保留，保存中禁止重复提交和切包。
- 长文本框随内容展开，不再把正文藏在内部滚动条；离线保存保留浏览器草稿。
- 实测成年包编辑后助手能读取项目 Markdown，恢复本段后与原基线逐字一致；测试句从正文和备份清除。
- 最终跨包 POST 返回 400，成年原样 POST 返回 200 且逐字不变；同住人工修改保持。
- `sync:story`、`lint`、`check`、双版本构建通过。实图为 `docs/screenshots/inbox/adult-text-pack-editor-desktop.png` 与 `adult-text-pack-editor-mobile.png`。

本轮只交付候选文本和审核工具，未修改源码、数值、组牌、存档或视觉；建议数值和成年 core 组牌仍待人工文本确认后单独接入验收。


## 成年剧情真实素材重写与全池去重（2026-12-29）

### 最终成品

- `docs/tasks/adult-story-text-pack.md` 已替换为真实素材重写版：15 个事件重写，`adult-old-toy-new-game` 用户版本整卡保留。
- 调研、逐条来源、改编边界和全池去重记录：`docs/research/adult-story-rewrite.md`。
- 重写前备份：`adult-story-text-pack.before-real-material-rewrite.md`；初始基线 `adult-story-text-pack.original.md` 未覆盖。

### 十项题材与 ID 变更

- `adult-rest-choice` → `adult-toothpaste-taste`：软布与宠物牙膏。
- `adult-public-confidence` → `city-training-ring-confidence`：真实运动史与练习场安心。
- `grassland-gate-position` → `grassland-hold-space`：羊蹄检查时的留位。
- `adult-named-item` → `country-pruning-helper`：无刺轻枝的乡村修枝帮手。
- `adult-old-friend-route` → `adult-friend-pause`：读懂朋友暂停。
- `adult-mentor-handoff` → `adult-off-duty-ball`：牧羊后的下班球。
- `adult-revisit-place` → `city-park-bird-boundary`：长绳、外围、无接触的鸟类管理。
- `adult-owner-new-habit` → `adult-scent-team`：狗用示警告诉主人藏点。
- `grassland-independent-task` → `grassland-car-standby`：桥口前留车待命。
- `adult-six-years-album` → `adult-comfort-toy-work`：压力下叼短布条并等待主人。

保留 ID 的五个重写事件为 `adult-annual-check`、`adult-named-toy`、`grassland-shed-one`、`grassland-look-back`、`grassland-teamwork`，正文也已按新材料重写。

### 去重证据与撤回

- 对照全池 123 个事件、219 个变体，逐组做人工作业场景复核，并用中文四字片段召回辅助检查；不只比较标题。
- 写作前撤回 `country-grass-seed-check`：已有 `autumn-seeds#1` 草籽清理。
- 写作前撤回 `city-hot-pavement`：已有 `summer#1` 柏油路发烫与改时散步。
- 新稿内部的留位与留车虽共享工作词汇，但场景分别是羊蹄检查和桥口待命，未用相似度阈值替代人工判断。

### 人工保留与工具验收

- 旧骨头保护区块 SHA-256：`f91cb6d0597f6b70f75d6d919efea33b8afc493f0e93265a58da98fd85f1dac2`，合并后与重写前逐字一致。
- 审核台已更新 16 个新必需 ID，显示 16/16；共享 API 可读取；无修改保存逐字一致。
- 实图：`docs/screenshots/inbox/adult-research-rewrite-editor.png`、`adult-human-version-preserved.png`。
- `lint`、`check`、双版本构建最终通过。灵感池 67 正式＋4 草稿，剧情池仍 219 变体，未提前造新行。

本轮仍未接入源码、数值、组牌或存档。后续接入需共享现有好朋狗访问器、核对真实训练与玩具记录，并另行做数值和游戏内验收。


## 成年生活十六卡正式接入（2026-12-29）

### 接入文件与机制

- 新事件源：`src/game/dog-adult-life.ts`，共 16 个 `core` 事件；`dog-expansions.ts` 将其加入 `ADULT_EVENTS`。
- `dog-story.ts` 增加声明式 `requiredEvents`、`requiredChoices`、`requiredToys`，并在 `continueStory` 到下一张卡时按最新历史过滤；初始组牌不会提前删除未来可能满足的卡。
- `goodFriendFor` 从 `dog-second-scenes.ts` 共享；前辈与同窝读取 `dogMentorFor`，没有第二套命名逻辑。
- `export-story-review.mjs` 输出上述历史与玩具条件，便于人工审查。
- 人工旧骨头版本整卡与审核 Markdown 一致，未改文字或数值。

### 数量与兼容

- 全量事件由 123 增至 139；审核变体由 219 增至 243，新增 24 行，无人工稿冲突。
- 完整版初始候选为 39—50 段；按真实历史筛选后，本轮完整流程为 37—47 段。初始候选数不等于每张条件卡都必然玩到。
- 180 次完整版流程和 30 次 Demo 流程通过；Demo 三地均保持 20 段且无新卡。
- 旧牌组继续可读，合法旧物仍满足玩具条件；本批不做额外旧牌组内容迁移，不伪造旧历史。

### 验证与实图

- 逐字比对 16 卡正文、选项与数值通过；固定朋友、玩具、前辈、同窝和飞盘定向用例通过。
- 真实备份导入后，牙膏、乡村修枝、旧骨头故事与结果均实际点击通过；真实前辈名正确。
- `compat:css`、`lint`、`check`、双版本构建通过。
- 实图：`docs/screenshots/full-version/adult-life-toothpaste-desktop.png`、`adult-life-toothpaste-result-desktop.png`、`adult-life-pruning-mobile.png`、`adult-life-old-toy-mobile.png`、`adult-life-old-toy-result-mobile.png`。
- 测试 JSON 已清理，未读取或清空玩家存档；本地完成，未提交、打包、推送或发布。


## 选后内心提示弹窗（2026-12-31）

- 自动弹窗发生在结算后，不在点击选项时再次结算；每次选择仅触发一次，关闭后回到原结果。
- 文案直接读取所选 `choice.hint`，不复制一份提示，不改事件、历史或存档结构。标题“当时你是这么想的”将其定位为小狗内心话，而非攻略。
- 当前提示适合这种呈现：具体感官与动作的句子最自然，如“鸡肉味的，可以商量”“就这边，先刷两颗”“这次不急着抢”“细的归我，我拖得动”。泛化操作说明仍适合留在选项前，但本次没有为了自动弹窗批量磨平或重写。
- `GameDialog` 处理焦点循环、Escape 与栈；拔河活动完成前不弹，完成后只弹一次，活动发现与共同纪念正常保留。
- 实图：`choice-hint-desktop.png`、`choice-hint-country-mobile.png`、`choice-hint-old-toy-mobile.png`、`choice-hint-result-desktop.png`。
- 生产预览实测通过；并行 `pixel-scenes.ts` 的 `pixelLine` 导入补齐后，全项目 `check`、`lint` 与双版本构建最终通过。


## 选后提示实现撤回（2026-12-31）

用户重申需要的是选项按钮上的浮动提示，而不是居中模态弹窗。此前实现方案理解错误，已完整撤回 `ChoiceHintDialog`、触发逻辑、专用样式和实图。剧情、历史、活动与其他视觉工作均未回退。

- `lint`、`check` 和双版本构建通过。
- 真实结果页已恢复，活动发现与共同纪念正常。
- 浮动提示的动效与按钮承载方式交由视觉负责人处理，不能把被撤回的居中弹窗当作需求成品。

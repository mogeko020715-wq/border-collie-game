# 发布候选与文件整理清单

日期：2026-12-29
状态：方案 A 的网页候选已提交并部署；后续本地增量不属于该提交，详见文末实际结果。

本清单用于 scoped commit，不是删除清单。未纳入发布的内容继续保留在本地，不回退、不覆盖。

## 一、建议纳入发布

### 1. 运行与构建必需

- `src/`：全部游戏源码、组件、视觉组件与机制逻辑。
- `public/`：全部运行时资源，包含 `art/game-assets/`、图标和封面。
- `scripts/`：构建、兼容、导出、剧情审核、协调页与小程序打包脚本。
- `index.html`、`demo.html`
- `package.json`、`package-lock.json`、`vite.config.ts`、`tsconfig.json`、`eslint.config.js`
- `.gitignore`、`AGENTS.md`

理由：双版本构建、静态资源导出、剧情回填、协调页更新和小程序打包依赖这些内容，不能只提交页面组件而漏掉支撑工具。

### 2. 可复现素材源文件

- `art/codeart-meta.json`
- `art/cover-source.html`

理由：封面可由源代码重新生成，元数据包含规格、哈希和输出位置，不属于临时截图或测试存档。

### 3. 当前审核与协作工具

- `docs/index.html`：协调页跳转入口。
- `docs/coordination/`：状态、交接、决定、SOP、协作公约、文件边界、反馈收件箱、`board-state.json`、`index.html`。
- `docs/tasks/`：当前执行简报、任务卡、文本包、审核台、原稿和滚动备份。
- `docs/story-pool/`：当前审核数据、离线审核台、SOP 与当前审核记录。
- `docs/story-inbox.html`、`docs/story-inbox.md`、`docs/story-inbox-drafts.json`、`docs/story-workflow.md`
- `docs/text-style-guide.md`、`docs/update-log.md`
- `docs/research/`

理由：这些是后续维护、文本审核、任务分派和协调验收的工作基础，不是单纯历史输出。

### 4. 本轮关键验收证据

建议至少保留：

- `docs/companion-activities-integration-review.md`
- `docs/companion-activities-visual-review.md`
- `docs/companion-activity-implementation-brief.md`
- `docs/screenshots/integration-*.png`
- `docs/screenshots/full-version/`
- `docs/screenshots/art-assets/`
- `docs/screenshots/inbox/`
- `docs/screenshots/story-pool/`
- `docs/coordination/board-preview.png`、`board-preview-desktop.png`、`board-feedback-preview.png`

理由：覆盖四路线集成、视觉验收、审核工具与协调页实际显示，符合“页面改动必须有实际证据”的要求。其他历史截图可由负责人决定是否继续作为公开评审档案保留，不影响本地使用。

## 二、不纳入发布

| 内容 | 处理方式与理由 |
|---|---|
| `dist/`、`dist-minitool/` | 构建输出，可重建；`dist-minitool/` 已加入 `.gitignore` |
| `node_modules/` | 依赖目录，使用 `npm ci` 重建 |
| `小狗在人间-minitool.zip`、`小狗在人间-免费体验版-minitool.zip` | 本地上传包，已有忽略规则，不进入公开源码仓库 |
| `边牧游戏框架评估与未来功能规划.pdf` | 本地规划文档，已有忽略规则 |
| `.env`、`.env.*` | 敏感配置，不读取、不提交；`.env.example` 可保留 |
| `.tmp-*` | 临时验证脚本与数据 |
| `docs/coordination/board-data.js` | 自动生成的协调页数据，已由 `coordination:build` 重建并加入 `.gitignore` |
| `docs/story-inbox-drafts.backup.json` | 自动备份，已加入 `.gitignore`；原草稿 `story-inbox-drafts.json` 保留 |

## 三、需要负责人确认的归档范围

### 剧情文本与审核

- `docs/notion/`：历史 Notion 备份，当前 SOP 已转向本地剧情池。默认不纳入公开发布，除非确认其中内容可公开且仍有保留价值。
- `docs/story-pool/snapshots/`：自动历史快照。默认保留本地，公开提交前决定只保留当前审核数据，还是也公开全部历史。
- `docs/story-pool/source-review.csv`、`source-review.json`：可再生的原稿导出，确认是否仅保留 `story-pool.json` 作为审核数据源。
- 文本包 `.original.md`、`.backup.md`：当前审核 SOP 已使用原始基线与滚动备份，建议保留；其他更早的独立草稿由剧情负责人判断是否只作本地历史。

### 视觉与历史评审

- `docs/screenshots/` 其余历史目录：约 41MB，保留本地即可。公开提交时建议以本轮和当前版本证据为主，不强制把全部历史截图打包进发布。
- `docs/design-previews/`：视觉评审源文件，是否公开由视觉负责人决定。
- `docs/notion/` 与历史快照均不应为了缩小仓库而直接删除。

### 本地启动器

- 根目录 `打开文本包审核.command`、`打开灵感池.command`：本地 Mac 启动辅助文件。可保留为开发工具，但不应被误当作网页运行依赖，是否纳入由剧情负责人确认。

## 四、建议的 scoped commit 顺序

1. 先提交运行源码、构建与审核脚本、公开资源和必要文档。
2. 再提交当前审核工具、协调页、任务卡及本轮关键验收证据。
3. 历史 Notion、自动快照、重复截图和其他独立草稿单独决定，不混入默认发布提交。
4. 提交前由各负责人确认：框架看数据与存档，视觉看组件与资源，剧情看文本池与备份，协调看脚本与留言板。

## 五、提交后仍需完成

- 在干净检出上运行 `npm ci`、`npm run check`、`npm run lint`、`npm run build`、`npm run package:minitool`。
- 网页推送后确认 GitHub Actions 与完整版／Demo 公网入口。
- 小程序上传前另做官方模拟器与真机验证，不以本地打包通过替代官方验收。

当前结论：发布候选可以整理，但历史归档范围尚未确认，不能现在直接 `git add .` 或推送。

## 六、三方审查后的依赖补充

以下审计已确认并纳入交接：

- `docs/release-visual-file-audit.md`
- `docs/release-text-file-audit.md`

补充要求：

- `docs/story-pool/source-review.json` 必须保留，它是同步脚本读取的原稿输入，不只是可忽略的导出副本；`source-review.csv` 可重建，非必需。
- `public/art/game-assets/` 必须保持当前一致快照，包含素材 HTML、脚本、样式、清单、图片与视频，不能只挑四路线文件。
- `DogGame.tsx`、`ResultCard`、CSS、`export-art-assets.tsx` 均含联合成果，按完整集成快照保留，不按单个负责人拆分。
- 两个根目录 `.command` 可作为本地开发入口保留，但不是网页运行依赖，也不替代实机验收。

### 技能草案的发布决策

`src/game/dog-skills.ts` 不是可独立忽略的可选文件：`src/game/dog-mature-years.ts` 已通过 `canChainSkills` 和 `hasSkill` 影响“引导年轻伙伴”的结果文本，`dog-life-profile.ts` 也有对应观察。

可选方案：

1. **随当前集成快照保留（推荐，如接受现有行为）**：保留 `dog-skills.ts` 及其全部引用，不把“技能草案已完成文本终审”写进发布说明；只按已验证的现有行为发布。
2. **本轮暂不包含技能**：需要单独解耦 `dog-mature-years.ts` 与 `dog-life-profile.ts` 的技能分支，保留无技能回退文本，再重新构建和实机回归。不能只跳过 `dog-skills.ts`，否则必然破坏依赖。

当前剧情池为 139 个事件、243 个变体，灵感为 67 条正式素材＋4 条人工草稿；审核池仍有 234 未审、6 待复核、3 待回填。发布说明不得写成“全池人工终审完成”，也不能把四活动通过等同于这些审核全部完成。

在技能方案与历史归档范围决定前，仍不执行 `git add .` 或推送。

## 七、已确认的发布方案 A

用户已选择方案 A：保留 `dog-skills.ts` 及现有全部引用，按当前集成快照提交，不单独解耦。

- 发布说明不把技能草案写成已完成文本终审，只说明现有可玩行为已通过验证。
- 历史 Notion、自动 snapshots、重复截图和旧设计预览继续保留本地，默认不进入公开提交。
- 两个 `.command` 可作为本地开发工具保留，不属于网页运行依赖。
- 下一步是 scoped commit、干净检出验证、网页 Actions 检查和官方小程序验收；没有自动提交或推送授权。

## 八、实际发布结果（2026-12-29）

- 用户随后明确继续提交与推送。实际提交为 `d58219640cdae34f4aef8f314afd335518bf4a76`，信息为 `Add companion activities and release tooling`，已推送 `origin/main`。
- 暂存快照在隔离目录完成 `npm ci`、`npm run check`、`npm run lint`、`npm run build`、`npm run package:minitool`，均通过。此结论对应该提交快照，不自动覆盖后续工作区变化。
- [Actions 52543606503](https://github.com/mogeko020715-wq/border-collie-game/actions/runs/52543606503) 的 build 和 deploy 均成功，部署完成时间为 2026-12-29 22:41:25（本地时间）。
- 公网 [完整版](https://mogeko020715-wq.github.io/border-collie-game/) 与 [Demo](https://mogeko020715-wq.github.io/border-collie-game/demo.html) 均实际读取到小狗起名页。这是入口与首屏 DOM 验证，不记为公网整局回归；本机内置浏览器截图／元素通道本次超时。
- 本次公开版本仅为上述提交。提交后其他负责人继续写入的文本修正、道具补全、高清宣发图及本地审核档案均保留在工作区，需另行集成验收，未被回退或自动再次推送。

### 小程序上传候选与剩余验收

| 包 | 字节数 | 约 MiB | SHA-256 |
|---|---:|---:|---|
| `小狗在人间-minitool.zip` | 3,353,694 | 3.20 | `b559d8f10cf42a5c4a9ffb5ccee0a2b437bb18044dc5d366d22d9694acaf319d` |
| `小狗在人间-免费体验版-minitool.zip` | 3,325,765 | 3.17 | `0eb7dd0346ca1bb032a22a6bc0bffc920f505932f2c0be58e09903ebe7f67755` |

两包均在本地成功生成，未进入 Git，且高于打包器建议的 2 MiB 目标。下一步应先做体积优化，再进行官方模拟器与真机验收；本轮没有上传、送审或发布小程序。

隔离验证目录 `art/release-check/` 已逐文件核对：每个非生成文件均在正式工作区有对应文件，没有仅存于副本的源码或档案，也没有敏感文件；该临时目录已删除。正式工作区的未提交增量全部保留。

## 九、公开 Demo 更新结果（2026-12-31）

- 用户明确授权本次公开提交与网页更新。`bfc6f40` 发布当前集成快照；`53e44f7` 追加移出误带入的 68 份旧头像研究静态预览，本地文件不删除，未强推或改写历史。
- 正式功能提交不包含 `.env`、ZIP、PDF、历史 Notion、自动 snapshots、技能待审企划文档或评论分享方案。共享暂存区中其他负责人用于私有备份的文件继续保留，不由本次公开任务接管。
- 隔离快照的 `npm ci`、`check`、`lint` 和双版本构建通过；GitHub Actions `52969305289` 构建与部署成功。
- 公网 Demo 入口可读取新命名页，`demo-DcswAD-8.js` 的公网下载与本地构建哈希一致。本机公网 Chrome 的 JS 下载多次 pending，故只记录公网入口和已到达页面的验证，不冒称公网整局刷新通过。
- 同哈希正式产物在本地 HTTP 完成 20 段、两岁结局、网页完整版回退、刷新进度与夜间外观保留；实图位于 `docs/screenshots/navigation/public-artifact-demo-*.png`。
- 另一执行方后续进行的素材导出清理和私有备份不属于本公开快照。手机跨工具导航的网络错误、评论分享和小工具设备验收仍分别保留，不随网页发布自动关闭。

## 十、Demo 结局修复发布候选（2027-01-01）

- 用户明确授权更新并推送刚完成的 Bug 修复。公开快照以 `origin/main` 的 `403ed4e` 为父节点，不携带本地私有备份提交 `cf8d190`。
- 纳入：Demo 结局遮挡与 B 版分流、原生像素生产路径、即梦归档、平行宇宙重开文案、相关脚本与已验收证据。
- 排除：未接入的 `StorySceneArt`、`pixel-story-scenes`、`export-story-scenes` 及其静态候选页，以及 Notion、历史 snapshots、运营草稿、密钥、ZIP 与 PDF。
- 独立快照完成 `npm ci`、`check`、全量 `lint` 和双版本构建；当前工作区另一个候选脚本的 lint 错误不随发布隐藏或代改。
- 真实 20 段、12 字名字、四种尺寸、纪念图、继续回退、取消与确认重开均通过；原生像素旧资源请求为 0。详见 `docs/demo-ending-player-fix-review.md` 第八节。
- 手机浏览器与小红书新构建复测、平台导航网络错误和评论分享继续单独处理，不把网页推送当作这些事项已完成。

# 本轮文件与职责边界

只约束当前同住互动任务，不重排项目其他工作。

## 框架机制属性主导

- 组牌与活动映射。
- `DogGame` 的活动启动、完成和跳过状态。
- 偏好、共同纪念、关系里程碑、存档解析和机制回归。
- `makeChoice` 结算去重。

不得直接修改 `CompanionPanel`、`RelationshipPhoto`、CSS 或视觉组件。

## 排版视觉主导

- 活动场景、操作组件、CSS、`ResultCard`、`CompanionPanel`、`RelationshipPhoto`。
- 手机与桌面实图、按钮替代、减少动态效果和视觉兼容。

不得修改组牌、`makeChoice` 或偏好数据规则；`DogGame.tsx` 只通过机制提供的接口接入。

## 剧情文本主导

- 活动引导、即时反应、自然收尾、跳过结果、偏好发现和后续呼应。
- 独宠主人线、历史连续性、本地灵感池与本地剧情池审核。
- 剧情文本或执行任务实际接入后，必须检查并同步 `docs/story-inbox.html` 与 `docs/story-pool/index.html`；统一命令为 `npm run sync:story`。未接入文本包不得提前生成剧情池事件行。
- 共享快速草稿数据源为 `docs/story-inbox-drafts.json`，本地入口为 `打开灵感池.command` 或 `npm run inbox:serve`；读取新人工灵感时同时检查该文件，不以独立测试浏览器的草稿数量代替用户真实输入。
- 文本包审核台为 `docs/tasks/companion-story-text-pack.html`，独立启动器为 `打开文本包审核.command`。下拉支持同住互动与成年生活，分别以 `companion-story-text-pack`、`adult-story-text-pack` 为文件名前缀；`.original.md` 为原始基线，`.md` 保存人工修改，`.backup.md` 为滚动备份。共享 API 必须按 `pack` 路由并校验标识，禁止跨包保存。

不得修改 `DogGame` 活动状态、组牌、CSS 或视觉组件；与框架文件重叠时先交补丁或文本包，不并行覆盖同一函数。

## 共享文件规则

- `AGENTS.md` 是共享规则，不得用单一执行方职责覆盖总协调和其他角色；修改时保留已有角色边界。
- `docs/update-log.md` 只追加本批真实进展，不把本地、待验收或方案批准写成已发布。
- 原始评审、任务卡和截图不重命名、不移动、不删除，除非对应负责人明确交接。
- 临时测试文件先说明归属再清理，不因为文件名相似就批量删除。

## 根目录生成物与敏感文件

- 小程序 ZIP 和本地规划 PDF 不进入公开仓库。
- `.env`、`.env.*` 不读取、不提交；`.env.example` 可以保留。
- `.tmp-*` 为临时文件命名约定，不应进入提交。

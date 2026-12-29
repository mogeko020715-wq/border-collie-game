# 新一轮打包／提交前：剧情文本与审核工具文件审计

日期：2026-12-29
范围：本人负责的剧情文本、语言风格、本地灵感池／剧情池与文本包审核工具
方式：只读盘点后新增本审计并追加交接；未删除、移动、重置、格式化、暂存、提交、打包或推送任何文件

## 一、结论

- 本人本轮四活动文本、历史呼应、原结果兼容和双池同步已经完成源码接入；按 `docs/companion-activities-integration-review.md`，四路线与 11 个 outcome 已通过本地集成验收。这部分可进入发布候选，但不能写成已发布。
- 当前剧情池实际为 **139 个事件、243 个变体**；灵感池为 **67 条正式素材＋4 条人工草稿，共 71 条**。4 条人工草稿均为“待整理”，没有擅自当成已接入剧情。
- 当前 `git diff --cached --name-only` 无输出，暂存区为空；`git diff --check` 无输出，未发现空白错误。
- `dog-second-scenes.ts`、`dog-mature-years.ts`、审核脚本、`package.json`、协调文档等均含其他负责人的工作，只能按共享文件保留，不能按整文件认领或回退。
- 最稳妥的发布单位是依赖闭合、通过集成验收的当前源码快照。不能只挑本人新增文本文件，遗漏活动机制、事件注册、结果组件或公开资源。

## 二、本人直接交付：保留并纳入依赖闭合的候选范围

| 文件 | 本人负责的实际内容 | 保留理由与边界 |
|---|---|---|
| `src/game/dog-activity-text.ts` | 四活动、11 个 outcome 的开场、操作反应、收尾、跳过、偏好与纪念文本 | 四路线正式文本源；结果组件直接依赖，必须保留 |
| `src/game/dog-new-scenes.ts` | 六段生活场景文本 | 已接入剧情，不因后续共享改动删回旧稿 |
| `src/game/dog-inbox-events.ts` | 早期素材整理、相关正文及 Demo 隔离文本 | 当前集成剧情的一部分；只认领本人对应文本工作，不据此认领所有共享逻辑 |
| `src/game/dog-relationship-events.ts` | 蓝色骨头拔河结果、`mentor-rhythm` 历史偏好呼应 | 同时兼容旧标签“邀请它追一次玩具”和新标签“和前辈拔河”，保留旧存档／旧历史可读性 |
| `src/game/dog-drafted-household.ts` | `cat-slap` 等猫剧情的全分支兼容收束 | 完整版不再预设猫一定让太阳；Demo 通过 `IS_DEMO` 保留原结果，不能合并成同一版本 |

### 必须保留的人工文本与真实名字

`owner-touch` 的两处人工原话已经同时保留在 `docs/tasks/companion-story-text-pack.md` 与 `src/game/dog-activity-text.ts`：

```text
主人停下来时，你用鼻尖顶了顶那只手。
```

```text
你把整个身子朝主人身旁贴去。今晚，不摸摸你也要待在主人身边。
```

多狗正文与结果继续通过 `dogMentorFor(game)?.name` 读取当周目真实伙伴名。文本包中的 `{{伙伴名字}}` 是占位说明，源码不得恢复成固定“前辈”称呼。

## 三、本人参与但不能独占的共享源码

| 文件 | 本人内容 | 同文件其他工作／处理要求 |
|---|---|---|
| `src/game/dog-second-scenes.ts` | 十二段生活场景、主人抚摸原结果、真实伙伴显示名 | 后续有其他负责人改动；保留完整当前文件，不能按本人早期版本覆盖 |
| `src/game/dog-mature-years.ts` | 四个历史偏好回调，无偏好时保留原文 | 同文件含其他负责人的技能等工作；只按当前集成快照交接 |
| `src/game/dog-story.ts`、`src/game/dog-expansions.ts` | 不作为本人独占成果 | 含成年事件注册、历史／选择／玩具条件及组牌共享逻辑，是必要依赖，由对应负责人确认 |
| `package.json` | 双池、文本包与本地审核入口命令 | 同时含视觉、构建、协调及小程序脚本；不得删成只支持剧情工具的版本 |

## 四、本地双池与文本包工具

### 4.1 保留当前功能与数据

- `scripts/export-story-review.mjs`
- `scripts/export-story-inbox.mjs`
- `scripts/export-story-pool.mjs`
- `scripts/sync-story-pool.mjs`
- `scripts/story-inbox-server.mjs`
- `scripts/export-companion-text-pack.mjs`
- `scripts/story-pool-editor.template.html`
- `scripts/companion-text-pack-editor.template.html`
- `docs/story-inbox.md`、`docs/story-inbox.html`
- `docs/story-inbox-drafts.json`
- `docs/story-workflow.md`
- `docs/story-pool/index.html`、`README.md`、`SOP.md`、`review.md`
- `docs/story-pool/story-pool.json`、`source-review.json`
- `docs/tasks/companion-story.md`
- `docs/tasks/companion-story-text-pack.md`、`.original.md`、`.backup.md`、`.html`
- `docs/text-style-guide.md`

这些文件支撑素材输入、人工审核、源码回填、状态跟踪与网页展示，不是一次性报告。`story-inbox-server.mjs` 和多文本包导出器已经支持其他负责人的成年文本包，必须保留 `companion`／`adult` 分包与基线路由，不能回退成只支持同住互动的旧版本。

`story-pool.json` 保存人工审核字段，是审核数据源，**不能只从源码重建后覆盖**。`source-review.json` 是同步脚本读取的原稿输入，也应保留；`source-review.csv` 可重建，当前无 Notion 回传需要，可不作为公开候选的必需文件。

### 4.2 审核基线与备份

- `companion-story-text-pack.original.md`、`adult-story-text-pack.original.md`：原始对照基线，保留且不得被当前修改稿覆盖。
- 同名 `.backup.md`：本地滚动备份，保留；不是游戏运行依赖，无需为公开发布强行打包或删除。
- `adult-story-rewrite-draft.md`、`adult-story-text-pack.before-real-material-rewrite.md`：成年文本负责人的研究／回滚证据，不由本人清理或认领。

### 4.3 本地入口

- `打开灵感池.command`
- `打开文本包审核.command`

建议原位保留为本地开发工具，并可随开发文档候选提交；它们依赖当前目录定位项目根，不移入 `docs/`。它们不是网页或游戏运行依赖，不能代替实际页面验收。

## 五、其他负责人的成果：不归本人，但作为依赖保留

| 文件或目录 | 归属／保留理由 |
|---|---|
| `src/game/dog-activity-data.ts`、`dog-activities.ts` | 框架机制、活动契约与结算；四路线文本不能直接脱离它们发布 |
| `src/game/dog-adult-life.ts` | 另一剧情负责人完成并接入的 16 个成年事件；不是本人独占交付，但属于当前完整剧情快照 |
| `src/pages/DogGame.tsx`、`ResultCard.tsx`、活动组件、游戏 CSS | 框架／视觉及共享集成成果，本人不修改、不回退 |
| `src/game/dog-companions.ts`、`dog-relationships.ts`、存档、玩具、图鉴、成就等 | 当前事件、真实伙伴名、旧档与结果展示的依赖；按各自负责人清单保留 |
| `public/art/game-assets/` 及其他公开视觉资源 | 视觉负责人成果；剧情发布说明不得认领，运行与素材库若随包发布则保留完整一致快照 |
| `docs/research/`、`adult-story-text-pack*`、成年剧情实图 | 另一剧情负责人的调研、审核与接入证据，保留，不并入本人完成量 |
| `docs/coordination/*`、`docs/release-candidate-manifest.md`、视觉审计与评审 | 多方共享或其他负责人归档；只追加本人交接，不改写其结论 |
| `docs/screenshots/` 未明确归属本人的历史及视觉实图 | 由对应负责人决定公开范围；不按数字区间认领，不删除 |

未在上述清单逐项点名的视觉、机制、存档和发布文件，也不因“非本人所有”而可以删除；是否纳入发布以依赖闭合与 `docs/release-candidate-manifest.md` 为准。

## 六、保留本地但默认不纳入公开发布的内容

这里的“移出”只指不纳入本次公开提交／运行包，**不移动、不删除原文件**。

| 文件或目录 | 建议与理由 |
|---|---|
| `docs/notion/` | Notion 已转为只读历史备份；保留本地作追溯，公开前另行确认内容权限，不纳入默认发布范围 |
| `docs/story-pool/snapshots/` | 自动历史与回滚证据，保留本地；当前审核以 `story-pool.json` 为准，默认不公开整套历史 |
| 早期未引用的过程截图、独立草稿 | 保留本地留档；公开候选优先采用最终评审实际引用的实图，不按数量打包 |
| `dist/`、`dist-minitool/`、`node_modules/` | 可重建的构建／依赖输出，不进入 Git；发布包应由最终源码快照重新生成 |
| 两个小程序 ZIP、本地规划 PDF | 本地交付／规划产物，不进入公开源码提交 |
| `.env*`、`.tmp-*`、`docs/coordination/board-data.js`、`docs/story-inbox-drafts.backup.json` | 敏感配置、临时文件或自动备份，不读取、不提交；现有 `.gitignore` 已覆盖约定范围 |

## 七、仍在进行／不能写成已完成

### 本人剧情范围

- 4 条共享人工草稿仍待整理，不能写成已经转成正式灵感或可玩剧情。
- 当前 243 个审核变体中，数据实际标记为 **234 条未审、6 条待复核、3 条待回填**。这是审核池状态，不等于 243 条都不可玩，也不能把局部集成验收当成全池人工终审。
- 成年十六卡新增审核变体仍留人工终审；实机通过不自动切换人工审核状态。
- 没有本人遗留、会阻断四路线运行的未完文本功能；以上是后续整理／审核工作，不混入本轮四路线完成声明。

### 其他负责人与发布层

- 伙伴资料页真实偏好与共同纪念展示仍是后续任务，不包含在四路线验收通过内。
- 官方小程序模拟器、真机、GitHub Actions 与公网部署验收尚未完成；本地构建／截图不能替代。
- 其他负责人的进行中工作以其最新交接为准，不由本人代为报完成。

## 八、给执行方的提交建议

1. 保留当前通过集成验收的完整源码、构建脚本和公开资源快照，按依赖闭合做 scoped commit；不要 `git add .`。
2. 提交说明把上述共享文件写为联合改动；本人只认领文本、语言与审核工具，不认领插画、视觉组件、框架机制或他人成年文本工作。
3. 历史 Notion、snapshots、早期截图和滚动备份默认仅本地留档，不物理清理；当前审核数据和原始基线不能误排除。
4. 最近一次工作区 `check`、`lint`、双版本构建曾通过，但之后仍有其他负责人改动，**不能代替最终 staged snapshot 验证**。
5. 若拆分提交，必须对实际 staged snapshot 重新运行 `npm run check`、`npm run lint`、`npm run build`（完整版＋Demo）及必要的真实剧情回归；小程序发布另跑对应构建、官方模拟器与真机验收。
6. 本轮只交付归属审计，不执行暂存、提交、打包、上传或推送，等待用户与执行方决定。

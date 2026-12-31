# 新一轮打包／提交前：排版视觉文件交接审计

日期：2026-12-29
方式：只读审计；未删除、移动、重置、格式化、暂存或提交文件

## 结论

- 当前 `git diff --cached --name-only` 为空，没有已暂存文件。
- 本轮四路线视觉代码已完成并通过定向及总协调集成验收，没有自己遗留的临时测试脚本、测试存档或 Chrome 资料目录。
- 本轮不能按“新组件文件单独提交”处理：`DogGame.tsx`、游戏 CSS、`ResultCard`、素材导出脚本均含其他负责人成果，且当前源码存在直接依赖。
- 最稳妥的发布单位是**已通过完整构建与集成验收的当前源码快照**。如果执行方拆分提交，必须按 hunk 和依赖处理，并对 staged snapshot 再跑构建，不能只用工作区构建代替。

## 一、本轮可直接确认由排版视觉新增的文件

以下文件应保留，理由为四路线场景、操作、结果反馈或减少动态效果的直接实现：

- `src/components/game/DogTugActivity.tsx`
- `src/components/game/dog-tug-visual-state.ts`
- `src/components/game/SimpleActivity.tsx`
- `src/components/game/simple-activity-state.ts`
- `src/components/game/NameWaitScene.tsx`
- `src/components/game/CatApproachScene.tsx`
- `src/components/game/OwnerTouchScene.tsx`
- `src/components/game/CompanionActivityResult.tsx`
- `scripts/art-dog-tug-preview.tsx`
- `scripts/art-simple-activity-preview.tsx`

`src/components/game/DogFigure.tsx` 是既有视觉依赖，本轮新增可选放松眼神；整个文件必须保留，不能只提交眼神片段而遗漏其组件主体。

## 二、共享文件：保留当前成果，但不能声明整文件只属视觉

| 文件 | 本轮视觉内容 | 同文件其他工作／提交要求 |
|---|---|---|
| `src/pages/DogGame.tsx` | 四路线本地状态、启动／完成／退出、提交锁、`data-activity`、结果组件挂载 | 含头像框等其他改动；保留 `data-avatar-frame`，按当前集成快照共同提交 |
| `src/pages/DogGame.css` | 四路线场景、操作区、结果卡、手机适配、减少动态效果 | 同时含勋章、回忆盒、性格、头像框、弹窗等大量视觉工作，不能整文件归为四路线 |
| `src/pages/DogGame.compat.css` | 上述样式的兼容生成结果 | 生成文件；最终源码范围确定后统一运行 `compat:css`，不要手挑兼容规则 |
| `src/components/game/ResultCard.tsx` | 挂载 `CompanionActivityResult` | 同文件含年龄勋章结果展示，应共同保留 |
| `scripts/export-art-assets.tsx` | 四路线互动预览、动画总览、`animationPreviews` | 同文件还导入勋章与头像框组件；缺这些依赖时单独提交导出脚本会构建失败 |
| `AGENTS.md` | 视觉素材同步规则 | 共享协作规则，只能保留追加部分，不能覆盖其他角色约定 |
| `docs/update-log.md`、`docs/coordination/*`、`docs/tasks/companion-visual.md` | 真实进度、交接和验收记录 | 多方追加式文件，不是视觉独占；不重排历史留言 |

## 三、必须一起保留的依赖，不由本轮视觉代领

四路线 UI 直接调用下列机制／剧情接口。它们由对应负责人交付，但发布包不能缺失：

- `src/game/dog-activities.ts`
- `src/game/dog-activity-data.ts`
- `src/game/dog-activity-text.ts`
- `src/game/dog-story.ts`
- `src/game/dog-relationship-events.ts`
- `src/game/dog-second-scenes.ts`
- `src/game/dog-drafted-household.ts`
- `src/game/dog-relationships.ts`
- `src/game/dog-companions.ts`

既有视觉直接依赖也不能遗漏：`CompanionPlayScene.tsx`、`CompanionPlayLandscape.tsx`、`OpeningCompanions.tsx`、`KeepsakeArt.tsx`、`KeepsakeIllustration.tsx`、`StoryScene.tsx` 及其数据依赖。

素材导出器同时依赖 `AchievementBadge.tsx`、`AvatarFrameArt.tsx`、`dog-avatar-frames.ts` 等当前成果。若执行方坚持拆出这些工作，必须先调整导出器依赖并重新验收；本轮不做这种拆分。

## 四、生成的素材网页：保留为一致的一组

以下文件是用户可浏览、可操作的素材库交付，不应只保留 HTML 而漏掉脚本或样式：

- `public/art/game-assets/dog-tug-activity.html`
- `public/art/game-assets/dog-tug-preview.js`
- `public/art/game-assets/name-wait-activity.html`
- `public/art/game-assets/cat-approach-activity.html`
- `public/art/game-assets/owner-touch-activity.html`
- `public/art/game-assets/simple-activity-preview.js`
- `public/art/game-assets/animations.html`
- `public/art/game-assets/playground-*.html`、`playground.js`、`play-rework.mp4`
- `public/art/game-assets/playground.css`、`playground.compat.css`
- `public/art/game-assets/index.html`、`manifest.json`、`README.md`

理由：这些页面引用同一批脚本、样式和静态原图。若素材库进入发布包，建议保留整个 `public/art/game-assets/` 的当前一致快照；不要挑选后留下失效链接或旧清单。静态 SVG 还包含其他负责人的 88 张素材，不能在提交说明中全部写成四路线新增。

## 五、本轮评审与实图：保留明确引用的证据

最终评审：

- `docs/dog-tug-sample-review.md`
- `docs/companion-activities-visual-review.md`
- `docs/companion-activities-integration-review.md`（总协调产物，保留作最终验收依据）
- `docs/art-assets-review.md` 中对应素材记录

本轮直接留图：

- `docs/screenshots/full-version/15-dog-tug-mobile-start.png` 至 `17-dog-tug-desktop-start.png`
- `docs/screenshots/full-version/22-dog-tug-opening.png` 至 `27-dog-tug-result-share-desktop.png`
- `docs/screenshots/full-version/28-name-wait-opening.png` 至 `32-name-wait-result-desktop.png`，只取 name-wait 文件
- `docs/screenshots/full-version/33-cat-approach-opening.png` 至 `37-cat-approach-result-desktop.png`，只取 cat-approach 文件
- `docs/screenshots/full-version/38-owner-touch-opening.png` 至 `45-owner-touch-result-desktop.png`
- `docs/screenshots/full-version/46-mixed-family-cat-result.png`
- `docs/screenshots/art-assets/dog-tug-activity*.png`
- `docs/screenshots/art-assets/name-wait-activity.png`、`cat-approach-activity.png`、`owner-touch-activity.png`
- `docs/screenshots/art-assets/animations-library*.png`

注意：同一目录还存在其他负责人的 `32-full-story-avatar-frame.png`、`33-personality-art-refined.png`、`34-avatar-frame-picker-clean.png` 等文件，不能用数字范围或整目录归属视觉四路线。

## 六、建议移出“本轮四路线提交范围”，但不移动或删除原文件

这里的“移出”只指不纳入本轮视觉提交／发布说明，不代表文件无价值：

| 文件或目录 | 建议 | 理由 |
|---|---|---|
| `docs/design-previews/` | 保留本地设计留档，不作为运行包必需内容 | 早期效果图已被真实页面和最终实图替代 |
| 早期未引用的过程截图、before 图 | 由对应负责人决定是否随完整审计提交；不进入四路线核心清单 | 减少发布包噪声，同时不破坏历史留档 |
| `docs/notion/`、`docs/story-pool/snapshots/`、文本包 backup／snapshot | 归剧情负责人决定，不由视觉清理或移动 | 属剧情审核与回滚证据，部分可能支撑审核工具 |
| `docs/research/`、成年文本包、灵感池与剧情池工具 | 不纳入视觉独占清单，但按当前剧情发布范围保留依赖 | 是其他负责人的完成成果，不应被误删或误领 |
| 根目录 `打开灵感池.command`、`打开文本包审核.command` | 归剧情工具负责人决定 | 本地审核入口，不是四路线运行文件 |
| `dist/`、本地 ZIP、规划 PDF | 不进入 Git；上传包由执行方重新生成 | 构建／交付物，不是源码；项目已有明确规则 |
| `.tmp-*` | 不提交，由各自创建者按归属清理 | 临时测试约定；本轮视觉自有临时文件已清理 |

## 七、仍在进行／不能写成已完成的事项

- 视觉后续：伙伴资料页真实偏好与共同纪念展示、独宠主人卡、旧档案互动入口收尾；不阻塞已验收四路线，但不能在发布说明中宣称已完成。
- 剧情：新增成年审核变体仍保留人工终审状态；实机通过不等于人工审核完成。
- 小程序：通用文本弹窗目前只有代码边界验证，若发布说明需要“实机通过”，仍需单独设备验收。
- P1 反馈中的 PNG 保存、转化弹窗减负等后续任务不自动并入本轮完成范围。
- 其他负责人的成年剧情、头像框、勋章、性格小像与手机弹窗成果均已有“可验收”交接，不应被标成视觉四路线未完成工作；是否全部进入这次发布由执行方统一决定。

## 给执行方的最短操作建议

1. 以当前通过集成验收的完整源码快照为构建基准，不做批量清理。
2. 按上述独占文件、共享文件和依赖清单核对提交说明；共享文件写“联合改动”，不要写成视觉独占。
3. 素材库若随包发布，保留完整一致快照；早期设计稿与本地生成物不进入运行包。
4. 若拆分提交，先确认依赖闭合，再对实际 staged snapshot 运行 `check`、`lint`、双版本构建和必要实机回归。


## 2026-12-29 · 玩家可见素材专项增量

- 新增 `CompanionPropArt.tsx` 与 `art-companion-props-preview.tsx`；猫布偶、小鱼干、首次送礼动画及旧记录兼容已实机验收。
- 修改 `CompanionPlayScene`、`CatApproachScene`、`CompanionPanel`、`GrowthProfileScene`、`dog-companion-interactions`、游戏样式和素材导出器；仅修正物件映射与既有猫照片物件名称，不改数值或收藏机制。
- 新增 `props/` 两图、`companion-props.html` 和对应脚本；素材总数修正为 93 张。
- 详见 `docs/player-facing-art-audit.md`，最终全量检查与双版本构建通过。


## 2026-12-29 · 数据一致性修复增量

本轮修改既有组件，没有新增生产组件：猫活动／结果／资料／旧照片／开场完整家庭读取，历史照片年龄，KeepsakeIllustration 阶段，EndingMomentArt／DemoFarewellCard 真实数据，以及 dog-ending 的展示型 keepsake 字段。素材预览脚本增加月龄切换。

这些文件须随最新快照一起打包，不能用较早 release-check 替代。完整清单与证据见 `docs/visual-data-consistency-review.md`；未改活动契约、Demo 规则或存档结构，反馈仍待总协调复验。

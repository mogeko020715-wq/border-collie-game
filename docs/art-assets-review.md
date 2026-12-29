# 原图素材目录与预览验收

## 目录与维护方式

已建立 `public/art/game-assets/`，统一存放可独立打开的 SVG 原图。文件由 `scripts/export-art-assets.tsx` 从游戏当前组件直接生成，不维护第二套手绘副本。

后续修改原组件后执行：

```bash
npm run export:art
```

- `keepsakes/`：13 件回忆物。
- `personalities/`：8 种性格 × 4 种毛色，共 32 张。
- `dogs/`：4 种完整边牧形象。
- `companions/`：6 种家庭伙伴。
- `scenes/`：3 种出生地场景。
- `manifest.json`：名称与路径清单。
- `index.html`：总览预览页。
- `README.md`：维护规则。

总计 **58 张 SVG**。这些是静态原图，动画仍由游戏 CSS 控制，不包含在素材文件中。

## 总览预览

![原图素材总览](screenshots/art-assets/overview.png)

本地预览：`http://127.0.0.1:4175/art/game-assets/index.html`

![性格原图](screenshots/art-assets/personalities.png)

## 实际验证

- 导出命令 `npm run export:art` 成功，输出数量与目录文件数均为 58。
- 总览页有 58 个素材卡片，全部图片 `naturalWidth > 0`，没有加载失败或脚本异常。
- 总览同时显示中文名称、品种、性格和毛色，支持手机双列与桌面多列。
- `npm run check`、`npm run lint`、`npm run build` 全部通过，素材已复制到生产 `dist`。
- 已在 `AGENTS.md` 和素材 README 中固定：不要只修改导出文件，必须修改源组件后重新导出。

本次只整理视觉素材与预览，不修改剧情、事件规则或存档。尚未提交、推送或部署。


## 持续更新与绒毛／羊毛区分

素材目录支持持续迭代：修改源组件后运行 `npm run export:art`，对应 SVG、`manifest.json` 和总览页会一起更新。新增回忆物时还需在导出脚本中登记文件名，避免缺少映射。

本次已将两者从“同形换色”改为不同物件：

- `keepsakes/spring-fur.svg`：透明袋装绒毛，增加上方飘散的细毛。
- `keepsakes/lamb-wool.svg`：独立的卷曲羊毛卷，带旋涡纹理和小叶结，不再使用袋装云朵外形。

对照截图：`screenshots/art-assets/spring-fur.png`、`screenshots/art-assets/lamb-wool.png`。

重新导出后总数仍为 58，两个 SVG 内容不同，总览加载完整；`npm run check`、`npm run lint`、`npm run build` 全部通过。两只小黄鸭暂未修改，待剧情文本确定替换方向后再同步视觉，避免提前虚构新道具。


## 羊毛重绘与共享塑料骨头

### 羊毛第二次调整

根据“形状不够好看”的反馈，去掉上一代硬轮廓与叶结，改成更圆润、轻盈的卷毛团，减少卷曲线条并使用细丝带。新图：`keepsakes/lamb-wool.svg`，截图：`screenshots/art-assets/lamb-wool-v2.png`。

### 共享塑料骨头

已按确认稿将完整版的“和前辈共享的塑料骨头”改为独立蓝色塑料骨头，带双爪印，和主人的第一只小黄鸭不再重复。

- 新素材：`keepsakes/shared-plastic-bone.svg`
- 总览截图：`screenshots/art-assets/shared-plastic-bone.png`
- 游戏弹窗：`screenshots/art-assets/shared-plastic-bone-dialog.png`
- `KeepsakeArt` 对完整版旧名称提供同图回退；Demo 的“前辈让出来的小黄鸭”继续使用原黄色鸭子。
- 主人的“第一只小黄鸭”在两个版本中均不变。

导出脚本新增 `shared-plastic-bone` 文件名映射，并在每次导出前清理生成的素材子目录，避免重命名后残留旧 SVG；README 与说明文档保留。

实际验证：完整版弹窗包含蓝色 `#789eaa`，Demo 弹窗仍包含黄色 `#edc854`；素材总数仍为 58，旧 `shared-duck.svg` 无有效 SVG 内容，新文件可正常读取。`npm run export:art`、`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 完整版内容信息卡

新增 3 张可独立阅读的 SVG 信息图，不改变剧情、事件规则或当前上传包。

- `full-version/overview.svg`：Demo“两岁精选体验”与当前完整版“出生到六岁”的版本差异，包括 71 个随机事件定义、12 段两岁后主线和额外 32 个两岁内事件定义。
- `full-version/journey.svg`：从两岁两个月到六岁的 12 段固定成年主线，强调地区责任的真实差异。
- `full-version/early-stories.svg`：家庭生活、主人学习、地区探索、成长波折、连续事件与跨年龄呼应，并注明 32 个定义不是每局全遇到。

独立预览与下载页：`http://127.0.0.1:4175/art/game-assets/full-version.html`

![版本差异](screenshots/art-assets/full-version-overview.png)

![两岁后主线](screenshots/art-assets/full-version-journey.png)

![两岁内新增](screenshots/art-assets/full-version-early-stories.png)

内容以用户提供的当前上传文件 `red_app/l4jG…` 为准。固定伙伴“分别 → 重逢 → 形成默契”三章明确标为本地开发中、未包含在上传包，避免预览玩家误解。

`FullVersionInfoCards.tsx` 已接入 `npm run export:art`，三张 SVG 和 `fullVersionInfo` 清单会持续同步。实际浏览器检查三张图均成功加载；已修复嵌套 SVG 导出截断、重复命名空间及插画遮挡标题的问题。`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 三地玩耍场景与动效预览同步

此前只完成游戏内场景，尚未同步素材库，现已补齐：

- 新增 `play-scenes/city.svg`、`country.svg`、`grassland.svg`，素材总数从 70 增至 **73**。
- `manifest.json` 新增 `playScenes`，总览页增加“玩耍地点 · 3”。
- 新增 `playground-city.html`、`playground-country.html`、`playground-grassland.html`，可直接播放双方拉扯和玩具摆动，并点击照片翻面。
- 预览使用真实 `RelationshipPhoto` 与 `CompanionPlayLandscape` 生成标记，CSS 在导出时复制自当前 `DogGame.css` 与兼容样式，不另维护一套动画规则。
- `playground.js` 只负责重播、翻转和提示文本更新，不生成游戏数据，也不改变真实存档。

动效预览：`http://127.0.0.1:4175/art/game-assets/playground-city.html`

![素材库动效预览](screenshots/art-assets/playground-city.png)

实际检查：总览 73 张图片全部加载，三地均出现 `companion-player-tug`、`companion-partner-tug` 与 `companion-toy-tug`，照片可正反面切换，页面无脚本错误。`npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 新版拉扯动效接入素材网页

`playground-*.html` 已同步新版 1.6s 拉扯构图和动画，点击“再玩一次”即可播放，不再只能去游戏中触发。

- 双方伸爪低头、交替拉扯、骨头摆动、松口回正与尾巴收尾均已验证。
- 预览页新增“观看真实播放视频”链接：`play-rework.mp4`，无法触发时可观看真实录屏。
- 素材导出时同步复制最新动画样式和视频，不另维护一套示意动画。
- 实际验证：`companion-player-tug`、`companion-toy-tug`、`dog-tail-wag` 均正常，MP4 返回 200。

![素材网页新版玩耍](screenshots/art-assets/playground-rework.png)


## dog-tug 故事页互动样板同步素材库

- 新增 `dog-tug-activity.html`：复用正式游戏 `DogTugScene`、`DogTugControls` 与当前 CSS，不是静态仿图或第二套动画。
- 支持骨头拖拽、拉一下／松一点、收尾与再玩一次；素材页只管理本地视觉状态，不调用偏好结算，不读取或写入玩家存档。
- 新增 `scripts/art-dog-tug-preview.tsx` 作为独立预览入口；共享回合逻辑位于 `src/components/game/dog-tug-visual-state.ts`，正式游戏与素材页共用。
- `manifest.json` 新增 `animationPreviews`，总览页增加“打开狗前辈拔河互动样板”入口，README 与 `AGENTS.md` 已补充后续同步规则。
- SVG 总数仍为 73；本项是互动预览，不虚增原图数量。
- 浏览器实际验证首页入口、拖拽解锁松手、松手收尾、完成状态和重播重置；手机实图为 `screenshots/art-assets/dog-tug-activity.png`。
- `npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。


## 独立动画与互动总览

- 新增 `animations.html`，将素材池明确分为“原图素材库”和“动画与互动”：原图页保留 73 张 SVG，动画页集中 1 组主线拔河互动和 3 组地区玩耍／照片翻转。
- 页面内嵌入真实可操作预览，同时保留独立打开入口和真实拉扯录屏链接；嵌入模式隐藏子页面重复标题与地区导航，独立打开时导航不变。
- `animationPreviews` 成为统一登记清单，后续新增动画只需补充预览文件与清单项，导出时自动进入动画页。
- 实际验证原图首页入口、总览内拉扯／松手／收尾、地区照片翻面及嵌入导航精简；手机实图 `animations-library.png`、`animations-library-scenes.png`。
- `npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。


## dog-tug 结果反馈进入素材预览

- 素材页完成后展示与游戏相同的“相处新发现”及共同纪念，开始前退出不展示活动结果。
- 统一读取正式活动文本接口；素材页使用展示数据，不调用结算，实测本地存档不变。
- 修复预览外层标题样式污染“共同纪念”字号的问题，结果文字统一左对齐。
- 实图：`screenshots/art-assets/dog-tug-activity-result.png`。


## 三路线互动预览与四路线动画总览

- 新增 `name-wait-activity.html`、`cat-approach-activity.html`、`owner-touch-activity.html`，均可操作、查看统一结果卡和重播。
- 动画页分为 4 组主线互动与 3 组地区动效；三新预览使用真实组件、正式文本和当前 CSS。
- 实测三预览存档不变、真实伙伴名与人工耳后修改正确，重播可还原。
- 实图：`name-wait-activity.png`、`cat-approach-activity.png`、`owner-touch-activity.png`、`animations-library-four-routes.png`。

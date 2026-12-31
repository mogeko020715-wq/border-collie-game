# 小狗在人间 · 原图素材库

本目录由 `scripts/export-art-assets.tsx` 从游戏当前组件直接生成，包含 97 张独立 SVG。不要只在本目录手工改图；请先修改对应组件，再运行：

```bash
npm run export:art
```

## 目录

- `keepsakes/`：17 件回忆物。
- `personalities/`：8 种性格 × 4 种毛色，共 32 张。
- `dogs/`：4 种完整边牧毛色形象。
- `growth/`：3 个年龄阶段 × 4 种毛色，共 12 张成长形象。
- `companions/`：6 种家庭猫狗伙伴。
- `scenes/`：城市、乡村、草原 3 种出生地场景。
- `play-scenes/`：客厅、院子、牧场 3 种玩耍地点。
- `achievements/`：5 个年龄阶段勋章的已解锁／未解锁状态，共 10 张。
- `avatar-frames/`：5 款成就头像框，细线圆环与阶段标记。
- `props/`：猫伙伴布偶和小鱼干两张独立道具原图。
- `playground-*.html`：三地可播放的拉扯动效与照片翻转预览。
- `dog-tug-activity.html`：故事页拔河互动样板，复用真实场景与操作组件，支持拖拽、按钮和收尾，不读写真实存档。
- `name-wait-activity.html`、`cat-approach-activity.html`、`owner-touch-activity.html`：另外三条同住主线互动，使用同一结果卡和本地展示状态。
- `animations.html`：独立动画与互动总览，页面内嵌入主线活动、伙伴道具和三地玩耍预览，并保留独立打开入口。
- `companion-props.html`：猫伙伴布偶、小鱼干和晒太阳切换，支持照片翻转与旧记录兼容验证。
- `keepsake-motions.html`：四件新回忆物的真实详情与单次动效预览，不读写玩家存档。
- `manifest.json`：名称、性格、毛色、文件路径与 `animationPreviews` 动画预览清单。
- `index.html`：可直接浏览的总览页。
- `../story-scenes/index.html`：诊所、新窝与三地洗澡的 13 个中性场景差分 × 4 种毛色，共 52 张原生像素 PNG；含 PixelSpec 与 QA。仅为候选，未接入剧情。
- `full-version/`：3 张完整版内容信息卡，分别为版本差异、两岁后主线、两岁内新增内容。
- `full-version.html`：完整版信息卡独立预览与 SVG 下载页。

这些 SVG 文件是静态原图，不包含 CSS 动画。动画继续由游戏内的 `DogGame.css` 控制；独立 HTML 互动预览在导出时从同一批视觉组件和样式生成。

## 源组件

- `KeepsakeArt.tsx`：回忆物。
- `KeepsakePersonalityArt.tsx`：性格小像。
- `DogFigure.tsx`：完整边牧。
- `OpeningCompanions.tsx`：猫狗伙伴。
- `KeepsakeIllustration.tsx`：出生地背景。
- `DogTugActivity.tsx`：拔河场景与操作；`scripts/art-dog-tug-preview.tsx` 只负责独立预览状态和素材说明。
- `AchievementBadge.tsx`：五段年龄成就勋章及两种解锁状态。
- `AvatarFrameArt.tsx`：五款成就头像框。
- `CompanionPropArt.tsx`：猫伙伴布偶和小鱼干；旧互动与主线场景共用。
- `StorySceneArt.tsx` 与 `pixel-story-scenes.ts`：三组中性剧情场景候选；`scripts/export-story-scenes.tsx` 同步生成 PNG、PixelSpec、筛选页与 QA。

导出文件也可用于设计评审、后续新场景组合和外部美术工具。新增素材必须同步更新导出脚本、清单和总览页，不维护第二份独立原图。

独立视觉提案：`../avatar-style-studies/index.html` 为头像风格研究室，包含现有手绘与四个新方向、四种毛色和小尺寸对照。它由 `export:art` 一并生成，但不计入上述 97 张正式素材，也未接入游戏。

主视觉已选择**像素伙伴风**：正式组件使用 `src/game/pixel-*.ts` 的原生网格。`../pixel-game-assets/index.html` 提供 102 张原生像素 PNG＋3 张中文信息卡、原稿对照和逐张 PixelSpec／QA。原矢量组件以 `*.vector.tsx` 备份，原素材保存在 `../game-assets-legacy/`。

颗粒后处理试验：`../cg-archive/grain-study/index.html` 保留原图与三档后处理对比、拖动分割线和 PNG 下载。只做有限色板与邻近放大，不用于正式素材。

即梦主角归档：`../cg-archive/protagonist/index.html` 提供四毛色与三姿态对照，只作参考。正式游戏已恢复原生像素主角与场景；运行备份位于 `../cg-archive/protagonist-runtime/`，不再由正式游戏加载。

即梦出生归档：`../cg-archive/birth-scenes/index.html` 保留三地出生 CG 与对照预览；原图位于 `docs/design-previews/birth-scenes/original/`。正式开场已恢复原生像素，Demo 内容不变。

界面系统：`../ui-system-studies/index.html` 保留三套可交互提案，**B 口袋犬舍已选定为后续接入方向**，当前评审柔雾苔绿日间与松烟色夜间。标题栏、设置和网页工具栏均可切换昼夜。源组件与样式位于 `src/components/design/`，19 个像素 UI 图标位于 `src/game/pixel-ui.ts`，由 `export:art` 持续同步。**尚未接入正式游戏，不计入上述正式素材数量。**

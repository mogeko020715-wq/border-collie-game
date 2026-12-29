# 小狗在人间 · 原图素材库

本目录由 `scripts/export-art-assets.tsx` 从游戏当前组件直接生成，包含 88 张独立 SVG。不要只在本目录手工改图；请先修改对应组件，再运行：

```bash
npm run export:art
```

## 目录

- `keepsakes/`：13 件回忆物。
- `personalities/`：8 种性格 × 4 种毛色，共 32 张。
- `dogs/`：4 种完整边牧毛色形象。
- `growth/`：3 个年龄阶段 × 4 种毛色，共 12 张成长形象。
- `companions/`：6 种家庭猫狗伙伴。
- `scenes/`：城市、乡村、草原 3 种出生地场景。
- `play-scenes/`：客厅、院子、牧场 3 种玩耍地点。
- `achievements/`：5 个年龄阶段勋章的已解锁／未解锁状态，共 10 张。
- `avatar-frames/`：5 款成就头像框，细线圆环与阶段标记。
- `playground-*.html`：三地可播放的拉扯动效与照片翻转预览。
- `dog-tug-activity.html`：故事页拔河互动样板，复用真实场景与操作组件，支持拖拽、按钮和收尾，不读写真实存档。
- `name-wait-activity.html`、`cat-approach-activity.html`、`owner-touch-activity.html`：另外三条同住主线互动，使用同一结果卡和本地展示状态。
- `animations.html`：独立动画与互动总览，页面内嵌入拔河样板和三地玩耍预览，并保留独立打开入口。
- `manifest.json`：名称、性格、毛色、文件路径与 `animationPreviews` 动画预览清单。
- `index.html`：可直接浏览的总览页。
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

导出文件也可用于设计评审、后续新场景组合和外部美术工具。新增素材必须同步更新导出脚本、清单和总览页，不维护第二份独立原图。

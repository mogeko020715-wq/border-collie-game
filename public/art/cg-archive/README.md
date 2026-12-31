# 即梦素材归档

玩家测试更认可项目原生的像素风格。当前素材池分为三层：

| 层级 | 用途 | 位置 |
|---|---|---|
| 原生像素主用 | 正式游戏的角色、场景、性格、道具与界面 | `src/game/pixel-*.ts`、`public/art/pixel-game-assets/` |
| 即梦归档 | 历史对照、原图保留、后续复盘 | `public/art/cg-archive/` |
| 后处理试验 | 颗粒放大等独立图像实验，不默认采用 | `public/art/cg-archive/grain-study/` |

## 当前归档内容

- `protagonist/`：即梦主角、四毛色派生、坐姿／站姿／邀请玩耍与对照页。
- `protagonist-runtime/`：此前的 16 张运行时 WebP 备份，不再由游戏加载。
- `scene-plates/`：三地玩耍背景与原像素切换预览。
- `birth-scenes/`：三地出生 CG 原图优化稿与预览。
- `grain-study/`：192／128／96 网格的颗粒后处理试验。

## 正式游戏回退

- `BorderColliePortrait` 使用 `pixelPortrait`。
- `DogFigure` 使用 `pixelDogFigure`。
- `KeepsakeIllustration`、`CompanionPlayLandscape`、`RegionChapterCover` 使用 `pixelLandscape`。
- 幼犬、Demo 与原有拔河动画继续使用原生像素组件。

即梦文件没有丢失，但只保留作归档参考。不得因为预览可访问就视为已接入生产。重新启用任何即梦素材，需要玩家明确确认并重新验收手机显示、打包路径与真实剧情画面。

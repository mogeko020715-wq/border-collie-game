# 素材池分层与当前使用规则

玩家测试更认可项目原生像素的简洁与亲切。素材池不再按“高清／低清”判断优劣，而按**当前是否被玩家接受、是否由正式游戏加载**分层。

| 层级 | 当前用途 | 位置 | 是否可由正式游戏加载 |
|---|---|---|---|
| 原生像素主用 | 角色、场景、性格、回忆物、勋章、界面细节 | `src/game/pixel-*.ts`、`public/art/pixel-game-assets/` | 是，当前默认 |
| 即梦归档 | 原始 CG、四毛色派生、场景与主角对照 | `public/art/cg-archive/` | 仅归档预览，不作为生产依赖 |
| 后处理试验 | 192／128／96 网格的颗粒与暖色实验 | `public/art/cg-archive/grain-study/` | 否，仅作实验对照 |
| 历史设计原稿 | 即梦原图、旧矢量稿、设计过程记录 | `docs/design-previews/`、`public/art/game-assets-legacy/` | 否，仅作追溯 |

## 当前正式回退

- `BorderColliePortrait` → `pixelPortrait`
- `DogFigure` → `pixelDogFigure`
- `KeepsakeIllustration` → `pixelLandscape`
- `CompanionPlayLandscape` → `pixelLandscape`
- `RegionChapterCover` → `pixelLandscape`

幼犬、Demo 和原有拔河动画继续使用原生像素组件。

## 归档内容

- `protagonist/`：即梦肖像、坐姿、站姿、邀请玩耍、四毛色与透明对照。
- `protagonist-runtime/`：此前 16 张运行时 WebP 的备份，不再由正式游戏加载。
- `scene-plates/`：三地玩耍背景与原生像素切换预览。
- `birth-scenes/`：三地出生 CG、优化 WebP 与开场对照。
- `grain-study/`：大头照颗粒后处理试验。
- `index.html`：归档总目录；`manifest.json`：机器可读的当前回退与归档规则。

## 验收规则

1. 正式页面不得请求 `/protagonist/`、`/scene-plates/`、`/birth-scenes/` 或 `/art/cg-archive/`。
2. 归档预览的首次加载和切换必须可用，不能只看目录是否存在。
3. 原生像素素材库是默认入口，归档总目录只标记 `archive-reference-only`。
4. 如未来重新启用即梦素材，必须另行获得玩家确认，并重新检查真实页面、手机布局、打包路径与资源加载。
5. 不删除玩家存档，不因素材迁移修改剧情、数值、机制或 Demo 内容边界。

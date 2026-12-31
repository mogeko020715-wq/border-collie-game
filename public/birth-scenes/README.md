# 三地出生背景 CG

用户提供的三份像素 CG，原图保存在 `docs/design-previews/birth-scenes/original/`，不覆盖既有玩耍原图。

- `city.webp`：梧桐里街道，保留路牌与梧桐树。
- `country.webp`：稻香村池塘、菜地与院门，保留鹅群。
- `grassland.webp`：牧场草坡、羊群与蜿蜒小路。

游戏使用 1920×1080 WebP，由 `scripts/optimize-birth-scenes.py` 生成。完整版 `OpeningCard` 第一幕通过 `KeepsakeIllustration scene="birth"` 使用；Demo 仍回退到原像素画面。玩耍 `*-play.webp` 和章节 `*-cover.webp` 不变。

`index.html` 使用同一开场组件展示，可预览场景夜间压暗，不读写玩家存档，也不代表正式夜间设置已经接入。统一更新命令：`npm run export:art`。未提交或发布。

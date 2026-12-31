# 三地出生背景 CG

用户提供的三份像素 CG，原图保存在 `docs/design-previews/birth-scenes/original/`，不覆盖既有玩耍原图。

- `city.webp`：梧桐里街道，保留路牌与梧桐树。
- `country.webp`：稻香村池塘、菜地与院门，保留鹅群。
- `grassland.webp`：牧场草坡、羊群与蜿蜒小路。

这些 1920×1080 WebP 由 `scripts/optimize-birth-scenes.py` 生成，现仅用于即梦归档预览。正式 `OpeningCard` 已恢复原生像素背景；Demo 内容不变。玩耍与章节同样使用原生像素。

`index.html` 使用同一开场组件展示，可预览场景夜间压暗，不读写玩家存档，也不代表正式夜间设置已经接入。统一更新命令：`npm run export:art`。未提交或发布。

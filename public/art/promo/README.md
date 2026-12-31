# 小狗在人间 · 宣发图

本目录用于发帖宣发，不与原图素材库的组件清单混算。

## 图片

- `cover.svg / cover.png`：主封面，狗前辈拔河与本次更新重点。
- `scenes.svg / scenes.png`：城市客厅、乡村院子、草原牧场与操作提示。
- `growth.svg / growth.png`：性格手帖、五阶段头像框与珍贵回忆物。

所有图片均为 **1800×2400 高清竖版**（预览排版按 900×1200 比例）。SVG 由 `src/components/promo/PromoCards.tsx` 生成，可继续编辑；高清 PNG 使用 macOS Quick Look 直接从 SVG 原生渲染并裁切，未经过低分辨率截图放大，已逐张读取检查。

## 更新方式

```bash
npm run export:promo
npm run build
```

`export:promo` 只重新生成 SVG、清单与下载页。修改后通过 `review.html?card=cover`、`scenes`、`growth` 审核，再导出对应 PNG，避免把浏览器缩放或铺屏问题带入宣发图。

高清 PNG 使用以下原生渲染与裁切流程，不再通过低分辨率截图放大：

```bash
qlmanage -t -s 2400 -o public/art/promo public/art/promo/cover.svg
sips -c 2400 1800 --cropOffset 0 300 public/art/promo/cover.svg.png --out public/art/promo/cover.png
rm public/art/promo/cover.svg.png
```

`scenes` 与 `growth` 使用同一流程替换文件名。

素材库原图首页也保留本目录入口。未自动提交、推送或发布。

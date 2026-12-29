# 小狗在人间 · 宣发图

本目录用于发帖宣发，不与原图素材库的组件清单混算。

## 图片

- `cover.svg / cover.png`：主封面，狗前辈拔河与本次更新重点。
- `scenes.svg / scenes.png`：城市客厅、乡村院子、草原牧场与操作提示。
- `growth.svg / growth.png`：性格手帖、五阶段头像框与珍贵回忆物。

所有图片均为 **900×1200** 竖版。SVG 由 `src/components/promo/PromoCards.tsx` 生成，可继续编辑；PNG 为同一 SVG 在浏览器中的实际渲染，已逐张读取检查。

## 更新方式

```bash
npm run export:promo
npm run build
```

`export:promo` 只重新生成 SVG、清单与下载页。修改后通过 `review.html?card=cover`、`scenes`、`growth` 审核，再导出对应 PNG，避免把浏览器缩放或铺屏问题带入宣发图。

素材库原图首页也保留本目录入口。未自动提交、推送或发布。

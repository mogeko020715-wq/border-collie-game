# 大头照颗粒感测试

只进行图像后处理，不重绘、不生成。

- 原图：用户提供的即梦幼年边牧正面头像，保存在 `docs/design-previews/cg-grain-study/original/portrait.png`。
- `grain-192.png`：轻度颗粒，192 网格、32 色。
- `grain-128.png`：标准颗粒，128 网格、28 色。
- `grain-96.png`：强颗粒，96 网格、20 色。
- `index.html`：三档切换与分割线对比，支持 PNG／WebP 下载。

处理为 Lanczos 缩小、轻微降饱和与暖色、MEDIANCUT 有限色板、NEAREST 放大，无抖动、无扫描线。独立测试，未接入正式游戏。

更新：`npm run export:art`。

# 小狗在人间 · 头像风格研究室

这是**未接入游戏的视觉提案**，不是生产头像替换。打开 `index.html` 可切换四种毛色、比较现有手绘与四个新方向，并检查 48px／96px 的小尺寸表现。

- `assets/`：四种毛色的现有手绘、像素、剪纸、淡彩和陶土头像，共 20 张。
- `sources/`：PixelSpec、矢量 SVG 与毛色调色板。
- `qa/`：各方案的真实渲染结果、预览与 `codeart-meta.json`。
- `codeart-meta.json`：代码绘制声明和质检来源；无图片模型。
- `pixel-preview.png`：48×48 像素头像的四色 8 倍预览。

像素头像使用原生 48×48 网格，网页只做整数倍放大。淡彩与陶土是 SVG 风格示意，不冒充真实水彩纹理或 3D 模型。

修改 `scripts/avatar-style-studies-art.ts` 后运行 `npm run export:art`。生成器也会由该命令调用，不能只在输出目录手工改图。

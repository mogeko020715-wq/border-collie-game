# 原创幼犬像素头像

用户希望用自己的画风还原幼年边牧，而不是继续替换参考图。本目录是 **64×64 原创 PixelSpec 黑白头像**，未接入正式游戏。

- `puppy.pixelspec.json`：可编辑源文件，15 色，透明背景。
- `render-v1/`：渲染帧、8 倍预览和 `codeart-meta.json`。
- `reference.webp`：用户提供的幼年参考，仅用于对照。
- `index.html`：当前头像、幼年参考、原创头像的 64／96／192px 对照。
- `qa.json`：partial_alpha = 0，off_palette = 0，无 failed／warned 检查；outline 未启用，相关检查按源文件跳过。

艺术来源为 **code-drawn, no image model**。参考图没有被缩小或抠图。四毛色、表情和动作尚未扩展，待用户确认主头像后再继续。

更新：`npm run export:art`。渲染先写入临时目录，strict QC 通过后替换公开结果；不会用失败稿覆盖上一份验收结果。

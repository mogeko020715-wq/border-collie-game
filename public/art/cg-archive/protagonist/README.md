# 主角精修对照

即梦参考图与派生版仅用于归档对照；正式游戏已恢复原生像素形象，幼犬、Demo 与连续拔河动画保持原素材。

- 原图：用户提供的正面肖像、坐姿、站姿、邀请玩耍四张像素图，保存在 `docs/design-previews/protagonist-refinement/original/`。
- 输出：四张透明 WebP，最大源尺寸 768px，保留半折耳、白围脖、毛层和深棕眼睛。
- 处理：本机 Pillow／SciPy 灰底清理与透明裁切，无图片生成、无付费 API。
- 质检：`docs/design-previews/protagonist-refinement/qa/alpha-review.png` 提供明暗背景对照，网页提供 48／96／192px 头像和真实出生场景对照。
- 限制：Forge 的 Python 3.12 依赖不可用，因此不冒充 Forge master 审批或完整管线 QA。幼犬独立体型、年龄／性格和连续互动帧尚未补齐。

修改 `scripts/refine-protagonist-art.py` 或 `scripts/export-protagonist-refinement.tsx` 后运行 `npm run export:art`。当前形象与原像素组件均保留，未自动覆盖。

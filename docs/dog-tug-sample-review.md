# dog-tug 故事页纵向样板评审

日期：2026-12-28
范围：仅完整版 `mentor-reunion:play`
状态：dog-tug 故事页、确认文本、结果反馈与减少动态效果已验收；其他三路线和四方集成未完成

## 本轮完成

- 在原故事页保留标题、章节、地区与段数，只把原正文和原选项替换为拔河场景及操作，不新增页面或弹窗。
- 使用真实毛色、狗前辈和三地既有场景；收紧双方与蓝色骨头的距离，保留已认可的拉扯姿态。
- 提供“拉一下／松一点／就到这里”，两次操作内收尾；松手后提供“看看它们的反应”。
- 骨头支持水平拖拽，按钮走同一操作入口；未拖拽或未拉过时不允许提前松手。
- 活动状态仅在页面本地存在，刷新回到选择前；开始退出与活动中停止分开处理。
- 完成与退出共用一个同步提交锁，快速双击不会重复提交。
- Demo 分支不启动此活动；其他三路线未接入。

## 当前视觉调用的 outcome

| 玩家路径 | 当前样板调用 |
|---|---|
| 未操作就选择“就到这里” | `skipActivity`，无 outcome |
| 松一点后查看反应 | `dog-tug-share` |
| 连续拉两次后查看反应 | `dog-tug-turn` |
| 已操作后选择“就到这里” | `dog-tug-rest` |

这些调用已按契约白名单接入，开场、即时反应、结果发现和共同纪念统一读取 `src/game/dog-activity-text.ts`，视觉层不保存第二份剧情文案。

## 实机验证

验收入口：`http://127.0.0.1:4176/`，与用户预览端口隔离。通过真实备份导入到达 `mentor-reunion`，测试前历史为 24 段。

- 中途刷新：回到原事件选择，成长册仍为 24 段。
- 开始前退出：进入一次原结果，成长册为 25 段，没有活动奖励。
- 拖拽：向左拖动骨头后进入已拉扯状态，“松一点”变为可用；历史未提前增加。
- 按钮：拉扯、松手和收尾均可完成，操作区未被底部导航遮挡。
- 快速双击结果按钮：成长册只增加一段；导出存档只有一条 `dog-tug-share` 偏好和一条共同纪念。
- 来源校验：实际导出记录为真实伙伴 `dog-0-豆豆`、事件 `mentor-reunion`、年龄 34、来源选项 `play`。
- 设备档位：手机 `390×844`、桌面 `1280×900`；浏览器使用 fit 显示缩放，留存的是实际渲染输出。
- 减少动态效果：已在隔离 Chrome 中通过 `--force-prefers-reduced-motion` 实测；媒体查询为 `reduce`，拉扯与松手的计算动画为 `none`，四条路径仍可完成。

## 实图

- `docs/screenshots/full-version/15-dog-tug-mobile-start.png`
- `docs/screenshots/full-version/16-dog-tug-mobile-release.png`
- `docs/screenshots/full-version/17-dog-tug-desktop-start.png`

## 构建

`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。正式版与 Demo 构建通过；仅有既存大包体积提示。此前剧情审核脚本的 lint 语法错误已由对应负责人修复，本轮最终全量 lint 通过。

## 尚未完成／下一步

1. `dog-tug` 的确认文本、三种结果反馈、开始前退出和减少动态效果已完成闭环，原“追球”结果已由剧情负责人统一为蓝色骨头拔河。
2. `name-wait`、`cat-approach`、`owner-touch` 仍未接入，不能宣称四路线完成。
3. 伙伴资料页的真实偏好／纪念展示、独宠主人卡和四方集成验收仍按任务卡继续。
4. 未提交、打包或部署；本文件只签署 `dog-tug` 视觉闭环，不代替其他路线验收。


## 2026-12-29 · 文本、结果与减少动态效果闭环

- 开场及 share／turn／rest 即时反应统一读取 `src/game/dog-activity-text.ts`；活动中停止先展示休息反应，再进入结果页，休息场景增加水碗。
- `ResultCard` 通过 `CompanionActivityResult` 展示一组小合影、具体发现和共同纪念；仅 `lastCompanionActivity` 存在时显示，开始前退出不显示。
- 原事件选项与结果已由剧情负责人回填为蓝色骨头拔河，真实伙伴名和后续偏好呼应来自正式文本接口。
- 独立 Chrome 真实启用 `prefers-reduced-motion: reduce`：拉扯和松手计算样式为 `animation-name: none`，share／turn／rest 均只增加一段历史、一条偏好和一条纪念，开始前退出只有一段历史且没有偏好或纪念。
- 手机 `390×844` 四路径、桌面 `1280×900` 分享结果通过；素材页结果反馈同步验证，存档内容前后不变。
- 最终实图：`22-dog-tug-opening.png`、`23-dog-tug-result-share.png`、`24-dog-tug-result-turn.png`、`25-dog-tug-rest-reaction.png`、`26-dog-tug-result-rest.png`、`27-dog-tug-result-share-desktop.png`；素材页另存 `art-assets/dog-tug-activity-result.png`。
- `npm run compat:css`、`npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。

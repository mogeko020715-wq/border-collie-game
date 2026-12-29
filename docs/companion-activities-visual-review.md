# 同住主线四活动：排版视觉交付评审

日期：2026-12-29
范围：完整版 `dog-tug`、`name-wait`、`cat-approach`、`owner-touch`
状态：四路线视觉与定向实机验收完成，待总协调最终集成验收；未发布

## 统一结构

- 活动均发生在原故事页，保留原标题、月龄和事件归属，不新增独立游戏页面或弹窗。
- 活动步骤只在 React 本地状态中保存；完成或退出时才调用一次既有活动结算。
- 开场与即时反应统一读取 `src/game/dog-activity-text.ts`，真实伙伴名通过正式文本接口替换。
- `ResultCard` 使用 `CompanionActivityResult`：只显示一组“相处新发现”，合并小合影、具体发现与共同纪念。
- 每次完成实测只有一段原结果、一组属性、一组活动发现；没有 `lastCompanionActivity` 时不显示活动发现。
- Demo 不启动新版活动，不使用新版结果卡反馈。

## 四路线交付

| 活动 | 来源与真实身份 | 操作及结果 | 代表实测 |
|---|---|---|---|
| `dog-tug` | `mentor-reunion:play`，真实狗前辈 | 拉扯、松手、休息 | share／turn／rest／skip，详见 `docs/dog-tug-sample-review.md` |
| `name-wait` | `multi-dog-name-turns:wait`，真实同住狗伙伴 | 等名字或先玩漏食玩具 | 阿黄 `dog-0-阿黄`，两种偏好均正确 |
| `cat-approach` | `cat-slap:learn`，真实猫伙伴 | 调整布偶、退后、等待；猫可下来或留高处 | 汤圆 `cat-0-汤圆`，两种距离结果均正确 |
| `owner-touch` | `only-pet-bed-pleading:cuddle`／`belly`，固定 `owner` | 下巴、耳后、背部、停止 | 四 outcome 与两个来源选项均通过，无猫狗空位 |

## 视觉与排版

- `name-wait`：两块软垫、真实伙伴和漏食玩具；修复主角被全局手机头像样式压小的问题。
- `cat-approach`：窗台、布偶与高低距离；猫靠近时有静态最终位置，减少动态效果后仍可直接看懂。
- `owner-touch`：仅主角、手、被角、枕头、手机和水碗；下巴／耳后／背部有不同手部位置与放松眼神，停止时手收回。
- 独宠手机操作区只压缩场景和辅助提示，不缩小正文字号；开场完整可读，无需滚动才能看到最后一句。
- `DogFigure` 新增可选放松眼神，既有调用默认外观不变。

## 实机与边界验证

使用独立临时 Chrome 资料，不触碰用户浏览器设置或玩家存档。

- 正常模式：name、cats、owner 的对应 CSS 动画均实际触发。
- 减少动态效果：通过 CDP 将 `prefers-reduced-motion` 切为 `reduce`，媒体查询为真，相关计算动画为 `none`；所有 outcome 仍可完成。
- 快速双击：name／cat／owner 完成按钮均只结算一次。
- 中途刷新：回到选择前，历史、偏好和纪念没有新增。
- 开始前退出：一条原历史，零偏好、零纪念、无活动结果卡。
- 手机 `390×844` 与桌面 `1280×900`：三路线均有实际页面与结果截图。
- 猫狗混合家庭：2 狗 1 猫仍进入 `cat-approach`，结果为真实 `cat-0-汤圆`，来源 `cat-slap`，没有误入狗路线。
- Demo 隔离：同一 `cat-slap` 直接产生原结果，保留“让出一小块太阳”，牌组 20 段，活动偏好／纪念为零。

## 素材库

动画总览：`http://127.0.0.1:4175/art/game-assets/animations.html`

- 现有 4 组主线互动与 3 组地区动效。
- 新增 `name-wait-activity.html`、`cat-approach-activity.html`、`owner-touch-activity.html`。
- 三个页面均可完成操作、查看结果并重播；实测本地存档内容不变。
- 预览由真实组件、正式文本和当前 CSS 导出，不维护另一份剧情文案。

## 代表实图

- name：`28-name-wait-opening.png`、`29-name-wait-reaction.png`、`30-name-wait-result-patience.png`、`31-name-wait-result-occupation.png`、`32-name-wait-result-desktop.png`
- cat：`33-cat-approach-opening.png`、`34-cat-approach-space-reaction.png`、`35-cat-approach-result-space.png`、`36-cat-approach-result-high-place.png`、`37-cat-approach-result-desktop.png`
- owner：`38-owner-touch-opening.png`、`39-owner-touch-chin-reaction.png`、`40-owner-touch-result-chin.png`、`41-owner-touch-result-ear.png`、`42-owner-touch-result-back.png`、`43-owner-touch-stop-reaction.png`、`44-owner-touch-result-stop.png`、`45-owner-touch-result-desktop.png`
- 混合家庭：`46-mixed-family-cat-result.png`
- 素材：`docs/screenshots/art-assets/name-wait-activity.png`、`cat-approach-activity.png`、`owner-touch-activity.png`、`animations-library-four-routes.png`

以上游戏截图位于 `docs/screenshots/full-version/`。

## 构建与后续

`npm run compat:css`、`npm run export:art`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过，仅保留既存大包体积提示。

本轮视觉未修改活动机制、剧情文本、组牌或存档结构。伙伴资料页的真实偏好／纪念展示仍是后续任务；本轮不代替总协调的最终四方集成验收，不自动提交、打包或部署。

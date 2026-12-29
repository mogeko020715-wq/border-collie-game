# 同住主线四活动：最终集成验收

日期：2026-12-29
状态：四路线与 11 个 outcome 集成验收通过；未提交、打包或发布

## 验收结论

框架机制、剧情文本和四路线视觉已形成完整链路：

> 原剧情选项 → 原故事页活动 → 原 `makeChoice` 一次结算 → 单次结果反馈 → 真实偏好与共同纪念

本轮通过不代表伙伴资料页已完成，也不代表已经部署。

## 四路线与 outcome

| 活动 | 已验收结果 |
|---|---|
| `dog-tug` | `dog-tug-share`、`dog-tug-turn`、`dog-tug-rest` |
| `name-wait` | `name-wait-patience`、`name-wait-self-occupation` |
| `cat-approach` | `cat-approach-space`、`cat-approach-high-place` |
| `owner-touch` | `owner-touch-chin`、`owner-touch-ear`、`owner-touch-back`、`owner-touch-stop` |

每条路径均验证：

- 原故事页可以启动并完成活动；
- 原 `makeChoice` 只产生一段历史与一次属性结算；
- 偏好与共同纪念各一条；
- 结果页只有一组“相处新发现”，不重复原结果或奖励；
- 真实伙伴、真实 outcome 和真实来源事件一致。

`owner-touch` 的 `cuddle` 与 `belly` 两个来源选项均完成验证。

## 异常路径与动态效果

- 快速双击完成：只有一段历史、一个偏好和一个共同纪念。
- 活动中途刷新：回到选择前，历史、偏好和纪念没有新增。
- 开始前退出：只有原历史，无偏好、纪念或活动结果卡。
- `prefers-reduced-motion: reduce` 通过 CDP 真实切换，活动相关动画为 `none`，结果仍可完成。
- 猫狗混合家庭进入真实猫路线，没有误入狗前辈路线。
- 原普通剧情选择不受影响。

## Demo 与完整主线

- Demo 牌组为真实 20 段，直接完成原猫事件，保留“让出一小块太阳”，活动偏好与纪念均为零。
- 完整版 50 个完整流程与存档往返通过。
- Demo 50 个完整流程与存档往返通过。
- `npm run compat:css`、`npm run check`、`npm run lint`、双版本构建通过，仅保留既存包体积提示。

## 实图

- 狗拔河：`docs/screenshots/integration-dog-tug.png`
- 等名字：`docs/screenshots/integration-name-wait.png`
- 猫伙伴：`docs/screenshots/integration-cat-approach.png`
- 主人抚摸：`docs/screenshots/integration-owner-touch.png`

## 后续工作

- 狗狗档案／同住伙伴资料页的真实偏好与共同纪念展示，单列为后续任务，不包含在本次“四路线视觉交付完成”之内。
- 线上发布、真实玩家外部测试和部署检查均未执行，不能将本次本地集成验收写成已上线。

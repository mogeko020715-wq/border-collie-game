# 选项按钮浮动提示验收

日期：2026-12-31  
状态：本地可验收；未提交、未发布

## 实现结果

玩家点击剧情选项后，**该按钮上缘**出现这个选项原本的 `choice.hint`。提示轻轻上浮并淡出，约 900ms 后自动进入原有结果或活动，不需要第二次点击。

- 不是居中弹窗，没有遮罩，不创建 `GameDialog`，也不另开结果卡。
- 提示为按钮内的绝对定位元素，`pointer-events: none`，不会抢占点击。
- 使用 `role="status"` 提供非打断式读屏提示；不是 `role="dialog"`。
- 只有当前事件、当前选项显示对应文本；其他按钮不因自己的 `hint` 错显示。
- 减少动态效果时全局规则关闭动画，静态提示仍短暂保留，再正常进入原流程。

## 代码位置

### `src/pages/DogGame.tsx`

- `choiceHint` 记录 `eventId`、`choiceId` 和原 `choice.hint`。
- `choiceHintPending` 在 React 重渲染前也拦截快速重复点击。
- 900ms 计时结束后调用原 `settleStoryChoice`；普通剧情仍只调用一次 `makeChoice`，活动仍只启动原活动，不提前完成。
- 切页、读档、重新开始调用 `clearChoiceHint`；组件卸载清理计时器。
- 没有修改组牌、数值、事件结果、历史结构或存档字段。

### `src/pages/DogGame.css`

- `.choice-hint-float` 以 `.choice-button` 为定位父级，贴近按钮上缘。
- 900ms 内完成淡入、轻微上浮和淡出；长提示允许换行，手机限制最大宽度。
- 所有剧情选项的原始 `small` 提示默认 `display: none`，桌面与手机点击前都不显示；点击后只由浮动元素展示对应 `hint`，不再只隐藏选中项。

### `src/pages/DogGame.compat.css`

- 通过 `npm run compat:css` 从正式样式生成，没有手写第二份兼容规则。

## 真实页面验证

最终验收使用 `npm run build` 产生的正式构建，经独立预览和全新无头 Chrome 测试目录执行。没有读取、清空或覆盖真实玩家存档。

| 场景 | 操作与结果 |
|---|---|
| 桌面完整版，1280×900 | 选择“先回头找妈妈”，提示准确显示“亮亮的明天再看，奶味今天就要”；有实际上浮动画，无弹窗 |
| 手机完整版，390×844 | 同一选项贴按钮显示；提示结束后自动进入一次结果 |
| 快速重复点击 | 连续点击其他选项／原选项，历史只增加一段；属性仍走原 `applyStatDelta`，未绕过递减收益 |
| 提示期间切到成长册 | 取消旧计时器，不补写选择历史；回到生活可正常重新选择 |
| 提示期间刷新 | 回到选择前，不重复提示、不重复结算 |
| 活动入口 | `mentor-reunion:play` 显示“这次可以一起玩个够”；先进入拔河，不提前增加历史或偏好 |
| 活动跳过 | 仍只增加一段原历史，零新增偏好／共同纪念 |
| 减少动态效果 | 实测提示 `animation-name: none`，仍可自动完成一次原结算 |
| 手机 Demo | 选择第二个“往亮处爬”，只显示它自己的“挪半步，歇三秒，也是出门”；完整版存档未变 |

测试中还核对了定位父级、提示与按钮的位置关系、`pointer-events: none` 和无 `role="dialog"`。早期检查里的固定属性绝对值假设已撤回：现有 `applyStatDelta` 对 72 健康的原 `+5` 按递减规则实际增加 2，本任务没有改动该行为。

## 截图

- 桌面点击前：`docs/screenshots/interaction/choice-hint-hidden-desktop.png`
- 手机点击前：`docs/screenshots/interaction/choice-hint-hidden-mobile.png`
- 桌面完整版点击后：`docs/screenshots/interaction/choice-hint-float-desktop.png`
- 手机完整版点击后：`docs/screenshots/interaction/choice-hint-float-mobile.png`
- 手机 Demo 点击后：`docs/screenshots/interaction/choice-hint-float-demo-mobile.png`

三张均为正式构建真实操作截图，并已回读确认。

## 标准检查

- `npm run compat:css`：通过。
- `npm run check`：通过。
- `npm run lint`：通过。
- `npm run build`：完整版＋Demo 均通过，仅既存包体积提示。

## 范围

- 本批没有修改剧情、`hint` 原文、数值、历史、存档结构或活动规则。
- 没有新增插画，也没有修改素材组件。
- 并行音频、导航和像素视觉工作均保留；早期未使用导入阻塞已由对应负责人收尾，本批没有代改或回退。
- 临时测试脚本、独立浏览器目录、调试截图和本次预览服务已清理；没有提交、打包、上传或推送。

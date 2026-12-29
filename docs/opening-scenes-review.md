# 两幕插画开场评审

## 问题与当前节奏

原 `OpeningCard` 在命名后一次性展示新家、全部伙伴的名字、品种和性格说明，是开场唯一需要滚动才能看完的页面。

先改为三幕后，根据验收反馈进一步收紧为两幕：“新家 → 陪伴”。“一起长大”不再占用开场节奏，而是移到 Demo 最后一段结果与两岁纪念页之间。

Demo 与完整版共用两幕开场，但不修改剧情池、年龄规则、第一段剧情或存档结构。

## 第一幕：新家

![第一幕新家](screenshots/opening-scenes/45-two-scene-home.png)

- 复用完整坐姿边牧和三种出生地场景。
- 只显示一个标题和一句环境文案。
- 城市、乡村、草原有不同短句；同窝留任时使用伙伴仍在身边的版本。

## 第二幕：陪伴

![第二幕伙伴](screenshots/opening-scenes/46-two-scene-family.png)

- 一位或两位伙伴在同一幅家庭场景中出场。
- 图下只保留名字与品种，不再展示整段性格说明。
- 支持布偶、银渐层、中华田园大白猫、比格、田园犬和另一只边牧。
- 独宠家庭改为眯眼微笑与爱心画面，标题为“这一份陪伴，先都给你”，不强行生成伙伴。
- 第二幕按钮直接为“一起开始成长”，点击进入原第一段剧情。

独宠与单伙伴排版继续保留在 `42-opening-only-pet.png`、`43-opening-one-companion.png`。

## 动画与操作

- 每幕切换使用轻微横向进入，文案延迟约 80ms 出现。
- 小狗从画面下方柔和进入，伙伴按顺序错开约 120ms。
- 玩家点击推进，不自动播放；第二幕可返回第一幕。
- 顶部进度固定为两段。
- `prefers-reduced-motion: reduce` 下关闭入场动画与进度过渡。
- 插画利用原先空档，393×852 与 375×667 视口均无需滚动。

## Demo 两岁告别画面

![两岁告别画面](screenshots/demo-keepsake/47-demo-farewell.png)

原第三幕“以后，一起慢慢长大”现位于 Demo 结局仪式的最后一步：

1. 最后一段结果先进入真实片段回望，不再立即看到告别或完整信息墙。
2. 第二步呈现这一世的性格答案，第三步才出现告别画面。
3. 告别页直接提供纪念图、完整版续玩和重新开始入口。
4. 完整版不使用 Demo 仪式，仍直接进入原结局页。详见 `docs/ending-ritual-review.md`。

## 验证

- 开场进度固定两幕，第二幕能直接进入“世界先有了光”。
- 两位伙伴、一位伙伴、独宠家庭、返回和减少动态效果检查通过。
- 六种伙伴品种通过 100 个确定性家庭种子检查。
- Demo 告别页往返、刷新恢复和最终进入结局通过。
- 完整版跳过 Demo 告别页，结局不增加额外流程。
- 原“命名 → 两幕导入 → 第一段剧情”链路保持可用。
- `npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。

## 实现位置

- `src/components/game/OpeningCard.tsx`：两幕状态、短文案、推进与返回。
- `src/components/game/OpeningCompanions.tsx`：猫狗伙伴插画。
- `src/components/game/DemoFarewellCard.tsx`：Demo 两岁告别画面。
- `src/pages/DogGame.tsx`：最后一段与告别页、结局页的衔接。
- `src/pages/DogGame.css`、`src/pages/DogGame.compat.css`：整屏插画、动画和矮屏适配。

旧三幕截图仅作过程留档，当前开场以 `45-two-scene-home.png` 和 `46-two-scene-family.png` 为准。本次尚未提交、推送或部署。

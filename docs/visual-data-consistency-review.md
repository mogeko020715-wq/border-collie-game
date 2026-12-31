# 视觉数据一致性修复验收

日期：2026-12-29  
对应任务：`docs/tasks/visual-data-consistency-priority.md`  
反馈：`agent-visual-2026-001`，继续保持 `triaged`，待总协调复验  
状态：视觉修复与本地真实页面验收完成；未提交、未发布

## 一、P0：完整家庭数据链

### 修复

- `CatApproachScene`、`CompanionActivityResult`、`CompanionPanel`、`companionInteractionResult` 和 `OpeningCard` 均改为读取 `householdCompanionsFor(game, true)`。
- 没有全局修改默认两宠展示上限，没有改家庭生成、伙伴 ID、活动路由或结算。
- 开场同住数量按真实展示数量显示一位／两位／三位／四位。
- 三位住客采用上方两位、下方居中一位；四位采用 2×2，不压缩成一排小头像。

### 真实页面结果

三狗一猫家庭：真实猫为 `cat-0-棉棉`，来源 `cat-slap`。

- `cat-approach-space`：活动画面、真实猫名、单组结果卡均出现；快速双击只一段历史、一条偏好、一条纪念。
- `cat-approach-high-place`：同样通过，真实伙伴 ID 不变。
- 伙伴资料有三个可选择伙伴，能选中棉棉；旧照片正反面都为棉棉，背面不再出现通用兜底句。
- 开始前跳过：一段原历史，零偏好、零纪念；中途刷新回到选择前，无新增。
- 两狗一猫回归通过，真实猫为 `cat-0-汤圆`。
- 三住客与四住客开场均显示全部形象，数量标题正确，无横向溢出。

实图：`52-cat-three-dogs-space.png`、`53-cat-three-dogs-result-mobile.png`、`54-cat-three-dogs-high-result.png`、`55-cat-three-dogs-result-desktop.png`、`56-cat-three-dogs-profile-photo.png`、`57-opening-three-companions.png`、`58-opening-four-companions.png`。

## 二、历史照片使用互动时刻

- `CompanionPlayScene` 新增可选 `age`，未传时保持原调用行为。
- `RelationshipPhoto` 明确传入 `interaction.age`，不修改当前游戏年龄或历史记录。

当前事件均为 72 月龄：

| 照片年龄 | 正面体型变换 | 背面 |
|---|---|---|
| 6 月龄 | puppy：`translate(24 22) scale(.86 .9)` | 6 月龄 |
| 24 月龄 | young：`translate(9 8) scale(.95 .96)` | 2 岁 |
| 60 月龄 | adult：`translate(0 0)` | 5 岁 |

实图：`59-new-home-puppy.png` 之外的 `60-history-photo-six-months.png`、`61-history-photo-six-months-back.png`、`62-history-photo-sixty-months.png`。

## 三、新家与历史起点年龄

- `KeepsakeIllustration` 新增可选 `stage`，默认 adult，既有纪念图不改变。
- 开场明确传 puppy；插画读屏标签改为不含错误固定年龄的“成长纪念插画”。
- `EndingMomentArt` 按 `moment.age` 选择 puppy／young／adult。

实测：新家为 puppy；Demo 起点 1 月龄为 puppy；两岁瞬间为 young。没有改出生、月龄推进或组牌。

## 四、Demo 真实收藏与性格

### 收藏

- `dog-ending.ts` 的展示 moment 增加可选 `keepsake`，仅传递已选历史 entry 的 `keepsake`，瞬间选择和排序逻辑未改。
- `EndingMomentArt` 复用 `KeepsakeArt`，不再自行维护乳牙／树枝两套内联图形。
- 使用本瞬间物品，不被存档其他物品覆盖；旧名称经 `normalizeKeepsakeId` 解析，未知 ID 只显示通用盒，不伪造真实物品。

矩阵覆盖当前 17 件回忆物定义（其中 4 件为另一负责人本批新增，不算本任务新增）：每一件都对应当前 entry，且同一局存在其他乳牙时仍显示本瞬间物品。鸭子、乳牙、树枝、多物品、旧名称、未知 ID 与空物品均通过。

### 性格

- `EndingMomentArt` 与 `DemoFarewellCard` 使用 `game.personalityTags[0]`。
- smart 实测显示“智多星”，告别页也保持智多星；careful 抽查通过；空标签保留通用“成长称号”，不新增标签。

实图：`63-demo-duck-moment.png`、`64-demo-smart-moment.png`、`65-demo-smart-farewell.png`、`66-demo-real-keepsake-desktop.png`。

## 五、双版本与规则回归

- 完整版 50 个完整流程：37—47 段，全部到六岁；覆盖 dog-tug／name-wait／cat-approach／owner-touch，存档往返通过。
- Demo 50 个完整流程：全部固定 20 段、两岁结束，没有进入同住活动，存档往返通过。
- 默认家庭展示上限未改；Demo 精选池、年龄、数值、结局步骤、活动 outcome 和存档结构均未修改。
- 四位住客减少动态效果模式无动画且全部可见。

## 六、素材库

现有猫道具页新增“照片月龄”6 月龄／2 岁／5 岁切换，可直接查看历史体型和背面月龄；预览不写存档，减少动态效果通过。

实图：`docs/screenshots/art-assets/history-photo-age-preview.png`。

当前素材导出共 97 张 SVG，包含另一负责人新增 4 件回忆物；本任务没有新增独立 SVG。目录与 manifest 均为 97，未发现无效 SVG。

## 七、构建与交接

最终 `npm run compat:css`、`npm run export:art`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过，仅有既存包体积提示。

本任务修改：

- `CatApproachScene.tsx`、`CompanionActivityResult.tsx`、`CompanionPanel.tsx`
- `CompanionPlayScene.tsx`、`RelationshipPhoto.tsx`
- `OpeningCard.tsx`、`KeepsakeIllustration.tsx`
- `EndingMomentArt.tsx`、`DemoFarewellCard.tsx`、`dog-ending.ts`
- `dog-companion-interactions.ts`（仅历史伙伴完整列表解析）
- `DogGame.css`、`DogGame.compat.css`
- `art-companion-props-preview.tsx`、素材导出与验收记录

未修改 `dog-activity-data.ts`、家庭生成、年龄解锁、事件结算或 Demo 规则。以上仅为本地修复证据，`d582196` 公网版本不能因此视为已修复；请总协调复验后再决定是否关闭反馈与发布。


## 八、总协调复验通过（2026-12-30）

结论：原五项问题、同根因的开场漏猫与住客数量错误均已通过复验。反馈 `agent-visual-2026-001` 可以独立关闭；本次仅确认本地修复，未提交或发布。

### 测试方式

- 当前生产构建由 `http://127.0.0.1:4173/` 与 `/demo.html` 提供。
- 使用独立本机 Chrome 资料目录和 `390×844` 视口，经真实“导入备份”进入测试存档，再点击开场、剧情选项、活动、结果和伙伴资料。
- 测试数据由真实 `createNewGame`、`makeChoice`、`completeActivity` 和 `continueStory` 生成；没有读取或清空玩家数据。临时脚本、测试存档与浏览器资料在复验后已清理。
- 正常模式先完成一轮，再以真实 `prefers-reduced-motion: reduce` 重跑并生成静态实图；浏览器脚本异常为 0。

### 逐项结果

- 三狗＋猫家庭的真实伙伴为 `cat-0-大白`。`cat-approach-space` 和 `cat-approach-high-place` 都有实际活动画面、真实猫名和一组结果反馈；每次均为一段历史、一条偏好、一条纪念。
- 快速双击完成没有重复结算；刷新仍是一段历史、一条偏好、一条纪念；开始前跳过为一段原历史、零偏好、零纪念。
- 伙伴资料可选择同一只大白，旧照片正反面均为真实猫名，不再出现通用兜底句。当前 72 月龄下，6／24／60 月龄照片分别为 puppy／young／adult，与背面年龄一致。
- 新家显示幼犬；四位住客实际显示四个形象与“家里还有四位毛茸茸的住客”，减少动态效果下四个形象均无入场动画。
- 当前 17 件回忆物经独立渲染逐一对应本瞬间 ID，旧名称和未知 ID 兜底也符合边界。
- 两份 Demo 存档均由真实 20 段流程生成并到两岁。鸭子路线显示当前历史瞬间的“第一只小黄鸭”；无收藏路线在性格瞬间和告别页均显示真实“智多星”，活动偏好与纪念为零。

### 最终实图

- `docs/screenshots/integration-visual-opening-puppy.png`
- `docs/screenshots/integration-visual-opening-four-companions.png`
- `docs/screenshots/integration-visual-cat-three-dogs-activity.png`
- `docs/screenshots/integration-visual-cat-three-dogs-result.png`
- `docs/screenshots/integration-visual-history-photo-six-months.png`
- `docs/screenshots/integration-visual-demo-real-duck.png`
- `docs/screenshots/integration-visual-demo-smart-farewell.png`

这些最终实图在减少动态效果模式下拍摄，避免把入场动画中间帧误当最终视觉。已逐张回读。

### 标准检查与边界

- `npm run check`：通过。
- `npm run lint`：初次被另一负责人进行中的 `art-keepsake-motions-preview.tsx` 导出阻断；负责人补齐导出后全量复跑通过，没有忽略错误。
- `npm run build`：完整版与 Demo 均通过，只有既存大包体积提示。
- 总协调未代改生产代码。原问题已消失，但 `d582196` 公网版本仍需下一次部署才能获得这些修复。

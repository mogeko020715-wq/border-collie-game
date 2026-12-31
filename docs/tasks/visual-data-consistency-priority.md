# 视觉数据一致性修复：优先级与验收任务包

来源：排版视觉在 `docs/coordination/HANDOFFS.md` 的“同类素材映射只读扫描”，登记反馈 `docs/coordination/feedback/agent-visual-2026-001.json`。

状态：**五项及同根因问题已通过总协调真实页面复验；反馈已关闭。本地修复未提交、未发布。**

负责人：排版视觉。总协调负责复验，不代改视觉或机制。若必须改变家庭生成、年龄解锁或存档契约，先退回框架机制确认，不在本任务中顺带扩大范围。

## 一、为什么先于新功能处理

这些问题不是素材数量不足，而是**真实家庭、真实历史和真实性格没有传到玩家看到的画面上**。空白活动会中断主线，错误的年龄、回忆物和性格则让玩家怀疑“我的选择是否真被记住”。因此应先恢复已有内容的一致性，再继续新视觉、新玩具或宣发扩展。

## 二、总协调独立复现

使用临时 React 服务端渲染脚本和 `createNewGame` 构造的独立测试数据，不读取、不写入玩家存档。脚本在 `node_modules/.cache` 临时编译，结果记录后已删除。

| 用例 | 实际结果 | 判定 |
|---|---|---|
| 三狗＋猫家庭，完整家庭列表与默认展示列表比较 | 机制完整列表有猫，默认展示列表无猫 | 数据源分叉已确认 |
| 上述家庭的 `CatApproachScene`、`CompanionActivityResult` | 两者渲染长度均为 `0` | P0，真实空白 |
| 上述家庭的伙伴资料与旧照片结果 | 资料不含真实猫名，结果退为“这段相处已经好好收起来了。” | 同一根因，不能只修活动场景 |
| 当前事件 72 月龄、互动发生于 6 月龄 | 照片正面使用成年体型，不是幼犬 | 已确认 |
| 刚出生进入新家 | `DogFigure` 使用默认成年体型 | 已确认 |
| Demo 收藏瞬间，真实收藏只有“第一只小黄鸭” | 画面不包含真实鸭子或对应名称，使用通用爪印 | 已确认 |
| Demo 性格瞬间，`personalityTags = ['smart']` | 不显示“智多星”，仍显示“成长称号” | 已确认 |

相关组件在 `d582196` 与当前工作区没有差异，因此**已发布提交也包含这些问题**。这里确认的是源码与本地独立渲染，不冒称已在公网逐条走完触发路径；修复前不把这些问题写成“线上已修复”。

## 三、P0：先恢复三狗＋猫家庭的完整猫路线

### 已定位根因

`src/game/dog-companions.ts:50` 的 `householdCompanionsFor(game)` 默认最多返回两只、狗优先；`includeAllSpecies = true` 才保留狗占满两个位置后的猫。机制已经在 `src/game/dog-activities.ts:11` 使用完整列表确定真实猫 ID，但多个视觉读取点仍使用默认列表。

### 必须一起修复的读取点

- `src/components/game/CatApproachScene.tsx:16`：找不到猫会返回 `null`。
- `src/components/game/CompanionActivityResult.tsx:16-21`：猫 ID 与活动伙伴对不上，结果卡返回 `null`。
- `src/components/game/CompanionPanel.tsx:27`：伙伴资料漏掉猫，玩家无法进入对应历史照片。
- `src/game/dog-companion-interactions.ts:96-107`：旧照片文字找不到真实猫，退成通用句。
- 同根因补充：`src/components/game/OpeningCard.tsx:22,34` 也会漏掉猫，而且三只以上住客仍写“两位”。需要按真实展示数量显示，不增加家庭数量或改随机规则。

### 实施边界

- 优先让需要完整家庭或按 ID 查历史伙伴的读取点使用 `householdCompanionsFor(game, true)`，或提供语义明确的完整列表／按 ID 查询方式。
- **不要直接全局改变 `householdCompanionsFor` 的默认上限来掩盖问题**，除非已审计所有调用方并另行确认影响。
- 保留现有家庭生成数量、真实伙伴 ID、活动路由、偏好、纪念和一次结算规则；不改 `dog-activities.ts` 的活动契约。
- `dog-companion-interactions.ts` 只处理历史伙伴解析，不能改动年龄解锁、`interactionAvailabilityFor` 或 `performCompanionInteraction` 的现有行为。
- 旧存档已有且合法的猫互动应重新显示真实伙伴和原结果；不存在或非法 ID 不伪造新伙伴。

### P0 完成定义

1. 三狗＋猫家庭可以进入 `cat-approach`，`cat-approach-space` 与 `cat-approach-high-place` 都有实际画面、真实猫名和一组结果反馈。
2. 伙伴资料能选中同一只猫，旧照片正面和背面使用同一只猫，不再出现通用兜底文字。
3. 开场能展示这只猫；同住数量文案不再把三位住客称为“两位”。
4. 两狗＋猫、普通猫家庭、同窝多狗与独宠路线不回归；快速双击、刷新、跳过不新增偏好或纪念。
5. 提交手机 `390×844` 和桌面实图，记录构建版本、入口及家庭输入；只渲染组件不等于真实页面通过。

## 四、P1：历史照片、结局与开场必须读取真实时刻

### 1. 历史照片按互动发生时的年龄绘制

- `src/components/game/CompanionPlayScene.tsx:23` 当前用 `currentEvent(game).age` 决定体型。
- `src/components/game/RelationshipPhoto.tsx:31` 应把 `interaction.age` 作为照片时刻传给场景。
- 可给场景增加可选的年龄／阶段参数，未传时保留现有调用行为；不得篡改当前游戏年龄或历史记录。
- 至少验证“当前 72 月龄／照片 6 月龄”和“当前 72 月龄／照片 60 月龄”，正面体型与背面年龄属于同一时刻。

### 2. Demo 收藏瞬间显示本瞬间的真实回忆物

- `src/components/game/EndingMomentArt.tsx:11-27` 当前只识别乳牙和树枝，并从整个 `game.keepsakes` 查找，其他物品会退成通用爪印。
- `src/game/dog-ending.ts:88-115` 选出的历史 entry 已有 `keepsake`，但返回的 moment 没有把它交给插画。应只补充展示所需的真实物品信息，保持现有瞬间顺序、历史和结局规则不变。
- 优先复用 `KeepsakeArt` 与现有回忆物映射，不为每件物品再写一套互相可能不一致的插画。
- 必须对应**本瞬间的 `entry.keepsake`**，不能因为存档别处有乳牙，就把鸭子的瞬间画成乳牙。
- 覆盖鸭子单独存在、乳牙、树枝、同一局多个回忆物、无收藏及旧存档；未知 ID 的防御性兜底不冒充真实物品。

### 3. Demo 性格瞬间使用真实性格

- `src/components/game/EndingMomentArt.tsx:38-40` 和 `src/components/game/DemoFarewellCard.tsx:21` 没有传 `personality`。
- 使用当前游戏已经形成的 `game.personalityTags[0]`；没有形成性格时允许通用画面，不能凭空发放标签。
- `src/components/game/DemoEndingExperience.tsx:91` 已传真实性格，可作为对照，不需要重写该步骤。
- `smart` 用例应显示 `PERSONALITY_META.smart.title` 对应的“智多星”画面，不再是“成长称号”；再抽查另一种真实标签和空标签。

### 4. 刚出生与历史起点使用对应年龄体型

- `src/components/game/DogFigure.tsx:19` 默认 `stage = 'adult'`；`src/components/game/KeepsakeIllustration.tsx:82` 未传阶段，导致 `OpeningCard` 刚出生就是成年狗。
- 给插画增加可选阶段或年龄参数，由开场明确传幼犬，不改变其他纪念图默认行为。
- 同根因需检查 `EndingMomentArt` 的“起点”：它也应使用 moment 的历史年龄，而不是默认成年。
- 验证新家、Demo 起点与两岁瞬间的年龄区别，不改出生、组牌或月龄推进。

## 五、共同非目标与冻结边界

- 不改 Demo 两岁、`7+4+9`、单局 20 段、固定精选池、独立存档键、数值或结局步骤；这里只修已有真实内容的显示。
- 不给 Demo 开放同住互动，不增加性格标签、玩具、家庭数量、活动 outcome 或新剧情。
- 不修改 `src/game/dog-activity-data.ts`、存档结构、事件 ID、选项结算和年龄解锁规则。
- 保留其他负责人尚未提交的剧情修正、道具素材、按钮行为和样式；开工前先读当前差异，不覆盖、格式化或回退整个共享文件。
- 不处理“导出 null／未知纪念物 ID”之外的新防御系统，也不把低优先级防御冒充当前必现问题。

## 六、交付与验收

1. 先交付 P0 的真实页面证据，再一起交付 P1；可以分批验收，但 P0 未通过时不进入下一次发布。
2. 对实际当前源码运行 `npm run check`、`npm run lint`、`npm run build`；页面改动保留手机与桌面实图，并同步应更新的素材库。
3. Demo 回归真实两岁流程，仍为 20 段；完整版回归猫狗混合家庭和既有四路线，确认没有重复结算。
4. 按统一交接格式报告完成、未完成、文件、验证、截图、冲突和下一步。
5. 总协调复验原问题确实消失后，才把任务标为完成。反馈 `agent-visual-2026-001` 独立保持 `triaged`，不得仅因代码写完自动关闭；提交与发布仍由用户决定。


## 七、总协调验收关闭（2026-12-30）

- 原五项问题和同根因的开场漏猫、住客数量错误均已通过当前生产构建的独立 Chrome 真实页面复验，不再有待退回项。
- 两种猫 outcome、一次结算、快速双击、刷新、跳过、真实伙伴资料与旧照片均通过；四位住客和幼犬新家通过。
- 当前 72 月龄下 6／24／60 月龄照片分别为幼犬／青年／成年。当前 17 件回忆物映射全部正确。
- 两份真实 20 段 Demo 流程分别验证真实鸭子与无收藏智多星路线，性格瞬间和告别页正确，Demo 无活动记录。
- 正常与真实减少动态效果模式均完成，最终七张实图已回读。`check`、全量 `lint`、双版本构建通过。
- 反馈 `agent-visual-2026-001` 已依据玩家路径独立标记 `done`。复验详情见 `docs/visual-data-consistency-review.md` 第八节。
- 本次只关闭本地修复反馈，**未提交、未发布；线上 `d582196` 仍不包含修复**。

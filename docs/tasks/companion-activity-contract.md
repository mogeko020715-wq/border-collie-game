# 同住主线互动活动契约 v1.1

状态：契约与机制回归已通过，等待剧情文本包和 `dog-tug` 视觉样板接入
职责分区：框架机制属性
实施边界：已实现活动结果白名单、成长弹性位、独立去重、来源与单次反馈、严格存档校验；尚未接入活动界面或进行真实活动刷新验收

## 一、目标与不变项

在现有故事页中，为四类家庭各提供一条保底互动，形成“真实选择 → 一次原结算 → 具体偏好／首次共同纪念 → 后续行为呼应”。

保持不变：

- 原 `makeChoice` 的事件、选项、属性、性格、历史与图鉴结算语义。
- 完整版年龄范围和固定主线；Demo 的两岁、`7+4+9`、20 段、文案、存档键与界面。
- 不新增 `GamePhase`、独立小游戏页面、失败、倒计时、评分、亲密度、额外属性或免费重玩。
- 不因互动额外发放聪明经验、技能经验、玩具或重复照片；独立技能企划继续按原审核流程处理。

## 二、活动与伙伴标识

```ts
type CompanionActivityId = 'dog-tug' | 'name-wait' | 'cat-approach' | 'owner-touch'
type CompanionPartnerId = string | 'owner'

interface CompanionActivityContext {
  activityId: CompanionActivityId
  activityOutcomeId: CompanionActivityOutcomeId
  partnerId: CompanionPartnerId
  sourceEventId: string
  sourceChoiceId: string
  age: number
}

interface CompanionActivityResult extends CompanionActivityContext {
  preferenceId: string
  newPreference: boolean
  memoryId?: string
}

interface CompanionPreference {
  partnerId: CompanionPartnerId
  preferenceId: string
  sourceEventId: string
  age: number
}

interface CompanionMemory {
  id: string
  partnerId: CompanionPartnerId
  activityId: CompanionActivityId
  sourceEventId: string
  age: number
  preferenceId: string
}

type LastCompanionActivity = CompanionActivityResult
```

- 狗猫伙伴 ID 必须来自 `householdCompanionsFor(game)`，与当前 `lifeId` 一致。
- 独宠主人固定使用保留 ID `owner`，不创建匿名猫狗伙伴。
- `preferenceId` 由剧情文本包按活动提供，框架只校验其合法性，不用文字生成 ID。
- 共同纪念只保留 `RelationshipPhoto` 所需的活动、伙伴、年龄、来源和偏好，不生成新玩具。

### 活动结果白名单

| 活动 | 允许的 `activityOutcomeId` / `preferenceId` |
|---|---|
| `dog-tug` | `dog-tug-share`、`dog-tug-turn`、`dog-tug-rest` |
| `name-wait` | `name-wait-patience`、`name-wait-self-occupation` |
| `cat-approach` | `cat-approach-space`、`cat-approach-high-place` |
| `owner-touch` | `owner-touch-chin`、`owner-touch-ear`、`owner-touch-back`、`owner-touch-stop` |

- 结果必须同时属于当前活动白名单，否则在原 `makeChoice` 前直接拒绝，不产生历史或偏好。
- 不同操作映射不同结果，不再由原选项直接发放同一个偏好。
- 猫留高处、前辈休息、主人停止抚摸都是有效结果，不设置失败。
- 结果对应的具体文字由剧情文本包补充，机制不生成文案。

## 三、选项映射与家庭路由

活动映射使用真实 `eventId + choice.id`，不使用显示文案匹配：

| 活动 | 来源选项 |
|---|---|
| `dog-tug` | `mentor-reunion:play` |
| `name-wait` | `multi-dog-name-turns:wait` |
| `cat-approach` | `cat-slap:learn` |
| `owner-touch` | `only-pet-bed-pleading:cuddle` 或 `belly` |

四类家庭只能有一条保底路线，按以下顺序判定：

1. `householdCats > 0`：有猫家庭及猫狗混合家庭使用 `cat-approach`。
2. 无猫、`!litterTogether && householdDogs > 1`：非平窝狗前辈使用 `dog-tug`。
3. 无猫、`litterTogether && householdDogs > 1`：同窝多狗使用 `name-wait`。
4. `householdDogs + householdCats === 1`：独宠使用 `owner-touch`。

路由优先级同时避免猫狗混合与非平窝前辈重复命中。普通多狗但非平窝前辈统一走前辈路线，不重复插入 `name-wait`。

## 四、保底组牌与段数守恒

### 非平窝前辈

- `mentor-reunion` 已由 `RELATIONSHIP_CORE_EVENTS` 固定包含，不额外占位、不再次插入。
- 只在该事件确实存在且家庭匹配时启用 `dog-tug`，不改变 `mentor-rhythm` 对真实前章选择的读取。

### 其他家庭

- 保底事件先从普通随机候选池排除，避免提前占用幼年前五个非保底随机位，再只放入第六个成长弹性位。
- 前五个非保底随机位的实际 ID、随机总数与总段数保持不变；第六个位置改为成长弹性位，不再声称所有年龄槽原样不变。
- 非平窝前辈已有固定 `mentor-reunion` 时不替换随机位，其他无保底家庭沿用原抽取规则。
- 弹性位事件若带 `followUpId`，整组处理原事件与后续章；替代补充只能选择不早于原事件且通用或同条件的剧情，防止间接改写前五个随机位，或留下孤立后续章。
- 保底事件进入 `drawn` 后从后续候选池排除，且如果已经出现在固定主线或已抽事件中，不再次插入。
- 互斥组、年龄排序、权重与 `seenEventIds` 继续沿用现有规则。

每次构建必须验证：保底 ID 恰好一次、`deck` 无重复、总段数与同一身份同一随机序列的未接入基线一致、年龄顺序正确。

## 五、活动本地状态与三条路径

```ts
interface ActiveCompanionActivity extends CompanionActivityContext {
  stepId: string
}
```

`activeActivity` 只存在于 `DogGame` 的 React 本地状态，不进入 `GameState`、手动存档或导入导出。

- 普通选项：继续直接执行 `makeChoice`，不进入活动。
- 映射选项：设置 `activeActivity`，正文区域切换为活动，底部提供操作和“就到这里”。
- 完成：调用一次纯结算接口，进入原结果页。
- 跳过：只调用原 `makeChoice`，不写偏好或里程碑，进入原结果页。
- 中途刷新：本地活动丢失并回到选择前，不调用 `makeChoice`，没有奖励或历史新增。
- 完成、跳过、重新开始、读取存档或切换事件时清除本地活动。

## 六、一次性原子结算

框架提供类似以下的纯接口，由页面只提交一次：

```ts
function completeActivity(
  game: GameState,
  sourceChoiceId: string,
  activityOutcomeId: CompanionActivityOutcomeId,
): GameState

function skipActivity(game: GameState, sourceChoiceId: string): GameState
```

处理顺序：

1. 校验当前事件、选项、活动映射和伙伴身份，防止重复提交或伪造上下文。
2. 调用原 `makeChoice(game, context.sourceChoiceId)`，取得包含原历史、属性、性格和图鉴结果的新状态。
3. `skip` 直接返回该状态。
4. `complete` 在该返回状态上追加首次偏好和首次共同纪念，并设置 `lastCompanionActivity`。
5. 页面只对最终状态调用一次 `commitGame`，同步保存游戏和图鉴，不拆成两次业务提交。

禁止先单独保存偏好再调用 `makeChoice`，以免刷新后出现“有偏好但没有原历史”的半完成状态。

## 七、偏好、纪念与重复互动

去重规则：

- 偏好唯一键：`partnerId + preferenceId`。
- 首次共同纪念唯一键：`partnerId + activityId + sourceEventId`。
- `lastCompanionActivity` 只记录本次新增的偏好或共同纪念；没有新增内容时保持 `undefined`，结果页不重复发奖励。
- `continueStory` 清理 `lastCompanionActivity`；结果页存档允许保留本次结果反馈，但它不是进行中的 `activeActivity`。
- 重复观看、重复完成或刷新结果页，不增加偏好、照片、里程碑、玩具或图鉴。

`GameState` 新增本世字段：

```ts
companionPreferences: CompanionPreference[]
companionMemories: CompanionMemory[]
lastCompanionActivity?: LastCompanionActivity
```

旧存档默认两个列表为空，`lastCompanionActivity` 为空。它们不自动进入跨周目收集，也不把旧 `companionInteractions` 升级为偏好。

## 八、存档解析与兼容

- 保持 `version: 3`，通过默认值兼容旧档，不重写既有历史。
- 活动 ID 只能是四个已知值；伙伴必须能由当前家庭重新派生，独宠只能是 `owner`。
- 来源事件必须存在于 `EDITION_EVENTS`，年龄为 0–72 的有限整数。
- 偏好 ID 必须与活动匹配；纪念 ID、来源事件和伙伴不能为空，解析后按唯一键去重。
- `lastCompanionActivity` 只接受当前事件对应的最近结果，损坏或不匹配时丢弃该瞬态字段，不拒绝整份旧存档。
- 旧 `companionInteractions` 继续归一化读取，但不参与新偏好或新里程碑计数。
- 手动槽位、导入导出、跨周目、旧键迁移和 Demo 隔离行为不变。

## 九、关系里程碑与后续呼应

关系阶段由不同有效经历派生，不按点击次数升级：

1. 第一次有效共同纪念。
2. 第一次形成真实偏好。
3. 后续事件实际尊重该偏好。
4. 后续事件继续引用早期偏好与共同经历。

每个活动至少指定一个现有后续事件，候选如下，最终文字和事件由剧情文本方确认：

| 活动 | 候选后续事件 | 机制验收点 |
|---|---|---|
| `dog-tug` | `mentor-rhythm` | 继续读取 `mentor-reunion` 的真实选择，体现轮流、分享或主动停下 |
| `name-wait` | `adult-guide-younger` | 使用等待、轮到的真实经验，而非技能或亲密称号 |
| `cat-approach` | `adult-home-rearranged` | 家庭布置变化时仍允许猫自己选距离或留在高处 |
| `owner-touch` | `adult-longtime-magic` 或 `adult-six-years` | 主人使用真实抚摸偏好并尊重停止 |

没有对应偏好时，后续事件保留原文；不能凭空生成偏好或共同纪念。

## 十、玩具与视觉数据边界

- 蓝色骨头、布偶等只能是前辈或家庭已有物件；没有来源时不得新增 `ToyRecord`。
- 活动完成不自动产生玩具、稀有度或收藏记录。
- 共同纪念只在第一次有效完成时进入结果页一次，之后可在伙伴资料中查看。
- 框架只提供活动、偏好和共同纪念数据，不直接修改 `CompanionPanel`、`RelationshipPhoto`、CSS 或剧情正文。

## 十一、契约验收矩阵

| 场景 | 必须证明 |
|---|---|
| 非平窝狗前辈 | 固定 `mentor-reunion` 唯一，不额外占段，可进入 `dog-tug` |
| 同窝多狗（无猫） | 保底 `multi-dog-name-turns` 唯一，总段数不变 |
| 猫伙伴 | 保底 `cat-slap` 唯一，猫路线不与其他路线重复 |
| 猫狗混合 | 只走猫保底路线 |
| 独宠 | 只走主人路线，`partnerId=owner`，不出现猫狗空位 |
| 普通选项 | 与当前 `makeChoice` 结果一致 |
| 完成 | 一条历史、一次属性结算、首次偏好／纪念各至多一条 |
| 跳过 | 一条历史、无偏好、无里程碑、无额外奖励 |
| 中途刷新 | 回到选择前，无偏好、纪念、历史或属性新增 |
| 重复互动 | 偏好、纪念、里程碑、玩具、图鉴均不重复 |
| 旧档与备份 | 默认空列表，解析去重，导入导出一致 |
| 后续呼应 | 有偏好才出现对应行为，无偏好保留原文 |
| Demo | 年龄、20 段、剧情、界面、存档键均不变 |

契约确认后，框架先完成上述机制测试，再通知视觉按同一数据契约接入。三方反馈仍按任务卡格式提交，证据不足保持待验收。


## 十二、v1.1 实施与机制验证记录

实现文件：

- `src/game/dog-activity-data.ts`：结果白名单、弹性组牌、独立去重、来源字段和严格归一化。
- `src/game/dog-activities.ts`：真实结果结算、伙伴与来源校验、偏好／纪念独立补齐、单次结果反馈。
- `src/game/dog-story.ts`：保底候选排除、字段默认值、存档校验与 Demo 隔离。

已验证：

- `dog-tug-share` 与 `dog-tug-turn` 产生不同偏好；非法结果与非法来源选项不调用原结算。
- 偏好和纪念在“都没有、只有偏好、只有纪念、两者都有”四种状态下均正确去重和补齐。
- 纪念包含 `sourceEventId`，`lastCompanionActivity` 包含来源选择、结果和新增状态，并在继续剧情时清理。
- 独宠、猫伙伴、同窝多狗各 100 次同种子对照：前五个非保底随机位 ID、总段数和连续剧情全部通过。
- 伪造伙伴、来源事件、结果和负年龄均被清理；有效活动存档、备份和旧档默认值通过。
- 完整版 500 次完整流程共 17,415 次选择，Demo 50 次共 1,000 次选择，均无错误。
- `npm run check`、`npm run lint`、`npm run build` 通过。

尚未完成：

- `activeActivity` 的真实页面启动、操作、跳过和刷新验收，需等待视觉样板接入。
- 快速双击时的同步提交锁需在视觉按钮处理器中接入；当前只验证了纯结算幂等，不能据此宣称按钮防重完成。
- 四个活动的完整文本包、中性原结果和 `ResultCard` 单次反馈展示。
- `dog-tug` 样板及另外三路线的手机／桌面实图和四方集成验收。

下一步：剧情文本按结果白名单交付完整文本包，视觉只先接 `dog-tug` 样板；不得据此宣称四路线已可玩或已发布。


## 十三、机制复核退回补修（2026-12-28）

针对总协调退回的四个边界用例，已完成：

- 纯函数阶段守卫：`completeActivity` 只在 `story` 阶段执行；结果页以相同或不同 outcome 再次调用都直接返回原状态，保留原 `lastCompanionActivity`，不追加偏好或纪念。
- 来源选项映射：未映射选项不再降级为普通选择；`completeActivity` 与 `skipActivity` 都拒绝非法来源，且 `activityForChoice` 统一由数据层提供。
- 跨字段一致性：来源事件、来源选项、活动、outcome 和伙伴种类必须一致。`cat-slap` 搭配 `dog-tug-share`、狗伙伴搭配猫活动等情况会被拒绝或清理。
- 兼容导出：`activityForChoice` 继续从 `dog-activities.ts` 导出，避免影响现有页面接入。

定向回归：

- 同 outcome 在结果页再次完成：返回原对象并保留反馈。
- 换另一个 outcome 再次完成：返回原对象，偏好和纪念仍各 1 条。
- 未映射 `mentor-reunion:greet`：拒绝且不写历史。
- `cat-slap` 搭配 `dog-tug-share`：偏好、纪念和单次反馈均被清理。
- 完整版 500 次完整流程共 17,415 次选择、Demo 50 次共 1,000 次选择无错误；`npm run check`、`lint`、`build` 通过。

当前状态为“退回补修回归通过，待总协调复核”。真实快速双击提交锁、活动页面与四路线视觉仍需后续单独验收，不在本次机制补修中宣称完成。

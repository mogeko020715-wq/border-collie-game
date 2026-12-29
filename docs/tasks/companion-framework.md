# 框架机制任务卡：同住主线互动

状态：机制退回补修回归通过，待总协调复核
执行顺序：复核退回用例后，再完成文本与 `dog-tug` 样板

## 先读

- `docs/tasks/companion-activity-contract.md`
- `docs/companion-activity-implementation-brief.md`
- `src/pages/DogGame.tsx`
- `src/game/dog-story.ts`
- `src/game/dog-second-scenes.ts`
- `src/game/dog-progress.ts`
- `src/game/dog-companion-interactions.ts`

开始前报告未提交改动与冲突，不覆盖其他负责人工作。

## 任务目标

为四类家庭提供保底主线互动，先提供活动契约，再完成组牌、活动启动／跳过／完成、偏好与共同纪念、存档兼容和去重。

## 先交接口草案

```ts
type CompanionActivityId = 'dog-tug' | 'name-wait' | 'cat-approach' | 'owner-touch'

interface CompanionActivityContext {
  activityId: CompanionActivityId
  partnerId: string
  sourceEventId: string
  sourceChoiceId: string
  age: number
}

interface CompanionActivityResult extends CompanionActivityContext {
  preferenceId: string
  memoryId?: string
}

interface CompanionPreference {
  partnerId: string
  preferenceId: string
  sourceEventId: string
  age: number
}

interface CompanionMemory {
  id: string
  partnerId: string
  activityId: CompanionActivityId
  age: number
  preferenceId: string
}
```

同时反馈：

- `activityForChoice(eventId, choiceId)` 的映射位置。
- `activeActivity` 在 `DogGame` 中的启动、完成、跳过流程。
- “首次偏好记录＋一次 `makeChoice`”如何保证同一提交。
- 新字段默认值、解析和旧存档兼容方式。
- 重复观看／重复互动不增加偏好和里程碑的机制。

## 实施范围

| 家庭 | 保底事件与选项 | 活动 |
|---|---|---|
| 非平窝狗前辈 | 固定 `mentor-reunion:play` | `dog-tug` |
| 同窝／多狗 | `multi-dog-name-turns:wait` | `name-wait` |
| 有猫伙伴 | `cat-slap:learn` | `cat-approach` |
| 独宠 | `only-pet-bed-pleading:cuddle` 或 `belly` | `owner-touch` |

- 非平窝狗前辈不额外占位；其他保底事件替换一个随机位，完整版总段数不变。
- 猫狗混合家庭首轮使用猫路线。
- 普通选项继续直接执行 `makeChoice`；映射选项先展开活动，完成或跳过都只结算一次。
- `activeActivity` 不持久化，中途刷新不发奖励。
- 偏好记录至少包含伙伴／主人 ID、偏好 ID、来源事件和年龄；共同纪念复用 `RelationshipPhoto` 所需信息。
- 偏好与共同纪念为本世数据，不自动跨周目，不伪造旧档记录。
- 关系里程碑由不同有效经历派生，不按点击次数升级。

## 文件边界

- 主导：组牌、活动映射、`DogGame` 活动状态、偏好／纪念、解析和机制回归。
- 不修改 `CompanionPanel`、`RelationshipPhoto`、CSS 或视觉组件。
- 不批量改写剧情正文；使用剧情负责人提供的偏好 ID 和文案位置。
- 与剧情文件重叠时先交补丁或接口，不并行覆盖同一函数。

## 返回反馈

```text
任务状态：可验收 / 部分完成 / 阻塞
接口定义与依赖：
已完成：
未完成：
修改文件：
四类家庭组牌证据（保底正确、总段数不变）：
完成／跳过／刷新／重复互动测试：
旧档迁移测试：
与其他 agent 的冲突：
需要视觉或剧情继续配合：
```

只有契约和机制验收明确后，才通知视觉按契约接入。

## v1.1 必修补丁

- `activityOutcomeId` 必须经过活动、来源选项和白名单校验；前端不能任意传偏好字符串。
- 跳过不写偏好或共同纪念；猫留在高处与主动靠近、抚摸接受与停止均可成为有效结果。
- 幼年前五个随机位保留，第六个改为成长弹性位；有成年保底时由保底占用，无保底时沿用原 13—24 月龄随机事件，总段数不变。
- 偏好和共同纪念分别去重，不能因已有偏好就跳过尚缺的纪念。
- `CompanionMemory` 增加 `sourceEventId`；`lastCompanionActivity` 只提示本次新增内容，继续剧情时清理。
- 严格校验伙伴、活动、偏好、来源事件和年龄；损坏瞬态字段可丢弃，不伪造旧档经历。
- 旧 `companionInteractions` 继续可读，不自动翻译成新偏好。
- 先向视觉交付 `dog-tug` 所需契约和测试结果，样板通过后再开放其他活动。

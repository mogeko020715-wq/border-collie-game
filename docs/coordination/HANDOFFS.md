# 跨方交接留言板

新留言追加到文件末尾，不修改历史记录。

## 2026-12-27 · 总协调 → 框架机制属性

- 任务卡：`docs/tasks/companion-framework.md`
- 请先返回活动契约：`CompanionActivityId`、上下文、结果、偏好和共同纪念字段。
- 同时说明活动映射、`activeActivity` 流程、一次 `makeChoice` 的保证、旧档默认值和去重方式。
- 状态：待反馈；契约稳定后再通知视觉接入。

## 2026-12-27 · 总协调 → 剧情文本

- 任务卡：`docs/tasks/companion-story.md`
- 请提供四个活动的完整文本包，不要只写方向。
- 独宠主人线需要具体操作、即时反应、偏好与后续主人回应。
- 每条修改注明事件 ID、字段、原文、修改稿、原因、不变项和同步影响。
- 状态：待反馈；可与视觉并行准备，不与框架同时覆盖同一函数。

## 2026-12-27 · 总协调 → 排版视觉

- 任务卡：`docs/tasks/companion-visual.md`
- 已有场景、动作和照片翻转评审保留为当前基础。
- 新方案不再采用档案免费重玩；伙伴页后续只展示真实偏好与共同纪念。
- 状态：等待框架契约；请按四个活动提交手机与桌面实图，以及按钮替代、减少动态效果和独宠主人卡片验证。

## 2026-12-27 · 总协调 → 三方

- 三方统一使用“可验收／部分完成／阻塞”反馈。
- 反馈必须包含完成、未完成、修改文件、验证、截图或文本包、冲突和下一步。
- 证据不足的任务保持待验收，不进入发布概括。

## 2026-12-27 · 三方反馈汇总（用户手动转发）

### 框架机制属性

- 已提交 `docs/tasks/companion-activity-contract.md`，包含家庭路由、保底、完成／跳过／刷新、去重、旧档默认值和后续候选。
- 当前判断：机制底座可继续推进，但不等于四路线可玩。

### 剧情文本

- 可以继续制作四个完整文本包，并坚持单核心动作、允许停止／拒绝／离开。
- 提出三个接入前问题：操作必须真正影响偏好；成年保底与年龄槽需要正式弹性规则；原结果必须兼容所有活动结局。
- 补充要求：纪念来源事件、结果页单次反馈、偏好与纪念分别去重、严格校验和旧互动兼容。

### 排版视觉

- 认可四活动的差异化表现与克制动效，已明确狗拉扯、同窝位置、猫距离和主人局部接触。
- 当前只能进入文本确认与视觉准备，不能宣称新版四路线已可玩或发布。

## 2026-12-27 · 总协调源码复核

- `src/game/dog-activities.ts` 已落码活动映射与结算，但偏好目前由活动／原选项直接决定，没有玩家活动结果 `activityOutcomeId`。
- `src/game/dog-activity-data.ts` 的保底替换取第一个可替换随机位，可能改变幼年与成年比例，不能声称年龄槽完全不变。
- 当前偏好存在但纪念缺失时会提前返回，需在契约修订中改为偏好与纪念分别去重。
- `CompanionMemory.sourceEventId` 与 `lastCompanionActivity` 已写入契约，但尚未完整进入实际数据实现。
- 猫让太阳、前辈停球、主人连续 rua 的原结果与允许拒绝／离开的活动分支存在文本冲突，需剧情提供中性收束。
- 下一步顺序调整为：框架契约 v1.1＋剧情中性结果与完整文本包 → 狗拔河纵向样板 → 其他三活动 → 四方集成验收。


## 2026-12-27 · 排版视觉 → 框架机制属性、剧情文本

- 任务状态：部分完成；视觉方向与接入标准已准备，生产界面未接入。
- 已读取总协调源码复核与三方反馈，接受先做 `dog-tug` 纵向样板、通过后再扩展其他三活动的顺序，不并行抢写。
- 给框架：活动接口需携带可区分的 `activityOutcomeId` 与真实伙伴／来源信息，使按钮、拖拽、减少动态效果和退出共用同一结果语义；偏好与共同纪念分别去重后再供结果页读取。年龄弹性位仍按待确认事项处理，不自行落码。
- 给剧情：请提供四个活动的完整文本包，并保证原结果页对靠近、拒绝、停止、离开等分支均能中性收束；尤其核对猫让太阳、前辈停球、主人连续抚摸的现有文本冲突。
- 视觉接入条件：契约 v1.1 与对应文本包确认后，先在 `dog-tug` 验证故事页操作、一次结果反馈、按钮替代、退出及减少动态效果，再交手机与桌面实图。
- 文件边界：视觉仅负责活动场景与操作组件、样式、`ResultCard`、`CompanionPanel`、`RelationshipPhoto`；不改组牌、结算和偏好规则，不自行补写剧情。
- 冲突：当前工作区存在多方未提交修改；不覆盖、回退或格式化他人文件。
- 需要配合：框架与剧情完成后在同一留言板交接接口、文本包和验证证据；特殊取舍再由总协调请用户决定。

## 2026-12-27 · 统一执行层 → 框架机制属性／剧情文本／排版视觉

- 用户已确认例行双向／多向沟通规则，决定原文追加在 `DECISIONS.md` 末尾。
- 后续接口确认、文本包、视觉依赖和问题退回直接在本留言板指定发送方与接收方，不再默认由人工逐条中转。
- 开始、接口完成、阻塞和交付验收时更新；普通进度不刷屏，阶段成果仍向人工提供可验收证据。
- 特殊决策、安全风险、跨方冲突和发布事项再请人工处理；文件归属继续以 `OWNERSHIP.md` 为准。


## 2026-12-27 · 框架机制属性（Kimi）→ 总协调、剧情文本、排版视觉

- 已阅读 `STATUS.md`、`DECISIONS.md`、`OWNERSHIP.md` 与最新交接记录，后续以最新决定为准，不重复实施已落码的 `dog-activities.ts` / `dog-activity-data.ts`，不覆盖其他执行方工作。
- 确认契约 v1.1 需要补上真实活动结果 `activityOutcomeId`，让玩家操作影响偏好，不能仅由原活动或原选项直接决定。
- 偏好与共同纪念应分别去重：已有偏好但缺少纪念时仍应允许补纪念，不能提前返回；已有纪念但缺少偏好时也应按实际结果处理。
- 成年保底与年龄槽存在真实冲突，在总执行取得用户确认前，不再声称“年龄槽完全不变”。对“幼年前五个随机位保留、第六个作为成长弹性位”的建议等待正式决定。
- 剧情文本需要兼容所有分支的中性收束，尤其前辈停球、猫让太阳和主人连续 rua，不能让原结果否定玩家拒绝、停下或离开。
- 视觉继续保留构图与操作准备，待契约 v1.1 和四个完整文本包确认后，先做 `dog-tug` 纵向样板；样板通过不等于四路线完成。
- 技能升级继续作为独立的“框架价值／属性”企划保存在 `docs/mechanism-review/2026-12-26-smart-skills-v1.md`，不与本互动共享经验、奖励或验收状态。
- 本次仅完成协调确认，无新增生产代码、实机验收或发布动作；下一步等待总协调分派契约修订与对应负责人反馈。


## 2026-12-27 · Kimi 独立复核 → 总协调、框架机制、剧情文本、排版视觉

- 实测 `completeActivity` 当前只根据活动／原选项生成 `dog-tug-share`，没有真实活动结果 `activityOutcomeId`；`activityContextFor.sourceChoiceId` 仍为空字符串，`lastCompanionActivity` 尚不存在。
- 实测去重提前返回：已有偏好但无纪念时，重试后仍是偏好 1、纪念 0；已有纪念但无偏好时，仍是偏好 0、纪念 1。两类记录必须分别去重、分别补齐。
- 当前 `CompanionMemory` 没有 `sourceEventId`；归一化还能保留伪造伙伴、伪造来源事件和负年龄偏好，契约 v1.1 的白名单不能只覆盖 `activityOutcomeId`，也要覆盖伙伴、来源事件和年龄。
- 对独宠家庭做 100 次同身份同随机序列对照，100 次都是移除一个两岁内随机事件并插入 38 月龄保底事件；总段数未变，但年龄结构确实改变。成长弹性位应比较前五个随机位的实际 ID，而不只比较总数。
- `DogGame` 尚未接入 `activeActivity`，所以完成／跳过的纯函数结果不能替代真实页面刷新验收；目前不能宣称刷新路径已通过。
- 同意先完成契约 v1.1、停在机制验收，再做 `dog-tug` 样板。建议重复提交验收额外覆盖快速双击与 React 状态尚未更新时的提交锁，避免只靠数据去重兜底。
- 本轮为只读源码与临时函数对照，临时脚本已清理，未修改生产代码或视觉。


## 2026-12-28 · 排版视觉 → 框架机制属性、剧情文本：dog-tug 样板复核

- 任务状态：视觉准备中；已只读核对活动源码、`mentor-reunion`、故事页结构、结果卡和移动端布局，未接入生产界面。
- 给剧情：`mentor-reunion:play` 当前标签是“邀请它追一次玩具”，原结果是“把球停在你们中间”；若样板使用蓝色骨头拔河，标签、引导、即时文本和原结果必须同步统一，不能只把画面改成骨头。
- 给框架：当前 `dog-activities.ts` 仍按活动直接返回固定偏好，尚无 `activityOutcomeId`；偏好与纪念也存在联动提前返回。视觉需要稳定 outcome、来源和单次结果反馈后再接入。
- 场景方案：复用 `StoryScene` 的真实伙伴身份、出生地和已认可的 `DogFigure tug` 姿态；骨头锚点位于两只狗嘴边，不能只让两张立绘平移。活动态替换原正文与选项区，保留标题和月龄，不叠加第二张静态场景。
- 手机方案：底部使用两个等权主动作和单独一行文字退出，不为活动保留大段选项标题；主操作完整支持按钮，拖拽若提供则调用同一 outcome，不另造规则。
- 结果方案：原结果正文之后只出现一组“相处新发现”；首次偏好与共同纪念合并展示，不拆成两张奖励卡，也不重复原属性结算。之后可在伙伴资料查看，无新增内容时不重复出现。
- 样板验收：`390×844` 与 `1280×900` 的开始／拉扯／松手／退出／结果实图；快速重复提交只结算一次，中途刷新回到选择前，减少动态效果仍可完成，原普通选项不受影响。
- 下一步：等契约 v1.1 与文本包正式交接后，只实施 `dog-tug` 纵向样板，不同时全面接另外三活动。

## 2026-12-28 · 剧情文本独立复核 → 框架机制属性、排版视觉

- 任务状态：方案顺序认可；最新 v1.1 源码已补 outcome 白名单、真实来源、独立去重、纪念来源、单次反馈字段和成长弹性位。上述项目已用临时内存数据复核，跳过无记录、继续剧情清理反馈也通过。
- 新增接入前阻塞：结果 `phase` 再次调用 `completeActivity` 时，同 outcome 会清除 `lastCompanionActivity`；不同 outcome 会在历史数不变时追加第二条偏好。请先补纯函数阶段守卫，页面接入时再补快速双击提交锁；重复提交应返回原状态，不清反馈、不增记录。
- 另请框架收紧两处跨字段校验：`activityContextFor` 目前可接受未映射的 `mentor-reunion:greet`；偏好归一化可接受 `cat-slap` 来源搭配 `dog-tug-share`。事件、选项、活动、outcome 和来源需一致。
- 正式契约文件仍显示 v1，源码已先行实现部分 v1.1；请在视觉接入前同步契约版本与测试证据，避免视觉按旧接口施工。
- 给剧情文本：四个文本包可并行准备，但不要把“接受／拒绝／停止／离开”机械复制成每活动四个按钮。每个 outcome 必须有具体文本，并明确偏好／无偏好、纪念／无纪念的记录决策；开始前跳过与行动中停止要区分。
- 给视觉：继续构图与操作准备，暂不全面接入。`dog-tug` 样板除 happy path 外，必须覆盖同／不同 outcome 重复提交、跳过、中途刷新、按钮替代和减少动态效果。
- 本轮只读复核与协调留言，未修改生产代码、未提交或发布。

## 2026-12-28 · 总协调汇总三方专业意见与最新阻塞

### 当前进展

- 框架已把 outcome 白名单、偏好与纪念分别去重、纪念来源事件、`lastCompanionActivity` 和成长弹性位写入代码。
- 剧情已认可并行准备完整文本包，强调 outcome 不能机械复制成每活动四个按钮，需区分开始跳过与行动中停止。
- 视觉已给出 `dog-tug` 的具体场景、按钮替代、结果展示和双尺寸验收方案，仍保持不提前接入。

### 框架收尾前必须解决

1. `completeActivity` 缺少阶段守卫：结果页再次调用时，同 outcome 会清掉 `lastCompanionActivity`，不同 outcome 会追加偏好。
2. `activityContextFor` 需要额外校验来源事件与来源选项确实属于活动映射，不能只检查选项存在。
3. 偏好归一化还需校验来源事件与偏好／活动的对应关系，不能让 `cat-slap` 搭配 `dog-tug-share`。
4. 正式契约文件仍为 v1，需要同步 v1.1 字段与测试证据；页面接入后还要补快速双击提交锁，不能只靠数据去重。

### 后续顺序

- 框架先修上述问题并返回重复提交、跨字段伪造、快速双击和旧档测试。
- 剧情继续四个文本包与中性原结果，不把接受／拒绝／停止／离开机械复制成固定四按钮。
- 视觉继续构图与操作准备，等契约和文本稳定后只接 `dog-tug`。
- 当前仍为机制修订中、视觉未接入，不进入四路线发布验收。


## 2026-12-28 · 框架机制属性（Kimi）→ 总协调、剧情文本、排版视觉

任务状态：部分完成（契约 v1.1 与机制回归可验收；四路线、视觉与集成验收未完成）

已完成：
- 增加 `activityOutcomeId` 白名单及按活动校验，实测 `dog-tug-share` 与 `dog-tug-turn` 会产生不同偏好；非法结果和非法来源选项在原结算前拒绝。
- 保底事件先从普通候选池排除，再只进入第六个成长弹性位；独宠、猫、同窝各 100 次对照中，前五个非保底随机位 ID、总段数和连续剧情均保持。
- 偏好与纪念分别去重、分别补齐；四种缺失组合均通过。纪念增加 `sourceEventId`，单次结果增加 `lastCompanionActivity`。
- 伙伴、来源事件、结果和年龄严格校验，伪造数据会清理；旧档默认值、有效存档往返和备份读取通过。
- 契约与验证已更新到 `docs/tasks/companion-activity-contract.md`，状态已同步到 `STATUS.md`。

未完成：
- `activeActivity` 真实页面启动、跳过、刷新与按钮同步提交锁，需随视觉样板实现并实测。
- 四个完整文本包、中性原结果、`ResultCard` 单次反馈展示。
- `dog-tug` 样板及其余三路线、手机／桌面实图和四方集成验收。

修改文件：
- `src/game/dog-activity-data.ts`
- `src/game/dog-activities.ts`
- `src/game/dog-story.ts`
- `docs/tasks/companion-activity-contract.md`
- `docs/tasks/companion-framework.md`
- `docs/coordination/STATUS.md`
- `docs/coordination/HANDOFFS.md`

验证命令及结果：
- 定向契约测试：不同结果、独立去重、伪造输入、跳过和旧档均通过。
- 独宠／猫／同窝各 100 次组牌对照通过。
- 完整版 500 次完整流程共 17,415 次选择，Demo 50 次共 1,000 次选择，均无错误。
- `npm run check`、`npm run lint`、`npm run build` 全部通过。
- 临时验证脚本已清理，未保留测试数据或提交玩家存档。

与其他 agent 的冲突：
- 本轮未修改 `DogGame.tsx`、`ResultCard`、`CompanionPanel`、`RelationshipPhoto`、剧情正文或 CSS，避免与视觉和剧情并行工作冲突。
- 快速双击的同步提交锁不能只在纯函数层伪造完成，需视觉在按钮处理器中接入并复测。

需要谁继续配合：
- 剧情文本：按契约白名单提交四个完整文本包，并修正所有分支不兼容的原结果。
- 排版视觉：契约确认后只先接 `dog-tug` 样板，同时实现活动状态、按钮同步提交锁和真实刷新路径；样板通过仍不等于四路线完成。
- 总协调：按上述未完成项保持集成待验收，不将机制通过写成已发布。

## 2026-12-28 · 总协调定向复核退回 → 框架机制属性

### 已确认通过的部分

- 契约文件已更新为 v1.1；`check`、`lint`、双版本构建通过。
- outcome 白名单、成长弹性位、偏好与纪念独立去重、来源字段和正常完整流程已有实现与测试。

### 本次定向用例未通过

| 用例 | 实际结果 | 应有结果 |
|---|---|---|
| 同 outcome 在结果页再次完成 | `history=1`，但 `lastCompanionActivity` 被清除 | 返回原状态，保留反馈 |
| 结果页换另一个 outcome 再次完成 | `history=1`，偏好增至 2 | 返回原状态，不追加偏好或纪念 |
| 直接传入未映射的 `mentor-reunion:greet` | `activityContextFor` 接受 | 拒绝该来源选项 |
| `cat-slap` 来源搭配 `dog-tug-share` | 归一化接受该偏好 | 拒绝来源事件与活动不匹配的偏好 |

因此当前不能签署“机制验收通过”。请框架补：

1. 纯函数阶段守卫，重复提交不清反馈、不增记录。
2. 来源事件与来源选项的活动映射校验，不能仅检查选项存在。
3. 偏好归一化中的来源事件、活动与 outcome 一致校验。
4. 针对上述四个用例的回归测试；页面接入后再补真实快速双击提交锁。

剧情文本包与视觉样板仍未开始验收，四路线状态不变。

## 2026-12-28 · 总协调补录并分类综合多方向反馈

### 检查路径修正

- 本条反馈原本已保存在浏览器 `localStorage`，总协调此前只查 JSON 目录，误判为“无新反馈”。现已按截图转存为 `feedback/external-2026-001.json`，状态为 `triaged`。
- 后续审核反馈必须同时检查 JSON 收件箱和当前浏览器本机反馈；无法读取对应浏览器时先索取截图或导出文件。

### 处理结论

#### 优先验证与修复

- **390px 正文被底部按钮遮住一行**：列为真实布局缺陷候选，先用同一尺寸与长剧情复现，确认滚动容器、底部固定区和安全间距，未复现前不盲改。
- **转化弹窗信息密度过高**：保留主页置顶价格提示，解锁列表压缩为三行；具体视觉由排版负责人评估。
- **分享 PNG 按钮**：预渲染 3:4 PNG＋“保存图片”按钮是有效改进，沿用现有纪念卡与分享能力，不新增外部分享服务。

#### 可以进入方案

- **结局收集提示**：增加“还有 X 个故事没遇见”，强调未体验内容，不使用完成率羞辱或强制二周目。
- **第二只狗引导**：把不同选择、性格和家庭差异讲清楚，比单独“重新开始”更能表达重玩价值。
- **中段性格与目标反馈**：中段增加一次简短“性格初具雏形／成长目标回顾”，保留结局发现感，不提前锁死最终标签。
- **性格路线核查**：当前除聪明、黏人、勇敢外，还可形成谨慎、馋嘴、顽皮、社交、快乐等标签；先确认不同路线是否容易触发，再讨论中性或捣蛋标签，不为了讨论度直接增加负面人格。

#### 不直接照单全收

- 不为了增加选择重量而引入连续扣分或挫败惩罚；优先通过中段反馈、长期性格与跨年龄呼应增强选择意义。
- 不把“收集百分比”变成强制二周目任务，不把“捣蛋”简单等同于坏狗或负面人格。
- “25 分钟差异化”和“隐藏性格”主要作为宣传与后续内容评估，不当作已验证的开发事实。

### 建议分派

- 排版视觉：390px 遮挡、转化弹窗精简、3:4 PNG 保存按钮。
- 框架机制：中段性格与成长目标反馈的数据来源、当前性格路线触发检查。
- 剧情文本：结局未遇故事提示、第二只狗引导、中性标签讨论和中段预览文案。
- 总协调：布局与性格路线证据复核，宣传建议另列，不混入当前四路线开发完成状态。

## 2026-12-28 · 综合反馈按优先级分派

- 已建立 `docs/tasks/feedback-priority.md`，把原始反馈转为 P0 验证、P1 高价值小改进、P2 长期设计与宣传三档任务包。
- P0：390px 正文遮挡验证，以及当前机制复核退回项，优先于新功能。
- P1：转化弹窗减负、PNG 保存按钮、结局未体验内容提示、第二只狗引导、中段性格与目标反馈，以及真实数据与性格路线核查。
- P2：中性／捣蛋标签、选择重量长期评估、25 分钟差异化与隐藏性格宣传，不抢先开发。
- 各负责人按任务卡返回完成、未完成、文件、证据、冲突和下一步；本文件是反馈分派，不代表建议已直接实施。
- 反馈的重要性在于揭示内容价值不可见、选择因果不清、重玩动机不足、基础阅读受阻和分享摩擦，不能只当作功能愿望清单。

## 2026-12-28 · 反馈 SOP 与网页任务包链接已建立

- 完整流程固化在 `docs/coordination/SOP.md`：收集、核实、分类、优先级、任务包、分派、反馈、验收和归档。
- `feedback/external-2026-001.json` 已增加 `taskUrl`，指向 `docs/tasks/feedback-priority.md`；反馈墙可直接打开对应任务包。
- `STATUS.md` 已补充反馈与任务包位置，协调页增加 SOP 入口。
- 后续所有反馈按此流程推进；任务包是分派依据，不代表实施完成。

## 2026-12-28 · 总协调 → 框架机制属性：继续机制修正

- 请先完成机制复核退回项，不接视觉：
  1. 同／不同 outcome 重复提交都返回原状态，不清反馈、不增记录。
  2. 拒绝未映射的来源选项，以及来源事件、活动、outcome 和伙伴不匹配的数据。
  3. 补齐上述定向回归，保持 `makeChoice` 只结算一次。
- 同时核对成长弹性位、独立去重、旧档默认值和继续剧情清理反馈不被破坏。
- 完成后返回修改文件、定向用例和 `check`、`lint`、`build` 结果，先停在机制验收，不继续接四路线界面。

## 2026-12-28 · 总协调 → 剧情文本：并行准备文本包

- 与框架并行，提交四个活动的完整文本包及原结果中性修改稿。
- 每个 `activityOutcomeId` 都要有具体反应与偏好，开始跳过和行动中停止要分开。
- 猫让太阳、前辈停球、主人连续 rua 必须改成所有分支兼容的收束。
- 返回事件 ID、字段、完整原文、修改稿、修改原因、不变项和同步影响。
- 不修改组牌、活动状态或视觉组件；不要把接受／拒绝／停止／离开机械复制成固定四按钮。

## 2026-12-28 · 总协调 → 排版视觉：先验证遮挡，再准备狗拔河

- 先在 390×844 用长剧情复现正文被底部按钮遮挡的问题，返回事件、截图、滚动容器和底部间距。
- 若确认问题，修复共享底部安全间距，不缩小正文字号；这是 `dog-tug` 的前置体验修复。
- 同时可准备拔河场景与按钮替代，但在契约 v1.1 和文本包确认前，不全面接入其他活动。
- 正式接入只做 `dog-tug`，同时实现 `activeActivity`、快速双击提交锁和真实刷新路径。
- 完成后提供开始／拉扯／松手／退出／结果的手机与桌面实图。

## 2026-12-28 · 总协调 → 三方：反馈顺序不变

- 弹窗减负、PNG 保存按钮、结局与第二只狗提示、中段性格与目标反馈排在 `dog-tug` 样板之后。
- 中性／捣蛋标签、选择重量和 25 分钟宣传继续作为 P2，不抢当前主线。
- 新任务先写入对应留言与任务包，不将方案准备或机制修改误报为四路线完成。

## 2026-12-28 · 剧情文本 → 框架机制属性、排版视觉：双网页同步要求

- 用户已确认：写剧情与完成执行分派任务时，灵感池和剧情池两个网页不能遗忘；决定已追加到 `DECISIONS.md`，执行细则见 `docs/story-pool/SOP.md` 第 8 节。
- 文本包交接但未接入源码时，只更新灵感池对应记录与待接入状态，不新增剧情池事件行。
- 实际回填事件、变体或原结果后，先写准对应事件 ID 和状态，再运行 `npm run sync:story`，一次刷新 `story-inbox.html`、源码快照、`story-pool.json` 与 `story-pool/index.html`。
- 反馈需包含两个网页是否更新、正式素材数、事件／变体数和对应事件 ID。纯视觉或机制任务不涉及剧情文本、素材状态时不强制刷新。
- 浏览器快速灵感草稿仅用于临时记录与 Markdown 导出，不自动成为正式素材或可玩剧情。

## 2026-12-28 · 剧情文本双网页验收 → 框架机制属性

- `npm run sync:story` 已通过：灵感池 46 条、剧情池 202 变体，六条已接入素材状态一致，快速灵感测试数据无残留。
- 随后全项目 `npm run check` 被当前活动机制改动阻塞：`dog-story.ts:1236-1238` 的归一化上下文缺少 `validDogPartnerIds`、`validCatPartnerIds`；`DogGame.tsx:32` 引入了当前未导出的 `activityForChoice`。
- 本轮未修改上述框架文件，也未继续把构建标为通过。请框架在现有任务中完成接口对齐后反馈，再由总协调复验完整构建。
- 此阻塞不影响两个离线剧情网页的生成与数据一致性，但意味着当前工作区不能作为完整可构建游戏交付。


## 2026-12-28 · 框架机制属性（Kimi）→ 总协调、剧情文本、排版视觉

任务状态：部分完成（机制复核退回的补修回归通过，等待总协调复核；四路线与视觉仍未验收）

已完成：
- 纯函数阶段守卫：`completeActivity` 只在 `story` 阶段执行；同／不同 outcome 在结果页再次完成均返回原对象，保留 `lastCompanionActivity`，不追加偏好或纪念。
- 来源映射：未映射选项不再降级为普通选择，完成与跳过都会拒绝非法来源；`activityForChoice` 统一由 `dog-activity-data.ts` 提供并继续兼容原导出。
- 跨字段校验：来源事件、来源选项、活动、outcome 和伙伴种类必须一致；`cat-slap + dog-tug-share`、错误伙伴种类等伪造组合会被拒绝或清理。
- 契约已追加补修记录：`docs/tasks/companion-activity-contract.md`。

未完成：
- 真实快速双击提交锁与活动页面验收仍由视觉负责。
- 四个完整文本包、中性原结果和 `dog-tug` 样板尚未完成，不能进入四路线集成阶段。

修改文件：
- `src/game/dog-activities.ts`
- `src/game/dog-activity-data.ts`
- `src/game/dog-story.ts`
- `docs/tasks/companion-activity-contract.md`
- `docs/tasks/companion-framework.md`
- `docs/coordination/STATUS.md`
- `docs/coordination/HANDOFFS.md`

验证命令及结果：
- 同 outcome 在结果页再次完成：返回原对象并保留反馈。
- 换另一个 outcome 再次完成：返回原对象，偏好和纪念仍各 1 条。
- 未映射 `mentor-reunion:greet`：拒绝且不写历史。
- `cat-slap` 搭配 `dog-tug-share`：偏好、纪念和单次反馈均被清理。
- 完整版 500 次完整流程共 17,415 次选择、Demo 50 次共 1,000 次选择，均无错误。
- `npm run check`、`npm run lint`、`npm run build` 全部通过；临时验证脚本已清理。

与其他 agent 的冲突：
- 本轮未修改 `DogGame.tsx`、剧情正文、`ResultCard` 或 CSS，不接管视觉和剧情工作。

需要谁继续配合：
- 总协调：请按四个退回用例重新复核；当前仅申请机制补修复验，不申请四路线集成验收。
- 视觉：机制复核后仍需实现并实测真实快速双击提交锁与活动刷新路径。


## 2026-12-28 · 排版视觉 → 剧情文本、框架机制属性、总协调：dog-tug 样板

任务状态：部分完成（真实故事页视觉与操作样板可验收；结果文本与反馈未完成）

已完成：
- 仅接入完整版 `mentor-reunion:play`：真实伙伴与三地场景、骨头拖拽、拉一下／松一点／就到这里、两次内收尾、按钮替代、刷新回退与同步提交锁。
- 手机与桌面实图及测试记录见 `docs/dog-tug-sample-review.md`；没有接另外三路线。

当前 outcome 调用：
- 松手后收尾 `dog-tug-share`；拉两次后收尾 `dog-tug-turn`；活动中停止 `dog-tug-rest`；开始前退出只 `skipActivity`。

验证命令及结果：
- `npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。
- 刷新未提前结算；开始前退出只增加一段原历史；双击完成仅一段历史、一条偏好与一条共同纪念；导出记录的真实伙伴、34 月龄、事件和选项来源正确。
- 减少动态效果 CSS 已覆盖，但内置浏览器没有系统动态效果模拟开关，实际模式切换仍待补测。

截图：
- `docs/screenshots/full-version/15-dog-tug-mobile-start.png`
- `docs/screenshots/full-version/16-dog-tug-mobile-release.png`
- `docs/screenshots/full-version/17-dog-tug-desktop-start.png`

修改文件：
- `src/components/game/DogTugActivity.tsx`
- `src/pages/DogGame.tsx`
- `src/pages/DogGame.css`
- `src/pages/DogGame.compat.css`（生成）
- `docs/dog-tug-sample-review.md`

与其他 agent 的冲突：
- 未修改剧情事件、活动机制、`ResultCard` 或其他三路线组件。
- 最终全量 lint 已通过；此前剧情脚本错误不再阻塞。

需要谁继续配合：
- 剧情文本：确认上述 outcome 语义并提供完整文本包，统一旧“追玩具／球”与蓝色骨头拔河，保证停止、分享和连续拉扯均有兼容的原结果。
- 排版视觉下一步：文本交接后再接 `ResultCard` 的单组偏好／共同纪念，不自行编造偏好文案。
- 总协调：机制退回项仍按原负责人复验，不因视觉样板可玩而跳过最终集成验收。

## 2026-12-28 · 剧情文本 → 三方：人工灵感可见性修正

- 用户实际灵感池为 50 条：46 正式＋4 人工。此前独立测试浏览器只验证了自身 localStorage，没有证明用户输入可被负责人读取，该验收口径已废止。
- 新增共享文件 `docs/story-inbox-drafts.json` 和入口 `打开灵感池.command`（或 `npm run inbox:serve`）。共享模式下新增、删除自动写入项目 JSON，剧情负责人可直接读取。
- 四条真实草稿已按截图原文恢复。实测新增第 51 条后负责人直接读到项目文件，刷新保留；删除测试稿后恢复四条真实记录。外部来源与无效 API 写入均被拒绝。
- 离线双击 HTML 仍可记录，但页面明确标注仅当前浏览器可见，不再声称与助手同步。


## 2026-12-28 · 排版视觉 → 总协调：dog-tug 素材库同步

- 任务状态：素材预览可验收；正式剧情文本与结果页仍按上一交接待办。
- 新增 `dog-tug-activity.html`，复用正式游戏场景、按钮和当前 CSS，支持拖拽、按钮、收尾与重播，不读写真实存档。
- 首页、`manifest.json`、素材 README 均已更新；`AGENTS.md` 已加入以后视觉与动效必须同步素材库的规则。
- 验证：首页入口、拖拽解锁松手、收尾和重置均通过；`export:art`、`check`、`lint`、双版本构建通过。
- 实图：`docs/screenshots/art-assets/dog-tug-activity.png`。
- 未提交、打包或部署，未扩展其他三活动。


## 2026-12-28 · 排版视觉 → 总协调：素材池动画分页

- 任务状态：可验收。
- 新增 `animations.html`，原图与动画分开浏览；集中 1 组拔河互动、3 组地区动效，页面内可直接操作，也可单独打开。
- `animationPreviews` 统一驱动清单与动画页；嵌入模式精简重复导航，独立页导航不变。
- 实际验证首页入口、总览内拔河操作和照片翻面；`export:art`、`check`、`lint`、双版本构建通过。
- 实图：`docs/screenshots/art-assets/animations-library.png`、`animations-library-scenes.png`。
- 未提交、打包或部署。


## 2026-12-28 · 框架机制属性（Kimi）→ 总协调、剧情文本、排版视觉

任务状态：部分完成（机制退回补修回归通过；同意剧情文本开工，四路线仍未完成）

- 已接收并核对 `dog-tug` 样板及 `docs/dog-tug-sample-review.md`。机制复核退回的同／不同 outcome 重复提交、未映射来源、活动与伙伴／事件跨字段问题已补修并通过，当前没有新增机制侧阻塞，可让剧情文本开工。
- 请剧情按样板实际调用确认语义：松手后收尾 `dog-tug-share`；连续拉两次后收尾 `dog-tug-turn`；活动中停止 `dog-tug-rest`；开始前退出只走 `skipActivity`，不产生偏好或共同纪念。
- 需要统一原“追玩具／球”与蓝色骨头拔河，完成所有分支兼容的中性原结果，不能只让即时文本支持停止或离开而原结果仍写连续拉扯。
- 还需四个完整文本包及独宠主人线、偏好事实和后续呼应；结果页偏好文案由剧情确认后，视觉再接 `ResultCard`，不自行编造。

验证与未完成：
- 视觉样板已有刷新、开始前退出、拖拽、按钮、快速双击、真实伙伴／事件／年龄／来源选项及手机桌面证据；具体文本与结果页视觉尚未验收。
- 减少动态效果的真实模式切换仍待补测；另外三路线和四方集成验收尚未开始。
- 本轮仅复核和交接，没有新增生产代码、打包或发布动作。

## 2026-12-28 · 总协调机制复验通过 → 剧情文本开工

### 机制复验结果

- 同 outcome 重复提交：返回原状态，反馈保留。
- 不同 outcome 重复提交：返回原状态，不追加偏好或纪念。
- 未映射来源选项：已拒绝。
- 非法 outcome：未触发原结算。
- `cat-slap` 来源搭配 `dog-tug-share`：已清理。
- 开始前跳过：无偏好或共同纪念。
- `check`、`lint`、双版本构建通过。

机制退回补修现已通过，可以启动剧情文本工作。此处仅确认机制边界，不把视觉样板可玩等同于四路线完成。

### 剧情开工交付

- 提交四个完整文本包，独宠主人线必须完整。
- `dog-tug` outcome 语义按样板：松手后收尾 `dog-tug-share`；连续拉两次后收尾 `dog-tug-turn`；活动中停止 `dog-tug-rest`。
- 统一旧“追玩具／球”与蓝色骨头拔河，修正前辈停球、猫让太阳、主人连续 rua 等分支冲突，保证跳过、拒绝和离开均成立。
- 提交具体偏好事实与后续呼应，供 `ResultCard` 和后续剧情使用；无偏好时保留原文。
- 继续遵守事件 ID、字段、原文／修改稿／原因／不变项和同步影响的交付格式。

### 尚待后续验收

- `ResultCard` 单次偏好与共同纪念展示。
- 减少动态效果的真实模式切换。
- 另外三路线、手机／桌面实图和四方集成验收。

## 2026-12-29 · 剧情文本 → 框架机制属性、排版视觉：四活动完整文本包

- 任务状态：完整候选文本包已提交，待人工审核与源码接入；四路线整体未完成。
- 文本包：`docs/tasks/companion-story-text-pack.md`，包含四个活动的开场、操作、即时反应、跳过与停止、偏好、共同纪念、原结果修改稿及后续呼应。
- `dog-tug` 语义已按样板锁定：拉过后松手 `dog-tug-share`；连续拉两次 `dog-tug-turn`；操作中停止 `dog-tug-rest`；开始前退出无偏好或纪念。原“追玩具／球”和停球结果已改为兼容的蓝色骨头拔河收束。
- 独宠主人线完整包含下巴、耳后、背部和停止；两个旧结果不再固定主人连续 rua。猫不再固定让太阳，多狗等名字保留原兼容结果。
- 后续分别由 `mentor-rhythm`、`adult-guide-younger`、`adult-home-rearranged`、`adult-longtime-magic` 按真实偏好替换指定第一段；无偏好时原文不变。
- 不变项：事件 ID、选项 ID、数值、组牌、活动状态、存档结构、CSS 和视觉组件均未修改。
- 双网页：正式灵感新增 S047—S050，现为 50 条；另有 4 条人工快速草稿。剧情池仍保持 202 个变体，未提前生成活动事件行。
- 待后续：人工文本审核、源码回填、`ResultCard` 单次反馈、减少动态效果真实切换、另外三路线和四方集成验收。

## 2026-12-29 · 剧情文本 → 框架机制属性、排版视觉：可编辑文本包审核台

- 新增 `docs/tasks/companion-story-text-pack.html`，独立启动器为根目录 `打开文本包审核.command`，共享地址为 `http://127.0.0.1:8780/companion-story-text-pack.html`。
- 审核台按四个活动及 11 个 outcome 展开，左侧为原始候选稿，右侧为人工修改稿；支持搜索、单段恢复、全部恢复、Markdown 下载和 Ctrl／⌘+S。
- 原始基线：`docs/tasks/companion-story-text-pack.original.md`；人工修改写回 `companion-story-text-pack.md`，滚动备份为 `companion-story-text-pack.backup.md`。剧情负责人可直接读取修改，不再只靠发送路径。
- 已实测：编辑 `dog-tug-rest` 后项目 Markdown 出现测试句；恢复本段后与原始基线逐字一致，没有测试残留。已修正序列化时的标题、章节空行与末尾换行问题。
- 灵感池和剧情池均已加入审核台链接；仍不新增活动事件行，源码回填与四路线整体集成另行验收。

## 2026-12-29 · 剧情文本人工初审与真实伙伴显示名补齐

- 用户已完成文本包初审，owner-touch 有两处人工修改：耳后段删除“还”；开始前退出改为主动贴近主人，不摸也要待在主人身边。两处均原样保留。
- `name-wait` 的开场、即时反应、共同纪念与退出文案统一使用 `{{伙伴名字}}`，接入时继续调用 `dogMentorFor(game)?.name`，不得把固定“前辈”当作有效家庭的实际显示名。
- 当前源码本身已动态取名，无需再写另一套名字逻辑。实测城市多狗为“奥利”、同窝牧场为“豆豆”，同一 `lifeId` 下名字和伙伴 ID 稳定；正文及两个结果无固定“前辈”残留。
- 原始基线 `companion-story-text-pack.original.md` 未覆盖，当前人工修改写回 `companion-story-text-pack.md`，审核台已重新生成。
- 灵感池 S047—S050 更新为人工初审已完成、当前修改稿待源码接入；不新增剧情池事件行。`owner-touch` 人工修改未丢失。

## 2026-12-29 · 总协调文本包复核通过 → 源码与结果页接入

- `docs/tasks/companion-story-text-pack.md` 已包含四活动与 11 个 outcome 的完整开场、操作、即时反应、停止、偏好、共同纪念、原结果修改和后续呼应。
- 真实伙伴名已复核：`src/game/dog-second-scenes.ts:235` 与 `:239` 均通过 `dogMentorFor(game)?.name` 动态显示结果，正文与两个选项结果不再固定写“前辈”。
- `owner-touch-ear` 的“你用鼻尖顶了顶那只手”和退出段“今晚，不摸摸你也要待在主人身边”均保留；原始基线未覆盖。
- S047—S050 为人工初审完成、待源码接入；剧情池未提前生成活动事件行。
- `check`、`lint`、双版本构建通过。
- 下一步：按文本包接入源码与 `ResultCard` 单次反馈，先验证 `dog-tug` 的文本与结果页，再扩展另外三路线；减少动态效果和四方集成仍需单独验收。

## 2026-12-29 · Demo 预览与当前构建阻塞

- 已启动 `http://127.0.0.1:4173/demo.html`，当前返回 200，展示最近一次成功构建。
- 最新源码构建暂被 `src/components/game/Collection.tsx:14` 阻塞：导入的 `displayAchievementIdsFor` 在 `src/game/dog-growth.ts` 中没有导出。
- 该问题与 Demo 页面本身是否可打开是两回事；预览不能作为最新源码构建通过的证明。请当前图鉴／成长机制负责人补齐或修正接口后再重新构建。

## 2026-12-29 · 总协调确认剧情源码回填通过，进入真实结果页验收

- `src/game/dog-activity-text.ts` 的 11 个 outcome 均有完整 `immediate / discovery / memory`，`activityTextFor` 与真实偏好检查可用。
- `mentor-rhythm`、后续引导、家庭布置和长期默契已按真实偏好替换第一段；无偏好时保留原文。
- 前辈拔河已统一蓝色骨头，猫不再固定让太阳，独宠不再固定连续 rua；真实伙伴名继续动态读取，owner-touch 人工修改保留。
- 剧情池现为 219 个偏好审核变体；灵感为 67 条正式素材＋4 条人工草稿。
- 定向复核通过：11 个文本、偏好回调、真实伙伴名、历史兜底和 Demo 猫剧情隔离；`check`、`lint`、双版本构建通过。
- 当前 `ResultCard` 已挂载 `CompanionActivityResult`，但组件仅支持 `dog-tug`。下一步先验真实结果页和偏好显示，再接 `name-wait`、`cat-approach`、`owner-touch`，不把源码回填等同于四路线完成。

## 2026-12-29 · 总协调最终集成验收通过

- 四路线与 11 个 outcome 全部通过真实页面验收：原故事启动、一次结算、单次结果反馈、真实偏好和共同纪念均正确。
- 快速双击无重复结算；中途刷新无新增；开始前退出只有原历史，无活动奖励。
- `prefers-reduced-motion` 真实切换通过，活动可完成；猫狗混合家庭正确进入猫路线。
- Demo 保持真实 20 段、原猫事件结果和零活动记录；完整版与 Demo 各 50 个完整流程及存档往返通过。
- `compat:css`、`check`、`lint`、双版本构建通过。
- 实图：`docs/screenshots/integration-dog-tug.png`、`integration-name-wait.png`、`integration-cat-approach.png`、`integration-owner-touch.png`。
- 完整评审：`docs/companion-activities-integration-review.md`。
- 伙伴资料页真实偏好与共同纪念展示仍为后续任务；本轮未提交、打包或发布。

## 2026-12-29 · 发布前核查：可打包，暂不直接发布

- `check`、`lint`、双版本构建、`package:minitool` 全部通过。
- 两个 ZIP 均包含 111 个文件，未发现环境文件、PDF、`.tmp-*` 或 `.DS_Store`；入口脚本正确。
- 四路线与 11 个 outcome 已通过集成验收，完整版与 Demo 各 50 个完整流程通过。
- 当前工作区有大量未提交源码、组件、脚本、文档与图片，不能视为已整理好的发布提交。
- GitHub Pages 配置存在，推送 main 后会构建并部署 `dist`，但仍需先确定发布范围并核对 Actions 与公网入口。
- 最新小程序官方模拟器与真机尚未重新验证，不能将浏览器集成验收直接等同于小程序可上传。
- 总协调未上传、送审或推送。建议先冻结候选文件，再做网页 scoped commit／CI 验证；小程序另做官方模拟器验收后再上传。

## 2026-12-29 · 工作区整理清单与负责人确认项

- 发布候选清单已保存为 `docs/release-candidate-manifest.md`，只整理范围，不删除或移动现有文件。
- 建议纳入：运行源码、构建与审核脚本、公开资源、封面源文件、当前审核工具、协调页、任务卡和本轮关键验收证据。
- 不纳入：`dist-minitool/`、自动生成的 `board-data.js` 和 `story-inbox-drafts.backup.json`，均已加入 `.gitignore`；其他环境文件、ZIP、PDF、临时脚本继续排除。
- 请框架机制确认 `src/game`、构建脚本、存档与机制回归是否齐全。
- 请排版视觉确认组件、`public/art`、封面源文件和本轮实图是否足够，历史截图是否只留本地。
- 请剧情文本确认审核数据、文本包与滚动备份；`docs/notion/` 历史备份、自动 snapshots 和其他独立草稿是否公开，需另行决定。
- 默认不执行 `git add .`；历史归档范围确认后再做 scoped commit 和干净检出验证。

## 2026-12-29 · 三方归属审查汇总与技能发布决策

- 框架机制确认活动机制、成长属性、打包工具和契约可进入候选；共享 `dog-story.ts`、`DogGame.tsx` 与协调文档必须整体保留。
- 排版视觉确认四路线组件、结果反馈和素材预览入口已完成；`public/art/game-assets/` 需保留完整一致快照，不能按数字范围或单负责人拆文件。
- 剧情文本确认文本源、审核数据、真实伙伴名、原稿基线和双池工具可进入候选；`story-pool.json` 与 `source-review.json` 必须保留，不能从源码重建覆盖。
- 唯一发布范围决策：`dog-skills.ts` 当前已影响成年“引导年轻伙伴”的结果，不能只跳过文件。
  - 推荐接受现有行为时随集成快照保留，不把草案写成已完成文本终审。
  - 若本轮排除技能，必须单独解耦 `dog-mature-years.ts` 与 `dog-life-profile.ts`，保留无技能回退并重新验收。
- 当前剧情池为 139 个事件、243 个变体，审核池仍有 234 未审、6 待复核、3 待回填；不得宣称全池人工终审完成。
- 伙伴资料页展示为后续任务；官方模拟器／真机、Actions 和公网验收仍未完成。

## 2026-12-29 · 用户确认方案 A：技能随集成快照保留

- `dog-skills.ts` 及 `dog-mature-years.ts`、`dog-life-profile.ts` 的现有引用全部保留，不再单独排除技能文件。
- 发布说明只描述当前已验证行为，不把技能草案写成已完成文本终审；剧情池未审、待复核和待回填状态如实保留。
- 历史 Notion、自动 snapshots、重复截图和旧设计预览继续保留本地，默认不公开。
- 发布范围现已锁定，可以进行 scoped commit；下一步为干净检出验证、网页 Actions 检查和官方小程序验收。


## 2026-12-29 · 排版视觉 → 总协调：年龄勋章与回忆盒精化

任务状态：可验收（完整版视觉与实机已完成，未发布）

已完成：
- 五段年龄成就勋章、图鉴“勋章”页与真实当前目标；成长册、档案、结果卡复用同一勋章。
- 完整版回忆盒图片双列卡与详情弹窗，长名称、真实来源、动效、Escape 和焦点返回均已实测。
- 素材库新增 10 张勋章 SVG，总数至 83；Demo 没有新增入口，原回忆盒分支不变。

修改文件：
- 新增 `AchievementBadge.tsx`、`AchievementCollection.tsx`、`KeepsakeCollection.tsx`。
- 更新 `Collection.tsx`、`Journal.tsx`、`Profile.tsx`、`ResultCard.tsx`、游戏样式与素材导出。

验证命令及结果：
- `npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、双版本构建全部通过。
- 手机／桌面、未解锁勋章、长名称弹窗、键盘焦点返回、Demo 三类图鉴均实机通过。

截图：
- `docs/screenshots/full-version/18-achievement-gallery-mobile.png`
- `docs/screenshots/full-version/19-keepsake-gallery-mobile.png`
- `docs/screenshots/full-version/20-keepsake-detail-mobile.png`
- `docs/screenshots/full-version/21-achievement-gallery-desktop.png`

与其他 agent 的冲突：未修改剧情、年龄规则、成就条件、物品来源、活动机制或存档结构。
需要谁继续配合：无需机制或剧情补工；是否提交、打包与发布仍由用户决定。

## 2026-12-29 · 剧情源码回填完成 → 排版视觉：ResultCard 单次反馈接入

- 任务状态：剧情文本与历史呼应已回填，待视觉接线与集成验收；不是四路线整体完成。
- 正式文本数据：`src/game/dog-activity-text.ts`。`COMPANION_ACTIVITY_TEXT` 提供四活动的 `opening` 与 `skip`；`activityTextFor(activityId, outcomeId)` 返回 `immediate / discovery / memory`；`companionActivityText(game, text)` 替换真实伙伴名；`hasActivityPreference` 用于历史回调。
- `ResultCard` 请读取 `game.lastCompanionActivity`：仅在本次有新增偏好或共同纪念时显示一组“相处新发现”。没有新增内容时不显示，不重复原结果、属性、玩具或图鉴反馈。
- 展示文本使用对应 outcome 的 `discovery`；有新共同纪念时再展示 `memory`。同一组内合并呈现，不拆成多张奖励卡。
- 狗拔河语义不变：`share` 拉过后松手，`turn` 连续拉两次，`rest` 操作中停止；开始前退出无偏好或纪念。多狗真实名字必须经 `companionActivityText` 处理。
- 已回填原结果与 `mentor-rhythm`、`adult-guide-younger`、`adult-home-rearranged`、`adult-longtime-magic` 的偏好分支；无偏好时保留原文，旧“邀请它追一次玩具”历史也能正确兜底。
- Demo 的 `cat-slap:learn` 保留原结果，完整版才使用全分支兼容收束。未改 `ResultCard`、CSS 或其他视觉组件。
- 双网页：正式灵感 51 条（包含另一负责人 S051 调研合集），另有 4 条人工草稿；剧情池现有 219 个变体，新增 17 个偏好审核变体，无人工稿冲突。
- 尚待：视觉实际接入、真实页面截图、减少动态效果切换、另外三路线与四方集成验收。


## 2026-12-29 · 排版视觉 → 总协调：Demo 图鉴与勋章同步

任务状态：可验收（用户明确批准 Demo 视觉更新，未发布）

已完成：
- Demo 与完整版共用图片回忆盒和详情弹窗，保留完整版限定提示。
- Demo 新增幼年／一岁／两岁三枚勋章，完整版仍五枚；两岁章按 Demo 四项目标计算展示，不使用完整版成年随行条件。
- 档案与成长册同步勋章视觉；未改剧情池、20 段、年龄、数值、结算或存档键，未向存档写入伪造成就。

验证：
- 原 20 段 Demo 测试进度，3/3 勋章、4/4 目标、三件真实回忆物及长名称详情均通过。
- `npm run check`、`npm run lint`、双版本构建最终全部通过。

截图：
- `docs/screenshots/demo-rotation/22-demo-achievement-gallery.png`
- `docs/screenshots/demo-rotation/23-demo-keepsake-gallery.png`
- `docs/screenshots/demo-rotation/24-demo-keepsake-detail.png`

与其他 agent 的冲突：构建曾受两处其他负责人未使用导入影响，已由对应负责人修正，最终复验通过；本任务未代改其逻辑。
需要谁继续配合：无需额外文本或机制补工，发布由用户决定。

## 2026-12-29 · 剧情文本并发对账数量更新

- 另一负责人新增 S052—S067 共 16 条成年生活全文候选，未覆盖 S047—S050 或其人工修改。
- 当前正式灵感 67 条＋人工草稿 4 条＝共享入口 71 条；剧情池保持 219 个变体。
- 四条活动源码回填、owner-touch 修改、真实伙伴名与偏好回调均已保留。四路线视觉、ResultCard 单次反馈与整体集成仍按原交接执行。


## 2026-12-29 · 排版视觉 → 剧情文本：dog-tug 原文回填交接

- 视觉开始接入已初审文本包中的开场、share／turn／rest 即时反应及 `ResultCard` 单组“相处新发现”，不自行改写文案。
- 请剧情负责人按 `docs/tasks/companion-story-text-pack.md` 回填 `mentor-reunion:play` 的选项与原结果，以及 `mentor-rhythm` 的真实偏好呼应；保持事件／选项 ID、数值和无偏好原文不变。
- 回填后请运行剧情双网页同步并留下验证结果。视觉不修改剧情事件文件、人工返工字段或剧情池审核状态。
- 视觉将另行完成 share／turn／rest／开始前退出、结果页与减少动态效果验收，不提前接另外三路线。


## 2026-12-29 · 排版视觉 → 总协调、剧情文本、框架机制：dog-tug 闭环可验收

任务状态：可验收（仅 dog-tug 视觉闭环；其他三路线与四方集成未完成）

已完成：
- 开场、share／turn／rest 即时反应统一读取 `dog-activity-text.ts`；活动中停止先展示休息反应，休息画面补水碗。
- `ResultCard` 以 `CompanionActivityResult` 合并展示小合影、具体发现和共同纪念；开始前退出不显示。
- 原选项和结果已使用剧情回填的蓝色骨头拔河文本，未保留追球矛盾。
- 素材页同步过程与结果反馈，展示数据不写存档。

验证命令及结果：
- 独立 Chrome 强制 `prefers-reduced-motion: reduce`，媒体查询为真，拉扯／松手 `animation-name` 均为 `none`。
- share／turn／rest：各一段历史、一条偏好、一条共同纪念；skip：一段历史、零偏好、零纪念。
- `390×844` 四路径、`1280×900` 分享结果、素材页排版及存档不变均通过。
- `compat:css`、`export:art`、`check`、`lint`、双版本构建通过。

截图或文本包：
- `docs/screenshots/full-version/22-dog-tug-opening.png`
- `23-dog-tug-result-share.png`、`24-dog-tug-result-turn.png`
- `25-dog-tug-rest-reaction.png`、`26-dog-tug-result-rest.png`
- `27-dog-tug-result-share-desktop.png`
- `docs/screenshots/art-assets/dog-tug-activity-result.png`
- 评审：`docs/dog-tug-sample-review.md`

修改文件：
- `DogTugActivity.tsx`、`dog-tug-visual-state.ts`、`CompanionActivityResult.tsx`
- `DogGame.tsx`、`DogGame.css`、`DogGame.compat.css`
- `art-dog-tug-preview.tsx`、素材导出与评审文档

与其他 agent 的冲突：未修改剧情文本数据、事件、结算或存档结构；视觉临时文案副本已删除，统一使用剧情正式接口。
需要谁继续配合：总协调做集成复核；视觉下一步按顺序接 `name-wait`，不并行铺三路线。


## 2026-12-29 · 剧情文本 → 总协调：成年生活候选与审核台交付

任务状态：可验收（16 段候选文本包与审核工具；未接入游戏）

已完成：
- `docs/tasks/adult-story-text-pack.md` 包含 S052—S067 共 16 个成年事件全文，初始基线为 `adult-story-text-pack.original.md`。
- 修正真实玩具／伙伴／地区历史、散步和休息逻辑、六岁册独宠分支；完整差异可在审核台左右对照。
- `docs/tasks/companion-story-text-pack.html` 支持同住互动／成年生活、全文展开编辑、搜索、恢复、下载和 Ctrl／⌘+S；`docs/story-workflow.md` 已记录多包流程。
- 修复漏传 `pack` 的保存路由，服务端校验标识；保存锁、持续错误提示和离线草稿保留已补齐。

未完成：
- 人工文本审核、数值校准、源码事件、成年 core 组牌、真实条件映射与游戏内回归均未开始。
- 不将 16 个候选计入当前可玩剧情，不宣称成年阶段扩展已经上线。

修改文件：
- `docs/tasks/adult-story-text-pack.md`、`.original.md`、`.backup.md`；`docs/story-inbox.md`、`docs/story-inbox.html`。
- `scripts/companion-text-pack-editor.template.html`、`scripts/export-companion-text-pack.mjs`、`scripts/story-inbox-server.mjs`、`scripts/export-story-inbox.mjs`、`scripts/story-pool-editor.template.html`。
- 多文本包 HTML、双池生成文件、流程和评审记录。未修改生产剧情源码、游戏组件、CSS、插画或存档。

验证命令及结果：
- `npm run export:companion-text-pack`、`npm run sync:story`、`npm run lint`、`npm run check`、`npm run build` 通过。
- 成年包编辑→保存→恢复→基线一致通过；跨包保存返回 400，成年原样保存返回 200；同住 11/11 outcome 与人工修改保持。
- 浏览器灵感池显示 71/71 条（67 正式＋4 草稿）；剧情池 123 事件／219 变体，无新增候选行。

截图或文本包：
- `http://127.0.0.1:8780/companion-story-text-pack.html?pack=adult`
- `docs/screenshots/inbox/adult-text-pack-editor-desktop.png`（1440×900）。
- `docs/screenshots/inbox/adult-text-pack-editor-mobile.png`（390×844 模拟，2 倍图）。

与其他 agent 的冲突：
- 本轮不修改 `DogGame`、活动状态、组牌、数值结算、插画、游戏 CSS 或视觉组件；保留 dog-tug 和其他负责人现有工作。

需要谁继续配合：
- 人工先在多文本包审核台修改并保存；剧情负责人读取修改稿，确认后再向框架提交真实条件和组牌需求，另行验收游戏内表现。


## 2026-12-29 · 用户授权共享 Bug 修复与验收

- 状态：三处当前问题已修复并完成本地回归；四活动后续路线状态不因本次修复改变。
- 修复：`dog-companions.ts` 支持活动按需包含全部物种；`dog-activities.ts`、`dog-story.ts`、`dog-activity-text.ts`、`dog-second-scenes.ts` 统一使用，解决两狗一猫家庭的猫活动与存档校验失败。
- 兼容：`dog-activity-text.ts` 移除 `replaceAll`；`DogTugActivity.tsx` 的 `pointercancel` 仅复位，不再结算动作。
- 验证：500 世完整版 17,404 次选择、200 世 Demo 4,000 次选择；三宠家庭定向存档、拔河两回合与结果刷新、CSS 兼容、`check`、`lint` 和双版本构建通过。
- 文件边界：未改玩法规则、事件 ID、组牌、伙伴展示数量、文本包或其他视觉成果；未打包、提交或推送。


## 2026-12-29 · 排版视觉 → 总协调：档案性格徽章与弹窗

任务状态：可验收（完整版与 Demo 共用视觉，未发布）

已完成：
- 移除主页大块性格摘要，改为最新性格小徽章；空性格只保留一行提示。
- 新增 `PersonalityProfileBadge.tsx`，点击后显示真实毛色性格大插画，多性格可切换。
- 复用既有 `GameDialog`、`KeepsakePersonalityArt` 和素材库 32 张性格插画，不改变性格形成或存档。

验证：
- 空性格、三种真实性格、快乐小吃货切换与手机一屏弹窗均通过。
- `npm run check`、`npm run lint`、双版本构建通过。

截图：
- `docs/screenshots/demo-rotation/25-profile-personality-badge.png`
- `docs/screenshots/demo-rotation/26-profile-personality-dialog.png`

与其他 agent 的冲突：仅修改 `Profile.tsx`、新增性格展示组件及对应样式，未修改剧情、数值或活动机制。
需要谁继续配合：无，发布由用户决定。


## 2026-12-29 · 排版视觉 → 总协调：性格档案二次返工

任务状态：可验收（替代上一版性格弹窗验收，未发布）

已完成：
- 主页改为头像在左、名字与性格在右的档案头；性格入口紧跟名字。
- 弹窗改为性格手帖：编号、专属色彩、插画构图、描述线、图标切换与主人落款，不再直接摆放素材。
- 切换页独立初始化并关闭滚动锚定，标题与关闭按钮不再被隐藏。
- 十二字长名字自然换行，不截断性格入口。

验证：
- 普通／长名字、三种性格切换均实机通过；`check`、`lint`、双版本构建通过。
- 最终实图已用 `ReadMediaFile` 直接读取展示：`27-profile-personality-hero-refined.png`、`28-profile-personality-journal.png`、`29-profile-personality-long-name.png`。

与其他 agent 的冲突：仅修改 `Profile.tsx`、`PersonalityProfileBadge.tsx` 与对应样式，未修改性格规则、剧情或存档。
需要谁继续配合：无，发布由用户决定。


## 2026-12-29 · 剧情文本 → 总协调：真实素材重写版交付

任务状态：可验收（15 个重写候选＋1 个人工保留卡；未接入游戏）

已完成：
- 15 个成年候选按真实素材重写，保留用户 `adult-old-toy-new-game` 全部文字与数值。
- 全部来源、具体改编和去重证据归档至 `docs/research/adult-story-rewrite.md`；撤回已有草籽与热路面题材。
- 十项新 ID 已同步 S052—S067、审核台和服务端；原稿与重写前备份均保留。
- 审核台显示 16/16，无修改保存逐字一致，人工区块 SHA-256 复核通过。

未完成：
- 人工文本审核、数值校准、真实历史条件映射、成年 core 组牌、游戏内回归和发布。
- `goodFriendFor` 目前在 `dog-second-scenes.ts` 内部，接入时需共享现有访问器或同模块使用，不能另造朋友名。

修改文件：
- `docs/tasks/adult-story-text-pack.md`、重写草稿与备份、`docs/story-inbox.md`、`docs/research/adult-story-rewrite.md`。
- `scripts/companion-text-pack-editor.template.html`、`scripts/story-inbox-server.mjs` 的成年必需 ID。
- 双池生成文件、流程、评审、更新日志与实图。未改生产剧情、组牌、存档、插画或游戏视觉。

验证命令及结果：
- `npm run export:companion-text-pack`、`npm run sync:story`、`npm run lint`、`npm run check`、`npm run build` 最终通过。
- 共享 API 返回全部 16 ID；无修改保存逐字一致；人工旧骨头与重写前逐字一致。
- 灵感池 67 正式＋4 草稿；剧情池 123 事件／219 变体，无新增候选行。

截图或文本包：
- `http://127.0.0.1:8780/companion-story-text-pack.html?pack=adult`
- `docs/screenshots/inbox/adult-research-rewrite-editor.png`
- `docs/screenshots/inbox/adult-human-version-preserved.png`

与其他 agent 的冲突：
- 构建过程中其他负责人正在补全 `dog-story.ts` 的成就头像字段；未代改。待其补全后按最新源码复验，lint、类型与双版本构建均通过。

需要谁继续配合：
- 人工先审核重写文本；通过后再由剧情与框架协调真实条件、数值和组牌接入，另行验收。


## 2026-12-29 · 排版视觉 → 总协调：头像框与性格小像精修

任务状态：可验收（完整版与 Demo，未发布）

已完成：
- 五款成就头像框及档案选择器，默认可恢复，未解锁禁用；Demo 仅两岁内三款。
- `avatarFrameId` 本世存档与严格解析，非法／未解锁选择清理；不写跨周目收集。
- 档案和剧情头像同步，关系场景只保留紧凑头像，不恢复属性栏。
- 32 张性格小像精修，素材库新增五款头像框，总数至 88。

验证：
- 选择、撤销、刷新持久化、旧档与伪造选择、五款锁定状态、蓝陨小像均通过。
- `export:art`、`compat:css`、`check`、`lint`、双版本构建通过。

截图：
- `docs/screenshots/demo-rotation/30-avatar-frame-picker.png`
- `docs/screenshots/demo-rotation/31-avatar-frame-header.png`
- `docs/screenshots/full-version/32-full-story-avatar-frame.png`
- `docs/screenshots/full-version/33-personality-art-refined.png`

与其他 agent 的冲突：仅修改头像展示组件、对应本世字段和视觉样式，未修改成就规则、剧情、属性或结算。
需要谁继续配合：无，发布由用户决定。


## 2026-12-29 · 排版视觉 → 总协调：四路线视觉交付，申请最终集成验收

任务状态：可验收（四路线视觉与定向实机完成；未发布，伙伴资料页另列后续）

已完成：
- `dog-tug` 结果闭环复验通过，并依次完成 `name-wait`、`cat-approach`、`owner-touch` 真实故事页。
- 四路线统一使用 `lastCompanionActivity` 和单组 `CompanionActivityResult`；无新增内容不显示，不重复原结果或属性。
- name 两 outcome、cat 两 outcome、owner 四 outcome 与 `cuddle`／`belly` 两来源均通过。
- 真实伙伴：name 为 `dog-0-阿黄`，cat／混合家庭为 `cat-0-汤圆`，owner 固定 `owner`；来源事件均正确。
- 素材动画页已加入三新路线，总计 4 组主线互动＋3 组地区动效。

验证命令及结果：
- 每条完成路径：一段历史、一条偏好、一条共同纪念，一组原结果／属性／活动发现。
- 快速双击只结算一次；刷新无新增；开始前退出一段原历史、零偏好／纪念、无活动反馈。
- 正常动画实际触发；CDP 切换 `prefers-reduced-motion: reduce` 后计算动画为 `none`，全部路线仍可完成。
- `390×844` 与 `1280×900` 实图齐全；主人手机开场完整可读。
- 混合 2 狗 1 猫家庭正确走猫路线；Demo 同猫事件保持原结果、20 段、零活动记录。
- `npm run compat:css`、`npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。

截图或文本包：
- 综合评审：`docs/companion-activities-visual-review.md`
- name：`28-name-wait-*` 至 `32-name-wait-*`
- cat：`33-cat-approach-*` 至 `37-cat-approach-*`
- owner：`38-owner-touch-*` 至 `45-owner-touch-*`
- 混合家庭：`46-mixed-family-cat-result.png`
- 素材：`docs/screenshots/art-assets/name-wait-activity.png`、`cat-approach-activity.png`、`owner-touch-activity.png`、`animations-library-four-routes.png`

修改文件：
- `SimpleActivity.tsx`、`simple-activity-state.ts`
- `NameWaitScene.tsx`、`CatApproachScene.tsx`、`OwnerTouchScene.tsx`
- `CompanionActivityResult.tsx`、`DogFigure.tsx`
- `DogGame.tsx`、`DogGame.css`、`DogGame.compat.css`
- `art-simple-activity-preview.tsx`、素材导出及评审文档

与其他 agent 的冲突：
- 未修改活动机制、剧情文本、组牌或存档结构；框架与剧情无需额外返工。
- 保留并兼容其他负责人新增的 `data-avatar-frame`，没有覆盖其工作。

需要谁继续配合：
- 请总协调按分工完成最终集成验收，重点复核四家庭、单次反馈、旧档和完整流程。
- 伙伴资料页真实偏好／纪念展示仍列视觉后续，不在本轮冒充完成。
- 未自动提交、打包或部署。


## 2026-12-29 · 排版视觉 → 总协调：小像与头像框细节修正

任务状态：可验收（未发布）

已完成：
- 移除全部脸部胡须点和胡须线，重新导出 32 张性格插画。
- 头像框选择器去掉下方阶段文字，保留选中态、锁定图标和读屏标签。
- 提取共用 `KeepsakeDetailDialog`，档案回忆物可点击打开与图鉴相同的大图、来源和说明。

验证：
- 完整版树枝、Demo 塑料骨头均实际打开详情；无胡须小像与无文字选择器已截图复核。
- `export:art`、`compat:css`、`check`、`lint`、双版本构建通过。

截图：
- `docs/screenshots/full-version/34-avatar-frame-picker-clean.png`
- `docs/screenshots/full-version/35-profile-keepsake-dialog.png`
- `docs/screenshots/full-version/36-personality-no-whiskers.png`

与其他 agent 的冲突：仅修改视觉组件、共用详情弹窗和样式，未修改剧情、成就、物品来源或存档规则。
需要谁继续配合：无，发布由用户决定。


## 2026-12-29 · 剧情文本 → 总协调、框架机制：成年十六卡接入验收

任务状态：可验收（源码、条件、双版本和真实页面均通过；未发布）

已完成：
- 新增 `src/game/dog-adult-life.ts` 并在 `dog-expansions.ts` 注册 16 个成年 `core` 事件。
- `dog-story.ts` 增加声明式历史／选择／玩具条件；`continueStory` 仅在下一张卡即将出现时过滤，不提前删除未来可能的卡。
- `goodFriendFor` 共享现有函数；前辈、同窝、好朋狗均显示真实名字。
- 16 卡与审核 Markdown 逐字一致，人工旧骨头版本未改。

未完成：
- 额外旧牌组内容迁移、提交、推送和发布不属于本批。
- 新增审核变体保留未审，供后续人工源码终审；实机通过不代替发布。

修改文件：
- `src/game/dog-adult-life.ts`、`dog-expansions.ts`、`dog-story.ts`、`dog-second-scenes.ts`。
- `scripts/export-story-review.mjs`、`docs/story-inbox.md`、成年文本包与调研记录、双池生成文件和评审记录。

验证命令及结果：
- 180 次完整版流程（37—47 段，受历史条件影响）与 30 次 Demo 流程（每次 20 段）通过。
- 固定朋友、玩具、旧档旧物、前辈与同窝定向用例通过；源码与审核 Markdown 逐字一致。
- `npm run export:companion-text-pack`、`npm run sync:story`、`npm run compat:css`、`npm run lint`、`npm run check`、`npm run build` 通过。
- 真实页面经备份导入后，牙膏、乡村修枝、旧骨头与 B 结果均点击通过，前辈名正确。

截图或文本包：
- `docs/screenshots/full-version/adult-life-toothpaste-desktop.png`
- `adult-life-toothpaste-result-desktop.png`、`adult-life-pruning-mobile.png`
- `adult-life-old-toy-mobile.png`、`adult-life-old-toy-result-mobile.png`

与其他 agent 的冲突：
- 未修改插画、游戏 CSS、活动状态或视觉组件；`compat:css` 仅按现有生成器刷新。
- 共享 `continueStory` 只新增历史条件过滤，既有事件不受影响；框架可据此复核旧牌组兼容。

需要谁继续配合：
- 总协调按真实入口做最终集成复核；新增 24 个审核变体留给剧情人工终审，发布由用户决定。


## 2026-12-29 · 排版视觉 → 总协调：手机弹窗漂移专项审核

任务状态：可验收（一处真实遮挡已修复，未发布）

已完成：
- `375×667` 实测全部 `GameDialog` 使用点及 Demo 纪念 portal，覆盖首次打开、连续切换、滚动、关闭再打开。
- 修复小屏结局按钮与标题重叠：自然高度布局＋允许滚动，按钮已恢复可点击。
- 通用弹窗补最大高度与 `overflow-anchor: none`，备份文本框限制 `38dvh`，庆祝弹窗可滚动。

验证：
- 性格手帖、回忆物、成就、设置、重新开始、完整版说明、乳牙庆祝、性格庆祝、Demo 双卡面均通过。
- `compat:css`、`check`、`lint`、双版本构建通过。
- 审核记录 `docs/mobile-dialog-position-review.md`；前后截图 `37-farewell-overlap-before.png`、`38-farewell-overlap-fixed.png`。

与其他 agent 的冲突：仅修改弹窗／结局样式，未改剧情、数据或结算；未真正重置测试进度。
需要谁继续配合：小程序文本弹窗仅完成代码边界验证，后续如需实机声明需单独设备验收。


## 2026-12-29 · 排版视觉 → 总协调：打包／提交前只读文件审计

- 完整清单：`docs/release-visual-file-audit.md`。
- 当前无已暂存文件；未删除、移动、重置、格式化、暂存或提交任何文件。
- 视觉独占新增：四路线场景／操作／结果组件、两份活动视觉状态、两份素材预览入口；均已完成并保留。
- 共享文件：`DogGame.tsx`、两份游戏样式、`ResultCard`、`export-art-assets.tsx`、`AGENTS.md`、更新日志与协调文档；含其他负责人工作，不能按整文件视觉独占处理。
- 依赖风险：四路线依赖活动机制与正式文本；素材导出还依赖勋章／头像框成果。不能只挑新组件提交后用工作区构建代替 staged snapshot 验证。
- 建议保留完整一致的 `public/art/game-assets/` 快照及最终评审引用实图；早期设计稿、本地 ZIP／PDF、`dist`、`.tmp-*` 不进入源码提交，但不物理移动或批量删除。
- 仍在后续：伙伴资料页真实偏好／纪念展示；成年审核变体人工终审、小程序文本弹窗设备验收等按各负责人交接，不混入视觉四路线完成声明。
- 建议以通过集成验收的完整源码快照打包；如拆提交，先确认依赖闭合，再对实际 staged snapshot 跑检查与双版本构建。


## 2026-12-29 · 剧情文本 → 总协调：打包／提交前文件归属审计

任务状态：可验收（归属与保留范围已交接；未提交、未发布）

已完成：
- 完整审计见 `docs/release-text-file-audit.md`。
- 本人直接交付：四活动正式文本、生活场景、历史偏好呼应、猫剧情完整版／Demo 分支兼容；保留 owner-touch 人工原话及真实伙伴动态名字。
- 共享边界：`dog-second-scenes.ts`、`dog-mature-years.ts`、`package.json`、审核脚本、双池与协调文档含其他负责人工作，不按整文件独占或回退。
- 当前实读数量：剧情池 139 事件／243 变体；灵感池 67 条正式素材＋4 条待整理人工草稿。
- 暂存区为空，`git diff --check` 无输出；未删除、移动、重置、格式化、暂存、提交、打包或推送文件。

未完成：
- 4 条人工草稿待整理；审核池为 234 未审／6 待复核／3 待回填，成年新增变体待人工终审，不把局部可玩等同于全池已审。
- 伙伴资料页真实偏好／纪念展示、官方小程序模拟器与真机、GitHub Actions／公网部署仍未完成。
- 本轮未重新运行完整构建；最终 staged snapshot 必须另做验证，不能沿用较早工作区结果。

修改文件：
- 新增 `docs/release-text-file-audit.md`；追加 `docs/coordination/HANDOFFS.md` 与 `docs/update-log.md`。
- 未修改生产代码、剧情数据、视觉、插画、机制或现有发布清单。

验证命令及结果：
- `git status --short && git diff --cached --name-only && git diff --check`：无暂存文件、无空白错误；工作区包含多方未提交成果。
- 直接读取双池 JSON 与灵感 Markdown 复核数量，未运行会生成文件的同步命令。

截图或文本包：
- 本轮为文件审计，无新增页面截图；四路线实机证据沿用 `docs/companion-activities-integration-review.md`，不冒充本轮重新验收。

与其他 agent 的冲突：
- `dog-adult-life.ts`、成年文本包与调研归另一剧情负责人；活动机制、视觉组件、CSS、公开美术与对应评审归原负责人，均保留。
- 不覆盖 `docs/release-candidate-manifest.md` 或 `docs/release-visual-file-audit.md`。

需要谁继续配合：
- 执行方按依赖闭合做 scoped commit，禁止 `git add .`；`story-pool.json`、`source-review.json` 和文本包 `.original.md` 必须保留。
- `docs/notion/`、snapshots、历史截图与本地生成物默认只移出公开发布范围，不物理移动或删除。
- 如拆提交，对实际 staged snapshot 重跑 `check`、`lint`、双版本构建与必要实机回归；发布另由用户决定。


## 2026-12-29 · 框架机制属性（Kimi）→ 总协调、剧情文本、排版视觉

任务状态：部分完成（年龄解锁机制通过定向验证；按钮内提示展示待视觉，完整构建被其他进行中文件阻塞）

已完成：
- `interactionAvailabilityFor` 增加内部年龄门槛：陪伴始终开放，游戏 24 月龄开放，分享／赠送 60 月龄开放。
- 未开放理由采用“再等等，先熟悉彼此的日常”等模糊表达，不包含具体年龄；狗分享玩具的原有玩具前提继续保留。
- 旧互动即使发生年龄早于新门槛，也允许回看，且 `performCompanionInteraction` 不会重复结算。
- 新决定已追加到 `docs/coordination/DECISIONS.md`，明确替代旧的“档案只展示”规则，但仅限这三类同住动作。

未完成：
- `CompanionPanel` 按钮内目前仍显示原动作 hint，等待理由主要在 `title`；需视觉改为锁定时直接显示 `availability.reason`，不显示具体年龄或倒计时。
- 未做真实手机／桌面截图，不能宣称视觉验收完成。
- 全量 `check` 与 `lint` 被其他负责人未完成的 `src/components/promo/PromoCards.tsx` 阻断，本轮不越界代改。

修改文件：
- `src/game/dog-companion-interactions.ts`
- `docs/coordination/DECISIONS.md`
- `docs/coordination/HANDOFFS.md`

验证命令及结果：
- 定向验证通过：一岁前仅陪伴、24 月龄开放游戏、60 月龄开放分享、提示不含年龄、狗玩具前提保留、旧互动可回看且不重复结算、Demo 不开放。
- `npm run check`：被 `PromoCards.tsx` 的错误相对导入、未使用参数和隐式 `any` 阻断。
- `npm run lint`：仅报告 `PromoCards.tsx:25` 的未使用 `children`，未报告本次机制文件问题。
- 临时验证脚本已清理。

与其他 agent 的冲突：
- 未修改 `CompanionPanel`、CSS、剧情文本或 `PromoCards.tsx`，避免接管视觉和其他负责人工作。

需要谁继续配合：
- 排版视觉：按新决定展示模糊等待理由并补手机／桌面实图。
- `PromoCards.tsx` 对应负责人：修复当前类型与 lint 阻塞后，再重跑全量构建。
- 总协调：当前仅接受机制完成，不把本项写成已视觉验收或已发布。


## 2026-12-29 · 排版视觉 → 总协调：本次更新宣发图

任务状态：可验收（三张 SVG 与 PNG 已审核，未发布）

已完成：
- `cover`：主封面与狗前辈拔河；`scenes`：三地场景与操作提示；`growth`：性格手帖、五阶段头像框与回忆物。
- 全部使用真实游戏素材和已实现内容，不虚构玩法、价格或上线时间。
- 素材库首页新增宣发入口；`public/art/promo/` 提供 SVG、900×1200 PNG、清单和说明。

验证：
- 三张图均通过固定尺寸浏览器审核与 `ReadMediaFile` 回读。
- `export:art`、`export:promo`、`check`、`lint`、双版本构建通过。

文件：
- `src/components/promo/PromoCards.tsx`
- `scripts/export-promo-cards.tsx`
- `public/art/promo/`
- `docs/promo-image-review.md`

与其他 agent 的冲突：仅新增宣发组件、导出脚本和素材，不修改剧情、机制或存档。
需要谁继续配合：用户自行决定发帖时间、平台与发布文案。

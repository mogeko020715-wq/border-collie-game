# 排版视觉任务卡：同住主线互动

状态：四路线视觉接入与定向实机验收完成，待总协调最终集成；伙伴资料页展示后续继续
执行顺序：四活动完成 → 总协调集成验收 → 伙伴资料与后续反馈任务

## 先读

- `docs/companion-activity-implementation-brief.md`
- `docs/tasks/companion-framework.md`
- `src/pages/DogGame.tsx`
- `src/components/game/StoryScene.tsx`
- `src/components/game/CompanionPanel.tsx`
- `src/components/game/RelationshipPhoto.tsx`
- `src/components/game/ResultCard.tsx`
- `src/pages/DogGame.css`

开始前报告未提交改动与冲突，不覆盖其他负责人工作。

## 任务目标

把 `dog-tug`、`name-wait`、`cat-approach`、`owner-touch` 嵌入现有故事页，完成操作、结果反馈和伙伴资料展示，不另做独立小游戏页面。

## 页面要求

- 保留故事标题、月龄、场景和阅读宽度；原正文区域切换为活动。
- 底部原选项区切换为活动操作与“就到这里”；完成后提供“看看它们的反应”。
- 主互动不弹窗；拖拽必须有按钮替代，减少动态效果模式也能完成。
- `dog-tug` 使用真实前辈和蓝色骨头，2～3 回合，前辈可赢、可让出、可停下。
- `cat-approach` 使用真实猫伙伴与窗台，允许靠近，也允许留在高处。
- `name-wait` 使用两块软垫和真实伙伴，表现等待与轮流。
- `owner-touch` 只出现主角、主人的手和被角，不新增主人外貌。
- `ResultCard` 只增加一条具体偏好／共同纪念，不重复原结果。
- `CompanionPanel` 移除点击领结果、回看／重玩和“相处记录 3/3”，改为真实偏好与 `RelationshipPhoto`。
- 独宠显示主人卡片与抚摸偏好，不显示猫狗空位。

## 文件边界

- 主导：活动场景、操作组件、CSS、`ResultCard`、`CompanionPanel`、`RelationshipPhoto`。
- 不修改组牌、活动结算、`makeChoice` 或偏好数据规则。
- `DogGame.tsx` 只通过机制提供的接口接入，避免与机制同时修改状态逻辑。
- 保留全局插画兼容，避免 `keepsake-dog` 等既有定位影响新场景。

## 返回反馈

```text
任务状态：可验收 / 部分完成 / 阻塞
已完成：
未完成：
修改文件：
四个活动开始／操作中／结果截图（390×844 与 1280×900）：
按钮替代／拖拽／减少动态效果／退出验证：
独宠主人卡片与偏好截图：
视觉兼容与无重复奖励自检：
与其他 agent 的冲突：
需要机制或剧情继续配合：
```

必须证明标题、互动区和底部按钮不遮挡、角色不重叠；不能只提供静态设计稿。

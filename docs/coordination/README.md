# 项目协调入口

这里只负责跨 agent 协作，不移动或替代现有方案、评审和任务卡。

## 可视化留言板与反馈墙

- 双击 `index.html` 可离线打开协调页，无需安装依赖；本地服务地址为 `http://127.0.0.1:8765/coordination/`；服务挂载整个 `docs`，确保 `../tasks/` 等任务包链接可访问。
- 三方编辑 `board-state.json` 更新任务，`HANDOFFS.md` 追加交接，`DECISIONS.md` 追加决定，`feedback/*.json` 提交反馈。
- `board-data.js` 由 `npm run coordination:build` 自动生成，不直接编辑。
- `npm run coordination:watch` 持续监听文件变化并重建；本地 HTTP 页面每 15 秒检查新版本并自动刷新，离线打开时手动刷新。
- 反馈支持外部测试、本人和 agent，类型包括缺陷、新玩法、体验与待讨论；字段和提交方式见 `feedback/README.md`。
- 本机表单保存在浏览器并可导出 JSON；外部远程提交需要另行配置后端，本页不宣称具备在线收集能力。
- 状态可选：`ready` 可开工、`waiting` 等待依赖、`blocked` 阻塞、`done` 已验收、`pending` 未开始。
- 任务默认优先显示当前工作，可切换“已验收／全部任务”或搜索任务与负责人；历史项目、长交接、长反馈和执行流程按需展开。顶部任务数量由当前 `board-state.json` 计算，发布记录单独展示，不计入任务数。
- 实图参考：`board-overview-desktop.png`（1280×900）与 `board-overview-mobile.png`（390×844）；数据源和编辑方式不因排版调整而改变。
- 文字记录仍以本目录 Markdown 与 JSON 为准；网页是同一状态的可视化入口，不用于发布游戏。

## 先看哪里

- `SOP.md`：完整的反馈收集、核实、分类、分派、反馈与验收流程。
- `STATUS.md`：当前任务状态、已有产出、等待关系与下一步。
- `HANDOFFS.md`：追加式留言板，记录谁把什么交给谁、需要什么反馈。
- `DECISIONS.md`：已经确认的决定与旧方案废止记录，避免沿用旧方向。
- `OWNERSHIP.md`：本轮文件边界、共享文件交接和生成物处理规则。
- `WORKING_AGREEMENT.md`：三方共同遵守的状态、验证、安全、反馈与发布公约。

## 当前执行基准

- 总方案：`docs/companion-activity-implementation-brief.md`
- 框架任务：`docs/tasks/companion-framework.md`
- 剧情任务：`docs/tasks/companion-story.md`
- 视觉任务：`docs/tasks/companion-visual.md`

## 留言与更新规则

1. 新交接追加到 `HANDOFFS.md`，不要改写历史留言。
2. 任务状态变化更新 `STATUS.md`，注明完成、未完成、验证和下一步，不只写“已完成”。
3. 新决定追加到 `DECISIONS.md`；需要替代旧决定时，新增一条“废止／替代”，不要删除历史。
4. 发现文件冲突先记录在 `HANDOFFS.md`，不覆盖、不回退他人工作。
5. 已有评审继续保留在原文件；协调页只做链接与摘要，不复制出第二份审核结论。
6. 是否提交、打包和推送仍由用户单独决定。

# Demo 两岁结局遮挡与 B 版分流：排版视觉评审

日期：2026-12-31  
任务：`docs/tasks/demo-ending-player-test-priority.md`  
反馈：`docs/coordination/feedback/user-2026-001.json`  
状态：可验收（本地正式页面、素材预览与全部构建通过）；待总协调集成复验，反馈不提前关闭

## 一、正式 Demo 复现与根因

使用真实 20 段 Demo 流程生成乡村金色边牧“团团”的两岁结局，再实际点击三步旅程进入 `DemoFarewellCard`。不是独立设计稿。

修复前测量：

- `320×568`：告别卡底部为 504px，纪念操作区延伸至 522px，旧分流区延伸至 574px，进入底部导航区域。
- 主区域 `scrollHeight === clientHeight`，滚动主页面不能恢复被裁切操作。
- 12 字名字与 `320×520` 下操作区进一步被导航遮住。
- 原结构把固定最小高度插画、正文、纪念操作与旧分流同时放入固定高度卡片；溢出后由卡片和导航裁切。根因不是缺少一个 margin。

证据：

- `before-measurements.json`
- `before-long-measurements.json`
- `before-390x844.png`、`before-375x667.png`、`before-320x568.png`
- `before-long-320x520.png` 等短视口实图

## 二、P0：结构化修复

`DemoFarewellCard` 改为两个互不覆盖的区域：

1. `demo-farewell-scroll`：纪念插画、标题、正文和“查看两岁纪念图”入口；高度不足时内部滚动。
2. `demo-farewell-action-area`：返回与“选择下一段旅程”，位于滚动区外，有独立边框和布局区域。

插画在小屏收缩，正文允许长名字换行；纪念图入口和返回均保留。没有删除底部导航，也没有通过缩小正文来掩盖问题。

第一轮正式页面测量覆盖：

- `390×844`
- `375×667`
- `320×568`
- `1280×900`
- 12 字名字 `320×568`

每个尺寸均实际检查：正文可滚动完整进入可视区、命中元素不是覆盖按钮、纪念图入口滚动后可见且可点击、操作区不越过卡片或底部导航、无横向溢出。

数据：`after-verification.json`。  
实图：`after-farewell-*.png`、`after-farewell-scrolled-*.png`、`after-long-name-*.png`。

## 三、P1：B 版真实接线

新增 `DemoJourneyDialog`，由 `DemoEndingExperience` 管理 `choice / continue / null` 状态。

### 告别页

- 明确主入口：“选择下一段旅程”。
- 副说明使用真实小狗名字：“继续陪伴{名字}，或认识另一只小狗”。
- 纪念图入口退居次级，不与下一步争夺主层级。
- 到达结局时不自动弹出选择层。

### 选择层

- “继续陪它长大”：说明继承当前名字、性格与回忆。
- “重新开始”：保留“假如有平行宇宙，去看看那个世界里的小狗。”。
- 关闭、Escape、背景关闭都回到告别页，不重置、不跳转。
- 键盘可到达选项，焦点与弹窗栈继续复用 `GameDialog`。

### 继续成长

- B 版说明包含两岁至六岁、成年日常、继承真实记录和付费边界。
- 最终按钮只调用现有 `requestFullVersion('demo-ending')`，继续复用保存、`flushStorage` 与导航。
- 调用前关闭 B 版层；网页无 SDK 时只出现原 `full-version-dialog` 错误与导出回退，不叠加两层。
- 快速重复调用实测只出现一次失败回退，20 段历史保留。

### 重新开始

- 先关闭 B 版层，再调用现有 `onRestart`。
- 只出现一次 `DogGame` 现有确认；没有新增第二层重置确认。
- 取消保留原结局与 20 段历史；快速重复不会叠加确认。
- 确认后只进入一次新命名，当前历史归零，已有成年记录保留。

未修改 `DogGame.tsx`、导航接口、存档键、剧情、价格或评论接口。

## 四、保留路径与外观

已实际操作通过：

- 纪念图打开与收好返回。
- 继续说明关闭返回选择层。
- 日间／夜间选择层。
- 12 字名字与 `320×568` 选择层，无横向溢出。
- 减少动态效果真实关闭告别页动画。
- 完整版成年结局仍使用原 `EndingCard`，未接入 Demo B 版流程。
- Demo 保持真实 20 段与独立存档键。
- 最终正式页面脚本异常与资源请求错误均为 0。

代表实图：

- `after-choice-day-mobile.png`
- `after-choice-night.png`
- `after-navigation-fallback.png`
- `after-restart-confirm-mobile.png`
- `after-memory-still-available.png`
- `after-reduced-motion.png`

## 五、实图返工与最终复验

第一轮实图回读发现继续说明的成年狗小像继承通用 `.keepsake-dog` 绝对定位，压到“先留在这里”按钮。已在 `.demo-journey-dialog .demo-journey-dog` 局部重置 `position / left / bottom / transform`，不修改通用插画组件。最终 `after-continue-day-mobile.png` 已确认小像位于说明与继承标签之间，不再覆盖按钮。

共享场景组件的 `detailed / archive` 接口曾短暂阻塞构建，对应执行方收尾后，本批未代改或回退其文件，并重新完成全部标准检查：

- `npm run compat:css`：通过。
- `npm run check`：通过。
- `npm run lint`：并行头像导出临时目录消失造成的一次竞态结束后，单独全量复跑通过。
- `npm run build`：网页正式版＋Demo 通过。
- `npm run build:minitool`：小工具正式版＋Demo 通过。
- `npm run export:art`：完整素材导出通过。
- 小像修正后再次执行正式 Demo 全路径：所有尺寸、日夜、长名字、减少动态效果、继续回退、纪念图与重开流程均通过；脚本异常和资源错误为 0。

最终验证数据：`docs/screenshots/demo-ending-player-fix/after-verification.json`。

## 六、素材库同步

新增 `scripts/art-demo-ending-preview.tsx`，素材页直接渲染正式 `DemoEndingExperience`、`DemoFarewellCard` 与 `DemoJourneyDialog`，使用独立示例数据，不读写玩家存档。

- `public/art/game-assets/demo-ending.html`：可独立操作三步旅程、纪念入口、B 版选择层和继续失败回退。
- `animations.html` 新增“结局互动”分类并嵌入该正式组件。
- 预览重开只显示说明，不触发真实重置；继续不调用平台接口。
- 补齐 `pocket.css` 的同步与引用，避免素材页缺失设计 token 导致透明面板。
- 全新隔离浏览器实测 localStorage 始终为 0，无脚本异常；实图 `after-art-library-preview.png` 已回读。

预览地址：

- `http://127.0.0.1:4175/art/game-assets/demo-ending.html`
- `http://127.0.0.1:4175/art/game-assets/animations.html`

## 七、交付边界

视觉实现与本地验收完成，交总协调集成复验；`user-2026-001` 不由执行方自行关闭。

未提交、打包 ZIP、上传或发布。手机浏览器与小红书仍需用户在对应新构建上复测；平台 `navigateToMiniTool` 网络错误、评论提示和价格均不在本批修改范围内。

## 八、总协调发布复验（2027-01-01）

- 从命名开始实际完成 20 段 Demo，使用 12 字名字进入两岁告别页；正式脚本为 `demo-Cz1vfOtq.js`。
- 390×844、375×667、320×568、1280×900 均测得滚动区与操作区分离、可见正文与按钮无重叠，操作区不越过卡片或底部导航。滚动后纪念图入口可见且真实可点击，无横向溢出。
- 继续成长只出现一层原失败回退，20 段历史保留；重开只出现一次“去平行宇宙重新开始？”确认，取消保留历史，确认进入新命名且成年档案保留。
- 完整版首段继续使用原生像素，`/protagonist/`、`/scene-plates/` 和 `/birth-scenes/` 请求均为 0；脚本异常与资源错误均为 0。
- 新实图：`coordinator-farewell-320x568.png`、`coordinator-choice-320x568.png`，均已回读。
- 当前共享工作区的全量 lint 被未接入的 `scripts/export-story-scenes.tsx:60` 未使用变量阻断；该候选不纳入发布。独立发布快照已完成 `npm ci`、`check`、全量 `lint` 与双版本构建，全部通过。
- 本结论为正式构建和真实浏览器路径复验，不替代用户手机浏览器／小红书新构建复测；反馈暂不关闭。
- 公开功能提交 `7c3bd9b` 已由 Actions `52996838799` 成功构建与部署。线上 `demo-Cz1vfOtq.js` 与本地构建 SHA-256 一致，为 `1e33471b1f795f53d9fdf71de61b269a9bcf69e71d3085bb16db82391807cc87`；本机公网 Chrome 下载脚本超时，公网整局复验仍待完成。

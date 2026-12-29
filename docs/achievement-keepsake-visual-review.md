# 年龄成就勋章与回忆盒视觉验收

日期：2026-12-29
范围：完整版；Demo 图鉴结构与交互保持冻结
状态：视觉与实机验收完成，未提交、打包或部署

## 年龄成就

- 新增 `AchievementBadge`：五个年龄阶段使用不同配色和图案，统一奖章、缎带、月龄及锁定状态，不新增成就 ID 或解锁规则。
- 新增图鉴“勋章”页：展示 `GROWTH_STAGES` 的已获得、当前进行中与未解锁状态；点击任意勋章可查看原成就说明。
- 当前目标直接读取 `growthGoalsFor(game)`，不复制一套可能失真的目标数据。
- 同一勋章已接入成长册、狗狗档案与阶段解锁结果卡，替换原来不统一的文字标签和通用 Award 图标。

## 回忆盒

- 完整版默认直接展示已收藏图片卡，不再先显示文字 chips；手机双列、桌面双列，插画成为视觉中心。
- 卡片仅保留类别、月龄、名称与来源，长说明移入详情，不让长文本挤压图片。
- 点击已收藏物品打开 `GameDialog`：大图播放一次既有动效，显示真实历史来源（有本世历史时）或定义来源，以及物品说明。
- 未解锁物品保持禁用与锁定样式；查看全部／已收藏切换不修改存档。
- Escape、 backdrop、关闭按钮均可关闭，沿用既有焦点陷阱与焦点返回。

## 实机验证

隔离测试进度包含 3 枚真实成就、5 件真实回忆物及“和前辈共享的塑料骨头”长名称。

- 手机 `390×844` 档位：勋章三列，已获得／进行中／未解锁清晰；回忆物双列，不再出现单张乳牙占满整屏的问题。
- 桌面 `1280×900` 档位：五枚勋章一排，当前三项目标完整显示，无横向滚动。
- 点击未解锁“可靠担当章”可查看说明与进行中状态。
- 点击长名称蓝色骨头可查看大图、5 月龄、这一世收藏来源与完整说明。
- Escape 关闭详情后按 Enter 可重新打开同一物品，验证焦点返回原卡片。
- Demo 实机仍只有“奇遇／性格／回忆盒”三类，没有新增勋章入口；原 Demo 回忆物分支未改。
- 素材库实际读取 `achievements/puppy-unlocked.svg` 成功，五阶段两种状态均已导出。

## 实图

- `docs/screenshots/full-version/18-achievement-gallery-mobile.png`
- `docs/screenshots/full-version/19-keepsake-gallery-mobile.png`
- `docs/screenshots/full-version/20-keepsake-detail-mobile.png`
- `docs/screenshots/full-version/21-achievement-gallery-desktop.png`

## 素材与构建

- 素材库新增 `achievements/` 十张 SVG，基础原图总数从 73 增至 83；`manifest.json`、总览和 README 同步。
- `npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过。
- 未修改剧情、年龄、成就条件、物品来源、历史、存档结构或同住活动结算。


## Demo 同步视觉更新（用户明确批准）

此前“Demo 不改”的边界已被用户随后的“视觉这块全都一并优化，勋章也是”明确替代，仅限本次图鉴视觉与展示，不改变 Demo 剧情池、20 段、年龄、数值或存档键。

- Demo 与完整版共用 `KeepsakeCollection` 图片卡和详情弹窗；完整版限定物品仍保留原提示。
- Demo 图鉴新增勋章页，但只展示幼年、一岁、两岁三段；完整版继续展示五段。
- `displayAchievementIdsFor` 仅用于展示：完整版读取既有 `game.achievements`；Demo 根据真实历史与两岁目标计算，不向存档写入新的成就记录。
- Demo 两岁章使用自身四项目标：完成免疫、认识好朋狗、收藏纪念并走到两岁；没有误用完整版“成年随行”条件。
- 档案与成长册复用相同勋章展示；未修改 `makeChoice` 或 Demo 结算。

实测：Demo 原 20 段测试进度获得 3/3 勋章与 4/4 目标，三件真实回忆物可打开图片详情，长名称蓝色骨头完整换行。完整版逻辑不变。

实图：
- `docs/screenshots/demo-rotation/22-demo-achievement-gallery.png`
- `docs/screenshots/demo-rotation/23-demo-keepsake-gallery.png`
- `docs/screenshots/demo-rotation/24-demo-keepsake-detail.png`

最终 `npm run check`、`npm run lint`、正式版与 Demo 构建全部通过。构建前曾遇到其他负责人两处未使用导入，已由其修正后复验通过。

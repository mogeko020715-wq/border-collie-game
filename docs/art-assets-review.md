# 原图素材目录与预览验收

## 目录与维护方式

已建立 `public/art/game-assets/`，统一存放可独立打开的 SVG 原图。文件由 `scripts/export-art-assets.tsx` 从游戏当前组件直接生成，不维护第二套手绘副本。

后续修改原组件后执行：

```bash
npm run export:art
```

- `keepsakes/`：13 件回忆物。
- `personalities/`：8 种性格 × 4 种毛色，共 32 张。
- `dogs/`：4 种完整边牧形象。
- `companions/`：6 种家庭伙伴。
- `scenes/`：3 种出生地场景。
- `manifest.json`：名称与路径清单。
- `index.html`：总览预览页。
- `README.md`：维护规则。

总计 **58 张 SVG**。这些是静态原图，动画仍由游戏 CSS 控制，不包含在素材文件中。

## 总览预览

![原图素材总览](screenshots/art-assets/overview.png)

本地预览：`http://127.0.0.1:4175/art/game-assets/index.html`

![性格原图](screenshots/art-assets/personalities.png)

## 实际验证

- 导出命令 `npm run export:art` 成功，输出数量与目录文件数均为 58。
- 总览页有 58 个素材卡片，全部图片 `naturalWidth > 0`，没有加载失败或脚本异常。
- 总览同时显示中文名称、品种、性格和毛色，支持手机双列与桌面多列。
- `npm run check`、`npm run lint`、`npm run build` 全部通过，素材已复制到生产 `dist`。
- 已在 `AGENTS.md` 和素材 README 中固定：不要只修改导出文件，必须修改源组件后重新导出。

本次只整理视觉素材与预览，不修改剧情、事件规则或存档。尚未提交、推送或部署。


## 持续更新与绒毛／羊毛区分

素材目录支持持续迭代：修改源组件后运行 `npm run export:art`，对应 SVG、`manifest.json` 和总览页会一起更新。新增回忆物时还需在导出脚本中登记文件名，避免缺少映射。

本次已将两者从“同形换色”改为不同物件：

- `keepsakes/spring-fur.svg`：透明袋装绒毛，增加上方飘散的细毛。
- `keepsakes/lamb-wool.svg`：独立的卷曲羊毛卷，带旋涡纹理和小叶结，不再使用袋装云朵外形。

对照截图：`screenshots/art-assets/spring-fur.png`、`screenshots/art-assets/lamb-wool.png`。

重新导出后总数仍为 58，两个 SVG 内容不同，总览加载完整；`npm run check`、`npm run lint`、`npm run build` 全部通过。两只小黄鸭暂未修改，待剧情文本确定替换方向后再同步视觉，避免提前虚构新道具。


## 羊毛重绘与共享塑料骨头

### 羊毛第二次调整

根据“形状不够好看”的反馈，去掉上一代硬轮廓与叶结，改成更圆润、轻盈的卷毛团，减少卷曲线条并使用细丝带。新图：`keepsakes/lamb-wool.svg`，截图：`screenshots/art-assets/lamb-wool-v2.png`。

### 共享塑料骨头

已按确认稿将完整版的“和前辈共享的塑料骨头”改为独立蓝色塑料骨头，带双爪印，和主人的第一只小黄鸭不再重复。

- 新素材：`keepsakes/shared-plastic-bone.svg`
- 总览截图：`screenshots/art-assets/shared-plastic-bone.png`
- 游戏弹窗：`screenshots/art-assets/shared-plastic-bone-dialog.png`
- `KeepsakeArt` 对完整版旧名称提供同图回退；Demo 的“前辈让出来的小黄鸭”继续使用原黄色鸭子。
- 主人的“第一只小黄鸭”在两个版本中均不变。

导出脚本新增 `shared-plastic-bone` 文件名映射，并在每次导出前清理生成的素材子目录，避免重命名后残留旧 SVG；README 与说明文档保留。

实际验证：完整版弹窗包含蓝色 `#789eaa`，Demo 弹窗仍包含黄色 `#edc854`；素材总数仍为 58，旧 `shared-duck.svg` 无有效 SVG 内容，新文件可正常读取。`npm run export:art`、`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 完整版内容信息卡

新增 3 张可独立阅读的 SVG 信息图，不改变剧情、事件规则或当前上传包。

- `full-version/overview.svg`：Demo“两岁精选体验”与当前完整版“出生到六岁”的版本差异，包括 71 个随机事件定义、12 段两岁后主线和额外 32 个两岁内事件定义。
- `full-version/journey.svg`：从两岁两个月到六岁的 12 段固定成年主线，强调地区责任的真实差异。
- `full-version/early-stories.svg`：家庭生活、主人学习、地区探索、成长波折、连续事件与跨年龄呼应，并注明 32 个定义不是每局全遇到。

独立预览与下载页：`http://127.0.0.1:4175/art/game-assets/full-version.html`

![版本差异](screenshots/art-assets/full-version-overview.png)

![两岁后主线](screenshots/art-assets/full-version-journey.png)

![两岁内新增](screenshots/art-assets/full-version-early-stories.png)

内容以用户提供的当前上传文件 `red_app/l4jG…` 为准。固定伙伴“分别 → 重逢 → 形成默契”三章明确标为本地开发中、未包含在上传包，避免预览玩家误解。

`FullVersionInfoCards.tsx` 已接入 `npm run export:art`，三张 SVG 和 `fullVersionInfo` 清单会持续同步。实际浏览器检查三张图均成功加载；已修复嵌套 SVG 导出截断、重复命名空间及插画遮挡标题的问题。`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 三地玩耍场景与动效预览同步

此前只完成游戏内场景，尚未同步素材库，现已补齐：

- 新增 `play-scenes/city.svg`、`country.svg`、`grassland.svg`，素材总数从 70 增至 **73**。
- `manifest.json` 新增 `playScenes`，总览页增加“玩耍地点 · 3”。
- 新增 `playground-city.html`、`playground-country.html`、`playground-grassland.html`，可直接播放双方拉扯和玩具摆动，并点击照片翻面。
- 预览使用真实 `RelationshipPhoto` 与 `CompanionPlayLandscape` 生成标记，CSS 在导出时复制自当前 `DogGame.css` 与兼容样式，不另维护一套动画规则。
- `playground.js` 只负责重播、翻转和提示文本更新，不生成游戏数据，也不改变真实存档。

动效预览：`http://127.0.0.1:4175/art/game-assets/playground-city.html`

![素材库动效预览](screenshots/art-assets/playground-city.png)

实际检查：总览 73 张图片全部加载，三地均出现 `companion-player-tug`、`companion-partner-tug` 与 `companion-toy-tug`，照片可正反面切换，页面无脚本错误。`npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。


## 新版拉扯动效接入素材网页

`playground-*.html` 已同步新版 1.6s 拉扯构图和动画，点击“再玩一次”即可播放，不再只能去游戏中触发。

- 双方伸爪低头、交替拉扯、骨头摆动、松口回正与尾巴收尾均已验证。
- 预览页新增“观看真实播放视频”链接：`play-rework.mp4`，无法触发时可观看真实录屏。
- 素材导出时同步复制最新动画样式和视频，不另维护一套示意动画。
- 实际验证：`companion-player-tug`、`companion-toy-tug`、`dog-tail-wag` 均正常，MP4 返回 200。

![素材网页新版玩耍](screenshots/art-assets/playground-rework.png)


## dog-tug 故事页互动样板同步素材库

- 新增 `dog-tug-activity.html`：复用正式游戏 `DogTugScene`、`DogTugControls` 与当前 CSS，不是静态仿图或第二套动画。
- 支持骨头拖拽、拉一下／松一点、收尾与再玩一次；素材页只管理本地视觉状态，不调用偏好结算，不读取或写入玩家存档。
- 新增 `scripts/art-dog-tug-preview.tsx` 作为独立预览入口；共享回合逻辑位于 `src/components/game/dog-tug-visual-state.ts`，正式游戏与素材页共用。
- `manifest.json` 新增 `animationPreviews`，总览页增加“打开狗前辈拔河互动样板”入口，README 与 `AGENTS.md` 已补充后续同步规则。
- SVG 总数仍为 73；本项是互动预览，不虚增原图数量。
- 浏览器实际验证首页入口、拖拽解锁松手、松手收尾、完成状态和重播重置；手机实图为 `screenshots/art-assets/dog-tug-activity.png`。
- `npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。


## 独立动画与互动总览

- 新增 `animations.html`，将素材池明确分为“原图素材库”和“动画与互动”：原图页保留 73 张 SVG，动画页集中 1 组主线拔河互动和 3 组地区玩耍／照片翻转。
- 页面内嵌入真实可操作预览，同时保留独立打开入口和真实拉扯录屏链接；嵌入模式隐藏子页面重复标题与地区导航，独立打开时导航不变。
- `animationPreviews` 成为统一登记清单，后续新增动画只需补充预览文件与清单项，导出时自动进入动画页。
- 实际验证原图首页入口、总览内拉扯／松手／收尾、地区照片翻面及嵌入导航精简；手机实图 `animations-library.png`、`animations-library-scenes.png`。
- `npm run export:art`、`npm run check`、`npm run lint`、双版本构建通过。


## dog-tug 结果反馈进入素材预览

- 素材页完成后展示与游戏相同的“相处新发现”及共同纪念，开始前退出不展示活动结果。
- 统一读取正式活动文本接口；素材页使用展示数据，不调用结算，实测本地存档不变。
- 修复预览外层标题样式污染“共同纪念”字号的问题，结果文字统一左对齐。
- 实图：`screenshots/art-assets/dog-tug-activity-result.png`。


## 三路线互动预览与四路线动画总览

- 新增 `name-wait-activity.html`、`cat-approach-activity.html`、`owner-touch-activity.html`，均可操作、查看统一结果卡和重播。
- 动画页分为 4 组主线互动与 3 组地区动效；三新预览使用真实组件、正式文本和当前 CSS。
- 实测三预览存档不变、真实伙伴名与人工耳后修改正确，重播可还原。
- 实图：`name-wait-activity.png`、`cat-approach-activity.png`、`owner-touch-activity.png`、`animations-library-four-routes.png`。


## 猫伙伴布偶、小鱼干与素材完整性补全

- 新增 `CompanionPropArt` 布偶／鱼干独立 SVG，旧猫互动、猫主线、照片与素材页共用；旧鸭子记录不改数据也能显示正确布偶。
- 首次送礼新增递出与闻一下短动效，回看不重播，减少动态效果可完成；晒太阳不出错误道具。
- 成长名片从只显示小黄鸭改为本世最爱／最近真实玩具，蓝色骨头不再空白。
- 新增 `companion-props.html` 互动预览与 `props/` 两张原图；动画总览加入伙伴道具分组。
- 修正素材总数漏算 3 张完整版信息卡：最终目录与清单 93 张，分类首页 90 张全部实际加载成功，无空图或无效 SVG。
- 实图：`47-cat-cloth-doll-play.png` 至 `51-profile-blue-bone.png`，以及 `companion-props-fish.png`、`companion-props-gallery.png`。
- 最终 `export:art`、`check`、`lint`、双版本构建通过；未提交、打包或部署。


## 历史照片月龄进入素材预览

- `companion-props.html` 新增 6 月龄／2 岁／5 岁切换，真实验证 RelationshipPhoto 按互动年龄绘制，不改变当前游戏年龄。
- 三档体型、背面年龄、减少动态效果和存档不变均通过。
- 实图：`screenshots/art-assets/history-photo-age-preview.png`。
- 当前素材库 97 张 SVG，本项只更新互动预览，没有新增独立原图。


## 四件新回忆物：独立原画、真实解锁与手机详情

- 新增会响的绿恐龙、软软的护肘衣、下班后的旧网球、塑料雨衣，保留用户提供的名称、分类和描述，不添加升华文案。
- 实际来源选项依次为 `green-dino-tug#share`、`elbow-jacket#try`、`adult-off-duty-ball#bring`、`village-bag-raincoat#patrol`。真实 `makeChoice` 验证目标选项各只获得一件正确物品，另一分支均不解锁，重复结算不追加，存档往返保留。
- 绿恐龙有软胶凹痕和叫声线，护肘衣有软袖口与放松的松紧带，旧网球有磨毛与草渍，雨衣有袋料折痕、修改领口及原文“尿素”。17 件回忆物均为独立插画，没有退回通用照片。
- 新增 `squeak`、`fold` 短动效，旧网球复用滚动，雨衣复用轻摆。实测绿恐龙动画和叫声提示均只播放一次并结束，减少动态效果模式取消位移。
- 素材库现有 97 张 SVG，其中回忆物 17 件；`keepsake-motions.html` 已汇入 `animations.html`，复用真实图鉴与详情组件，点击可重播，不读写玩家存档。
- 实图发现图鉴页动画的 transform 让嵌套弹窗以内容区域而非屏幕定位，导致 `375×667` 下越界。`GameDialog` 已统一通过 portal 挂到 `.dog-game` 根节点，保留原动画和样式；四件详情在 375×667／390×844 下均通过边界和全文检查，设置弹窗也通过真实备份导入路径验证。

实图：

- `screenshots/art-assets/new-keepsakes-art-library.png`
- `screenshots/art-assets/new-keepsakes-gallery-390.png`
- `screenshots/art-assets/green-dino-celebration-390.png`
- `screenshots/art-assets/green-dino-detail-390.png`
- `screenshots/art-assets/elbow-jacket-detail-375.png`
- `screenshots/art-assets/off-duty-tennis-detail-375.png`
- `screenshots/art-assets/bag-raincoat-detail-390.png`
- `screenshots/art-assets/demo-new-keepsakes-full-only-390.png`
- `screenshots/art-assets/keepsake-motions-library-390.png`

验证：`export:art`、`compat:css`、`check`、`lint`、双版本构建通过；Demo 100 次组牌不含新事件，实机只有原小黄鸭收藏，四件新物品在“查看全部”中标为完整版限定。独立测试浏览器与临时存档验证，未读取或清空玩家存档。未提交、打包或发布。


## 2026-12-30 · 四件回忆物二次修订：完整轮廓与去除印字

- 根据用户指出的“像剪碎又被打乱”，减少游离色块、断线及外部毛刺，不再以拼接细节表现使用痕迹。
- 绿恐龙改为一条连续外轮廓，背刺、四肢、头部与身体相连；护肘衣的放松松紧带直接连接衣摆；旧网球只保留球面内部少量磨损；塑料雨衣改为袋料罩衣、细领口和清晰衣架。
- 雨衣插画的“尿素”印字已去掉。图鉴描述同步改为：“主人用干净袋料改的，领口改了两回。你穿着它巡完村，它被挂到门后，等下一次去地里。”剧情事件原文未修改。
- 旧版 `new-keepsakes-*` 截图保留作对照，新版为 `refined-keepsakes-*`。素材仍为 97 张 SVG／17 件回忆物，真实组件和动画预览同步更新。
- 新版四件详情在真实 375×667 视口逐一点击检查，弹窗边界、雨衣无印字、描述和零存档写入均通过；浏览器无脚本异常。图库为 `refined-keepsakes-gallery-390.png`，四件详情为 `refined-*-detail-375.png`。
- `export:art`、`compat:css`、`check`、`lint`、双版本构建通过。临时预览与浏览器资料已清理，未提交、打包或发布。


## 2026-12-31 · 头像风格研究室：四个新视觉方向

- 独立网页：`public/art/avatar-style-studies/index.html`，本机入口 `http://127.0.0.1:4184/art/avatar-style-studies/index.html`。现有素材库首页已增加入口，但明确标注“设计提案，未接入游戏”。
- 现有手绘直接复用 `BorderColliePortrait`，另外制作像素伙伴、剪纸手帖、淡彩绘本、陶土小像四款新方向。像素强调 48×48 网格和垂耳轮廓；剪纸使用纸形错位与镂空眼睛；淡彩使用笑眼与低饱和叠色；陶土使用短耳、光影与小脚掌，不是简单换色滤镜。
- 每款均覆盖经典黑白、咖啡白、蓝陨、金色，共 20 张头像。网页支持四色联动、48px／96px 小尺寸对照、单张下载与完整四色矩阵。
- 全部为代码绘制，无图片模型。淡彩与陶土是 SVG 质感示意，不冒充真实水彩或 3D；未修改生产头像、剧情、组件、存档或 Demo。
- 源文件：`scripts/avatar-style-studies-art.ts`、`scripts/export-avatar-style-studies.tsx`。`export:art` 会一并导出该研究室，源 PixelSpec／SVG／调色板、独立素材和 QA 均保留在 `public/art/avatar-style-studies/`。

质检与实机：

- PixelSpec `partial_alpha=0`、`off_palette=0`，独立 `pixel_qa --strict` 为 `pass`，无 failed／warned。`outline_gaps`、`l_corners` 因本稿 `outline.mode = none` 为 skipped，不将其冒称为已测通过；已查看浅色、深色和棋盘背景的 1×／2×／4× 实图。
- paper／watercolor／clay 的 SVG QA 均为 `pass`，Chrome 渲染 doctor 为 `pass`；当前 resvg-py、resvg-js CLI 不可用。Python 3.9 仅做新版参数兼容，不改源图、渲染或 QA 规则；网络安装未成功，实际使用本机已有 numpy／Pillow。
- 独立 Chrome 实际点击四色按钮，15 张主展示图片同步切换，5 个下载链接同步更新。桌面 1440×1100、手机 390×844 均无横向溢出、无破图、无脚本异常、无 localStorage 写入。
- 实图：`docs/screenshots/avatar-style-studies/desktop-overview.png`、`desktop-pixel-paper.png`、`desktop-four-coats.png`、`mobile-overview.png`、`mobile-pixel-paper.png`、`mobile-four-coats.png`，均已回读。
- `compat:css`、`export:art`、`check`、`lint`、双版本构建通过。临时脚本、测试浏览器和依赖目录已清理，预览服务保留。未提交、打包或发布。


## 2026-12-31 · 主视觉切换为像素伙伴风：完整插画迁移

- 用户选定像素伙伴，并要求现有其他素材统一替换。正式游戏组件已使用原生像素插画，不再只是独立风格提案。中文正文与阅读布局保留，剧情、数值、存档结构、Demo 内容边界不变。
- 共用数据位于 `src/game/pixel-sprites.ts`、`pixel-keepsakes.ts`、`pixel-scenes.ts`；`PixelSprite.tsx` 将网格输出为 crisp SVG，素材导出同时生成原生 PNG。没有使用图片滤镜、图片模型或旧图放大冒充重绘。
- 原 97 项插画完整替换，另补齐结局回忆盒、主人的手与六类章节标记，共 **102 张原生像素 PNG＋3 张中文信息卡**。角色为 48／64px、物件为 32px、场景为 96px，四种毛色和性格均保留。
- 已接入头像、成长形象、性格小像、猫狗伙伴、回忆物、三地场景、勋章、头像框、性格符号、地区章节、抚摸和结局内嵌插画。完整素材库 `public/art/pixel-game-assets/index.html` 支持分类筛选与原稿／像素切换。
- 原矢量组件以 `*.vector.tsx` 备份，原素材保留在 `public/art/game-assets-legacy/`。头像风格研究室的“现有手绘”继续读取矢量备份，便于对照。

### 实机修正与覆盖

- 头像最初在头像框选项中过大，已改为服从原页面尺寸约束，不挤压按钮；最终默认、幼年、一岁、两岁等头像框均能独立排列，佩戴后的数据仍写回真实测试存档。
- 雨衣在浅色弹窗中过淡，已补充像素外轮廓，保留无印字与袋料形状。
- 保留渐进入场、月龄体型、拔河前爪和尾巴等互动语义；地区封面、主人的手与结局回忆盒均改为同一像素语言。
- 素材库分类为角色与伙伴 54、回忆物 17、场景 6、勋章与收藏 17、界面细节 8、信息卡 3，全部合计 105 项，筛选数量与 manifest 一致。

### 验证与证据

- 102 份 PixelSpec 均通过 `render_pixelspec --strict-qc`，`qaNotPass=[]`。原生像素没有 outline 扩展圈，相关 outline 检查按实际源文件跳过，不冒称执行过描边验证。
- 完整版与 Demo 各 30 个完整流程通过，Demo 全部固定 20 段、两岁结束；`export:art`、`check`、`lint`、双版本构建通过。
- 独立 Chrome 验证 105 张图片加载、分类筛选、原稿切换、真实开场与剧情、手机档案、头像框佩戴、回忆物详情、伙伴照片与翻面、Demo 结果、主人的抚摸预览。无横向溢出、无破图、无脚本异常。
- 实图：`docs/screenshots/pixel-migration/desktop-library.png`、`desktop-keepsakes.png`、`desktop-scenes.png`、`desktop-ui-details.png`、`desktop-profile.png`、`mobile-naming.png`、`mobile-opening.png`、`mobile-family.png`、`mobile-story.png`、`mobile-profile.png`、`mobile-avatar-frame.png`、`mobile-collection.png`、`mobile-dino-dialog.png`、`mobile-companion-play.png`、`mobile-raincoat-dialog.png`、`mobile-owner-touch.png`、`mobile-demo.png`、`mobile-library.png`、`mobile-keepsakes.png`，均已回读。
- 本机素材入口：`http://127.0.0.1:4184/art/pixel-game-assets/index.html`；游戏预览：`http://127.0.0.1:4185/`。测试使用独立存档，不读取或覆盖玩家数据。临时脚本与浏览器资料已清理，预览服务保留。未提交、打包或发布。


### 嵌套 SVG 导出截断修复

- 用户实图反馈回忆物与性格小像无法加载。确认 `svgFrom` 原先使用非贪婪正则匹配第一个 `</svg>`，嵌套 `PixelSprite` 的闭合标签被误当作最外层结束，导致外层 SVG 未闭合，并非素材文件丢失。
- `scripts/export-art-assets.tsx` 改为按 SVG 标签深度提取完整最外层节点，不改变像素源数据、组件或游戏页面。17 件回忆物与 32 张性格小像已重新导出。
- 全部 97 个正式 SVG 通过 XML 解析；真实浏览器确认原图库 94 张、信息卡 3 张及像素库 105 张均正常加载，无脚本异常。`check`、`lint`、双版本构建通过。
- 修复实图：`docs/screenshots/pixel-migration/fixed-keepsakes-desktop.png`、`fixed-personalities-desktop.png`、`fixed-personalities-mobile.png`，均已回读。临时测试文件已清理，未提交或发布。


## 2026-12-31 · 三地细腻像素场景接入与测试

- 用户提供的即梦城市公寓、乡村小院、草原牧场已接入真实场景组件。原始 PNG 保存在 `docs/design-previews/scene-plates/original/`；正式加载使用 `public/scene-plates/` 的 WebP，三张互动底板合计约 547KB，避免直接加载原始大图。
- 城市使用完整客厅；乡村使用左侧院落裁切，避开原图奔跑的小狗；草原使用左侧牧场裁切，避开原图黑白小狗。章节封面使用三地完整构图。原图未被覆盖或改写。
- `CompanionPlayLandscape`、`KeepsakeIllustration`、`RegionChapterCover` 在完整版接入新底板；Demo 保留原像素场景。角色、毛色、月龄、剧情、选项、数值与存档逻辑不变。
- 新增 `ScenePlatePreview`：三地都可切换“细腻背景／原像素背景”，照片可翻面。预览与正式组件共用数据，不读取或写入玩家存档。原动画、月龄体型、拔河前爪、尾巴与按钮交互保留。
- 素材预览的相对路径在嵌套页面中出现歧义，已统一浏览器端为 `/scene-plates`，并复验三地图片、切换与翻面；没有退回旧背景或隐藏错误。
- 实图：`docs/screenshots/scene-plates/scene-index-desktop.png`、`scene-city-desktop.png`、`scene-city-mobile.png`、`scene-country-mobile.png`、`scene-grassland-mobile.png`、`scene-city-pixel-mobile.png`，以及三地 `game-*-opening.png`、`game-*-chapter.png`、`game-city-play.png`、`demo-opening-unchanged.png`。全部已回读。
- 真实 Chrome 验证三地 WebP 请求、完整开场与章节、城市同住拔河、照片翻面、原像素切换和 Demo 背景不变；无脚本异常。`export:art`、`check`、`lint`、双版本构建通过。预览服务保留，未提交、打包或发布。



## 2026-12-31 · 完整像素界面系统三案（待用户选择）

- 本批只交付独立设计样板，没有替换正式游戏。入口：`http://127.0.0.1:4184/art/ui-system-studies/index.html`；原图素材库首页已同步链接，生成器为 `scripts/export-ui-system-studies.tsx`，统一由 `npm run export:art` 更新。
- A「牧光手帐」保留细线纸卡与温柔阅读，加入像素缝线、轻量边框和按压反馈；B「口袋犬舍」使用深绿屏幕框、分段状态条与实体键反馈，游戏感最完整；C「四季小镇」使用窗景、路标和柔蓝杏色，更突出陪伴场景。
- 三案均覆盖故事、成长册目标／记录、图鉴奇遇／性格／回忆盒／勋章、档案、回忆物详情、性格小像和设置。故事选项独立固定在底部，长文仅在阅读区滚动，不缩成难读像素字。
- 新增 `src/game/pixel-ui.ts`：18 个 16×16 原生像素 UI 图标。角色、回忆物、勋章、性格与场景复用当前真实组件；示例剧情直接使用已有 `village-dew-mud`，没有新增剧情、机制、数值或存档字段。
- 源组件：`src/components/design/UiSystemStudy.tsx`；源样式：`src/components/design/ui-system-studies.css`。`UiSystemGallery` 同步三台页面和内部页签，可单独细看任一方向。设置开关和选项只展示预览状态，不读写玩家存档或真实音频设置。
- 预览脚本按内容哈希更新 URL，避免继续加载旧 JS。截图等待入场动画完成，未把过程帧作为最终效果。弹窗主按钮的文字颜色覆盖已修正，并加入真实计算样式检查。

### 验证与证据

- 独立 Chrome 验证桌面 1440px 与手机 390px：三款无横向溢出、无破图、无脚本异常，隔离浏览器 `localStorage` 始终为 0。
- 已实际点击四大页面、四类图鉴页签、成长册页签、长名称回忆物、性格小像、设置开关和弹窗关闭。手机弹窗四边均在屏幕内；系统减少动态效果时页面与弹窗计算样式均为 `animation-name: none`。
- 实图位于 `docs/screenshots/ui-system-studies/`：三案故事、图鉴、档案、目标、生活记录、回忆物、性格弹窗，以及三张独立手机实图、手机设置和回忆物弹窗。验证数据为同目录 `verification.json`。
- `npm run export:art`、`npm run check`、`npm run lint`、`npm run build`（完整版与 Demo）通过；仅有既有打包体积提示。并行存档／音频文件一度出现未收尾导入，保留对方修改、未代改，最终全量命令已复跑通过。
- 未修改 `DogGame.tsx`、正式游戏 CSS、剧情、机制、数值、存档或 Demo。当前等待用户选择 A／B／C，未提交、打包、上传或发布；选定后再另行拆分生产接入和真实流程回归。



## 2026-12-31 · B 口袋犬舍：柔雾苔绿与松烟夜间

- 用户选定 B，并提出原绿色饱和度过高及夜间模式需求。新增 `src/components/design/ui-system-pocket.css`，不改变 A／C 的历史提案，也不覆盖旧实图。
- 日间采用低饱和苔绿 `#65776c`、暖纸色 `#fcfbf1`、灰绿边框与较柔和的黄铜点缀；保留掌机框架与实体按压，不再使用高饱和深绿和黄绿色。
- 夜间采用松烟色 `#252c28`、卡片 `#303934`、暖灰正文 `#c7cec0` 与浅苔绿主按钮 `#afc0a7`，不是纯白反色或纯黑背景。
- 标题栏月亮／太阳、设置“夜间模式”和网页日间／夜间按钮共享同一预览状态。刷新预览可按 URL 的 `mode=night` 还原；不写 localStorage，不代表真实设置持久化已经完成。
- 夜间仅对场景 `<image>` 使用 `brightness(.68) saturate(.72)`，角色的计算样式仍为 `filter: none`。回忆物、性格和勋章保持可辨识度，未给整个画面套暗色滤镜。
- 新增第 19 个原生像素 UI 图标 `moon`。预览默认进入 B，A／C 可通过“三款并排”回看。脚本按内容哈希刷新，不沿用上版配色。

### 验证与证据

- 独立 Chrome 实际完成标题栏切夜间、设置切回日间、标题栏再切夜间；设置中的 `aria-checked` 与全局外观一致。
- 390px 日间／夜间页面无横向溢出、无破图、无脚本异常，隔离浏览器存储为 0；320px 夜间长名称弹窗四边均在屏幕内，减少动态效果为 `none`。
- 日间主按钮文字对比度 **4.54:1**，夜间主按钮 **6.85:1**，夜间设置标题 **16.94:1**，均达到普通文字 4.5:1 的验收线。
- 新实图：`pocket-day-story-desktop.png`、`pocket-day-story-mobile.png`、`pocket-night-story-mobile.png`、`pocket-night-collection-mobile.png`、`pocket-night-profile-mobile.png`、`pocket-night-keepsake-mobile.png`、`pocket-night-settings-mobile.png`、`pocket-day-settings-mobile.png`，均已回读。数据：`pocket-appearance-verification.json`。
- 这是**方向已选定、日夜效果待用户评审**的独立样板，不是正式游戏夜间模式上线。未提交、打包、上传或发布。



## 2026-12-31 · 三地出生背景 CG 接入真实开场

- 用户补充梧桐里、稻香村、风口牧场三份出生像素 CG。原始 2560×1440 PNG 完整保存于 `docs/design-previews/birth-scenes/original/`，没有覆盖前三张玩耍原图。
- `scripts/optimize-birth-scenes.py` 输出三张 1920×1080 WebP 至 `public/birth-scenes/`，文件分别为 311092、397886、283578 字节，合计 **992556 字节**。构图保持 16:9，无主体裁切。
- `ScenePlate` 新增独立的 `birth` 资源模式：`/birth-scenes/{home}.webp`。原 `/scene-plates/{home}-play.webp` 与 `*-cover.webp` 路径不变。
- `KeepsakeIllustration` 新增 `scene="birth"`；只有 `OpeningCard` 第一幕传入。档案、剧情场景、成长名片、结局纪念和伙伴玩耍继续使用原来的背景，不共用替换。
- 幼犬只在出生画面缩小并调整站位：城市靠中下方，乡村与草原偏左，保留城市招牌、乡村池塘和草原小路。该样式只在非 Demo 的 `.birth-scene` 生效，Demo 保持原尺寸与原像素画面。
- `public/birth-scenes/index.html` 使用同一真实组件展示三地，支持场景夜间压暗预览，角色不压暗；这不是正式外观设置，也不读写玩家存档。
- `scripts/export-birth-scenes.tsx` 已接入 `npm run export:art`，素材库首页与 README 均增加出生背景入口。

### 真实流程与验证

- 独立 Chrome 使用三种由 `createNewGame({ preferredHome })` 创建的隔离测试存档，从命名进入真实开场。三张 `/birth-scenes/*.webp` 请求均为 200，路径与出生地一一对应，无脚本异常、无横向溢出。
- 三地均完成“出生第一幕 → 伙伴第二幕 → 返回第一幕 → 第二幕 → 正式故事”，没有串用背景。
- Demo 真实开场无 `.birth-scene`、无出生资源请求，仍显示原 `PixelSprite`，幼犬尺寸保持原样。
- 系统减少动态效果下动画为 `none`；素材库夜间切换只压暗背景，角色保留原有阴影和无压暗显示。
- `compat:css`、`export:art`、`check`、`lint`、双版本构建全部通过，仅有既有包体积提示。
- 实图位于 `docs/screenshots/birth-scenes/`：三地手机开场、城市桌面、城市进入故事、三地素材库、素材库夜间及 Demo 原画面；加载与操作证据为 `verification.json`。
- 本批为本地可验收接入，未提交、打包 ZIP、上传或发布。后续发布需将 `public/birth-scenes/` 三张运行时资源纳入文件与体积检查。



## 2026-12-31 · 主角边牧参考精修候选（未接入）

- 用户提供正面肖像、坐姿、站姿与邀请玩耍四张参考图，希望改善当前主角过度几何化的问题。候选保留半折耳、白色面纹与围脖、深棕眼睛和自然鼻口比例，不再以大方脸与大舌头为视觉中心。
- 原图完整保存于 `docs/design-previews/protagonist-refinement/original/`。`scripts/refine-protagonist-art.py` 使用本机 Pillow／SciPy 清理中性灰底、保留主体与透明边缘，输出四张透明 WebP 至 `public/art/protagonist-refinement/`。
- `art_source=existing`，没有调用图片生成、视频生成或付费 API，未覆盖原 48／64px 原生像素组件。高清像素画只按真实显示尺寸使用，不冒充原生小网格像素精灵。
- 预览：`http://127.0.0.1:4184/art/protagonist-refinement/index.html`。包含当前／精修的 48、96、192px 头像对照、相同出生场景对照、三姿态原图下载，以及明暗背景切换。
- `ReferenceProtagonist.tsx` 只服务设计预览；正式 `BorderColliePortrait`、`DogFigure` 和四毛色数据未替换。场景构图候选明确标注“非幼犬定稿”，不把成年参考姿态冒充幼犬体型。
- `scripts/export-protagonist-refinement.tsx` 已纳入 `export:art`，原图素材库同步入口。肖像背景残留与预览过高空白已修正，角色在浅色、深色背景下均保留耳缘、白围脖与尾巴。

### 验证与边界

- 独立 Chrome 检查桌面 1280px 与手机 390px：无横向溢出、无破图、无脚本异常，7 张页面图片与出生背景请求均为 200，隔离浏览器存储为 0。
- 明暗背景切换的 `aria-pressed` 已验证。实图位于 `docs/screenshots/protagonist-refinement/`，包括头像、场景、姿态、深色透明底与完整总览；验证数据为 `verification.json`。
- `export:art`、`check`、`lint`、双版本构建通过，仅既有包体积提示。并行图标替换一度中断全量检查，未代改对方文件，最终检查已通过。
- Forge 的 Python 3.12 图像依赖下载不可用，因此改用现有本地图像处理，**不宣称 Forge master 审批或完整管线 QA 已通过**。能力记录保存在 `docs/design-previews/protagonist-refinement/doctor*.json`；临时虚拟环境与测试资料已清理。
- 当前只有经典黑白参考。咖啡白、蓝陨、金色，年龄体型、性格表情、拔河及连续互动帧仍需另行补齐；用户未确认前不进入正式游戏。未提交、打包、上传或发布。



## 2026-12-31 · 主角精修实际接入：四毛色与三种姿态

- 用户明确指出“只换头像没有其他内容”，本批将候选转为真实游戏接入，不再只做素材预览。
- 新增 `public/protagonist/` 运行时目录：经典黑白、咖啡白、蓝陨、金色各 portrait／sit／stand／play 四张，共 **16 张 WebP**。资源独立于 `public/art/` 评审目录，不会被小工具的 `art/` 排除规则误删。
- `refine-protagonist-art.py` 按逐像素明度映射生成毛色，保留毛层与眼睛；蓝陨另加低频云斑。派生图不冒充独立新绘，未调用图片生成。
- `ProtagonistArt` 同时支持 HTML `<img>` 与 SVG `<image>`。`BorderColliePortrait` 在完整版读取精修头像；`DogFigure` 在非幼犬、非拔河场景按姿态读取对应毛色素材，幼犬与 Demo 回退原像素。
- 真实姿态分工：档案／纪念使用坐姿，前辈剧情使用站姿，伙伴回看使用邀请玩耍；首次真正拔河仍用原 `PixelSprite` 和原动画，不用静态邀请图代替动作。

### 真实验收

- 使用四个真实成长函数流程到两岁，逐一验证四种毛色头像与坐姿 URL 正确，手机 390px 无横向溢出。
- 前辈 `mentor-rhythm` 真实页面读取站姿；伙伴“邀请它拔河”首次显示原拔河动画，回看读取 `play.webp` 邀请姿态。
- 幼犬出生场景保持原像素；Demo 没有精修主角元素，也没有 `/protagonist/` 资源请求。浏览器无脚本异常。
- `compat:css`、`export:art`、`check`、`lint`、双版本构建全部通过。预览与实图均来自当前生产构建，不是另一份仿图。
- 实图位于 `docs/screenshots/protagonist-live/`：四毛色档案、黑白桌面档案、剧情站姿、邀请玩耍、原拔河、幼犬回退、Demo 隔离及四毛色素材库；验证数据为 `verification.json`。
- `AGENTS.md` 已同步新素材边界。未提交、打包、上传或发布。后续上线仍需检查 16 张运行时资源的实际包内容与手机加载。



## 2026-12-31 · 原创 64px 幼犬像素头像（code-drawn）

- 用户希望用自己的像素画风还原幼年边牧，而不是继续替换即梦原图。新增 `scripts/pixel-avatar-study.py`，直接生成可编辑 PixelSpec，不复制参考图、不缩小图片、不调用图片模型。
- 头像为 **64×64 原生网格、15 色、透明背景**。保留半折耳、白色面纹、胸前毛层与深棕虹膜，加入双层眼神高光；鼻子和嘴线保持短小，去掉夸张舌头和胡须。
- 与当前 48px 头像相比，重点改变轮廓与表情，而非增加无意义细节。低饱和耳内色、耳缘和脸颊毛簇继续使用项目原有简洁像素语言。
- 预览：`http://127.0.0.1:4184/art/pixel-avatar-study/index.html`，并列当前头像、用户幼年参考与原创头像，覆盖 64／96／192px 三档显示。
- 可下载文件：`public/art/pixel-avatar-study/puppy.pixelspec.json`、64px PNG、8 倍预览、`render-v1/codeart-meta.json` 与 `qa.json`。
- 渲染 QA `status=pass`：`partial_alpha=0`、`off_palette=0`，`failed=[]`、`warned=[]`。未启用 outline 扩展，相关检查按源文件跳过，不冒称已执行。
- 独立 Chrome 验证桌面 1280px、手机 390px，无破图、横向溢出、脚本异常或存储写入。实图位于 `docs/screenshots/pixel-avatar-study/`。
- `scripts/export-pixel-avatar-study.tsx` 已接入 `export:art`。新稿先写入临时目录，strict QC 通过后才替换公开结果，不覆盖上一份验收结果。
- 目前只有黑白幼犬头像，四毛色、表情与动作尚未扩展，也未接入正式游戏。待用户确认自己的画风方向后再继续。未提交、打包、上传或发布。



## 2026-12-31 · 原创幼犬头像方案撤回并清理

- 用户决定继续使用即梦 CG，不再采用原创 64px 像素头像。该方案及其 PixelSpec、透明 PNG、预览页、实图、生成脚本和缓存已删除。
- `export-art-assets.tsx` 的生成调用、原图素材库链接和 README 入口已移除；`npm run export:art` 已确认不会重新生成该方案。
- 即梦 CG、四毛色派生图、`public/protagonist/` 运行资源、出生场景及现有真实互动均保留，没有删除用户参考素材或既有游戏内容。
- `export:art`、`check`、`lint`、双版本构建通过。此段只作撤回留档，不将已删除方案列为候选，未提交、打包、上传或发布。



## 2026-12-31 · 即梦大头照颗粒感后处理测试

- 用户希望不重绘，只放大即梦原稿颗粒并增强年代感。本次使用最新幼年边牧正面头像，原图保存于 `docs/design-previews/cg-grain-study/original/portrait.png`，未修改原 CG。
- `scripts/cg-grain-study.py` 采用 Lanczos 缩小采样、轻微降饱和与暖色、MEDIANCUT 有限色板、NEAREST 邻近放大；无抖动、无扫描线、无图片生成或 API 调用。
- 三版均为 768×768：轻度 `grain-192.png`（192 网格／32 色）、标准 `grain-128.png`（128 网格／28 色）、强颗粒 `grain-96.png`（96 网格／20 色）。实际效果是细节保留、平衡与街机感递增，而不是把原图换成另一张画。
- 预览：`http://127.0.0.1:4184/art/cg-grain-study/index.html`，可切换强度并拖动分割线比较原图和处理后效果，支持 PNG／WebP 下载。
- 独立 Chrome 验证三档切换、35% 分割位置、`aria-pressed`、图片加载与 390px 手机布局；无破图、脚本异常或存储写入。实图位于 `docs/screenshots/cg-grain-study/`。
- `export:art`、`check`、`lint`、双版本构建通过。当前仅为后处理测试，未替换正式 CG 或发布；标准版是本次推荐平衡点，强颗粒只建议大图或纪念画面。



## 2026-12-31 · 原生像素主用与即梦集中归档

- 玩家反馈更喜欢项目原本的像素风格，而非即梦生成图。素材池已按“原生像素主用／即梦归档／后处理试验”重新切分，详见 `docs/asset-inventory.md`。
- `BorderColliePortrait`、`DogFigure`、`KeepsakeIllustration`、`CompanionPlayLandscape`、`RegionChapterCover` 已恢复原生像素。幼犬、Demo 与原有拔河动画不变。
- 即梦主角、出生背景、玩耍场景、运行备份与颗粒试验统一收至 `public/art/cg-archive/`，没有删除原始 CG。新增归档总目录 `index.html` 和机器可读 `manifest.json`。
- `public/protagonist/`、`public/scene-plates/`、`public/birth-scenes/` 和旧的 `public/art/protagonist-refinement/`、`public/art/cg-grain-study/` 已迁移到归档目录。未使用的 `ProtagonistArt.tsx` 已移除。
- `CompanionPlayLandscape` 使用独立 `archive` 开关，只在归档预览中读取即梦背景，正式游戏默认 `archive=false`。`ScenePlate` 的浏览器与 SSR 相对路径已按归档深度分别校正，首次加载和后续切换均不 404。
- `export-scene-plates`、`export-birth-scenes`、`export-protagonist-refinement`、`export-cg-grain-study` 及运行备份路径均已同步；`AGENTS.md` 与素材 README 已明确默认入口。

### 验收证据

- 真实生产构建中，档案、前辈剧情、伙伴场景与出生开场均为原生像素，`/protagonist/`、`/scene-plates/`、`/birth-scenes/`、`/art/cg-archive/` 请求为 0。
- Demo 保持原像素，未请求即梦资源。归档总目录可访问，原生像素素材库为首选入口。
- 归档场景的“细腻背景／原像素背景”首次加载和切换均成功，`city-play.webp` 请求为 200；所有资源失败数为 0，浏览器脚本异常为 0。
- `export:art`、`check`、`lint`、双版本构建通过。并行 Demo 结局任务曾短暂阻塞检查，未代改对方文件，最终全量检查已通过。
- 实图：`docs/screenshots/pixel-pool/native-profile-mobile.png`、`native-story-mobile.png`、`native-companion-mobile.png`、`native-opening-mobile.png`、`demo-original-mobile.png`、`archive-index-desktop.png`、`archive-detailed-desktop.png`。数据：`verification.json`。
- 未提交、打包、上传或发布。

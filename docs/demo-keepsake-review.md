# Demo 纪念卡评审：温暖插画系列

## 本轮目标

此前版本只完成了数据删减和通用卡片排版，没有达到游戏现有页面的视觉标准。首先重绘的“小狗”纪念卡已通过验收，随后沿用同一插画体系完成“性格小像”，不再使用绿底文字护照。

不修改剧情池、年龄规则、存档结构、性格选择和真实寄语。

## 当前构图

![重绘后的小狗纪念卡](screenshots/demo-keepsake/18-art-direction.png)

画面改为“出生地照片＋成长手记”的完整构图：

- 狗狗由圆形小头像改为完整坐姿插画，带轻微歪头、胸前白毛、前爪和卷尾，是画面的绝对主体。
- 城市、乡村、草原拥有不同插画场景，不再共用绿色圆底或只更换背景色。
- 名字、身份、性格关键词与寄语位于照片下方，取消一排胶囊标签和装饰性贴纸。
- 姓名使用左对齐的衬线大标题，年龄与毛色、性别形成右侧辅助栏。
- 寄语用短红线和左侧留白形成阅读区域，不再整卡居中排队。
- 纸张纹理、背后错层和一条照片胶带只提供物理层次，不增加信息噪音。
- 弹窗使用纵向弹性布局，卡片在可用区域居中，操作按钮靠近底部，不再集中挤在上半屏。

## 三种出生地与四种毛色

乡村使用稻田、屋舍和暖色天空，搭配金色边牧：

![乡村纪念卡](screenshots/demo-keepsake/21-art-direction-country.png)

草原使用层叠山峦、小路和冷色天空，搭配经典黑白边牧：

![草原纪念卡](screenshots/demo-keepsake/22-art-direction-grassland.png)

四种毛色仍读取 `COAT_META`，蓝陨和金色保留各自额部色块；没有固定写死某一只测试狗。

## 手机与长名字

375×667 矮屏会等比缩小整卡，保留完整照片、手记和底部操作区：

![矮屏纪念卡](screenshots/demo-keepsake/19-art-direction-small.png)

12 字名字最多两行，照片区域自然让出空间，不挤压文字或裁切头像：

![长名字纪念卡](screenshots/demo-keepsake/20-art-direction-long-name.png)

弹窗高度改为扣除外层间距后的 `100dvh - 44px`，底部提示不再被裁出屏幕。矮屏卡片尺寸同步收紧，不通过隐藏正文解决溢出。

## 同步导出

![重绘后的导出图](screenshots/demo-keepsake/18-art-direction-export.png)

- PNG 仍为 900×1200。
- 导出使用相同的照片式构图、完整狗狗插画、出生地场景、左对齐标题和寄语红线。
- `downloadEndingCard` 新增可选 `LegacyState` 参数，Demo 和完整版都传入同一份往世数据。
- 修复预览读取“元气小卫士”、导出却重新算成其他称号的不一致。
- 乡村和草原也分别实际下载检查：`21-art-direction-country-export.png`、`22-art-direction-grassland-export.png`。
- 完整版旧头像可继续导出，实际文件为 `23-full-version-art-export.png`。

## MiniTool

![MiniTool 重绘预览](screenshots/demo-keepsake/24-art-direction-minitool.png)

MiniTool 不显示保存或导出按钮，玩家使用系统截屏。已确认底部提示完整可见，卡片内仍没有操作控件。

## 实际验证

- 393×852 和 375×667 视口：弹窗、卡片、手记和底部提示均在屏幕内。
- 卡片保持 3:4；照片区域在矮屏和长名字下仍保留有效高度。
- 12 字名字最多两行；四种毛色均实际渲染。
- 城市、乡村、草原均有独立预览和 900×1200 实际 PNG。
- 性格切换仍显示最早性格“智多星”，未因本轮重绘改变数据规则。
- 完整版纪念图实际导出成功。
- 页面运行无异常；`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。

## 实现位置

- `src/components/game/KeepsakeIllustration.tsx`：坐姿边牧、毛色与三种出生地插画。
- `src/components/game/DemoKeepsakeDialog.tsx`：照片式信息结构和整屏布局。
- `src/game/dog-share.ts`：同步 Canvas 构图与往世数据一致性。
- `src/components/game/EndingCard.tsx`：完整版导出传入往世数据。
- `src/pages/DogGame.css`、`src/pages/DogGame.compat.css`：照片构图、纸张层次、手机整屏与矮屏适配。

旧版截图继续保留作失败方案对照，不代表当前视觉。此次只完成本地修改与验证，尚未提交、推送或部署。


## 性格小像：同一插画体系下的个性化

![智多星性格小像](screenshots/demo-keepsake/25-personality-smart.png)

性格卡沿用已验收小狗卡的纸张、错层、照片区域和左对齐排版，但主体换成性格半身肖像。正文仍然只有一个性格名称和一段描述，不恢复属性、统计、来源事件或额外总结句。

- 固定使用 `game.personalityTags[0]`，即这一世最早形成的性格。
- 没有性格标签时，使用真实结局称号和描述，并显示通用爪印肖像。
- 智多星有更明显的歪头，快乐与黏人眯眼微笑，顽皮眨眼；谨慎和勇敢不吐舌头。
- 四种毛色继续复用 `COAT_META`，性格差异不会覆盖毛色差异。

| 性格 | 插画物件与表情 | 截图 |
|---|---|---|
| 智多星 | 钥匙、星光、明显歪头 | `25-personality-smart.png` |
| 谨慎小观察家 | 放大镜与叶片、平静观察 | `26-personality-careful.png` |
| 快乐小吃货 | 食盆与肉干、吐舌头 | `27-personality-foodie.png` |
| 快乐显眼包 | 皮球、运动线、眨眼 | `28-personality-playful.png` |
| 黏人小暖炉 | 爱心、眯眼微笑 | `29-personality-attached.png` |
| 汪汪外交官 | 大小爪印、开放表情 | `30-personality-social.png` |
| 无畏小探险家 | 山峰与旗帜、坚定表情 | `31-personality-brave.png` |
| 快乐永动机 | 太阳与花、眯眼微笑 | `32-personality-happy.png` |

### 性格卡导出

![智多星导出图](screenshots/demo-keepsake/25-personality-smart-export.png)

- 导出文件名由“性格护照”改为“性格小像”。
- PNG 直接读取当前预览中的性格 SVG，不再用另一套 Canvas 绿底模板近似模仿。
- 八种性格均实际生成下载文件并检查为 900×1200。
- 智多星留档导出为 `25-personality-smart-export.png`。

### 空标签与矮屏

![空标签性格小像](screenshots/demo-keepsake/33-personality-fallback.png)

375×667 视口中，空标签仍显示完整通用肖像、“元气小卫士”和真实结局描述，底部操作区与截屏提示均未被裁切。

### 本轮验证

- 八份性格 SVG 的实际渲染内容均不同，不是只换标题或颜色。
- 每种性格的正文均为一个 `h3` 名称和一个 `p` 描述，最早标签优先。
- 八种性格均实际下载 PNG，尺寸全部为 900×1200。
- 小狗卡未改动；性格切换、空标签、矮屏和页面异常检查通过。
- `npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。
- 新实现：`src/components/game/KeepsakePersonalityArt.tsx`、`src/components/game/KeepsakeVariants.tsx`，以及 `src/game/dog-share.ts` 中的同步导出。

本轮仍只完成本地修改和验证，尚未提交、推送或部署。


## 四种毛色专项复核

同一“智多星”性格分别实际渲染四种毛色，性格物件、歪头和描述保持一致，毛色与额部色块正确变化：

- 经典黑白：`screenshots/demo-keepsake/34-coat-black-white.png`
- 咖啡白：`screenshots/demo-keepsake/35-coat-red-white.png`
- 蓝陨：`screenshots/demo-keepsake/36-coat-blue-merle.png`
- 金色：`screenshots/demo-keepsake/37-coat-golden.png`

四份 SVG 内容均不同，四种版本均实际生成并检查 900×1200 PNG。小狗卡与性格卡都读取 `COAT_META`，蓝陨和金色另外绘制额部色块。


## Demo 结局前的告别与真实片段画廊

“以后，一起慢慢长大”已从开场移至 Demo 两岁结局前，截图：`screenshots/demo-keepsake/47-demo-farewell.png`。它只出现在最后一段结果之后，可返回结果或继续纪念页；刷新安全恢复结果，完整版不增加这一步。

现有结局的三个真实瞬间也补上了插画，而不是另加重复页面：

![真实片段画廊](screenshots/demo-keepsake/48-ending-moment-gallery.png)

- 起点与成年：使用出生地和小狗场景。
- 收藏：使用回忆盒；真实乳牙与树枝具有不同物件细节。
- 友情：使用大小爪印和社交肖像。
- 性格：使用通用爪印肖像，不推断性格来源。
- 生日：使用太阳花和快乐表情。

插画直接复用 `endingPresentationFor(game, legacy).moments`，事件数量、年龄、标题和选择仍来自真实历史，不补没有玩过的片段。画廊只进入 Demo，完整版保持原结局结构。

验证覆盖三幅真实插画、乳牙回忆盒、社交片段、告别往返、刷新恢复、完整版直通及双版本构建。完整 Demo 结局截图：`49-demo-ending-gallery.png`。

# 档案性格徽章与插画弹窗评审

日期：2026-12-29
范围：完整版与 Demo 共用视觉
状态：实机验收完成，未提交、打包或部署

## 问题

原 `profile-personality-summary` 同时展示最新性格标题、描述和全部性格 chips，在头像与基础档案之间形成大块重复信息，削弱阅读节奏。

## 修改

- 移除主页大块性格摘要，改为 `PersonalityProfileBadge`：只显示最新性格符号、名称与进入箭头。
- 没有性格时只显示一行“性格还在慢慢形成”，不保留空卡片。
- 点击徽章打开 `GameDialog`，使用现有 `KeepsakePersonalityArt` 展示当前毛色与性格的大插画、标题和原描述。
- 多性格玩家可在弹窗内切换所有真实已形成的标签，主页不再重复铺开 chips。
- 沿用既有弹窗关闭、焦点管理和减少动态效果规则，不改变性格形成、选择或存档。

## 实机验证

- 空性格：仅显示一行形成中提示。
- 多性格：测试进度包含真实 `foodie`、`attached`、`smart`，主页仅显示最新的“智多星”小徽章。
- 弹窗切换到“快乐小吃货”后，插画、标题、描述和选中状态同步更新；三类切换与关闭按钮在手机一屏内可用。
- `npm run check`、`npm run lint`、正式版与 Demo 构建通过。

## 实图

- `docs/screenshots/demo-rotation/25-profile-personality-badge.png`
- `docs/screenshots/demo-rotation/26-profile-personality-dialog.png`

弹窗复用素材库已有 8 种性格 × 4 种毛色插画，无需新增重复 SVG；本次同步的是使用方式与主页层级。


## 二次返工：档案头与性格手帖（替代上一版验收）

用户指出上一版“小徽章＋通用素材弹窗”不够精致，且图片未正常展示。上一版不再作为最终视觉成果，本次重新设计并重新验收。

### 档案头

- 改为头像在左、名字与性格在右的横向身份组合，性格入口紧跟名字，不再形成独立居中的标签块。
- 使用性格专属符号与色彩，保留最新性格；空性格仅显示“性格形成中”。
- 十二字长名字自然换成两行，性格入口移至下一行，不截断、不挤压头像。

### 性格手帖

- 不再重复显示标题、描述和文字 chips，改为独立构图：性格标题、手帖编号、毛色插画、单侧描述线、图标切换和主人落款。
- 八种性格使用各自 accent／soft 色彩，插画保留既有素材但重新组织取景与层级，不是直接摆一张图片。
- 切换手帖时按 `selected` 初始化 `GameDialog`，避免继承上一页的滚动位置；标题与关闭按钮实测始终可见。
- 关闭弹窗的滚动锚定，避免浏览器把内容切换误当成需要保持位置的页面滚动。

### 最终验证

- 普通名字、十二字长名字、三种性格切换均实机通过。
- `npm run check`、`npm run lint`、双版本构建通过。
- 最终实图使用 `ReadMediaFile` 直接读取展示，避免 Markdown 图片加载失败造成误判。

最终实图：
- `docs/screenshots/demo-rotation/27-profile-personality-hero-refined.png`
- `docs/screenshots/demo-rotation/28-profile-personality-journal.png`
- `docs/screenshots/demo-rotation/29-profile-personality-long-name.png`

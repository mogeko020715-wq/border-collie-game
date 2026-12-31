# 像素界面系统提案

用户已选定 **B 口袋犬舍**作为后续接入方向；A／C 保留作历史对照。当前先评审低饱和配色与夜间模式，尚未替换正式游戏。

- 日间：柔雾苔绿、暖纸色卡片、分段状态条与实体键反馈。
- 夜间：松烟色界面、清晰暖灰正文、浅苔绿主按钮；场景单独压暗，角色不压暗。
- 标题栏月亮／太阳与设置中的“夜间模式”同步切换，网页工具栏也可对照。
- 入口：`index.html?view=solo&style=pocket&page=story`，追加 `&mode=night` 查看夜间。

故事、成长册、图鉴、档案、回忆物、性格和设置均可操作。选项只展示选中状态，不推进故事；设置开关不改变真实游戏；不读取或写入存档。

- 源组件：`src/components/design/UiSystemStudy.tsx`
- 通用样式：`src/components/design/ui-system-studies.css`
- B 配色与夜间：`src/components/design/ui-system-pocket.css`
- 原生像素 UI 图标：`src/game/pixel-ui.ts`，共 19 个，含月亮图标。
- 插画复用当前 `PixelSprite` 角色、回忆物、勋章与场景；示例剧情使用已有 `village-dew-mud`，未新增剧情或机制。

修改后统一运行 `npm run export:art`。配色与夜间评审后，生产接入仍需另行拆分页面、设置存储和双版本验收。

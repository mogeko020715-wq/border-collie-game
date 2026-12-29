# 完整版视觉第一批：同机位成长与地区封面

## 范围

按统一视觉开发顺序完成第 0 批基础修正与第一批场景。只修改排版、插画、展示组件和素材导出，不新增剧情、选项、事件规则、数值或存档字段。Demo 保持现有页面与结局。

## 基础修正

- `dog-share.ts` 完整版右侧年龄改为真实 `ageLabel(currentEvent(game).age`，六岁不再硬编码“2 岁”。Demo 仍显示原来的 2 岁。
- `AGENTS.md` 统一为排版与视觉职责，新增剧情和机制必须先确认；文本协作者的审核职责保留。

## 当前年龄成长名片

![当前年龄成长名片](screenshots/full-version/07-growth-now.png)

根据验收反馈，最初的小时候／现在切换不够明显，现改为直接展示当前年龄的成长名片，不再提供切换按钮。

- `DogFigure` 支持 `puppy / young / adult` 三档比例，默认 `adult`，旧调用外观不变。
- `GrowthProfileScene.tsx` 直接显示当前年龄、毛色、出生地和真实收藏，不隐藏需要点击才能看到的信息。
- 回忆盒只显示当前真实收藏，不虚构获得时间。
- 小黄鸭在原地保留并降低饱和度，作为静态生活痕迹。
- 旧对照截图 `08-growth-past.png` 仅作方案留档，不代表当前界面。

## 地区章节封面

新增 `RegionChapterCover.tsx` 与 `story-visuals.ts`，目前覆盖出生、疫苗、拖鞋、飞盘、生日和地区责任，其他事件继续原图标故事卡。

- 城市：票根、建筑、窗框和玻璃雨痕。
- 乡村：布纹、屋舍、稻田和植物线条。
- 草原：低云、山峦、风向、羊群与小路。

![城市封面](screenshots/full-version/09-cover-city.png)

![乡村封面](screenshots/full-version/09-cover-country.png)

![草原封面](screenshots/full-version/09-cover-grassland.png)

## 素材与验证

- 素材库新增 `growth/` 三档成长形象，共 12 张，总量从 58 增至 **70 张 SVG**。
- `manifest.json` 增加成长阶段映射，总览图全部成功加载。
- 静态名片中当前年龄、真实收藏和插画标签均验证通过，切换按钮数量为 0。
- 三地封面均实际渲染；无映射事件恢复图标卡，Demo 不出现地区封面或成长名片。
- 六岁实际 PNG 为 900×1200 且显示 6 岁，Demo 导出仍显示 2 岁。
- 静态成长名片不再依赖对照动画。
- `npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。

## 下一批

尚未实现关系距离构图与照片背注翻面；本批不将其标记为完成。当前修改和截图在本地，尚未提交、推送或部署。

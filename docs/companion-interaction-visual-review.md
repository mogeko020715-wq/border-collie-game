# 同住伙伴场景、动作与照片翻转验收

## 三地专属玩耍地点

新增 `CompanionPlayLandscape.tsx`，不再共用城市背景：

- 城市：客厅窗户、沙发、地毯与矮桌。
- 乡村：屋舍、围栏、田埂和植物。
- 草原：低云、山峦、风向、羊群和草坡。

![城市客厅](screenshots/full-version/12-play-city-scene.png)

其他实际页面：`12-play-country.png`、`12-play-grassland.png`。

## 首次玩耍动作

`CompanionPlayScene` 现在根据真实家庭、毛色、年龄、动作和玩具组成场景：

- 首次点击 `play` 时，主角与伙伴分别向两侧拉扯，玩具同步摆动。
- 动画只播放一次，回看和切换其他动作不重复播放。
- 陪伴动作不显示玩具，礼物动作显示真实共享玩具。
- 年龄继续使用奶狗、幼犬、成年三档形象。
- 减少动态效果时，角色与玩具动画均关闭。

动画名称已验证为 `companion-player-tug`、`companion-partner-tug`、`companion-toy-tug`；实际存档中玩耍后玩具箱仍为 0。

## 照片正反面

新增 `RelationshipPhoto.tsx`：

- 正面是当前互动场景，背面显示真实月龄、互动名称、结果和双方名字。
- 点击切换正反面，支持 Enter、Space 和 `aria-pressed`。
- 切换互动时通过 key 重置回正面，不把上一段背注留在下一段。
- 减少动态效果时翻转转场关闭，但正反面功能仍可使用。

![照片背面](screenshots/full-version/13-photo-back-city.png)

## 伙伴页整理

`CompanionPanel` 已移除内联样式和玩具箱：

- 伙伴选择、伙伴名片、整行动作按钮、关系照片分区清楚。
- 完成态同时使用选中背景、勾选与“回看”，不再只靠颜色。
- 不再复用付费预告的 `full-version-preview` 容器，也不在档案中重复陈列玩具。

## 验证

- 城市、乡村、草原分别完成真实点击和截图。
- 首次动作存在且只播放一次，回看不再播放。
- 正反面、键盘 Enter/Space、陪伴无玩具、无玩具时分享禁用均通过。
- 减少动态效果下角色、玩具和翻转转场均关闭。
- Demo 不显示伙伴面板。
- `npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。

本次在本地完成，尚未提交、推送、打包或部署。


## 玩耍构图与动画重做

上一版只是双方平移和骨头摇摆，不够像真正玩耍。本轮重新设计：

- `DogFigure` 新增 `tug` 姿势与左右方向，主角低头朝玩具并伸出前爪；默认 `sit` 外观不变。
- 玩具从脚边移到双方嘴边，角色位置与动作方向一致。
- 动画时间从 0.72s 调整为 1.6s，分为咬住、双向拉扯、松口回正、开心收尾。
- 主角尾巴只在收尾时短摆三次，前爪在咬合阶段保持，不增加循环动画或粒子。
- 回看不再重播，照片翻转与减少动态效果规则保持不变。

![新版玩耍构图](screenshots/full-version/14-play-rework.png)

真实播放视频：`screenshots/full-version/play-rework.mp4`（1.75 秒）

验证包括前爪、双向拉扯、玩具摆动、尾巴收尾、回看、照片翻转、减少动态效果和双版本构建。视频由真实页面连续录帧生成，不是单独制作的示意动画。

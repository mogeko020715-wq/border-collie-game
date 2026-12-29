# 成就头像框与性格小像精修验收

日期：2026-12-29
范围：完整版与 Demo
状态：实机验收完成，未提交、打包或部署

## 成就头像框

- 新增五款细线圆环与阶段标记，复用既有成就 ID，不新增解锁条件或奖励。
- 完整版展示五款，Demo 展示幼年／一岁／两岁三款；未解锁项禁用，默认头像随时可恢复。
- `GameState.avatarFrameId` 为本世选择，不写入跨周目收集；旧存档默认无框。
- 存档解析会清理未解锁或非法头像框，已解锁选择可正常往返；没有虚构历史成就。
- 档案头像与剧情左上角同步。关系场景原本隐藏头像区，现仅在佩戴头像框时保留 52px 紧凑头像，不恢复属性栏。

实测：
- 选择两岁框后档案与剧情同步；刷新仍保留；默认头像可恢复。
- 完整版后两款未解锁框禁用；伪造 `responsibility-graduate` 被清理，`young-adult-graduate` 读回正常。
- Demo 显示三款，完整版显示五款，无多余锁定项进入 Demo。

## 性格小像精修

- 保留原有手绘方向，补充毛色纹理、内层瞳色、鼻尖高光、轻微毛发线条和性格色项圈。
- 蓝陨增加不规则斑块与细节，其他毛色保留各自差异；没有更换画风或引入外部图片。
- 32 个毛色／性格组合均重新导出；蓝陨“快乐小吃货”实机检查通过，弹窗、图鉴与纪念图共用提升。

## 素材与实图

- 新增 `avatar-frames/` 五张 SVG，素材总数从 83 增至 88；32 张性格插画同步更新。
- `docs/screenshots/demo-rotation/30-avatar-frame-picker.png`
- `docs/screenshots/demo-rotation/31-avatar-frame-header.png`
- `docs/screenshots/full-version/32-full-story-avatar-frame.png`
- `docs/screenshots/full-version/33-personality-art-refined.png`

`npm run export:art`、`npm run compat:css`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过。


## 最终细节修正：去胡须、去框名、档案回忆物弹窗

- 用户反馈脸部胡须不合适，已移除全部胡须点和胡须线，保留毛色纹理、眼神、鼻尖高光和项圈；32 张性格插画重新导出。
- 头像框选择器移除“默认／幼年／一岁／两岁”等下方文字，仅保留头像、选中下划线和锁定图标；读屏 aria-label 仍完整。
- 新增共用 `KeepsakeDetailDialog`，图鉴与档案回忆物使用同一弹窗，不再各维护一份来源和插画逻辑。
- 档案回忆物 chips 已改为按钮，点击可查看大图、真实本世来源／定义来源和说明，完整版与 Demo 均实测通过。

实图：
- `docs/screenshots/full-version/34-avatar-frame-picker-clean.png`
- `docs/screenshots/full-version/35-profile-keepsake-dialog.png`
- `docs/screenshots/full-version/36-personality-no-whiskers.png`

最终 `export:art`、`compat:css`、`check`、`lint`、双版本构建通过。

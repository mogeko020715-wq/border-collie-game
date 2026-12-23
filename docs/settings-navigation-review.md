# 设置入口调整记录

## 改动

- 移除右上角齿轮按钮。
- 底部导航由四项改为五项：生活、成长册、奇遇图鉴、狗狗档案、设置。
- “设置”继续打开原有游戏设置弹窗，存档、备份与重新开始流程不变。
- 弹窗打开时，底部设置项显示当前状态，并保留 `aria-haspopup="dialog"` 与 `aria-expanded`。

![底部设置入口](screenshots/navigation/01-bottom-settings.png)

## 验证

- 生产预览中点击底部“设置”，游戏设置弹窗正常打开。
- Escape 可关闭弹窗，焦点返回底部设置按钮。
- `npm run check` 通过。
- `npm run lint` 通过。
- `npm run build` 通过。
- 修改在本地完成，线上地址需后续提交并部署后更新。

# 性格符号与 Demo 两岁结局仪式

## 性格形成弹窗

不嵌入完整插画，只替换顶部通用 Sparkles 小符号，保持弹窗原有信息量和阅读节奏。

![谨慎小观察家符号](screenshots/demo-keepsake/59-personality-symbol-careful.png)

| 性格 | 小符号 |
|---|---|
| 谨慎小观察家 | 放大镜与叶片 |
| 智多星 | 钥匙与星光 |
| 快乐小吃货 | 食盆与肉干 |
| 快乐显眼包 | 皮球 |
| 黏人小暖炉 | 爱心 |
| 汪汪外交官 | 大小爪印 |
| 无畏小探险家 | 山峰与旗帜 |
| 快乐永动机 | 太阳 |

同一符号也用于结果页的性格奖励入口。八种 SVG 内容均不同，弹窗内没有额外大图。

## 当前结局顺序

旧顺序是“最后一段结果 → 告别画面 → 信息密集的完整结局”，告别之后又被资料页打断。现改为：

### 第一站：真实片段回望

![真实片段回望](screenshots/demo-keepsake/61-ending-ritual-moments.png)

只显示真实历史中的片段插画、年龄、标题和选择，不显示统计、付费预告或纪念图按钮。

### 第二站：这一世的答案

![这一世的性格答案](screenshots/demo-keepsake/62-ending-ritual-personality.png)

显示最早性格插画、真实结局称号与总结。完整成长手记仍可主动打开，不再是玩家必须经过的信息墙。

### 第三站：以后，一起慢慢长大

![最后的告别画面](screenshots/demo-keepsake/63-ending-ritual-farewell.png)

告别成为真正的最后一步：

- “查看两岁纪念图”直接打开已验收的纪念卡。
- “继续陪它长大”打开完整版说明与存档导出。
- “重新开始”保留原有重开确认。
- 可以返回上一站，底部成长册等导航仍可用。

## 往返与布局修复

实测发现，从完整成长手记返回性格答案时，插画的最低高度使正文溢出并遮挡“走到两岁”。已仅对结局仪式允许插画继续弹性收缩，不改动开场图片高度。随后真实点击验证通过，375×667 仍保持零滚动。

## 验证

- 八种性格符号内容均不同，弹窗没有新增大插画。
- 三步顺序正确，告别页只在最后出现。
- 真实片段、性格答案、完整手记往返、纪念图打开关闭、完整版说明打开关闭均通过。
- 完整版继续使用原结局页，不增加 Demo 仪式。
- `npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 全部通过。
- 已重新执行 `npm run package:minitool`，打包审计通过。
- Demo ZIP 最终入口 `assets/demo-CiBDvFym.js` 已直接检查包含仪式、符号、性格图鉴与物品动画。
- Demo 包 SHA-256：`29aabe1e8cba0e1f9905f2abc403b3d8205888bae628d25f800fe7a26f10e681`。

实现主要为 `PersonalitySymbol.tsx`、`DemoEndingExperience.tsx`、`DemoFarewellCard.tsx` 和 `DogGame.tsx`。上传新 ZIP 后测试端才会更新，本地完成不等于部署。

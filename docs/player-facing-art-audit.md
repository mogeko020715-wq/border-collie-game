# 玩家可见素材与伙伴道具专项审计

日期：2026-12-29  
范围：完整版同住旧互动、四路线相关场景、成长档案、回忆物与素材库  
状态：可验收；未提交、打包或部署

## 发现并修复的问题

| 问题 | 根因 | 修复 |
|---|---|---|
| 猫“玩一会儿布偶”显示小黄鸭 | 新互动写入 `yellow-duck`，场景也按鸭子回退 | 新猫互动不再写玩具 ID；场景按猫＋动作显示独立布偶 |
| 旧猫照片仍是鸭子，背面写小黄鸭 | 旧记录保留鸭子 ID，结果文字也引用鸭子 | 旧 ID 不迁移、不改写历史；视觉忽略猫记录的旧鸭子 ID，背面仅修正物件为布偶 |
| 送小鱼干显示鸭子 | 所有猫动作共用同一默认玩具 | 新增鱼干与碗的独立素材，`gift` 固定使用鱼干 |
| 首次送礼没有对应动效 | 只有 `play` 会触发首次动画 | 首次 play／gift 播放一次短动作；accompany 不播放拉扯，回看不重播 |
| 猫主线与旧互动可能维护两份布偶 | 猫主线原有内部布偶组件 | 提取 `CompanionPropArt`，主线、旧互动、照片和素材页共用 |
| 只有蓝色骨头时成长档案没有玩具 | 名片只检查小黄鸭回忆 | 优先显示本世最爱，其次最近实际玩具；旧数据保留鸭子／骨头回退 |
| 素材总数不一致 | 总数公式漏算 3 张完整版信息卡 | 最终目录、清单与 README 统一为 93 张；分类首页 90 张＋信息卡页 3 张 |

没有新增 `ToyRecord`、玩具稀有度、收藏奖励或鱼干收藏，也没有改变狗伙伴真实玩具分享逻辑。

## 新素材与动画

- `CompanionPropArt.tsx`：布偶和小鱼干 portable SVG。
- 布偶首次互动：拖动、猫伸爪、布偶短摆，1.2 秒后停止。
- 小鱼干首次互动：递出、伙伴低头闻一下、鱼干碗归位，0.9 秒后停止。
- 回看时不重新播放；减少动态效果模式取消动画，最终道具与场景仍完整可见。
- `companion-props.html`：可切换玩布偶、送鱼干和晒太阳，点击照片查看背面；故意给布偶预览传旧 `yellow-duck` 记录以验证兼容。

## 审计结果

- 13 件正式回忆物均有明确绘制分支，未发现正常 ID 落入空白。
- 四路线及伙伴组件中的 `return null` 均为身份、版本或数据保护；未发现有效家庭进入的空白场景。
- 最终 93 张 SVG：全部有 `<svg>`、`viewBox`，无空文件、`NaN` 或 `undefined`。
- `manifest.json` 登记 93 张，实际文件 93 张，无未登记或缺失文件。
- 分类首页 90 张图片逐张滚动加载：`pending=0`、`broken=0`；另 3 张完整版信息卡保留独立页面。
- 未发现其他需要在本轮补画的玩家可见空白素材。

## 真实页面与旧档验证

使用独立临时浏览器与测试存档：

1. 新猫 play／gift：画面分别为布偶、鱼干；存档两动作均无 `toyId`，玩具箱没有新增鸭子。
2. 旧猫 play：存档仍保留 `yellow-duck`，画面显示布偶，背面写布偶；回看无首次动画。
3. 鱼干照片背面：显示真实小鱼干文字。
4. 只有蓝色骨头的档案：成长名片同时显示真实骨头，不再空白。
5. 素材页：减少动态效果下动画为 `none`；晒太阳无道具；预览前后存档不变。
6. 动画总览：伙伴道具嵌入预览实际加载布偶，不是失效框架。

## 实图

- `docs/screenshots/full-version/47-cat-cloth-doll-play.png`
- `docs/screenshots/full-version/48-cat-cloth-doll-photo-back.png`
- `docs/screenshots/full-version/49-cat-fish-gift.png`
- `docs/screenshots/full-version/50-cat-fish-gift-desktop.png`
- `docs/screenshots/full-version/51-profile-blue-bone.png`
- `docs/screenshots/art-assets/companion-props-fish.png`
- `docs/screenshots/art-assets/companion-props-gallery.png`

## 构建

最终 `npm run export:art`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过，仅有既存大包体积提示。

过程中打包嵌套副本和另一剧情文件语法错误曾短暂阻塞全量检查，均已由对应工作流消除；本记录只以最终全量通过结果收尾，不把中间 targeted lint 当作最终验证。

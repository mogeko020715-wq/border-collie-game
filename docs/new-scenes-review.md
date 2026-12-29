# 新增场景交付与审核记录

## 2026-12-26 · 完整版新增六段场景

本批只进入完整版，Demo 精选池、Demo 图鉴与现有节奏不变。源码位于 `src/game/dog-new-scenes.ts`，由 `src/game/dog-story.ts` 接入。

| 事件 ID | 月龄与条件 | 场景与选择 |
|---|---|---|
| `green-dino-tug` | 4 月龄，通用 | 绿恐龙发声玩具；继续拔河，或抢赢后还给主人再玩一局 |
| `crosswalk-cuddle` | 6 月龄，城市 | 斑马线前让主人抱过去，或坐稳等绿灯 |
| `mall-water-share` | 10 月龄，城市 | 商场玩渴后先喝自己的水，或让同伴先喝 |
| `mall-water-ask` | 11 月龄，城市，连续章 | 同伴来喝水；让它喝一点，或请主人添一碗 |
| `sound-button-water` | 9 月龄，经典黑白 | 水碗空了；按 water 按钮，或带主人看空碗 |
| `sheep-circle` | 10 月龄，草原 | 绕大圈聚羊，或先观察队伍；写清风向、羊群位置和老牧羊犬的伏低观察 |

### 镜像水碗连续性

- `mall-water-ask` 设置 `chainOnly: true`，只随 `mall-water-share` 的前次经历出现。
- 前章选择“先喝自己这碗”时，后章写同伴在玩家喝饱后凑近水碗。
- 前章选择“让同伴先喝”时，后章明确同伴刚才还没有喝够，避免同一动作无原因重复。
- 两种历史下，后章两个结果分别引用真实前次选择，不生成匿名无关剧情。

### 验证

- 六段事件的全部选项均可正常结算。
- 水碗双章在两种前章历史下均正确续写，镜像章不会脱离前章单独出现。
- Demo 与 Demo 图鉴均未串入本批事件。
- `npm run check`、`npm run lint`、`npm run build` 全部通过；构建仅有现存的包体积提示。

### Notion 审核同步

新增六行，均为“未审”：

- `green-dino-tug#1`
- `crosswalk-cuddle#1`
- `mall-water-share#1`
- `mall-water-ask#1`
- `sound-button-water#1`
- `sheep-circle#1`

写入前备份前缀：`docs/notion/snapshots/2026-12-26T11-20-29.650Z-before-new-scenes`。

回读确认新增行指纹正确，没有重复行；原有 `potty-praise#1`、`first-duck-toy#1`、`no-petting-today#1` 的人工稿、状态和备注未改。

当前 Notion 为 168 行，源码导出为 173 个变体。以下五个固定伙伴历史变体尚未同步，不能将本批同步表述为全库同步完成：

- `mentor-separation#3`
- `mentor-reunion#5`
- `mentor-reunion#6`
- `mentor-rhythm#5`
- `mentor-rhythm#6`

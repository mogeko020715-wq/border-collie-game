# 成年剧情批次触发条件去重表

状态：21 条候选批次整体退回，仅 4—5 条保留进素材阶段；本文件是去重基准，不是入库凭证
建立日期：2026-12-31
适用范围：`age 24–72`（2—6 岁，完整版全生命周期）全部现有成年事件；对照 `docs/research/adult-story-rewrite.md` 的去重纪律执行
基准数据：`docs/story-pool/source-review.json`（123 事件 / 219 变体）+ 源码实读

## 〇、先立边界：这 21 条为什么整体不合格

1. **年龄事实错误**：3—6 岁是边牧成年期（壮年期），7 岁后才进入老年。边牧正常寿命 12—15 岁，"起身慢、听不清、牙齿退化、关节硬撑"不是这个年龄段的主轴。
2. **版本事实**：完整版 `maxAge: 72`（`src/game/edition.ts`），游戏内不存在 7 岁后的生命阶段。衰退叙事在当前版本里连"后半程"都算不上，是凭空制造。
3. **情绪轴错误**："主人开始照顾它"被建立在身体退化上，等于把游戏换成《观察衰老》。项目边界明确：不靠衰老和悲伤制造价值感。
4. 正确情绪轴（本项目后半程）：

> 小狗有自己的喜好和节奏，主人越来越认得出来，并且愿意顺着这些小事调整生活。

选择来自**个体与当天状态**，不来自年龄衰退。它可以不追球、换玩具、选另一条路，也可以继续跑、继续工作、继续学习。

## 一、触发轴清单（引擎实际支持的条件）

`src/game/dog-story.ts` `EventCondition` + `matchesEventCondition`（L652—664）：

| 轴 | 值域 | 备注 |
|---|---|---|
| `age` | 月龄，1—72 | 组牌按龄排序 |
| `pool` | core / random | core 进入固定牌序；random 参与权重抽取 |
| `season` | 春夏秋冬 / 全年 | |
| `homes` | city / country / grassland | |
| `hasDogCompanion` / `litterTogether` | 布尔 | 多狗家庭、同窝 |
| `hasCatCompanion` / `onlyPet` | 布尔 | |
| `sex` / `coats` / `birthPositions` | 枚举 | |
| `requiredEvents` / `requiredChoices` / `requiredToys` | 历史 / 持有 | **只在出牌时校验**（`continueStory` L1033），不满足=事件从牌堆消失，不报错 |
| `mutexGroup` | 字符串 | 同组互斥，成年区目前无人使用 |
| `weight` / `softLinks` / `followUpId` / `chainOnly` | — | weight 影响抽取；softLinks 仅导航 |

关键推论：**不能用 requiredEvents 做"顺序保证"**（条件不满足事件直接跳过）；同题材避险只有三条路——换场景轴（homes/season）、换物件/关系轴（toy/companion）、换 mutexGroup。

## 二、成年区已占据槽位地图（41 事件，age 24–72）

按主题分组；"已被谁占"列出触发闸口。新候选必须先在本表找到**未被占据的具体差异点**。

### A. 日常节奏 / 作息
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-two-years` | 24 | — | 两岁生日 |
| `adult-daily-rhythm` | 26 | — | 两岁后的日常 |
| `adult-independent-day` | 30 | — | 独处安排；含"跟着阳光挪位置"休息选项 |
| `adult-six-years` | 72 | — | 六岁纪念 |
| `adult-shared-years` | 60 | — | 五岁共同生活 |

### B. 护理 / 健康
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-annual-check` | 26 | — | 秤上铺毛巾、下巴搁置由狗决定 |
| `adult-toothpaste-taste` | 30 | — | 成年口腔护理 |

### C. 随行 / 牵引
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `leash-adult` | 16–20 | — | 步频同步、绳松；含嗅闻随行段落 |

### D. 地区责任 / 工作（草原链有 requiredEvents 闸口）
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-region-duty` | 36 | — | 三岁责任章 |
| `adult-skilled-work` | 40 | — | 熟练工 |
| `adult-weather-duty` | 48 | — | 天气值班 |
| `country-pruning-helper` | 48 | country | 农活帮手 |
| `grassland-hold-space` / `shed-one` / `look-back` / `car-standby` / `comfort-toy-work` / `off-duty-ball` / `teamwork` | 42–70 | grassland + requiredEvents | 草原工作全链 |

### E. 家居变化 / 布置
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-home-rearranged` | 52 | — | 桌子/地毯/窝位/水碗换位，探索新路线 |

### F. 游戏 / 玩具
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-named-toy` | 34 | requiredToys: yellow-duck | 辨认练习 |
| `adult-off-duty-ball` | 52 | grassland + herding | 下班仪式：工作后的旧网球 |
| `adult-old-toy-new-game` | 62 | 同伴 + blue-bone | **人工保护卡（SHA-256 锁定），B 选项已含"让前辈先闻"** |
| `adult-comfort-toy-work` | 70 | grassland + herding | 工作小物件 |

### G. 关系 / 同伴
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| mentor 链：`mentor-separation`→`mentor-reunion`→`mentor-rhythm` | 28/34/42 | hasDogCompanion + 非同窝 | 分别→重逢→默契 |
| 好朋狗链：`good-friend-street-reunion`→`good-friend-water-rest`→`adult-friend-pause` | 26/35/50 | requiredEvents 链 | 重逢→歇脚→相处 |
| `adult-old-friend` | 56 | — | 熟悉的伙伴 |
| `adult-guide-younger` | 64 | — | 引导年轻伙伴（已含"让位"空间） |
| `multi-dog-name-turns` / `cat-sofa-three-hundred` / `only-pet-bed-pleading` | 32/29/38 | 家庭结构闸口 | 多狗/猫/独宠 |
| `grassland-teamwork` | 64 | 同窝 + herding | 同窝分边 |

### H. 嗅闻
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-scent-team` | 56 | — | 嗅闻合作 |

### I. 默契 / 长期关系
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-longtime-magic` | 68 | — | 眼神/动作默契；牵引绳+水杯+不赶时间 |
| `owner-wrong-cue` | 8（幼年） | random | 主人口令说错，狗等口令统一 |

### J. 帮手
| 事件 | age | 闸口 | 占据点 |
|---|---|---|---|
| `adult-little-help` | 44 | — | 生活里的搭把手 |

## 三、21 条候选逐条去向

| # | 候选 | 结论 | 依据 |
|---|---|---|---|
| 1 今天不追了 | 并入 | `adult-independent-day`、`adult-longtime-magic` 已有主动休息/不赶时间选项 | A、I 组 |
| 2 路线换了一条 | 合并→幸存#3 | 与 19 同核 | C 组 |
| 3 让位 | 撤回 | `adult-guide-younger` + `adult-old-toy-new-game` B 选项已覆盖 | F、G 组 |
| 4 主人今天走得慢 | 撤回（无新细节） | `leash-adult` 步频同步 + `adult-longtime-magic` 不赶时间；除非换新轴（如主人生病），详见第五节 | C、I 组 |
| 5 秤上不挣扎了 | 撤回 | 逐字撞 `adult-annual-check`（毛巾/站秤/下巴搁置） | B 组 |
| 6 站起来要数三下 | 禁用 | 身体退化轴 | 〇 |
| 7 楼梯口犹豫了 | 禁用 | 身体退化轴 | 〇 |
| 8 水碗挪近了 | 撤回 | `adult-home-rearranged` 水碗换位 + 日常推水碗细节 | E 组 |
| 9 飞盘换成球 | **幸存** | 保留为"当天游戏偏好"，非身体降级；与下班球的差异见第四节 | F 组 |
| 10 嗅闻比跑更开心 | 并入 | `leash-adult` 嗅闻随行 + `adult-scent-team` | C、H 组 |
| 11 没听见 | 禁用 | 召回主题 + 听力衰退双重问题 | C、〇 |
| 12 夜里的影子 | **幸存（限改编）** | 只写普通误认+安抚；禁写视力变差 | I 组相邻 |
| 13 家具没挪 | 撤回 | `adult-home-rearranged` 现有版本就是探索新路线 | E 组 |
| 14 软一点的粮 | 禁用 | 牙齿退化轴 | 〇 |
| 15 防滑垫 | 禁用 | 既有新地毯 + 身体退化 | E、〇 |
| 16 牵引绳换了根短的 | 撤回 | 世代交替牵强，信息量不足 | C 组 |
| 17 旧口令，新意思 | **幸存（全批最优）** | 执行口令→生活暗号，有真实区别空间 | I 组 |
| 18 年轻狗来接班 | 撤回 | 直接撞 `adult-guide-younger` | G 组 |
| 19 今天走半圈 | 合并→幸存#3 | 与 2 合并 | C 组 |
| 20 窝挪进了屋 | 撤回 | `adult-home-rearranged` 窝位变化 | E 组 |
| 21 六岁半的太阳 | 撤回 | `light-spot` + `adult-independent-day` 挪窝晒太阳已覆盖；且 age 78 超出完整版上限 72 | A 组 |

## 四、幸存候选的触发槽位设计（素材阶段准入标准）

每条必须补：真实来源、借用的具体动作、与第二节占据点的差异、档案条件（SOP 要求）。不满足即撤回，不以"方向正确"豁免。

### 幸存 1：`adult-cue-evolved`（旧口令，新意思）——优先级最高
- **槽位**：I 组（默契/长期关系），age 46–56，random pool，weight 4，season 全年
- **差异点**：`owner-wrong-cue` 是主人说错、狗等待；`adult-longtime-magic` 是非语言眼神/动作。本卡写**语言线索**：同一个口令词在多年共同生活中被双方赋予了新含义（如"走了"从随行指令变成"先陪主人收尾"的约定）。
- **闸口设计**：无条件（universal）；不挂 requiredEvents（避免被出牌时跳过）。与 `adult-longtime-magic` 用 age 错开 + mutexGroup 可选（建议新组 `cue-family`）。
- **待核素材**：犬类对语调/情境线索 vs 字面词义的理解；已知名词学习研究（Rico 快映射、Chaser 词汇）能否支撑"旧词新义"而非"新词学习"——两者机制不同，必须分清。

### 幸存 2：`adult-game-switch`（飞盘换成球）
- **槽位**：F 组（游戏/玩具），age 44–58
- **差异点**：`adult-off-duty-ball` 是草原工作后的仪式奖励（闸口 grassland+herding）；本卡写**一次游戏 session 内的主动切换**：追逐类游戏中途，小狗改用另一种玩法（衔回/嗅闻/拔河）。禁止写成"跑不动了所以换轻的"。
- **闸口设计**：**不得**带 grassland+herding 闸口（那是下班球的地盘）；建议无条件 universal 或 city/country，与下班球天然分流。
- **待核素材**：成年犬玩耍风格偏好、游戏内 arousal 自我调节（切换玩法是正常行为）；真实动作细节（把飞盘放回去、换叼另一只玩具、看主人反应）。

### 幸存 3：`walk-route-choice`（合并 2+19：小狗今天自己选路线）
- **槽位**：C 组（随行/牵引），age 38–50
- **差异点**：`leash-adult` 写步频同步（怎么走路）；`grassland-look-back` 写工作中的回望（工作场景）。本卡写**路线决策权**：主人把"今天走哪条"交给小狗，小狗选了一条不常走的路，主人接受。
- **闸口设计**：universal；season 可选（春秋气味丰富更合理）。与 `leash-adult` 用 age 错开。
- **边界**：写"主人接受小狗今天的选择"，不写"衰老后走不动所以走半圈"。

### 幸存 4：`night-shadow-mistake`（夜里的影子，限改编）
- **槽位**：I 组相邻（random pool），age 40–56，weight 3
- **差异点**：`thunder-night` 是雷雨恐惧（loud-night mutex）；本卡写**夜间普通误认**：影子/声响被误判，主人开灯/出声安抚。是生活小事故，不是健康信号。
- **硬约束**：禁写视力/听力退化。犬夜视能力实际优于人，误认动机必须落在睡眠状态、气味被遮蔽、形状歧义等真实可辩护处。
- **闸口设计**：season 冬季（夜长，误认场景自然）；不与 loud-night 同 mutex（性质不同）。

### 幸存 5：`walk-slower-today`（主人今天走得慢）——观察名单，默认撤回
- 无新真实细节则**撤回**。若未来出现新轴（如主人生病/疲惫，小狗主动配合放慢并陪伴），那是主人侧生活事件，需先查 `adult-little-help` 边界，再单独提案。当前的"它懂得放慢"是泛化默契换皮。

## 五、素材搜集方向修正（替代"老年边牧退化"检索词）

禁用检索词：老年边牧退化、关节、视听衰退、牙齿退化、老年护理。
改用方向：

| 方向 | 支撑哪个幸存 | 已有材料 |
|---|---|---|
| 成年犬玩耍风格偏好 / session 内玩法切换 | game-switch | `adult-story-materials.md` 待补 |
| 词汇理解：语调、情境线索、旧词新义（区别于新词学习） | cue-evolved | `adult-story-rewrite.md` §四.1 有 Chaser，角度不同需新来源 |
| 狗主导的散步 / 路线选择（sniffari、decompression walk） | walk-route-choice | 待查 |
| 犬睡眠与觉醒状态、夜间误认的真实案例 | night-shadow-mistake | 待查 |
| 家庭生活习惯暗号、日常仪式 | cue-evolved 备选 | 待查 |

每条按 SOP 登记：来源、借用动作、与现有事件差异、档案条件。

## 六、下一步

1. 用户确认幸存 4—5 条的去留（尤其 #5 是否直接撤回）。
2. 按第五节方向补查真实素材，登记进本文件或 `adult-story-materials.md`。
3. 素材合格 → 文本包 → 源码接入，全程遵守 `docs/story-workflow.md`；`adult-old-toy-new-game` 保护卡不得触碰。

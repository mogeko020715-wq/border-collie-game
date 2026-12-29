# 成年剧情重写：真实素材转化与全池去重

状态：十六段已按审核版接入完整版，本地历史条件、双版本与实机验证通过，未发布
建立日期：2026-12-29
适用范围：`adult-story-text-pack.md` 中除人工保留卡外的 15 个候选；不是游戏已接入内容

## 一、人工版本保护

`adult-old-toy-new-game` 整卡保留，包括标题、条件、正文、选项、提示、结果和数值。不得因本轮重写、数值审核或格式化而改动。

- 保护范围：从 `### adult-old-toy-new-game` 标题起，到下一个 `###` 标题前。
- 锁定区块 SHA-256：`f91cb6d0597f6b70f75d6d919efea33b8afc493f0e93265a58da98fd85f1dac2`。
- 交付时必须重新计算并逐字比较；不能只凭“没有印象改过”声明保留。

## 二、去重基准

- 全量对照：`docs/story-pool/source-review.json`，当前 123 个事件、219 个实际文案变体。
- 重点人工复核：`src/game/dog-mature-years.ts`、`dog-second-scenes.ts`、`dog-relationship-events.ts`、`dog-new-scenes.ts`、`dog-inbox-events.ts`。
- 不只比较标题。逐条检查正文动作、物件、场景、两个选项、结果和情感落点。
- 字面相似度只能辅助召回，不能证明语义不重复；最终需人工通读相似候选。
- 同一主题可以存在连续成长，但后章必须增加新的真实动作、地点、对象或关系变化。仅更换月份、玩具名或“主人这次没催”不算新剧情。

## 三、原稿直接重合与处理决定

| 候选 | 已确认的重合 | 处理 |
|---|---|---|
| `adult-old-friend-route` | `adult-old-friend`：闻树枝、并肩走旧路 | 撤回原场景，重新找成年社交素材 |
| `adult-owner-new-habit` | `adult-longtime-magic`：牵引绳、水杯、等待 | 撤回原场景，不再写泛化“主人学会等待” |
| `grassland-independent-task` | `grassland-drive-away`：主人在后、带队入栏 | 撤回原场景，改为真实修正或不同任务 |
| `adult-six-years-album` | `adult-shared-years`、`adult-six-years`：旧物、照片、今天出门 | 撤回相册序章，六岁不再多办一次相册结局 |
| `adult-mentor-handoff` | `mentor-rhythm`：前辈让位、换你带路 | 撤回让位场景，重新寻找同住工作犬材料 |
| `adult-old-toy-new-game` | 原稿与 `mentor-reunion` 同为蓝骨头拔河 | **人工版本保留，不改** |
| `adult-named-item` | `adult-little-help`：辨认并叼回物品 | 原纸巾／拖鞋方案撤回，换真实任务 |
| `grassland-gate-position` | 多张草原卡已有压低、绕外、入栏 | 不再只换门口位置，需真实的新问题 |
| `adult-revisit-place` | 与 `adult-public-confidence` 共用商场、门口、树荫选择 | 两卡不能只做同场景两次徘徊，需重新分配题材 |
| `adult-rest-choice` | `adult-independent-day`、`adult-longtime-magic` 均有休息收束 | 重新寻找成年恢复、护理或下班转换细节 |
| `adult-annual-check` | 体检主题可保留，原稿仍是常规项目清单 | 用具体检查或合作护理动作重写 |
| `adult-named-toy` | 原两件玩具闻味辨认没有体现研究中的类别迁移 | 保留认知方向，按真实研究重做 |
| `grassland-shed-one` | 分群技术有独立性，但原稿动作较概括 | 找指定牲畜与分群的真实细节，避免与聚拢混写 |
| `grassland-look-back` | 与带回离队小羊的旧卡接近 | 必须写出回望特有的视线、距离与判断 |
| `grassland-teamwork` | 原稿把双狗合作写得过于天然 | 按真实 brace 训练重写 |

## 四、已补查的真实材料与可用细节

### 1. Chaser：从另一间房取物、类别和大小

来源：[AKC：Remembering Chaser, the Smartest Dog in the World](https://www.akc.org/expert-advice/news/remembering-chaser-the-smartest-dog-in-the-world/)

- 具体事实：John Pilley 先给蓝色球命名；第三天 Chaser 能从另一间房取回它。
- 她不仅知道每个玩具的专名，还知道“球”这个类别；可以被要求找“另一个球”，也能区分更大、更小、更快、更慢等概念。
- 学习通过游戏和正向强化进行，不强迫她完成。
- 可转化：换一个地点后仍能找指定物；从同一类别中找“另一个”；按大小而不是只按气味找物。
- 不再采用：两件熟悉玩具摆在地上闻一遍，然后宣称学会复杂辨认。不能把 Chaser 的千词能力写成所有边牧的默认能力。

### 2. 双狗 brace：短课、分边和不同指令

来源：[South African Sheepdog Association：Working More Than One Dog](https://sasda.za.net/more-than-one-dog)

- 具体事实：双狗合作前，两只狗都应先各自达到较熟练阶段，并习惯不同指令；停止口令可以共用。
- 初期一只狗在主人身边等待，另一只工作，短练后交换，不能过度训练。
- 熟练后两只狗可从左右出发，位于羊群后方约十点和两点位置；绕行幅度不同的狗需要错开出发。
- 真实困难：有的狗想包办工作，有的过分敏感；并非所有狗都适合搭档，也不能强迫组合。
- 可转化：同窝伙伴一次只练一小段；一只工作、一只等待再交换；分边时不抢同伴位置。
- 不再采用：没有训练铺垫就让两只狗自动分工、完美聚拢羊群。

### 3. 真实农场工作：修错、任务变化和持续观察

来源：[AKC：Work Hard, Play Hard, Border Collies](https://www.akc.org/expert-advice/family-dog/work-hard-play-hard-border-collies/)

- 具体事实：农场工作不同于按固定路线执行的比赛；主人给较宽的方向，狗实时作决定。
- 有经验的训练者更看重狗能否修正错误，而不是从不犯错。
- 工作可能是远距离聚拢、围栏里的细活，也可能只是等待、观察和给人留位置。
- 好工人会按任务调整压力，并非一直处于高强度运动。
- Maze Runner 三岁在赛场出现恐惧，训练者把重新建立信心、再次与她一起进入赛场视为重要经历。
- 可转化：农场任务中的绕错与修正；特定场地重新建立安心；工作后真正下班。
- 改编边界：资料没有详述 Maze 的每个训练步骤，不能虚构某种器械或脱敏方法就是她实际接受的治疗。

## 五、每条进入文本前的交付字段

1. 真实来源链接、实际查到的动作或案例。
2. 本卡借用的一个核心细节，以及为了游戏做了哪些安全／家庭化改编。
3. 与现有事件的区别：具体列出相近事件 ID 和不再使用的旧动作。
4. 与本次其他候选的区别，避免新稿内部再次重复。
5. 档案条件：地区、家庭、真实玩具、伙伴和历史选择，不能凭空补齐。
6. 每卡只保留一个核心场景、一个选择和一个短结果；真实素材不堆成科普段。

未完成上述字段前，不把新稿写入正式候选，不更新为可接入状态，不新增剧情池事件行。


## 五、第二轮专项材料

### 合作护理与家庭健康

- [Fear Free：Chin Rest Tips](https://fearfreepets.com/calm-collaborations-chin-rest-tips-trainer-video/)：动物可以学习主动走上体重秤，或把下巴放在人腿上的毛巾里，在接受护理时保持位置；逐步加入环境和他人，不靠强行固定。
- [VCA：Brushing Your Dog's Teeth](https://vcahospitals.com/know-your-pet/brushing-teeth-in-dogs)：先用手指或软布接触少量牙齿外侧，再让狗尝宠物牙膏；牙膏可有禽肉、牛肉等口味，不能用人类牙膏，初次只刷少量牙。
- [PDSA：Grass Seeds in Dogs](https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/grass-seeds-in-dogs)：长草活动后检查脚趾缝、腋下、眼周和耳朵；表面种子及时移除，怀疑进入身体时交给兽医。
- [康奈尔大学兽医学院：Summer Heat Safety Tips for Dogs](https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/summer-heat-safety-tips-dogs)：沥青比气温更烫；人手或赤脚接触约十秒都觉得难以接受时，也不适合狗走。提供阴凉、饮水，活动放到较凉爽时段。

### 城市、嗅闻与社交

- [AKC：Maze Runner 等真实边牧](https://www.akc.org/expert-advice/family-dog/work-hard-play-hard-border-collies/)：三岁 Maze Runner 在赛场出现恐惧，主人把重新建立信心、再次一起进入赛场视为重要成果。资料未提供具体脱敏步骤，不能编造她的训练器械或疗程。
- [AKC：Scent Work Gave Finn a Job](https://www.akc.org/expert-advice/sports/akc-scent-work-finn/)：Finn 从对人狗紧张、精力旺盛，到在多个藏点搜索中表现专注；主人也要学会读懂狗发现气味后的提示。晚上可在室内外布置多个藏点。
- [Patricia McConnell：What's the Key to Polite Dog Play?](https://www.patriciamcconnell.com/theotherendoftheleash/whats-the-key-to-polite-dog-play/)：Maggie 在追逐后停下闻树枝，Willie 就停止继续邀请；Poppy 奔跑中停下，Skip 也自己停住。礼貌玩耍的核心是暂停是否被尊重，而非永远玩在一起。

### 草原与工作

- [Working Sheepdog：Carew Has Hidden Talents](https://sheepdog-training.com/working-sheepdog-carew-has-hidden-talents/)：需要狗以前，两只狗都留在车里；到铁路桥才放一只工作。长草让狗看不见整群，需多次 look back。Carew 在压力下会叼短棍，记录者认为这能帮助她安定；游戏不得模仿用长树枝逼羊。
- [AKC：Gracie the Border Collie Ranger](https://www.akc.org/expert-advice/lifestyle/border-collie-ranger-keeps-watch-national-park/)：Gracie 训练动物远离游客区但不接触动物，下班后的奖励是追网球；工作与生活有明确切换。
- [AKC：Identify Toys by Name](https://www.akc.org/expert-advice/training/dog-trick-identify-toys-by-name/)：逐步增加附近物品和距离，可让狗去另一间房找指定玩具；选错时退回容易的步骤，不用惩罚。

## 六、十五个重写位的场景地图与结构变更

以下只确定素材与场景，不代表全文已经写完。新 ID 替换原候选 ID，月龄不变；条件变化在接入时单独审核。

| 原候选 | 新事件与素材 | 独有场景及不再使用的旧内容 |
|---|---|---|
| `adult-annual-check` | **同 ID，26 月龄**；Fear Free 合作护理 | 防滑毛巾铺在体重秤上，狗主动站秤或把下巴放进毛巾；不再逐项念体检清单 |
| `adult-rest-choice` | **`adult-toothpaste-taste`，30 月龄**；VCA 家庭刷牙 | 先尝宠物牙膏、用软布擦少量牙；不再写回软垫睡觉 |
| `adult-named-toy` | **同 ID，34 月龄**；Chaser 与 AKC 玩具命名 | 指定玩具被放到另一间房，逐步增加距离；不再两件玩具摆鼻子下闻味 |
| `adult-public-confidence` | **`city-training-ring-confidence`，30 月龄，城市**；Maze Runner | 有真实运动训练记录时，重新走近练习场，可在场边做熟悉动作；不再商场门口徘徊 |
| `grassland-gate-position` | **`grassland-hold-space`，42 月龄，草原**；真实农场 holding space | 主人检查羊蹄时，狗守住位置给羊留空间；不再只是换边让羊入栏 |
| `grassland-shed-one` | **同 ID，44 月龄，草原**；农场按名字／指定对象分群 | 以训练中认识的特定母羊为目标，带出它或守住其他羊；不再无差别分出任意一只 |
| `grassland-look-back` | **同 ID，46 月龄，草原**；Carew 的长草回望 | 高草挡住羊，狗需要沿来路回去确认；不再靠恰好听到一声小羊叫 |
| `adult-named-item` | **`country-grass-seed-check`，48 月龄，乡村**；PDSA | 田埂回来后检查脚趾缝、腋下和耳朵，只梳下表面草籽；不再叼纸巾或拖鞋 |
| `adult-old-friend-route` | **`adult-friend-pause`，50 月龄，需好朋狗历史**；McConnell 玩耍暂停 | 朋友停下闻草，你也停，或等它决定是否再来；不再闻树枝、喝水、重走旧路 |
| `adult-mentor-handoff` | **`adult-off-duty-ball`，52 月龄，草原**；Gracie 下班网球 | 羊群回栏后主人取出球，工作真正结束；不再前辈让位或继续带队 |
| `adult-revisit-place` | **`city-hot-pavement`，54 月龄，城市、夏季**；康奈尔热地面安全 | 手背试路面、选阴凉或等傍晚；不再重复商场和紧张恢复 |
| `adult-owner-new-habit` | **`adult-scent-team`，56 月龄，通用**；Finn 嗅闻合作 | 狗用坐下或鼻尖示警，主人按狗的提示找藏点；不再牵引绳、水杯和等待 |
| `grassland-independent-task` | **`grassland-car-standby`，58 月龄，草原、夏季清晨**；Carew 工作前留车 | 看到羊不等于马上工作，到桥口被叫到才跳下车；不再独立带队入栏 |
| `adult-old-toy-new-game` | **人工版本原样保留，62 月龄** | 不改任何文字或数值 |
| `grassland-teamwork` | **同 ID，64 月龄，同窝草原**；SASDA brace | 两只已分别训练的狗按不同绕行幅度错开出发，到十点和两点位置短练；不再天然完美分工 |
| `adult-six-years-album` | **`adult-comfort-toy-work`，70 月龄，草原**；Carew 压力下叼物 | 用安全短布条代替长树枝，叼住并等主人靠近，或放下后退；不再第二本相册与重复合影 |

## 七、接入前仍需逐卡核对

- 城市运动场必须有真实运动训练历史，不能反推小狗曾参加比赛；只改编为练习场。
- 草原双狗卡需分别具备工作训练基础；不把聪明属性当作已经掌握 brace。
- 好朋狗卡继续读取真实连续经历，不生成匿名朋友。
- 指定玩具只使用真实玩具记录；没有玩具时不伪造旧玩具。
- 草籽只写表面检查和移除，不让主人徒手处理深入皮肤或耳道的异物。
- 夏季留车场景主人始终在车旁、清晨凉爽，不写成把狗单独留在高温车辆中。
- 短布条只用于安定和等待，不接触羊、不驱赶带崽母羊，不把 Carew 的危险动作当成推荐玩法。


## 八、第一组成稿与去重拦截记录

### 草籽方案撤回

- 在全池检索中发现 `autumn-seeds#1`（`src/game/dog-expansions.ts`）已有“带回家一身秋天的草籽”、主人用梳子和毛巾摘除的情节。
- 因此撤回 `country-grass-seed-check`，即使 PDSA 资料真实，也不能作为新事件接入。
- `adult-named-item` 的替换方向改为 **`country-pruning-helper`，48 月龄，乡村**。
- 新素材仍来自 [Gracie](https://www.akc.org/expert-advice/lifestyle/border-collie-ranger-keeps-watch-national-park/)：主人修剪灌木时，她会主动把枝条拉出来。
- 游戏只使用无刺、轻质短枝；主人先收好剪刀，狗可拖小枝到筐边，或把粗枝留给主人。不得把枝条写成武器，不接触带刺植物或危险修剪动作。

### 第一组全文位置

`docs/tasks/adult-story-rewrite-draft.md`

| 事件 | 实际采用的真实细节 | 人工复核的最近旧卡与明确区别 |
|---|---|---|
| `adult-annual-check` | 防滑毛巾、主动站上体重秤、下巴放置 | 不同于疫苗卡的听诊器、肉干交易；本卡核心是自愿参与称重和护理 |
| `adult-toothpaste-taste` | 禽肉味宠物牙膏、软布擦少量牙外侧、初次只刷一边 | 全池没有牙膏／家庭刷牙场景；不同于乳牙纪念和医生检查 |
| `adult-named-toy` | 指定玩具换到另一间房，逐步增加寻找距离 | 不同于第一只鸭子、整理玩具和偶然捡钥匙；本卡是名字与地点变化 |
| `city-training-ring-confidence` | 真实运动史、练习场入口、场外熟悉游戏或只观察 | 最近旧卡为 `training` 的幼年接盘；本卡不比赛、不比技巧，只写成年后的场地安心 |

- `city-training-ring-confidence` 已核对 `dog-skills.ts`：仅 `training` 的“直接表演接飞盘”能提供 `frisbee` 历史，条件不会用聪明属性反推技能。
- 对全池 219 个变体做了中文四字片段召回，四卡最高字面相似度均低于 1%；此结果只用于发现字面重合，不代替上述人工场景复核。
- 本组尚未并入正式文本包，未改人工旧骨头卡，未新增剧情池事件行。


## 九、第二组成稿与去重结果

全文位置：`docs/tasks/adult-story-rewrite-draft.md` 第二章。

| 事件 | 真实细节与游戏改编 | 去重结论 |
|---|---|---|
| `grassland-hold-space` | 真实农场中狗给人留位置、按任务调整压力；改编为主人检查羊蹄时守门 | 与 `grassland-drive-away` 的带羊移动、入栏不同；本卡羊不转场，核心是 stationary holding space |
| `grassland-shed-one` | 农场按指定牲畜分群；以主人指引的蓝布记号替代狗听懂完整人话 | 现有卡没有指定个体和分群栏；选项分为沿外圈带出与守住其余羊 |
| `grassland-look-back` | Carew 在高草里看不见羊，需多次回望；本卡可用草味或小土坡确认 | 不同于旧卡听见离队小羊再带回；本卡先解决“看不见”的问题 |
| `country-pruning-helper` | Gracie 在主人修灌木时主动拉枝；使用无刺轻短枝且主人先收剪刀 | 全池未查到修枝、灌木或果树修剪场景；不是叼玩具、树枝追逐或草籽清理 |

- 回望正文已删除“熟悉的回望口令”，避免用基础牧羊记录反推专项训练历史；改为主人现场指向来路并发出口令。
- 四字片段召回中，本组与现有变体最高字面相似度为 `grassland-hold-space` 对 `grassland-drive-away` 的 1.2%，其余最高均低于 1%。字面结果不代替上表的人工语义审查。
- 本组仍未并入正式候选，未改人工旧骨头版本。


## 十、第三组成稿与热路面方案撤回

### 热路面不进入重写

- 全池复核发现 `summer#1` 已有“盛夏的柏油路发烫，主人把散步改到清晨”。
- 因此撤回 `city-hot-pavement`，即使手背试路来自康奈尔，也不把温度主题再包装成新卡。
- `adult-revisit-place` 最终替换为 **`city-park-bird-boundary`，54 月龄，城市**。
- 来源仍为 [Gracie](https://www.akc.org/expert-advice/lifestyle/border-collie-ranger-keeps-watch-national-park/)：真实工作犬可在公园、机场等公共空间管理鸟类，且 Gracie 被要求不接触动物。
- 游戏改为管理人员指引的公园练习：主人使用长绳，狗沿外圈慢走或停在垫子外侧，让鸽子自己离开；不追鸟、不接触羽毛、不制造惊飞场面。

### 第三组全文与复核

全文位置：`docs/tasks/adult-story-rewrite-draft.md` 第三章。

| 事件 | 真实细节 | 与旧卡的差异 |
|---|---|---|
| `adult-friend-pause` | Maggie 停下闻草时 Willie 停止邀请；Poppy 停跑时 Skip 也停 | 不再闻树枝打招呼、分水瓶或重走旧路；本卡是追逐中的暂停是否被尊重 |
| `adult-off-duty-ball` | Gracie 工作后的网球奖励 | 不是幼年接盘训练，也不是与前辈共享旧骨头；本卡是从牧羊状态切换到下班游戏 |
| `city-park-bird-boundary` | 公共空间鸟类管理、长绳和无接触 | 不是追鸭、追自行车或牧羊；本卡重点是宠物狗在管理场景里克制而不是兴奋追逐 |
| `adult-scent-team` | Finn 多藏点搜索和主人学习读狗的示警 | 不是漏食玩具或按按钮要水；本卡由狗发现藏点并用坐下／鼻尖告知主人 |

- 所有本组卡与现有变体的最高四字片段相似度均低于 1%；已另做上述场景与动作人工复核。
- 城市鸟类管理明确管理人员指引、长绳、外围、无接触，不把公共安全工作写成宠物自行追鸟。
- 嗅闻使用训练专用封闭气味盒，不让狗舔食或拆吞未知气味物。
- 本组未并入正式候选，人工旧骨头版本仍未改动。


## 十一、最后三组与全稿复核

### 最后一组全文

| 事件 | 真实细节与安全改编 | 去重结论 |
|---|---|---|
| `grassland-car-standby` | Carew 记录中狗在工作需要出现前留在车里；限定夏季清晨、主人在旁、通风 | 不是汽车初体验，也不是独立带队；本卡核心是不到工作位置就不下车 |
| `grassland-teamwork` | SASDA brace 的分别训练、不同绕行幅度错开出发、分边短练 | 不是天然同步或一起追羊；要求双方有训练背景，不能只看聪明属性 |
| `adult-comfort-toy-work` | Carew 在压力下叼熟悉物件；改用柔软短布条，主人及时靠近，不接触母羊和小羊 | 不是前辈让位、玩具拔河或危险树枝驱赶；本卡是压力下安定与等待 |

### 全稿检查

- 15 个重写事件均有唯一 ID、两段正文、两个选项及完整的 label／hint／effect／result。
- 人工 `adult-old-toy-new-game` 未写入草稿，锁定区块哈希复核仍为 `f91cb6d0597f6b70f75d6d919efea33b8afc493f0e93265a58da98fd85f1dac2`。
- 新稿内部最高四字片段相似度出现在留位与留车之间，为 11.7%；人工复核后一个是羊蹄检查时守空地，一个是桥口前留车，并非同一场景。未仅凭词频判定合格或退回。
- 已移除无依据的熟悉口令、主人性别代词，以及与好朋狗暂停无关的主人信任加成。
- `goodFriendFor` 当前是 `src/game/dog-second-scenes.ts` 内部函数。实际接入时必须共享现有访问器或把事件放在同一模块，不得另造固定朋友名或复制一套随机命名逻辑。
- 本批仍是待人工审核的候选，不是已接入事件；数值也未经过现有属性曲线校准。


## 十二、合并、保存与最终验证

- 正式候选：`docs/tasks/adult-story-text-pack.md`。15 个重写事件与分组验收草稿一致，人工 `adult-old-toy-new-game` 整卡与重写前备份逐字一致。
- 重写前备份：`adult-story-text-pack.before-real-material-rewrite.md`；初始原稿 `adult-story-text-pack.original.md` 未覆盖，供审核台左右对照。
- `story-inbox.md` 的 S052—S067 已更新为最终事件与真实来源，S065 标记人工保留。
- 审核台及服务端必需 ID 已同步为最终 16 项；共享 API 返回全部 ID，人工文本和“心情 +3”均在。
- 实际浏览器显示 16/16 候选；无修改保存后项目 Markdown 逐字不变，临时对照文件已删除。
- `npm run export:companion-text-pack`、`npm run sync:story`、`npm run lint`、`npm run check`、`npm run build` 最终通过。构建只有既有大包体积提示。
- 双池最终为 67 条正式灵感＋4 条人工草稿；剧情池 123 个事件／219 个变体，未接入候选没有生成事件行。
- 实图：`docs/screenshots/inbox/adult-research-rewrite-editor.png` 与 `adult-human-version-preserved.png`。
- 仍需人工文本审核、数值校准、真实条件映射、成年 core 组牌与游戏内验收；当前不能计为新增可玩剧情。


## 十三、正式源码接入与实机验收（2026-12-29）

用户已批准接入。正式文件为 `src/game/dog-adult-life.ts`，16 个事件以 `pool: 'core'` 加入 `ADULT_EVENTS`；人工旧骨头文字和数值与审核 Markdown 逐字一致。

### 历史与版本处理

- `EventCondition` 新增 `requiredEvents`、`requiredChoices`、`requiredToys`。
- 幼年初始组牌只保留可能的未来卡；`continueStory` 推进到对应卡时才按最新成长册和玩具记录判断，未满足时跳过，不显示空白或伪造经历。
- 飞盘仅接受 `training` 的“直接表演接飞盘”；好朋狗需要两段连续经历；黄鸭与蓝骨头读取真实玩具记录，旧档中的合法旧物也可满足。
- `goodFriendFor` 从 `dog-second-scenes.ts` 共享，前辈与同窝继续读取 `dogMentorFor`。
- Demo 仍按 24 月龄截断，初始与完整流程均为 20 段，不含新卡。

### 验证证据

- 16 卡标题、栏目、月龄、正文、选项、结果和数值与审核 Markdown 全部一致。
- 完整版初始候选牌组实测 39—50 段；随机历史筛选后的完整流程为 37—47 段，条件不满足的卡不进入。
- 城市／乡村／草原各两种选项策略，共 180 次完整流程，存档往返与历史唯一性通过。
- 固定朋友、黄鸭、蓝骨头、旧档旧物、同窝与非对应家庭的定向用例通过。
- Demo 三地各 10 次完整流程均为 20 段，无新卡。
- 真实页面通过备份导入并点击：牙膏正文与结果、乡村修枝正文与结果、旧骨头正文与“让给它先闻”结果；真实前辈“阿黄”显示正确。
- `compat:css`、`lint`、`check`、双版本构建通过。

### 审核数据与实图

- 剧情池现有 139 个事件、243 个变体，新增 24 个审核变体，无人工稿冲突。
- `adult-research-rewrite-editor.png` 与 `adult-human-version-preserved.png` 保留文本审核台对照。
- 游戏实图位于 `docs/screenshots/full-version/`：`adult-life-toothpaste-desktop.png`、`adult-life-toothpaste-result-desktop.png`、`adult-life-pruning-mobile.png`、`adult-life-old-toy-mobile.png`、`adult-life-old-toy-result-mobile.png`。
- 测试 JSON 已删除，真实玩家存档未读取或清空。旧完整版牌组仍可读取；新增卡不反向伪造旧历史，是否额外做旧牌组内容迁移不属于本批。
- 本地接入与实机验收完成，未提交、打包、推送或发布。

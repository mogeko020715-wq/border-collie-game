# 剧情池备选库（0~2 岁真实成长向）

本文件是 `RANDOM_EVENTS` / `ADULT_EVENTS` 的**备选素材池**，非成品代码。选题原则是"真实边牧 0~2 岁会经历的成长节点与逸闻"，再按开局随机档案（出生地 / 性别 / 毛色 / 同窝与排行 / 家庭伙伴）分流。成文时一律遵守 `docs/text-style-guide.md`。

## 真实成长时间轴（选题依据）

| 月龄（= 事件 age） | 真实节点 | 可写的戏 |
|---|---|---|
| 0~1 | 约 2 周睁眼、3 周有听觉，靠嗅觉找妈妈 | 世界先有声味后有光 |
| 1~2 | 3~4 周开始离乳、吃泡软粮；同窝打闹学"咬合抑制" | 第一次吃饭 / 咬疼兄弟被凶 |
| 2~3 | 8~10 周第一恐惧期；3~14 周社会化窗口；8~12 周到新家 | 突然怕塑料袋 / 认识世界要趁小 |
| 3~6 | 换牙（已有：乳牙、拖鞋） | — |
| 3~5 | 尴尬期：掉奶膘、毛稀腿长的"细狗"；耳朵一立一塌 | 被路人叫细狗 / 耳朵开会 |
| 4~8 | 牧羊本能显现：盯（eye）、伏低（stalk）、追移动物、轻咬脚跟 | 管理一切会动的东西 |
| 5~7 | 追影子/光斑等专注行为的萌芽，需要引导转移 | 墙上的光斑必须被抓住 |
| 6~10 | 母犬第一次发情；公犬抬腿标记、性成熟 | 性别限定事件 |
| 6~14 | 青春期 + 第二恐惧期：听懂了装没听见、突然怕熟物 | 叛逆期"听不见" / 怕邻居家的伞 |
| 6~12 | 春秋换毛，底绒成团掉 | 家里下第二场雪 |
| 12 | 身高接近成年（已有一岁生日） | — |
| 12~18 | 工作犬开始正式牧羊训练；性格逐渐稳定 | 第一次正式上岗 |
| 18~24 | 体格与心智成熟（1.5~2 岁） | 两岁：从显眼包到可靠的大狗 |

边牧品种特质（通用戏核）：天生牧羊驱力 = 追逐/管理一切移动物（车、小孩、猫、落叶、水）；对声音与移动极度敏感，易怕雷、烟花、吹风机；聪明到会开门、藏食、看人脸色；需要"工作"，无聊会自己发明工作。

## 一、通用池（不限档案）

1. **`eyes-open` · age 1 · 全年**
   梗概：两周大时眼皮终于掀开一条缝，世界从"只有味道和声音"变成一团模糊的光。第一个看清的是妈妈的白围脖。
   选项：往光亮处爬（courage/wit）／先回头找妈妈的味道（bond/health）。
   呼应：已决定并入 birth 事件，保留同窝数量与排行，不再作为独立剧情卡。

2. **`first-meal` · age 2 · 全年**
   梗概：离乳第一餐，一盆泡软的奶糕。吃得满脸都是，还被同窝兄弟抢了碗（非平窝家庭改为"主人蹲在旁边拍照"）。
   选项：埋头苦吃（health/mood）／边吃边研究盆为什么打滑（wit/mood）。

3. **`bite-inhibition` · age 2 · 全年 · condition: hasDogCompanion 或 litterTogether**
   梗概：和兄弟/狗伙伴打闹时下嘴没轻没重，对方嗷一声不玩了。你愣住：原来牙齿是有分寸的。
   选项：轻轻再试一次（social/wit）／改咬玩具泄火（mood/mischief-）。
   依据：幼犬在同窝打闹中学习咬合抑制。

4. **`fear-plastic-bag` · age 3 · 全年**
   梗概：第一恐惧期。昨天还正常的塑料袋/扫帚，今天在你眼里成了怪物，尾巴夹紧。主人没有笑你，蹲下来陪你远远看。
   选项：躲在主人腿后观察（bond/courage 小+）／壮着胆子闻一下（courage 大+/mood-）。
   依据：8~10 周恐惧期，正面陪伴是关键。

5. **`ear-meeting` · age 4 · 全年**
   梗概：尴尬期耳朵一只立一只塌，风一吹还轮流换岗。主人认真讨论"要不要补钙"，你只想知道耳朵什么时候统一意见。
   选项：甩头强行统一（mood/mischief）／歪头让它们各听一边（wit/social）。
   依据：3~5 月龄耳软骨发育期耳朵反复立塌。

6. **`awkward-slim` · age 5 · 全年**
   梗概：高速生长期，奶膘消失、腿比身子先长，被路人笑"细狗"。主人不服：我们只是还没开始帅。
   选项：多吃一碗证明自己（health/mood）／用奔跑展示大长腿（courage/social）。
   依据：边牧 2.5~10 月尴尬期。

7. **`heel-nip` · age 5 · 全年**
   梗概：家里小孩/跑动的人经过，你的 DNA 动了：伏低、盯牢、轻轻咬向脚后跟。全家的脚步都被你"管理"了。
   选项：改咬主人递来的玩具（wit/bond/mischief-）／先伏低过足眼瘾再停（courage/mischief）。
   依据：牧羊本能中的盯与咬脚跟，是 redirected 训练的经典场景；可与 mischief 追车呼应。

8. **`light-spot` · age 6 · 全年**
   梗概：手表/镜子在墙上投出一小块光斑，你盯了整整一个下午。主人发现后收起镜子，用漏食玩具把你的"工作热情"引走。
   选项：学会和光斑说再见（wit/bond）／趁主人不注意再追一次（mood/mischief）。
   依据：边牧追光/追影的强迫倾向，需要引导而非强化；文案落点保持温柔不病理化。

9. **`thunder-night` · age 8 · 夏季**
   梗概：人生第一场雷雨。你在第一声雷之前就坐立不安（气压变了你早知道），主人拉上窗帘、打开音乐，把你抱进被窝堡垒。
   选项：钻进被窝堡垒（bond/mood）／对着雷声嗷呜回去（courage/social）。
   依据：边牧对雷声/烟花敏感，常能提前感知风暴。

10. **`spring-shed` · age 12 或 15 · 春季**
    梗概：第一次大换毛，梳子一过一团云，家里像下了第二场雪。主人用你的毛团了个小球，你闻着有点骄傲又有点怪。
    选项：乖乖被梳（bond/health）／追着毛球跑（mood/mischief）。
    纪念品候选：一小袋春天的绒毛。
    依据：春秋换底绒。

11. **`teenage-selective-hearing` · age 9 · 全年**
    梗概：青春期到了。"过来"这个词你昨天还懂，今天突然听不见了——尤其当你正在追一只蝴蝶的时候。
    选项：犹豫三秒还是回去（bond/wit/mischief-）／追完这只蝴蝶再说（mood/courage/mischief+）。
    依据：6~14 月青春期服从性回退；与 training 事件形成呼应。

12. **`second-fear-umbrella` · age 11 · 全年**
    梗概：第二恐惧期。邻居收伞的动作突然很可疑，你对着天天见的东西低吼。主人陪你绕开，又远远投喂肉干重建好感。
    选项：远远看着吃肉干（bond/courage 小+）／上前检查伞的底盘（courage/wit）。
    依据：6~14 月第二恐惧期。

13. **`hide-treat` · age 7 · 全年**
    梗概：一块吃不完的肉干，你巡视全屋选了沙发缝/花盆后/狗窝底下三个保险库，并且每天巡逻检查。
    选项：集中藏进最保险的一处（wit）／分给狗伙伴一半（social/bond，无伙伴时改为"叼给主人保管"）。
    依据：犬类贮食行为。

14. **`car-sick` · age 4 · 全年 · homes: city/country**
    梗概：第一次坐车出远门，世界在窗外横着走，你的胃在打转。主人停车让你吹风，回程你睡着就到家了。
    选项：趴在主人腿上求稳（bond/health-小）／坚持看窗外练胆子（courage/mood-小）。
    依据：幼犬前庭发育中易晕车，多数随长大缓解。

15. **`mirror-self` · age 3 · 全年 · homes: city**
    梗概：镜子里有一只和你同步的小狗。你歪头它也歪头，你扑它它也扑——直到你绕到镜子后面，破案了。
    选项：认真研究到破案（wit）／先汪一声宣示主权（courage/social）。

## 二、出生地限定

### 城市 city

16. **`robot-vacuum` · age 4**：扫地机器人是会自己动的圆盘，你伏低围堵它整整一圈，它始终不为所动。选项：与它谈判（挡路）（mischief/mood）／观察它的巡逻路线（wit）。呼应 mischief 追自行车。
17. **`elevator` · age 5**：电梯是会变楼层的铁盒子，门一开味道全换。第一次你夹紧尾巴，第三次你已经会提醒主人按楼层。选项：紧贴主人（bond）／第一个冲进去探险（courage/wit）。
18. **`doorbell-takeout` · age 6**：门铃一响就有陌生人带着香味来。你学会分辨外卖与快递的脚步，全家只有你坚持每次都要"验收"。选项：端坐监工（wit/bond）／汪汪验收（social/mischief）。
19. **`square-dance` · age 8 · 夏季**：楼下广场舞音响准点开演，你在阳台跟着节拍歪头，慢慢能预判下一首。选项：认真听歌（wit/mood）／跟着嗷呜伴奏（social/mood）。呼应 howl。
20. **`fireworks-spring-festival` · age 12 · 冬季**：除夕烟花，城市限定惊吓。主人提前关窗、备好肉干和怀抱。选项：躲在怀里数肉干（bond/mood）／从窗帘缝偷看（courage/wit）。可与 thunder-night 二选一避免重复。

### 乡村 country

21. **`mud-roll` · age 6**：雨后的粪堆/泥坑有着宇宙级丰富的味道，你滚得只剩眼睛是白的。主人拎着水管叹气。选项：主动接受冲洗（bond/mood-小）／再滚半圈收尾（mischief/mood）。呼应 bath 系列。
22. **`tractor` · age 5**：拖拉机轰隆隆进村，比大鹅更吵、比自行车更大，你纠结要不要管理它。选项：坐田埂上研究（wit/courage 小+）／跟着跑一程（courage/mischief/health-小）。
23. **`frog-pond` · age 7 · 夏季**：稻田边青蛙扑通跳水，你盯了一下午，学会"盯—伏低—扑空"三连。选项：继续练习（wit/courage）／改追蜻蜓（mood/mischief）。
24. **`guard-gate` · age 9**：你无师自通学会守院门：熟人摇尾巴，生人先通报。主人夸你"会看家了"。选项：认真站岗（bond/courage）／先闻裤脚再决定（wit/social）。
25. **`tick-check` · age 8 · 夏季**：草丛疯玩回来，主人翻着你的白围脖找蜱虫，耳后、腋窝一处不落。你痒得直抖腿也得忍住。选项：老实配合（bond/health）／趁机讨双倍肉干（mood/wit）。

### 草原 grassland

26. **`first-sheep-eye` · age 5**：第一次被带到羊群边，你不由自主地伏低身子、眼神锁住羊，世界忽然安静得只剩你和羊。老牧羊犬在旁边看着，没出声。选项：听口令退回来（bond/wit）／忍不住上前一步（courage/mischief）。
    依据：牧羊本能的 eye/stalk，幼犬期即显现；草原线核心事件候选，建议高权重或固定。
27. **`ram-headbutt` · age 8**：头羊不接受管理，低头顶了你一下。你在草坡上滚了两圈，从此明白羊和拖鞋不一样。选项：战略性撤退（wit/health-小）／绕到侧面试试（courage/mischief）。呼应 country 大鹅的"村霸"位。
28. **`lamb-spring` · age 12 或 15 · 春季**：产羔季，你隔着围栏看一只站不稳的小羊，主人让你轻一点、再轻一点。你第一次知道"守护"比"追赶"更难。选项：安静守着（bond/courage 小+）／帮忙把走散的小羊叫回来（social/wit）。纪念品：一撮初春的羊毛。
29. **`sheepdog-mentor` · age 10**：牧场的老牧羊犬带你巡场，它走你跟、它停你停。它把最外侧的位置让给你，像一次不动声色的考试。选项：亦步亦趋学规矩（wit/bond）／主动补位拦回一只羊（courage/social）。
30. **`marmot` · age 7 · 夏季**：旱獭/草原鼠从洞口探头，你和它互相盯了一分钟，它先缩回去。你守洞口守到主人来叫。选项：继续蹲守（mischief/wit）／去追天上的鹰影（courage/mood）。
31. **`shearing-day` · age 14 · 夏季**：剪羊毛日，羊一只只变"瘦"，你负责把光溜溜的羊归拢，忙得尾巴都忘了摇。选项：认真上班（wit/bond/social）／忙里偷闲扑羊毛堆（mood/mischief）。

## 三、家庭结构限定

### 同窝留任 litterTogether（草原为主）

32. **`litter-rank-milk` · age 1**：吃奶排位战，排行决定奶头位置：老大占最足的，老小靠挤。按 birthOrder 分化结果文案。选项：硬挤中间位（courage/health）／等别人睡着再补餐（wit/health）。
33. **`litter-dependency` · age 8**：同窝一起长大也有烦恼：分开上课你就心不在焉，总想找兄弟。主人开始给你们单独训练。选项：学会自己听口令（wit/bond）／下课后立刻去找兄弟（social/mood）。
    依据：同窝综合征（littermate syndrome），同养幼犬易互相依赖，需单独训练。
34. **`litter-teamwork` · age 13**：第一次和同窝伙伴合作赶羊，三只狗第一次跑出阵型。选项：听指挥补位（wit/bond/social）／争当领头那只（courage/mischief）。

### 有狗伙伴（非平窝）

35. **`old-dog-teacher` · age 3**：家里的狗前辈教你第一课：主人说"不可以"时，最好真的不可以。选项：照做（wit/bond）／试探前辈的底线（mischief/social）。
36. **`bed-negotiation` · age 5**：软垫只有一块最软的，你和狗伙伴展开谈判：挤一挤还是轮流。选项：挤一起睡（social/bond）／用玩具换位置（wit/mischief）。
37. **`jealous-petting` · age 7**：主人摸了狗伙伴三下，你精确地数了，并决定把脑袋塞进同一只手。选项：挤进去争宠（bond/mischief）／大方等下一轮（social/mood）。

### 有猫伙伴

38. **`cat-slap` · age 4**：你热情邀请猫伙伴玩，收获一记无影喵喵拳。从此学会先闻、再退半步、再邀请。选项：学会猫式礼仪（wit/social）／摇尾巴再试一次（courage/mood）。
39. **`cat-in-dog-bed` · age 6**：猫占了你的窝，睡得理直气壮。你绕着窝转三圈，最后贴着窝边睡成一条。选项：委屈但贴贴（bond/mood）／叼来玩具交换（wit/social）。
40. **`cat-copy` · age 8**：你开始学猫揣手手、学猫蹲窗台，主人笑称家里养了两只猫。选项：继续精修猫步（mood/mischief）／展示狗式绝活扳回一城（courage/social）。

### 独宠（无狗无猫）

41. **`alone-but-loved` · age 4**：家里只有你一只宠物，主人的拖鞋、膝盖和怀抱全是你的，但主人出门时，等待也只有你一份。选项：抱着有味道的毛巾睡（bond/mood）／发明一个独自游戏（wit/mischief）。呼应 living。
42. **`mirror-friend` 与独宠联动的变体**：独宠时对镜子里的"另一只狗"格外热情（可并入 15 的条件分支，不单列）。

## 四、性别限定（建议 condition 扩展支持 sex）

43. **`first-heat` · age 9 · sex: female**：第一次发情期，你莫名烦躁又嗜睡，出门被主人牵得格外紧，还穿上了奇怪的小裤子。文案保持含蓄温暖，落在"主人更小心地照顾你"。选项：乖乖待在家修养（bond/health）／坚持完成每日散步（courage/mood）。
    依据：母犬首次发情约 6~10 月龄。
44. **`leg-lift` · age 8 · sex: male**：某天你突然抬腿尿在树根上，自己也被新姿势惊到。从此每根柱子都有了档案。选项：认真建立气味档案（wit/social）／逢柱必标被主人拽走（mischief/mood）。
    依据：公犬性成熟前后出现抬腿标记。
45. **`male-rival` · age 12 · sex: male**：公园遇见另一只年轻公狗，你们隔着三步互相打量，最后被两只肉干各自收买。选项：碰鼻子化敌为友（social/friends+1）／保持距离酷酷离开（courage/wit）。

## 五、毛色限定（低权重彩蛋，建议 weight 2）

46. **`merle-misread` · coat: blue-merle · age 6**：路人问主人"这狗是不是蹭脏了没洗干净"，主人第无数次解释：这叫蓝陨。你甩甩云石板一样的背毛，很是得意。选项：配合展示（social/mood）／趁机讨肉干（wit/mood）。
47. **`red-nose` · coat: red-white · age 5**：你的鼻子是巧克力色的，主人说和你同名不是没有道理。晒太阳时鼻子颜色会变浅，主人认真记录。选项：抬头给人看鼻子（social/bond）／只关心肉干（mood/foodie 倾向）。
48. **`golden-sun` · coat: golden · age 6**：阳光把你的背毛照成浅浅的金色，路人问你是不是每天睡在阳光里。你到水碗边照了照，决定先展示，再谈出场费。选项：坐好展示金光（social/mood）／趁机讨块肉干（wit/mood）。
49A. **`golden-corgi` · coat: golden · age 4**：还没长开的金色奶狗被楼下奶奶认成柯基，主人温和解释，小狗却决定展示自己的工作本领。选项：歪头接受新外号（social/mood）／展示小狗本领（wit/courage）。与 golden-sun 软关联。
49. **`panda-bw` · coat: black-white · age 4**：黑白配色的你被小孩叫"熊猫狗"，白围脖是全家公认最好摸的地方。选项：端坐接受抚摸（social/bond）／甩围脖展示（mood/courage）。

## 六、排行彩蛋（并入 birth/litter-rank-milk 的分支，或独立低权重事件）

- **老大**：先睁眼、先出窝、先挨打（妈妈的），文案走"探路者"线（courage/wit）。
- **老小**：个子最小、抢奶最难，但最会往主人怀里钻，走"小而拼"线（bond/courage）。
- **中间**：从小在夹缝中练出看眼色本领，走"情商"线（social/wit）。

## 七、成年篇扩充（13~24 月龄，补 ADULT_EVENTS 空缺）

50. **`adult-official-herding` · age 16 · grassland**：第一次正式上岗，口令、走位、收羊一气呵成。呼应 first-sheep-eye："那年伏低身子的小狗，今天有了自己的工作。"
51. **`adult-recall-test` · age 15**：远处一只蝴蝶飞过，主人喊"过来"。你只用了一秒就转身——青春期的账，今天一笔勾销。呼应 teenage-selective-hearing。
52. **`adult-calm-thunder` · age 20 · 夏季**：又一年雷雨，你不再发抖，而是把脑袋放在主人膝盖上，像在反过来安慰主人。呼应 thunder-night。
53. **`adult-two-years` · age 24（两岁终章候选）**：两岁生日，身高体重早已定型，性格也有了答案。主人翻出乳牙小盒和春天的绒毛，你把下巴搁在那些旧物旁边。若抽到 keepsake 则点名回收，作为 birthday 之后的真·终章。

## 落地建议

- **优先级**：先补通用池（1、4、8、9、11、12）与草原核心（26、27、29），真实感与品种辨识度收益最大；毛色/排行彩蛋权重放低，避免挤占主干。
- **condition 已扩展**：`EventCondition` 已支持 `homes`、`hasDogCompanion`、`sex`、`coats`、`litterTogether`、`hasCatCompanion`、`onlyPet` 与 `birthPositions`，主线和随机事件都会在组牌时过滤。
- **去重**：thunder-night 与 fireworks、mirror-self 与独宠变体、mud-roll 与 bath 系列文案注意差异化，建议互斥标签或同局只出一个。
- **呼应优先**：带"呼应"标注的事件尽量与对应前置事件同局出现（可在 deck 构建时做 soft link），呼应是本作叙事最强的武器。

## 主要资料来源

- [All Shepherd — Border Collie Size Chart / Development Stages](https://www.allshepherd.com/border-collie-size-chart/)
- [Dogfluence — Border Collie first year: heel nipping, 6-18 月敏感期](https://dogfluence.com/dog-breeds/border-collie/vs/chihuahua)
- [Columbia Animal Clinic — 幼犬社会化与恐惧预防（3~14 周窗口）](https://www.columbiaanimalclinic.com/sites/site-7286/documents/Puppy%20Behavior%20and%20Training%20-%20Socialization%20and%20Fear%20Prevention.pdf)
- [Ask Bailey — 幼犬恐惧期（7~11 周、6~14 月）](https://www.askbailey.app/blog/puppy-fear-periods-a-complete-development-guide.html)
- [AnxietyFreePups — 边牧雷暴/烟花恐惧与提前感知](https://www.anxietyfreepups.com/breeds/border-collie)
- [Border Collie Behaviourist — 追影子/光斑行为](https://collieconsultant.co.uk/2021/10/18/border-collie-chasing-shadows-reflections-lights/)
- [Texas A&M — 同窝综合征](https://stories.tamu.edu/news/2023/09/28/understanding-littermate-syndrome-in-puppy-pairs/)
- [Healthy Happy News — 9 周龄边牧幼犬牧羊](https://healthyhappynews.com/puppy-prodigy-9-week-old-border-collie-astonishes-with-herding-skills/)
- [波奇百科 — 边牧尴尬期、性成熟与 1.5 岁发育完成](http://www.boqii.com/baike/chong-38131/)
- [dgbte — 边牧乳牙与换牙时间](https://www.dgbte.com/gougou/61901.html)

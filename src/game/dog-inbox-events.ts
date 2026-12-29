import type { StoryEvent } from './dog-story'
import { IS_DEMO } from './edition'

export const INBOX_ADULT_EVENTS: StoryEvent[] = [
  {
    id: 'leash-adult', age: 16, kicker: '成年随行记', icon: 'link', pool: 'core', season: '全年', tags: ['成年', '随行', '成长呼应'], softLinks: ['outing', 'training'],
    title: () => '这条绳子，终于不打架了',
    paragraphs: () => [
      '小时候，牵引绳那头总有一个跌跌撞撞往前冲的小家伙，主人的脚步被你扯得忽快忽慢。今天风从路口吹来，你还是想把沿路的味都闻一遍，却开始记得先看看主人在哪里。',
      '主人的手不再把绳子攥得紧紧的。你闻到一半加快两步，主人也刚好走到前面；你停下来，主人也停下。你们谁都没有说话，绳子松松地弯着。',
    ],
    choices: () => [
      {
        id: 'pace', label: '陪主人慢慢走', hint: '走到同一步，再一起转弯', icon: 'heart', effect: { bond: 10, wit: 5 },
        result: '你收住脚步，让肩膀刚好停在主人腿边。路口转弯时，你们几乎同时换了方向。主人低头看你一眼，把绳子又放松了一点，前面的路还很长。',
      },
      {
        id: 'sniff', label: '嗅闻以后再跟上', hint: '这棵树的信，读完就走', icon: 'leaf', effect: { mood: 8, wit: 6, bond: 4 },
        result: '你把树根旁的信读完，小跑两步，重新跟到主人身边。主人没有催，放慢脚步等你。你把下一片叶子留到明天，今天先一起回家。',
      },
    ],
  },
]

export const INBOX_RANDOM_EVENTS: StoryEvent[] = [
  {
    id: 'tomato-taste', age: 4, kicker: '酸香好奇心', icon: 'leaf', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '食物', '好奇心'], softLinks: ['meal-beg-puppy'],
    title: () => '那个红红的，酸不酸？',
    paragraphs: () => [
      '主人正在吃一颗红红的番茄。牙齿咬下去，汁水“噗”地响了一声，一股酸酸甜甜的味道飘到你鼻尖。你往前凑了凑，舌头已经先伸出来了。',
      '主人把绿色蒂叶收走，切下一小角熟透的果肉，放在掌心。你闻了又闻：这个味道，好像和肉干一点也不一样。',
    ],
    choices: () => [
      {
        id: 'taste', label: '尝一小口', hint: '先舔一下，再决定要不要咬', icon: 'gift', effect: { courage: 5, mood: 6 },
        result: '你先舔了一下，酸得眨眨眼，又把那一小角叼走。慢慢嚼完以后，你坐回主人身边。主人没有再添一块，只把剩下的番茄吃完，让你闻了闻空盘子。',
      },
      {
        id: 'smell', label: '闻完再决定', hint: '鼻子先尝，嘴巴等等', icon: 'eye', effect: { wit: 7, bond: 4 },
        result: '你研究了三次，最后才小心咬住。汁水沾到鼻尖，你退后半步，用舌头卷干净。主人把掌心擦了擦，又把你的鼻尖也擦了擦。',
      },
    ],
  },
  {
    id: 'first-duck-toy', age: 2, kicker: '第一只玩具', icon: 'gift', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '小黄鸭', '玩具'], softLinks: ['bed-negotiation'],
    title: () => '这只鸭子，不会跑',
    paragraphs: () => [
      '主人把一只黄黄的小东西放进你的窝。它有圆圆的肚子，还有一张扁扁的嘴。你盯住它看了三秒，它既没有叫，也没有逃跑。',
      '你用鼻尖碰了一下，它发出轻轻的“吱呀”。你吓得把爪子收回来，又立刻凑过去。这个声音，好像可以再听一次。',
    ],
    choices: () => [
      {
        id: 'cuddle', label: '叼进窝里抱着', hint: '新玩具，先试试软不软', icon: 'heart', effect: { mood: 7, bond: 5 },
        result: '你把小黄鸭叼到窝最里面，转两圈，再把它压在下巴底下。主人经过时，你没有抬头，只把鸭子往怀里又拢了拢。那天下午，窝里多了一声很轻的吱呀。',
      },
      {
        id: 'play', label: '邀请主人拔河', hint: '你一头，我一头，才算游戏', icon: 'paw', effect: { social: 6, courage: 4, mood: 5 },
        result: '你咬着鸭子的一头，把另一头推到主人手里。主人刚拿稳，你就认真往后退。鸭子吱呀吱呀叫了三次，你一次也没有松口，直到主人笑着认输。',
      },
    ],
  },
  {
    id: 'roast-duck-thief', age: 5, kicker: '餐桌香味警报', icon: 'gift', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '烤鸭', '偷吃'], softLinks: ['meal-beg-puppy'],
    title: () => '那只鸭子，闻起来太香了',
    paragraphs: () => [
      '主人带回来一只烤鸭，酱香味一路飘到你的窝边。你跟着味道走到桌下，抬头时，鼻尖刚好碰到桌沿。上面有油亮亮的鸭皮，还有主人转身去拿碗的背影。',
      '你把爪子往前挪了一点。香味越来越近，理智越来越远。桌上那一小块探出头的鸭肉，看起来正需要一个紧急处理方案。',
    ],
    choices: () => [
      {
        id: 'den', label: '叼到窝边再说', hint: '先运走，研究也要找个安静地方', icon: 'wind', effect: { mischief: 7, mood: 7 },
        result: '你刚把一小片肉叼到窝边，主人就端着碗出现了。主人用肉干换回鸭肉，又把桌上那盘挪远。你吃完属于自己的那份，窝边只留下一点酱香，和一个被及时发现的小计划。',
      },
      {
        id: 'lick', label: '当场舔一小口', hint: '先尝尝，尝尝就知道是什么了', icon: 'gift', effect: { mood: 6, wit: 4 },
        result: '你刚舔到一点酱汁，主人就蹲下来，把你的鼻尖从盘边挪开。肉干很快递到你面前，烤鸭则被收进厨房。你嚼着肉干，觉得今天的香味来得快，去得也快。',
      },
    ],
  },
  {
    id: 'bone-scare', age: 5, kicker: '厨房小险情', icon: 'shield', pool: 'random', season: '全年', weight: 3, tags: ['幼年', '骨头', '安全'],
    title: () => '这根骨头，主人比我先急',
    paragraphs: () => [
      '垃圾桶边掉着一小截鸡骨头，味道香得你立刻趴下。你刚把它叼起来，主人就看见了，脚步一下变快，手掌托到你嘴边，另一只手拿来你最爱的肉干。',
      '你低头看看骨头，又看看肉干。主人没有扯你的嘴，把肉干放在鼻子旁边。那只托着骨头的手，有一点点发抖。',
    ],
    choices: () => [
      {
        id: 'trade', label: '接受肉干交换', hint: '一个换一个好吃的，可以谈', icon: 'gift', effect: { bond: 9, wit: 5 },
        result: '你松开嘴，骨头落进主人掌心，肉干则到了你嘴里。主人把骨头包好扔掉，又蹲下来检查你的嘴巴。你吃肉干时，主人的手心慢慢不抖了。',
      },
      {
        id: 'follow', label: '跟主人去检查', hint: '放下骨头，跟紧这只手', icon: 'heart', effect: { health: 7, bond: 7 },
        result: '你放下骨头，跟着主人去做了检查。医生看过以后，主人蹲下来陪你喝了几口水。回家时你没有再去找垃圾桶，而是跟着那只熟悉的手，一路走得很近。',
      },
    ],
  },
  {
    id: 'meal-beg-puppy', age: 3, kicker: '开饭前的固定节目', icon: 'bone', pool: 'random', season: '全年', weight: 5, tags: ['幼年', '吃饭', '开饭'], softLinks: ['meal-wait-adult'],
    title: () => '主人的饭桌一响，我就到了',
    paragraphs: () => [
      '主人的饭桌一响，你就到了。两只前爪搭上主人的腿，鼻尖努力往上抬，脖子伸得老长。上面的香味一层一层，你一层也闻不明白，只知道每样都想尝。',
      '主人把你的爪子轻轻放下来，指了指旁边的小饭盆。你回头看了看，又立刻转回来。饭盆会跑，主人的腿不会。',
    ],
    choices: () => [
      {
        id: 'beg', label: '再扒拉两下', hint: '再提醒一次，万一主人忘了呢', icon: 'paw', effect: { mood: 8, mischief: 5 },
        result: '你又扒了两下，主人只好先把你的饭盆端到面前。你低头吃得呼噜呼噜，吃饱以后立刻冲去追玩具。主人摸了摸刚被扒过的裤腿，把你的空碗收了起来。',
      },
      {
        id: 'sit', label: '坐下等饭盆', hint: '爪子收好，饭盆就会过来', icon: 'check', effect: { wit: 7, bond: 6 },
        result: '你把前爪收回来，坐得端端正正。主人果然把饭盆放下，还往里面添了一小勺温水。你吃得鼻尖发亮，吃完才起身去玩，留下主人把你的小饭盆洗干净。',
      },
    ],
  },
  {
    id: 'meal-wait-adult', age: 18, kicker: '成年陪饭记', icon: 'moon', pool: 'random', season: '全年', weight: 4, tags: ['成年', '吃饭', '陪伴'], softLinks: ['meal-beg-puppy'],
    title: () => '吃饱以后，我还不走',
    paragraphs: () => [
      '长大后，你已经很少把爪子搭上主人的腿。开饭时，你坐在椅子旁边，等主人把属于你的肉肉放进饭盆，再低头慢慢吃完。',
      '主人的碗还冒着热气。你把空饭盆舔干净，没有离开，而是绕到桌子底下，找了个能看见主人脚的位置趴好。',
    ],
    choices: () => [
      {
        id: 'stay', label: '趴在桌下陪饭', hint: '我的饭吃完了，主人的还没', icon: 'heart', effect: { bond: 9, mood: 6 },
        result: '你把下巴搁在前爪上，听筷子轻轻碰碗。主人吃完低头找你，发现你还在桌下，便把椅子往后挪了一点，给你让出更宽的地方。',
      },
      {
        id: 'move', label: '把窝拖到桌边', hint: '陪饭也要有舒服的位置', icon: 'home', effect: { wit: 7, mood: 7 },
        result: '你把软垫一点点拖到桌边，再躺成一条长长的小狗。主人看了看你选的位置，把桌脚边的电线收好。那顿饭还没结束，你已经睡得呼呼响。',
      },
    ],
  },
  {
    id: 'potty-praise', age: 5, kicker: '定点后小仪式', icon: 'check', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '定点', '求夸'], softLinks: ['potty-training'],
    title: () => '我做完了，主人看见了吗',
    paragraphs: () => [
      '你刚在固定地点尿完，第一件事不是去玩，而是抬起头找主人。客厅没有，厨房也没有。你站在原地，尾巴已经开始替你着急。',
      '主人的脚步声从房间里出来。你立刻仰起头，耳朵竖得直直的，爪子还踩在那块你刚刚认对的地方。',
    ],
    choices: () => [
      {
        id: 'find', label: '满屋找主人', hint: '这件事，必须让主人亲眼知道', icon: 'paw', effect: { social: 6, bond: 6 },
        result: '你哒哒哒跑到主人面前，又回头带路。主人跟着你过去，认真说了好几句“真棒”。你听完才去玩，尾巴一路都没有停。',
      },
      {
        id: 'wait', label: '仰头等夸夸', hint: '我不走，夸夸总会来的', icon: 'star', effect: { mood: 8, bond: 5 },
        result: '你仰着头等，主人一出现就立刻摇起尾巴。主人蹲下来摸摸你的头，又指了指正确的地方。你又听了一遍“真棒”，这才心满意足地离开。',
      },
    ],
  },
  {
    id: 'elbow-jacket', age: IS_DEMO ? 13 : 14, kicker: '护肘新装备', icon: 'shield', pool: 'random', season: '全年', weight: 3, tags: ['城市', '成长', '护肘'], condition: { homes: ['city'] }, chainOnly: true,
    title: () => '手肘底下，多了一层软',
    paragraphs: () => IS_DEMO ? [
      '最近你长重了不少，趴在硬地板上时，手肘的毛有点磨薄，还有一小块发红。主人摸了摸那里，第二天带回来几件软软的护肘衣。',
      '你闻着新衣服，不太想把腿伸进去。主人没有追着套，先把衣服铺在你常趴的软垫上，又把袖口撑开，等你自己过来。',
    ] : [
      '主人按尺寸带回来几件软软的护肘衣。袖口一撑开，你就往后退了半步。',
      '主人没有追着套，先把衣服铺在你常趴的软垫上，又把袖口撑开，等你自己过来。',
    ],
    choices: () => [
      {
        id: 'try', label: '先闻完再试穿', hint: '袖子闻起来没问题，可以试试', icon: 'eye', effect: { wit: 6, health: 6, bond: 4 },
        result: '你闻完袖口，终于让主人把两条腿穿好。衣服没有挡住你跑，也没挡住你趴。主人把最紧的一根松紧带放松了一点，你转身时，手肘没有碰到硬地板。',
      },
      {
        id: 'lie', label: '穿着趴下试试', hint: '装备好不好，趴下才知道', icon: 'moon', effect: { health: 8, mood: 6 },
        result: '你穿着护肘衣趴到软垫上，手肘底下多了一层软软的布。你翻了个身，又趴了一会儿。主人坐在旁边削苹果，你则把下巴搁到了新袖口旁边。',
      },
    ],
  },
  {
    id: 'toilet-buddy', age: 6, kicker: '家庭陪厕服务', icon: 'paw', pool: 'random', season: '全年', weight: 4, tags: ['家庭', '陪伴', '日常'], softLinks: ['morning-call'],
    title: () => '这扇门后，也需要小狗陪',
    paragraphs: () => [
      '不管是清晨还是半夜，只要主人往那扇小门走，你就会立刻跟上。门里传来水声，门外有你的爪子声。家里每个人换着进去，你每一场都没有缺席。',
      '今天主人刚把门关上，你就在门口坐好。里面的人说了一句“我很快”，你把耳朵贴近门缝，决定把这段时间也认真用完。',
    ],
    choices: () => [
      {
        id: 'guard', label: '蹲在门口陪着', hint: '门不开，我也不走', icon: 'heart', effect: { bond: 8, mood: 5 },
        result: '你蹲在门口，听见水声停了，又把耳朵竖起来。门一开，你立刻摇尾巴。主人洗完手，顺手把你的水碗也添满，你们一前一后走了出来。',
      },
      {
        id: 'patrol', label: '巡逻每一个人的', hint: '谁进去，我就陪谁', icon: 'paw', effect: { social: 6, mischief: 4, mood: 5 },
        result: '你刚陪主人出来，听见另一位家人往那边走，又立刻掉头。主人站在门口看你换班，替你数了数：今天晚上，你已经出勤三次了。',
      },
    ],
  },
  {
    id: 'owner-wrong-cue', age: 8, kicker: '主人也在上课', icon: 'ear', pool: 'random', season: '全年', weight: 4, tags: ['训练', '主人', '默契'], softLinks: ['meat-dry-tricks', 'training'],
    title: () => '刚才那句，是不是说错了',
    paragraphs: () => [
      '主人拿着肉干，想让你“坐下”，嘴里却说成了“握手”。你刚把屁股放好，又看见主人的手伸在面前。你抬起头，爪子停在半空。',
      '主人也停住了，看了看自己的手，又翻了一下写着口令的小卡片。你没有急着做动作，盯着那只手和肉干袋，等它俩商量好。',
    ],
    choices: () => [
      {
        id: 'wait', label: '等主人想清楚', hint: '卡片翻完，应该就轮到我', icon: 'moon', effect: { bond: 8, wit: 6 },
        result: '你坐着不动，看主人把卡片翻到正确的一页。新的口令终于说出口，你马上完成动作。主人把肉干递过来，又把那张卡片压到了餐桌最上面。',
      },
      {
        id: 'gesture', label: '按手势做动作', hint: '口令会错，这只手我认得', icon: 'paw', effect: { wit: 8, social: 5 },
        result: '你看了看主人摊开的手，还是把爪子放了上去。主人愣了一下，低头笑了，又把“坐下”重新说了一遍。这次你坐得很快，主人也很快把肉干补上。',
      },
    ],
  },
  {
    id: 'late-night-companion', age: 10, kicker: '深夜还亮着灯', icon: 'moon', pool: 'random', season: '全年', weight: 4, tags: ['家庭', '陪伴', '深夜'], softLinks: ['alone-but-loved'],
    title: () => '主人今天，怎么还不睡',
    paragraphs: () => [
      '夜已经深了，主人的屏幕还亮着，键盘隔一会儿响几声。你睡了一觉醒来，窝里很安静，桌边那把椅子却还没有空下来。',
      '你叼着玩具走过去，先放到主人脚边。主人没有低头。你又把玩具往前推了一点，再抬头看了看那只还停在键盘上的手。',
    ],
    choices: () => [
      {
        id: 'invite', label: '再推一次玩具', hint: '玩一小会儿，就该休息了', icon: 'gift', effect: { mood: 7, bond: 6 },
        result: '主人终于低头，拿起玩具陪你轻轻拉了两次。随后屏幕合上了，主人起身倒水，把你的窝往床边挪近了一点。你跟着那杯水，一起回了房间。',
      },
      {
        id: 'stay', label: '安静趴在脚边', hint: '不玩了，我在这儿等', icon: 'heart', effect: { bond: 9, mood: 5 },
        result: '你把玩具留在原地，自己趴到主人脚边。过了一会儿，主人的脚轻轻碰到你的背，键盘声停了。主人站起来时，你也起身，跟着走到床边才重新趴下。',
      },
    ],
  },
  {
    id: 'no-petting-today', age: 7, kicker: '今天的小边界', icon: 'cloud', pool: 'random', season: '全年', weight: 4, tags: ['家庭', '边界', '信任'], softLinks: ['jealous-petting'],
    title: () => '今天，我有点不想被摸',
    paragraphs: () => [
      '主人伸手过来时，你往旁边躲了半步，耳朵也往后收了一点。你走到软垫旁，回头看了一眼。今天，你想先自己趴一会儿。',
      '主人的手停在半空，随后收了回去。没有脚步声追过来，只有水碗被轻轻放到你附近。你趴着听了一会儿，屋子里的声音又慢慢熟起来。',
    ],
    choices: () => [
      {
        id: 'space', label: '先自己待一会儿', hint: '软垫在这边，主人不用跟', icon: 'moon', effect: { mood: 7, bond: 6 },
        result: '你趴到软垫上，主人就在不远处做自己的事。过了很久，你翻了个身，没有起身。主人也没有过来，只把你的玩具放在了你一伸爪就能够到的地方。',
      },
      {
        id: 'return', label: '过会儿主动回来', hint: '现在好了，可以碰一下头', icon: 'heart', effect: { bond: 9, social: 4 },
        result: '你自己趴了一阵子，又走到主人身边，把鼻尖轻轻碰在那只手上。主人只摸了一下你的头顶，就停下来等你。你没有躲，于是第二下也落了下来。',
      },
    ],
  },
]

import type { GameState, StoryEvent } from './dog-story'
import { dogMentorFor } from './dog-relationships'
import { goodFriendFor } from './dog-second-scenes'

const mentorName = (game: GameState) => dogMentorFor(game)?.name ?? '前辈'
const friendName = (game: GameState) => goodFriendFor(game).name

export const ADULT_LIFE_CORE_EVENTS: StoryEvent[] = [
  {
    id: 'adult-annual-check', age: 26, kicker: '成年合作护理', icon: 'check', pool: 'core', season: '全年', tags: ['成年', '健康', '合作护理'], softLinks: ['vaccine-boost'],
    title: () => '秤上铺着你的小毛巾',
    paragraphs: () => [
      '体重秤凉凉的，主人却把一条家里的毛巾铺了上去。毛巾上有太阳晒过的味道，边角扫着你的爪子。医生拿着记录板站在旁边，没有急着抱你上去。',
      '你一只前爪踩上去，毛巾软软的，没有滑。主人把手掌放到你下巴旁边。要不要把下巴也搁过来，由你决定。',
    ],
    choices: () => [
      {
        id: 'stand', label: '四只爪子都站好', hint: '称一称，不捉迷藏', icon: 'check', effect: { health: 4, bond: 5 },
        result: '数字停住时，你的尾巴也在毛巾上扫了一下。医生把体重写给主人，又递来一小块肉干。你跳下来时带走了毛巾一角，主人跟在后面捡了起来。',
      },
      {
        id: 'chin', label: '先把下巴搁好', hint: '这条毛巾，我认得', icon: 'heart', effect: { health: 3, bond: 6 },
        result: '你四爪站好，下巴落进主人手心。医生看完数字，又摸了摸你的肋骨，记下“保持得不错”。你则盯着那条毛巾，直到主人把它叠好，重新放回你的包里。',
      },
    ],
  },
  {
    id: 'adult-toothpaste-taste', age: 30, kicker: '成年口腔护理', icon: 'heart', pool: 'core', season: '全年', tags: ['成年', '健康', '口腔', '合作护理'], softLinks: ['adult-annual-check'],
    title: () => '牙膏先别急着刷',
    paragraphs: () => [
      '主人挤出一小段牙膏，先递到你鼻子底下。不是药水的味道，倒有点像鸡肉。你伸出舌头舔了一点，主人手里的软布还停在另一边。',
      '那块软布沾着牙膏，凉凉的。主人没有撑开你的嘴，先在你的犬齿外面轻轻碰了一下，又停下来等你。看来今天只刷这一边。',
    ],
    choices: () => [
      {
        id: 'taste', label: '再尝一口牙膏', hint: '鸡肉味的，可以商量', icon: 'heart', effect: { health: 4, bond: 4 },
        result: '你又舔掉一点牙膏，主人趁机用软布擦了两颗牙。刚数到三，软布就停下了。你咂咂嘴，主人把剩下的牙膏留到明天。',
      },
      {
        id: 'cloth', label: '让软布碰碰牙', hint: '就这边，先刷两颗', icon: 'check', effect: { health: 5, bond: 4 },
        result: '软布在牙齿外面来回擦了两下，你的舌头也跟着追了两圈。主人收手时，你还在闻那块布。今天只刷了左边，右边连碰都没碰。',
      },
    ],
  },
  {
    id: 'adult-named-toy', age: 34, kicker: '成年辨认练习', icon: 'gift', pool: 'core', season: '全年', tags: ['成年', '玩具', '辨认'], condition: { requiredToys: ['yellow-duck'] }, softLinks: ['first-duck-toy'],
    title: () => '鸭子不在客厅了',
    paragraphs: () => [
      '主人叫了一声“小黄鸭”，又指了指隔壁。你刚在客厅找过一圈，毯子上没有，玩具筐里也没有。刚才还在这里的鸭子，被主人带到另一间房去了。',
      '你停在门槛边。卧室里有主人的拖鞋、被子，还有刚洗过的床单味。小黄鸭的名字，你认得；现在要去找的，是藏在另一个房间里的那只。',
    ],
    choices: () => [
      {
        id: 'fetch', label: '去隔壁叼回来', hint: '换了个房间，我也找得到', icon: 'gift', effect: { wit: 6, mood: 4 },
        result: '你绕过床脚，在椅子底下发现了黄色的一小块。小黄鸭被你叼回客厅，主人蹲下来接住，又让它嘎了一声。你把爪子按在鸭子旁边，等着它再来一声。',
      },
      {
        id: 'repeat', label: '先回去问清楚', hint: '名字再听一遍就出发', icon: 'ear', effect: { wit: 5, bond: 5 },
        result: '你回到主人脚边，主人又说了一遍“小黄鸭”。这次你没在客厅兜圈，直接去了卧室，把鸭子从椅子底下拱出来。主人跟在后面，手上还拿着你没来得及翻的毯子。',
      },
    ],
  },
  {
    id: 'city-training-ring-confidence', age: 30, kicker: '成年信心练习', icon: 'disc', pool: 'core', season: '全年', tags: ['成年', '城市', '飞盘', '信心'], condition: { homes: ['city'], requiredChoices: [{ eventId: 'training', choice: '直接表演接飞盘' }] }, softLinks: ['training'],
    title: () => '围栏里面，先不跑也行',
    paragraphs: () => [
      '练习场的围栏网被风吹得轻轻响。你跟着主人走到入口，里面有人在收跳栏，塑料杆碰在一起，咔哒一声。你停下来，爪子还踩在门外的草上。',
      '主人先把飞盘放到脚边，没有带你进去。这个味道你认得。你可以先在围栏外玩一小轮，也可以只走到入口看看。今天不用跑完整场。',
    ],
    choices: () => [
      {
        id: 'outside', label: '先在门外接一盘', hint: '熟悉的游戏，先来一轮', icon: 'disc', effect: { mood: 5, bond: 5 },
        result: '主人把飞盘轻轻滚过草地，你追出去，叼回来时尾巴已经松了。有人从场里经过，你抬头看了一眼，又把飞盘放回主人脚边。今天你的练习场，就在这道门外。',
      },
      {
        id: 'watch', label: '到入口看看里面', hint: '我就看看，不用马上跑', icon: 'eye', effect: { courage: 4, bond: 5 },
        result: '你走到入口，闻了闻围栏底边。里面的跳栏又被碰响了一次，你耳朵动了动，没有往后退。主人陪你站了一会儿，最后是你自己转身去找飞盘的。',
      },
    ],
  },
  {
    id: 'grassland-hold-space', age: 42, kicker: '草原留位练习', icon: 'eye', pool: 'core', season: '全年', tags: ['成年', '草原', '牧羊', '留位'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['adult-official-herding'],
    title: () => '主人看羊蹄，我守这边',
    paragraphs: () => [
      '围栏里的羊粪味暖暖的，羊蹄在干土上挪来挪去。主人拎着检查包蹲到一只母羊旁边，不喊你赶羊，只抬手指了指门口。',
      '你走到门侧，把身体放低。羊群往你这边看了一眼，又转回去。你要守的是这块空地，不是把它们再赶到哪里。',
    ],
    choices: () => [
      {
        id: 'wait', label: '伏在门侧等着', hint: '我不添乱，就是帮忙', icon: 'eye', effect: { wit: 5, bond: 5 },
        result: '你趴在门侧，主人翻开检查包，一只一只看过羊蹄。羊想往门口挤时，你抬起头来，它们便停住。主人合好包，你才站起来抖掉毛上的草屑。',
      },
      {
        id: 'space', label: '往后退半步', hint: '给羊多留一点地方', icon: 'walk', effect: { wit: 5, courage: 4 },
        result: '你退开半步，门口空出一块。羊群没有再往前拱，主人也能安心检查。最后一只羊蹄落回干土上，你回头时，主人正把检查包挂回肩上。',
      },
    ],
  },
  {
    id: 'grassland-shed-one', age: 44, kicker: '草原分群练习', icon: 'paw', pool: 'core', season: '全年', tags: ['成年', '草原', '牧羊', '分群'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['grassland-hold-space'],
    title: () => '蓝布那只，走这边',
    paragraphs: () => [
      '羊群挤在分群栏里，羊毛和干草味一层压一层。主人指了指那只系蓝布的母羊，又指了指旁边的小栏。其他羊可以不动，今天只要它。',
      '蓝布在羊群里一闪，又看不见了。你没有往中间挤，先站到外圈，等那只母羊重新露出脑袋。它的位置，你记住了。',
    ],
    choices: () => [
      {
        id: 'guide', label: '沿外圈带它出来', hint: '蓝布在这里，别的先留下', icon: 'paw', effect: { wit: 7, courage: 4 },
        result: '你绕到蓝布母羊外侧，让它和羊群之间空出一道缝。它走出来了，别的羊还想跟，你回身停住。主人及时关上小栏门，蓝布在里面，大部队还在外面。',
      },
      {
        id: 'guard', label: '守住其他的羊', hint: '让它自己走进小栏', icon: 'shield', effect: { wit: 6, bond: 5 },
        result: '你守在大部队前面，让主人把蓝布母羊引进小栏。身后的羊挤了两次，都没有越过你的位置。主人回身关门时，你还在数留下来的羊。',
      },
    ],
  },
  {
    id: 'grassland-look-back', age: 46, kicker: '草原回望练习', icon: 'eye', pool: 'core', season: '全年', tags: ['成年', '草原', '牧羊', '回望'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['grassland-shed-one'],
    title: () => '高草后面，还藏着谁',
    paragraphs: () => [
      '队伍已经走过坡底，高草被风吹得一阵阵往前倒。你跟在最后面，主人朝来路指了一下，又发出“回望”的口令。你停下脚步，转身看向刚才经过的草洼。',
      '你转身跑回去，脚下全是草，眼睛找不到羊，鼻子倒先闻到了被踩断的草茎。味道分成两股，一股往前，一股钻进旁边的草窝。',
    ],
    choices: () => [
      {
        id: 'scent', label: '沿着草味找回去', hint: '看不见，就用鼻子', icon: 'eye', effect: { wit: 6, courage: 5 },
        result: '你钻进草窝，两只羊正贴着地面嚼草。你绕到它们身后，它们才慢吞吞站起来。回到坡底时，主人已经停住大部队，等你们一起过去。',
      },
      {
        id: 'hill', label: '先去高处看一眼', hint: '我要先看看草后面', icon: 'walk', effect: { wit: 5, bond: 5 },
        result: '你跑上旁边的小土坡，看见两只羊正背对着你吃草。你没有直冲下去，绕了个小圈到它们后面。羊群重新会合时，主人朝你挥了挥手，示意收队。',
      },
    ],
  },
  {
    id: 'country-pruning-helper', age: 48, kicker: '乡村农活帮手', icon: 'leaf', pool: 'core', season: '全年', tags: ['成年', '乡村', '农活', '修枝'], condition: { homes: ['country'] }, softLinks: ['village-sweet-potato'],
    title: () => '这根枝条，算我的',
    paragraphs: () => [
      '主人修完院角的灌木，地上堆起一小堆短枝。叶子的青味一下涌出来，你从每根枝条旁边走过，鼻子都快忙不过来了。最后，你咬住了一根还带着两片叶子的。',
      '那根枝条被你拖得沙沙响，主人已经收好剪刀，提着筐走过来。你往后退两步，它也跟你走两步。看来这堆东西，不全是主人的。',
    ],
    choices: () => [
      {
        id: 'drag', label: '把小枝拖到筐边', hint: '细的归我，我拖得动', icon: 'leaf', effect: { mood: 6, wit: 4 },
        result: '你咬住细的一头，把枝条一路拖到筐边。叶子掉了两片，主人捡起来放进筐里，又把筐往你这边挪近一点。你松口时，最上面那根枝条正好是你拖来的。',
      },
      {
        id: 'share', label: '把粗枝留给主人', hint: '粗的归你，我们分工', icon: 'heart', effect: { wit: 6, bond: 4 },
        result: '你松开粗枝，转身挑了根更轻的，拖到主人的筐边。主人负责粗的，你负责细的，没一会儿地上就干净了。你坐下来时，嘴里还留着一点青叶子味。',
      },
    ],
  },
  {
    id: 'adult-friend-pause', age: 50, kicker: '成年好朋狗相处', icon: 'heart', pool: 'core', season: '全年', tags: ['成年', '好朋狗', '暂停', '社交'], condition: { requiredEvents: ['good-friend-street-reunion', 'good-friend-water-rest'] }, softLinks: ['good-friend-water-rest'],
    title: () => '它停下来，我也停下来',
    paragraphs: (game) => [
      `草地被你们踩出一股热烘烘的味道。你刚追着${friendName(game)}跑过第三圈，它忽然刹住脚，转身去闻旁边的一丛草。你的爪子还抬着，不知道这一圈还要不要继续。`,
      `${friendName(game)}把鼻子埋进草里，尾巴也不像刚才那样用力摇了。它没有看你，只留给你一个忙着闻草的侧脸。你可以追着它再拱一下，也可以把这一圈先停在这里。`,
    ],
    choices: () => [
      {
        id: 'sniff', label: '也跟着闻闻草', hint: '它想停，我就停一下', icon: 'leaf', effect: { social: 5, mood: 4 },
        result: (game) => `你在旁边的草丛低下头，和${friendName(game)}各闻一块地方。过了好一会儿，它才慢悠悠走到你旁边趴下。你也趴下来，刚才被踩乱的草在腿边慢慢立起来。`,
      },
      {
        id: 'wait', label: '坐下等它回头', hint: '还玩不玩，看它', icon: 'heart', effect: { social: 6, mood: 4 },
        result: (game) => `你坐下，没有再往前凑。${friendName(game)}闻够了，自己绕回来，用肩轻轻碰了你一下。你们又跑了一小圈，这一次它刚慢下来，你也跟着慢了。`,
      },
    ],
  },
  {
    id: 'adult-off-duty-ball', age: 52, kicker: '成年下班仪式', icon: 'disc', pool: 'core', season: '全年', tags: ['成年', '草原', '休息', '游戏'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['adult-official-herding'],
    title: () => '羊群回栏，球该出场了',
    paragraphs: () => [
      '羊群刚进了围栏，主人把哨子收回口袋。你的耳朵还竖着，脚步却已经慢下来。车门边响了一下，是那颗旧网球滚到了地上。',
      '球在轮子上碰了一下，停到你面前。你低头闻闻，上面有草、车和主人口袋的味道。主人没有让你再看一遍羊，朝旁边的空地抬了抬下巴。',
    ],
    choices: () => [
      {
        id: 'bring', label: '先把球叼过去', hint: '下班了，轮到我选游戏', icon: 'disc', effect: { mood: 7, bond: 4 },
        result: '你把球叼回主人脚边，主人弯下腰，慢慢滚出一小段。你追出去，又叼回来。第三次，球停在空地上，你趴在旁边，把一只前爪搭了上去。',
      },
      {
        id: 'water', label: '喝两口水再去', hint: '先缓缓，再来一球', icon: 'water', effect: { health: 5, mood: 5 },
        result: '你先喝完水，主人才把球滚到草上。你追出去时，羊群已经在围栏里安静吃草，哨子还好好收在主人的口袋里。',
      },
    ],
  },
  {
    id: 'city-park-bird-boundary', age: 54, kicker: '城市公共空间练习', icon: 'walk', pool: 'core', season: '全年', tags: ['成年', '城市', '公园', '边界'], condition: { homes: ['city'], requiredEvents: ['training'] }, softLinks: ['adult-skilled-work'],
    title: () => '鸽子往前走，我慢慢跟',
    paragraphs: () => [
      '公园草地上落着几片面包屑，鸽子一群群围到野餐垫边。管理员正在收食物，主人牵着长绳带你站在外圈。今天这堂课，不是追鸟。',
      '一只鸽子蹦到你面前，你的爪子往前挪了半步，又停住。主人指了指鸽子旁边的空草地。你要做的是让它们自己走过去，一根羽毛都不用碰。',
    ],
    choices: () => [
      {
        id: 'circle', label: '沿外圈慢慢走', hint: '我在这儿，它们就有新路', icon: 'walk', effect: { wit: 6, bond: 5 },
        result: '你沿着外圈走了几步，鸽子们一群群挪向旁边的草地。主人把长绳放得不紧，你也始终没有扑出去。管理员收走最后一片面包屑，野餐垫边空出来了。',
      },
      {
        id: 'stay', label: '停在垫子外侧', hint: '不用追，也能帮忙', icon: 'eye', effect: { wit: 5, bond: 5 },
        result: '你停在野餐垫外侧，鸽子绕开你，走向另一边的草地。主人轻轻收了收长绳，管理员把食物袋封好。你坐下来时，刚才那只鸽子已经在远处啄草了。',
      },
    ],
  },
  {
    id: 'adult-scent-team', age: 56, kicker: '成年嗅闻合作', icon: 'eye', pool: 'core', season: '全年', tags: ['成年', '嗅闻', '合作'], softLinks: ['adult-little-help'],
    title: () => '我找到了，主人别找错',
    paragraphs: () => [
      '主人把训练用的气味盒收进手心，让你在玄关等。客厅的小凳子挪了一下，接着是主人假装什么都没发生的咳嗽声。你的耳朵已经先往那边转了。',
      '回到客厅，椅子下面、窗帘边和主人的口袋都像是答案。主人跟在你后面，等你告诉他哪一个才是。你低下头，椅子腿附近的味道最清楚。',
    ],
    choices: () => [
      {
        id: 'sit', label: '在藏点旁边坐好', hint: '我坐下，就是这里', icon: 'check', effect: { wit: 6, bond: 5 },
        result: '你在椅子腿边坐下，主人却先看了看窗帘。你没有挪屁股，鼻子又朝椅子底下点了一下。主人这才蹲下来，摸出气味盒：“原来是这里。”你把尾巴在地上扫了两下。',
      },
      {
        id: 'point', label: '用鼻尖点给主人看', hint: '盒子在这里，别看错了', icon: 'eye', effect: { wit: 6, mood: 5 },
        result: '你把鼻尖停在椅子腿边，主人顺着你的视线蹲下来，气味盒就在那里。盒子被捡起来时，你已经转身去看藏零食的小柜子。',
      },
    ],
  },
  {
    id: 'grassland-car-standby', age: 58, kicker: '草原待命练习', icon: 'walk', pool: 'core', season: '夏季', tags: ['成年', '草原', '待命', '工作'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['grassland-cool-morning'],
    title: () => '还没到桥口，我再等等',
    paragraphs: () => [
      '天还没亮透，车窗外的草叶湿着。羊群从车前慢慢过去，你鼻子贴在窗缝里，耳朵一直跟着它们走。主人却还没有打开车门。',
      '你回头看主人。主人正看着远处的桥口，另一只手搭在车门把手上。今天不是看见羊就要冲出去，得等真正需要你的那一下。',
    ],
    choices: () => [
      {
        id: 'rest', label: '趴在座位上等', hint: '没叫我，我就先听着', icon: 'moon', effect: { wit: 5, bond: 5 },
        result: '你趴回座位，爪子收在胸前。羊蹄声一阵远过一阵，直到桥口才响起主人的开门声。你跳下车，主人已经站在旁边，把你肩上的毛理好。',
      },
      {
        id: 'watch', label: '看着桥口等开门', hint: '我会等那一声', icon: 'eye', effect: { wit: 5, courage: 4 },
        result: '你没有扒门，只盯着桥口。主人终于叫了你的名字，你才站起来抖了抖毛。脚落到湿草上时，羊群正慢慢通过桥洞，你正好赶得上。',
      },
    ],
  },
  {
    id: 'adult-old-toy-new-game', age: 62, kicker: '成年旧物新玩', icon: 'bone', pool: 'core', season: '全年', tags: ['成年', '前辈', '旧物', '游戏'], condition: { hasDogCompanion: true, litterTogether: false, requiredToys: ['blue-bone'] }, softLinks: ['mentor-reunion', 'bed-negotiation'],
    title: () => '旧骨头，有新玩法',
    paragraphs: (game) => [
      '主人从柜子最里面翻出那根蓝色骨头。边角被啃得圆润，颜色也淡了一层，可一凑近，那股熟悉的塑料味还是让你耳朵一动。你叼起它，发现比记忆里轻了些，也许是牙口变了，也许是你长大了。',
      `你把骨头放到地上，用鼻子拱了拱。${mentorName(game)}走过来，低头闻了很久，然后抬眼看你，尾巴慢慢地摆起来，像是认出了什么，又像是在问：还玩吗？`,
    ],
    choices: () => [
      {
        id: 'tug', label: '再玩一次拔河', hint: '旧游戏也可以轻轻玩', icon: 'bone', effect: { mood: 3, social: 4 },
        result: (game) => `你和${mentorName(game)}各咬一头，谁也没使劲，就那么松松地含着，偶尔往后拽一下。骨头还是那根骨头，可你们都懂得收着力气了。主人在旁边举着手机，半天没舍得放下。`,
      },
      {
        id: 'share', label: '让给它先闻', hint: '这次不急着抢', icon: 'heart', effect: { mood: 7, health: 4 },
        result: (game) => `你退开半步，趴下来看着它。${mentorName(game)}把骨头从头到尾闻了个遍，又用爪子拨了两下，最后叼起来放到你面前，自己先趴下了。你凑过去，两根鼻尖几乎碰到一起，谁也没再动那根骨头。`,
      },
    ],
  },
  {
    id: 'grassland-teamwork', age: 64, kicker: '同窝分边短练', icon: 'paw', pool: 'core', season: '全年', tags: ['成年', '草原', '同窝', '分边'], condition: { homes: ['grassland'], hasDogCompanion: true, litterTogether: true, requiredEvents: ['adult-official-herding'] }, softLinks: ['litter-teamwork', 'adult-official-herding'],
    title: () => '大圈小圈，都能到位',
    paragraphs: (game) => [
      `主人把一小群羊留在草坡上，你和${mentorName(game)}分别在两边等。以前你们各自练过这样的路，今天主人只给你们一小段，口令也一个一个叫。`,
      `${mentorName(game)}准备往左，你在这边闻着风。绕行大的那只先走，绕行小的那只慢半拍，谁也不用追着谁的脚后跟。到羊群后面以后，你们得各守一边。`,
    ],
    choices: () => [
      {
        id: 'wide', label: '先绕大圈出去', hint: '我绕宽一点，给它留位置', icon: 'wind', effect: { wit: 6, social: 5 },
        result: (game) => `你先往外绕，${mentorName(game)}慢一拍从另一侧出发。你们在羊群后面停住，一边一个，谁都没有越过中间。主人叫了停，今天这小段就到这儿。`,
      },
      {
        id: 'narrow', label: '等半拍再绕小圈', hint: '我走窄一点，也能到位', icon: 'paw', effect: { wit: 6, social: 5 },
        result: (game) => `你等${mentorName(game)}先绕出去，才沿着近一点的路走。你们几乎同时到羊群后面，一边一个，中间留给羊群走。主人发出停止口令，你们一起趴下。`,
      },
    ],
  },
  {
    id: 'adult-comfort-toy-work', age: 70, kicker: '成年工作小物件', icon: 'heart', pool: 'core', season: '全年', tags: ['成年', '草原', '工作', '安定'], condition: { homes: ['grassland'], requiredEvents: ['adult-official-herding'] }, softLinks: ['grassland-car-standby'],
    title: () => '这根布条，陪我站一会儿',
    paragraphs: () => [
      '羊妈妈站在小羊前面，不肯往门口走。你没有再往前压，鼻子碰到主人挂在车边的短布条，低头叼了起来。布条上有车里的味道，也有你平时擦爪子的味道。',
      '主人朝你走来，没有让你马上把羊带走。你咬住布条，嘴里有个熟悉的东西，呼吸也慢下来。羊妈妈还看着你，你可以继续叼着布条等，也可以把它放下，往后退一点。',
    ],
    choices: () => [
      {
        id: 'hold', label: '叼着布条等主人', hint: '我站得住，主人也快到了', icon: 'heart', effect: { courage: 4, bond: 5 },
        result: '你叼着布条站在原地，主人走到你旁边，再一起往侧面让开。羊妈妈带着小羊往空处挪了两步，你没有追。主人把围栏门留出一条缝，等它们自己过去。',
      },
      {
        id: 'retreat', label: '放下布条退半步', hint: '今天不往前挤，也能帮忙', icon: 'walk', effect: { wit: 5, bond: 4 },
        result: '你把布条放回脚边，后退半步。主人靠近后，羊妈妈才带着小羊慢慢走向空地。你捡起布条回到车边，主人把它挂回原来的钩子，又给你倒了一碗水。',
      },
    ],
  },
]

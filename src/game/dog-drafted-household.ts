import type { GameState, StoryEvent } from './dog-story'
import { IS_DEMO } from './edition'

function milkRankResult(game: GameState) {
  if (game.birthOrder === 1) return '你个子最大，力气也最足，三下两下就占住了最中间。吃饱后你没有马上睡，而是把最小的兄弟往怀里拨了拨。主人看见了，轻声说：还会照顾弟弟呢。'
  if (game.birthOrder === game.litterSize) return '你个子最小，正面挤不过，就从大家的尾巴底下钻，钻着钻着，竟被你钻到了最暖和的位置。你吃到肚子滚圆，被主人拿起来擦嘴时还在吧唧。主人笑着说：我们老小，有的是办法。'
  return '你不跟老大抢，也不跟老小挤，专门等两边换位置的空当，见缝插针，顿顿都能吃饱。主人观察了几天，给你下了结论：我们家这个，从小就会找机会。'
}

export const DRAFTED_HOUSEHOLD_EVENTS: StoryEvent[] = [
  {
    id: 'litter-rank-milk', age: 1, kicker: '开饭排位战', icon: 'bone', pool: 'random', season: '全年', weight: 4, tags: ['同窝', '排行', '吃奶'],
    title: () => '吃奶也要讲排位',
    paragraphs: (game) => [
      '开饭铃就是你的鼻子：妈妈一躺下，奶味一出来，同窝的汤圆们立刻滚成一锅。你凭着本能往前拱，左边是兄弟，右边也是兄弟，谁都不会让谁。',
      `你排行第${game.birthOrder}，在这锅汤圆里，有自己的一套生存办法。今天的目标只有一个：吃饱，然后原地睡着。`,
    ],
    choices: () => [
      {
        id: 'push', label: '硬挤中间位', hint: '挤进去，就是胜利', icon: 'paw', effect: { courage: 6, health: 6 },
        result: milkRankResult,
      },
      {
        id: 'wait', label: '等大家睡着再补餐', hint: '不抢，但从来没饿着', icon: 'moon', effect: { wit: 6, health: 6 },
        result: '你先装作不爱吃，趴在旁边看大家挤。等一锅汤圆都睡着了，你才慢悠悠过去，安安静静吃了个饱。妈妈舔了舔你的头，主人把这一幕拍了下来：我们家这个，不抢，但从来没饿着。',
      },
    ],
  },
  {
    id: 'litter-dependency', age: 8, kicker: '分开上课第一天', icon: 'heart', pool: 'random', season: '全年', weight: 4, tags: ['同窝留任', '独立训练', '伙伴'], condition: { litterTogether: true }, softLinks: ['litter-teamwork'],
    title: () => '分开上课，我有点想你',
    paragraphs: () => [
      '今天主人带你们分开训练，同窝伙伴被抱去了隔壁草地。你明明听得见口令，“坐”“等”“过来”，可你的耳朵总往那边偏：它在那边干嘛呢？它有没有想我？',
      '主人没有催你，蹲下来，把肉干放在你鼻子前：先看我，就一会儿。你闻了闻肉干，又闻了闻风里的伙伴味，左右为难。',
    ],
    choices: () => [
      {
        id: 'listen', label: '学会自己听', hint: '先上完课，再去想它', icon: 'ear', effect: { wit: 8, bond: 6 },
        result: '你把眼睛收回来，看主人，坐下，等，过来，一整套做得干干净净。下课时伙伴从另一边飞奔过来，你们撞了个满怀。主人一手搂一个：看，各自上完课，再一起玩，更开心。',
      },
      {
        id: 'find', label: '下课立刻找伙伴', hint: '这课先这样，伙伴更重要', icon: 'paw', effect: { social: 7, mood: 6 },
        result: '你这节课上得心不在焉，但下课铃一响，你第一个冲出去。你们在草坡上滚成一团，互相闻了个遍，好像分开了整整一年。主人笑着摇头，把你们的训练时间又错开了一点：慢慢来，你们俩呀。',
      },
    ],
  },
  {
    id: 'litter-teamwork', age: 13, kicker: '第一次团体课', icon: 'paw', pool: 'random', season: '全年', weight: 4, tags: ['同窝留任', '牧羊', '合作'], condition: { litterTogether: true }, softLinks: ['litter-dependency'],
    title: (game) => `${game.litterSize}只狗，第一次跑出阵型`,
    paragraphs: () => [
      '今天不是一只狗上课，是你们一起。主人一声哨，你们同时抬头，又同时看向彼此：谁先去？往哪边？羊可不等狗商量。',
      '羊群往坡下淌，主人又一声哨。这一次，你们没有再互相看，几乎同时撒开了腿。',
    ],
    choices: () => [
      {
        id: 'fill', label: '听指挥补位', hint: '谁慢了，就补上去', icon: 'paw', effect: { wit: 8, bond: 5, social: 5 },
        result: '你守住最外侧，伙伴们绕后补位，谁快了就慢半步，谁慢了就补上去。羊群被你们稳稳兜回圈里，主人吹了长长一声哨。你们跑回来，喘成一团，尾巴摇成了一片。',
      },
      {
        id: 'lead', label: '争当领头', hint: '最前面那个位置，归我', icon: 'shield', effect: { courage: 8, mischief: 5 },
        result: '你第一个冲到最前面，想把整群羊都包了，结果一回头，伙伴们还在原位看你。你赶紧刹住，退回自己那边。主人没批评你，只说：再来。第二次你跑在队里，心里比刚才还美。',
      },
    ],
  },
  {
    id: 'old-dog-teacher', age: 3, kicker: '前辈的第一课', icon: 'paw', pool: 'random', season: '全年', weight: 4, tags: ['狗伙伴', '前辈', '规矩'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['bed-negotiation'],
    title: () => '前辈说，“不可以”就是不可以',
    paragraphs: () => [
      '家里的狗前辈做什么都慢条斯理：吃饭不抢，出门不冲，主人一说“不可以”，它立刻收爪，连眼神都收得整整齐齐。你在旁边看着，觉得这里面一定有大学问。',
      '今天主人又对你们说了“不可以”——桌上的肉太香，你的爪子已经搭上了桌沿。前辈坐在旁边，慢悠悠看了你一眼。',
    ],
    choices: () => [
      {
        id: 'follow', label: '照做', hint: '前辈怎么做，我就怎么做', icon: 'check', effect: { wit: 7, bond: 6 },
        result: '你把爪子收回来，学着前辈的样子坐好。主人转身拿肉干，你和前辈一人一块。前辈把它的那块让给你闻了闻，你俩并排吃完。原来“不可以”的后面，常常跟着“有奖励”。',
      },
      {
        id: 'test', label: '试探前辈底线', hint: '我就再伸一点点', icon: 'paw', effect: { mischief: 6, social: 5 },
        result: '你故意把爪子又伸过去一点，看前辈。前辈没叫，只是站起来，用身子把你从桌边挤开，然后坐回原位。你被挤得退了半步，只好坐下。主人从厨房探头时，你们已经一前一后坐好了，桌上的肉谁也没碰。',
      },
    ],
  },
  {
    id: 'bed-negotiation', age: 5, kicker: '窗边谈判', icon: 'moon', pool: 'random', season: '全年', weight: 4, tags: ['狗伙伴', '分享', '软垫'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['old-dog-teacher'],
    title: () => '最软的那块垫子，只有一块',
    paragraphs: () => [
      '家里有三块垫子，但谁都知道，窗边那块最软，晒得到太阳，还闻得到花香。今天你先到，刚躺下，前辈的脚步就到了。它站在垫子边，看着你。',
      '你往中间挪了挪，假装没看懂。前辈也不催，就那么看着。垫子只有一块，太阳只有这一片，你们得想个办法。',
    ],
    choices: () => [
      {
        id: 'share', label: '挤一起睡', hint: '让一半，太阳一人一半', icon: 'heart', effect: { social: 8, bond: 5 },
        result: '你往旁边让出半张垫子，前辈卧下来，把下巴搁在你背上。你本来还想装不情愿，结果太阳一晒，两个狗很快就睡成了一团。主人路过，轻轻拍了张照：今天的窗边，有两份软乎乎。',
      },
      {
        id: 'trade', label: '用玩具换位置', hint: '塑料骨头换太阳地，公平交易', icon: 'gift', effect: { wit: 7, mischief: 4 },
        result: '你把角落里的蓝色塑料骨头叼过来，放在前辈面前，再指指垫子。前辈闻了闻，起身把窗边让给你。你得意地占领太阳地，没过十分钟，又把垫子让出了一半——算了，一起睡更暖和。第二天，前辈把塑料骨头推到你的窝边，它从此成了你们共同的玩具。',
      },
    ],
  },
  {
    id: 'jealous-petting', age: 7, kicker: '摸摸计数器', icon: 'heart', pool: 'random', season: '全年', weight: 4, tags: ['狗伙伴', '争宠', '分享'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['bed-negotiation'],
    title: () => '一下，两下，三下，我也要',
    paragraphs: () => [
      '主人摸狗伙伴的头，摸了一下，两下，三下。你蹲在一边，看得清清楚楚。第四下开始的时候，你的鼻子已经插进了主人和伙伴中间。',
      '主人的手停在半空，伙伴抬头看你，你也看它。你把脑袋又往前送了送：轮到我了，很公平吧？',
    ],
    choices: () => [
      {
        id: 'join', label: '挤进去争宠', hint: '一只手，摸两个，刚刚好', icon: 'heart', effect: { bond: 8, mischief: 4 },
        result: '你硬是把脑袋塞到主人手心底下，还顺势翻了个肚皮。主人被你逗笑，一手一个，两边都不耽误。你眯着眼享受，脚还不忘轻轻把伙伴往旁边蹬了蹬——就一点点。',
      },
      {
        id: 'wait', label: '大方等下一轮', hint: '不抢，摸摸也有我的份', icon: 'moon', effect: { social: 7, mood: 5 },
        result: '你坐回去，摇着尾巴等。主人很快腾出另一只手，把你也拢过来。伙伴还往你这边靠了靠，你们的头挨在一起。原来不用抢，摸摸也有你的份，而且是双份。',
      },
    ],
  },
  {
    id: 'cat-slap', age: 4, kicker: '猫狗同屋檐下', icon: 'paw', pool: 'random', season: '全年', weight: 5, tags: ['猫伙伴', '社交', '礼仪'], condition: { hasCatCompanion: true }, softLinks: ['cat-in-dog-bed'],
    title: () => '热情的我，挨了礼貌的一拳',
    paragraphs: () => [
      '猫伙伴在窗台晒太阳，尾巴尖一勾，一勾。你盯着那截尾巴尖，屁股越压越低，尾巴越摇越快——这能忍？这明明就是在喊你来玩！',
      '你冲过去，发出第无数次热情邀请。“啪！”鼻子上挨了一下，不疼，但很懵。猫收回爪子，接着晒，好像刚才只是帮你拍了拍灰。',
    ],
    choices: () => [
      {
        id: 'learn', label: '学猫的方式再来一次', hint: '坐下，闭嘴，装成一条狗围巾', icon: 'eye', effect: { wit: 8, social: 6 },
        result: IS_DEMO
          ? '你退后三步，坐下，把乱摇的尾巴按住，再把下巴搁在窗台下边，装成一条狗形围巾。一分钟，整整一分钟没动。猫睁开一条眼缝看你，往旁边挪了挪，让出一小块太阳。你挪进太阳里，心里美得很：原来不吵，也能交到朋友。'
          : '你退后三步，坐下，把乱摇的尾巴压住，再把下巴搁在窗台下边，装成一条狗形围巾。猫睁开一条眼缝看你，爪子收了回去。它没有说欢迎，也没有再赶你。至于太阳怎么分，等它自己决定。',
      },
      {
        id: 'again', label: '摇尾巴再试一次', hint: '刚才肯定是礼物没带够', icon: 'gift', effect: { courage: 5, mood: 7, mischief: 4 },
        result: '你把最爱的骨头叼过去，轻轻推到猫面前：喏，见面礼。猫闻了闻，嫌弃地扭开头——但是，没动手！你把骨头又往前推了一点，它虽然没吃，却允许你趴在窗台下面。你舔了舔鼻子，觉得这一下挨得挺值。',
      },
    ],
  },
  {
    id: 'cat-in-dog-bed', age: 6, kicker: '窝位主权争议', icon: 'moon', pool: 'random', season: '全年', weight: 4, tags: ['猫伙伴', '分享', '狗窝'], condition: { hasCatCompanion: true }, softLinks: ['cat-copy'],
    title: () => '我的窝，长出了一只猫',
    paragraphs: () => [
      '你玩完回家，发现你的窝被占了。猫伙伴团在正中间，睡得呼噜呼噜，尾巴还悠闲地搭在窝沿上，一副住了很久的样子。',
      '你绕窝走了三圈，坐下，又站起来。窝是你的，可它睡得好香。你凑近闻了闻，它连眼皮都没抬。',
    ],
    choices: () => [
      {
        id: 'cuddle', label: '委屈但贴贴', hint: '窝边也是窝，贴贴也是睡', icon: 'heart', effect: { bond: 7, mood: 5 },
        result: '你贴着窝边，把自己蜷成细细的一条，下巴刚好搁在猫的后背上。猫动了动耳朵，没有赶你。半夜主人来看，你们已经睡成了一个圆。主人小声说：行吧，窝是狗的，圆是你们俩的。',
      },
      {
        id: 'trade', label: '叼玩具交换', hint: '一个皮球，换半张窝', icon: 'gift', effect: { wit: 7, social: 5 },
        result: '你把小皮球滚到窝边，推到猫鼻子底下。猫睁开眼，一巴掌把球拍出去，自己也跟着跳出去追。你立刻进窝趴好，心满意足。没过一会儿，猫回来了，看了看窝，最后趴在了你的尾巴上。你觉得这个结局，也能接受。',
      },
    ],
  },
  {
    id: 'cat-copy', age: 8, kicker: '跨专业进修', icon: 'paw', pool: 'random', season: '全年', weight: 3, tags: ['猫伙伴', '模仿', '成长'], condition: { hasCatCompanion: true }, softLinks: ['cat-slap'],
    title: () => '我怀疑我学错了专业',
    paragraphs: () => [
      '最近你学会了很多新本事：把爪子揣在胸前面，蹲在窗台上看鸟，走路不出声。主人看了半天，回头对家人说：我们家是不是养了两只猫？',
      '你蹲在窗台上，和猫伙伴并排。它看你一眼，往旁边挪了挪，给你让出一点位置。你觉得，自己大概已经入门了。',
    ],
    choices: () => [
      {
        id: 'learn', label: '精修猫步', hint: '跳矮柜，钻纸箱，全都要会', icon: 'paw', effect: { mood: 7, mischief: 5 },
        result: '你继续跟着猫学，跳矮柜，钻纸箱，把脑袋塞进一切能塞的地方。最后你卡在了一个略小的纸箱里，只露出屁股。主人来救你时笑出了声：好好好，猫学会了，狗也别丢。',
      },
      {
        id: 'dog', label: '展示狗式绝活', hint: '猫步要学，飞盘也不能丢', icon: 'disc', effect: { courage: 6, social: 6 },
        result: '你从窗台跳下来，叼来飞盘，在客厅表演了一个标准的接盘落地。猫在窗台上看着，尾巴尖动了动。主人给你鼓掌：对嘛，这才是你的拿手好戏。你咬着飞盘想：猫步要学，飞盘也不能丢。',
      },
    ],
  },
  {
    id: 'alone-but-loved', age: 4, kicker: '一个人的下午', icon: 'home', pool: 'random', season: '全年', weight: 4, tags: ['独宠', '独处', '主人'], condition: { onlyPet: true }, softLinks: ['living'],
    title: () => '全家都归我，除了白天',
    paragraphs: () => [
      '家里只有你一只宠物。主人的拖鞋是你的，膝盖是你的，沙发最软的角也是你的。可每天门锁“咔哒”一响，这些就都不动了，只剩你和一屋子安静。',
      '你把主人的毛巾拖到窝里，闻了一下，又闻了一下。味道还在，人要晚点才回来。你决定给自己找点事做。',
    ],
    choices: () => [
      {
        id: 'sleep', label: '抱毛巾睡觉', hint: '闻着主人的味道，做个有门的梦', icon: 'moon', effect: { bond: 8, mood: 5 },
        result: '你抱着毛巾蜷好，把鼻子埋进去，闻着闻着就困了。你做了一个有门的梦，门一开，主人就回来了。醒来时，门真的在响。你叼着毛巾冲到门口，尾巴摇得比谁都快。',
      },
      {
        id: 'play', label: '发明独自游戏', hint: '自己开运动会，自己拿第一', icon: 'star', effect: { wit: 8, mischief: 5 },
        result: '你把玩具一个个排好，从门口排到窝边，再一个个叼回来，忙了一下午。主人回家看见满地的玩具，又看看骄傲的你：你自己开运动会了？你汪了一声：对，而且我拿了第一名。',
      },
    ],
  },
  {
    id: 'first-heat', age: 9, kicker: '长大的小信号', icon: 'heart', pool: 'random', season: '全年', weight: 3, tags: ['女孩', '性成熟', '照顾'], condition: { sex: 'female' },
    title: () => '这几天，我有点不一样',
    paragraphs: () => [
      '这几天你自己也说不清：一会儿想贴着主人，一会儿又想自己待着；饭香还是香，可你总是吃两口就走神。出门时，主人把牵引绳收得比平时短，还给你穿上了一条奇怪的小裤子。',
      '你低头闻了闻小裤子，又抬头看主人。主人蹲下来，顺着你的背：没事，我们小狗长大了，这几天我陪着你。',
    ],
    choices: () => [
      {
        id: 'rest', label: '在家休养', hint: '想闹就闹，想睡就睡', icon: 'moon', effect: { bond: 9, health: 6 },
        result: '你这几天的主要工作，就是趴在主人脚边，被顺毛，被喂水，被轻声说话。你想闹就闹一小下，想睡就睡一大觉。等小裤子收进柜子那天，你伸了个长长的懒腰：好啦，我又是原来的我了。',
      },
      {
        id: 'walk', label: '坚持散步', hint: '路可以短，散步不能断', icon: 'walk', effect: { courage: 5, mood: 6, bond: 3 },
        result: '每天同一时间，你还是叼着牵引绳来找主人。主人把路线改短，把脚步放慢，一路上替你挡开所有好奇的公狗。你走完短短一圈，回家喝了一大碗水。虽然路短了，但你们的散步，一天都没断过。',
      },
    ],
  },
  {
    id: 'leg-lift', age: 8, kicker: '无师自通新姿势', icon: 'paw', pool: 'random', season: '全年', weight: 3, tags: ['男孩', '性成熟', '气味'], condition: { sex: 'male' }, softLinks: ['potty-training'],
    title: () => '今天，我发明了新姿势',
    paragraphs: () => [
      '散步到老树根旁边，你照例抬起……等等，今天你抬的不是前爪，是后腿。你单脚站了一秒，自己也有点惊讶：这个姿势，我怎么突然会的？',
      '尿完你退后半步，闻了闻，又抬头看看那棵树。树还是那棵树，但你总觉得，它现在跟你有点关系了。',
    ],
    choices: () => [
      {
        id: 'archive', label: '建立气味档案', hint: '每棵树，都有留言板', icon: 'eye', effect: { wit: 6, social: 5 },
        result: '从这天起，你给每棵树、每根柱子都留了言，也认真读别人留下的。哪只狗昨天来过，哪只狗刚走，你一闻就知道。主人说你在刷朋友圈，你觉得这个叫法很准确。',
      },
      {
        id: 'mark', label: '逢柱必标', hint: '这条街，迟早都是我的', icon: 'paw', effect: { mischief: 6, mood: 5 },
        result: '你决心把整条街都签上名，三步一停，五步一抬腿。主人被拽得走走停停，最后无奈收短牵引绳：好了好了，知道都是你的了。你意犹未尽地回头看：那根电线杆，明天一定。',
      },
    ],
  },
  {
    id: 'male-rival', age: 12, kicker: '草坪上的同行', icon: 'paw', pool: 'random', season: '全年', weight: 3, tags: ['男孩', '社交', '好朋狗'], condition: { sex: 'male' }, softLinks: ['outing'],
    title: () => '三步之外，有一位同行',
    paragraphs: () => [
      '公园草坪上，来了一只和你差不多大的公狗。它在三步外站定，看你；你也站定，看它。你们的尾巴都竖着，风把对方的味一阵阵送过来。',
      '主人握紧了牵引绳，对方的主人也是。你们俩隔着三步，谁都没先动，只有耳朵在悄悄转。',
    ],
    choices: () => [
      {
        id: 'friend', label: '碰鼻子交朋友', hint: '先摇尾巴尖，礼数要到', icon: 'heart', effect: { social: 9 }, friends: 1,
        result: '你先侧过身，摇了摇尾巴尖。对方愣了一下，也侧过身。你们小心翼翼地碰了碰鼻子，下一秒就一起扑进了草丛。分别时你们约好了似的回头看了三次，两位主人也笑着约了下次。',
      },
      {
        id: 'leave', label: '保持距离离开', hint: '今天不想社交，就不社交', icon: 'walk', effect: { courage: 5, wit: 5 },
        result: '你看了它一会儿，决定今天不想社交，转身跟主人走了另一条路。走过拐角，你还回头看了一眼，对方也正好看过来。你们谁也没汪，算是打了个招呼。主人揉揉你：不想玩就不玩，我们小狗自己说了算。',
      },
    ],
  },
  {
    id: 'merle-misread', age: 6, kicker: '毛色小误会', icon: 'sparkles', pool: 'random', season: '全年', weight: 2, tags: ['蓝陨', '毛色', '彩蛋'], condition: { coats: ['blue-merle'] },
    title: () => '我没有脏，我这是云',
    paragraphs: () => [
      '公园里的奶奶盯着你看半天，问主人：这小狗是不是蹭脏了，灰一块白一块的？主人笑着摇头：这叫蓝陨，天生的，洗干净也这样。',
      '你低头看看自己背上的毛，深深浅浅，像天上被风吹开的云。你又抬头看看奶奶，往前走了两步，让她看个清楚。',
    ],
    choices: () => [
      {
        id: 'show', label: '配合展示', hint: '看毛还有肉干，这业务不错', icon: 'star', effect: { social: 7, mood: 5 },
        result: '你坐下，转身，把最好看的一面背毛亮出来，还附赠一个歪头。奶奶看明白了，连声夸洋气，从兜里掏出给自家狗备的肉干，分了你一块。你吃完想：看毛还有肉干，这个业务可以常做。',
      },
      {
        id: 'treat', label: '趁机讨肉干', hint: '这么特别的毛，值得一块肉干', icon: 'gift', effect: { wit: 6, mood: 6 },
        result: '你一听“洗干净也这样”，立刻走到水碗边看了看自己的倒影，又走到主人面前坐下：这么特别的毛，是不是值得一块肉干？主人把肉干袋打开：值得值得。你吃肉干，奶奶拍照，主人蹲在旁边替你解释毛色。',
      },
    ],
  },
  {
    id: 'red-nose', age: 5, kicker: '配套出厂设置', icon: 'heart', pool: 'random', season: '全年', weight: 2, tags: ['咖啡白', '毛色', '彩蛋'], condition: { coats: ['red-white'] },
    title: () => '我的鼻子，是巧克力味的吗',
    paragraphs: () => [
      '你最近发现，别的小狗鼻子都是黑的，你的是巧克力色。主人说这叫咖啡白，连鼻子都是配套的颜色。你凑到镜子前看了半天，伸出舌头，舔了舔——尝不出来。',
      '晒太阳多了，鼻子的颜色还会变浅一点。主人拿手机记录，你拿鼻子蹭镜头，蹭得屏幕上全是小圆印。',
    ],
    choices: () => [
      {
        id: 'show', label: '抬头给人看', hint: '配套这件事，我从鼻子就赢了', icon: 'star', effect: { social: 6, bond: 5 },
        result: '公园有人夸你特别，你立刻把鼻子抬得高高的，让人家看个够。主人替你解释完颜色，又替你擦了擦被摸湿的鼻尖。你得意地摇摇尾巴：这套颜色，你很满意。',
      },
      {
        id: 'treat', label: '只关心肉干', hint: '鼻子再好看，也没有肉干好看', icon: 'gift', effect: { mood: 7, wit: 4 },
        result: '主人拍了半天鼻子特写，你只关心另一只手在不在掏肉干。终于，肉干出现了，你一口咬住，鼻子特写彻底拍糊。主人看着照片笑：好好好，我们小吃货，鼻子再好看也没有肉干好看。',
      },
    ],
  },
  {
    id: 'golden-sun', age: 6, kicker: '阳光出厂设置', icon: 'sun', pool: 'random', season: '全年', weight: 2, tags: ['金色', '毛色', '彩蛋'], condition: { coats: ['golden'] },
    title: () => '我这一身，是太阳晒出来的吗',
    paragraphs: () => [
      '你趴在窗边晒太阳，背上的毛被照成浅浅的金色。路过的人盯着你看了一会儿，问主人：这小狗是不是每天都睡在阳光里？主人笑着摇头：不是，我们生下来就带了一小片太阳。',
      '你走到水碗边照了照，水里的小狗也披着一层金光。你抖抖毛，那层光还好好挂在身上。正研究得起劲，主人的手悄悄伸向了肉干袋。',
    ],
    choices: () => [
      {
        id: 'show', label: '坐好展示金光', hint: '白围脖摆好，可以拍了', icon: 'star', effect: { social: 7, mood: 5 },
        result: '你坐到阳光最足的地方，把白围脖挺得端端正正，还附赠一个歪头。主人拍了三张，路过的人也夸了三句。你听得懂夸赞，抖抖金色的背毛，决定明天还来这个展位。',
      },
      {
        id: 'treat', label: '趁机讨块肉干', hint: '展示可以，出场费不能少', icon: 'gift', effect: { wit: 6, mood: 6 },
        result: '主人刚举起手机，你就坐到了肉干袋前，看看自己，再看看袋子。主人把肉干袋放下，先给你撕了一块：知道，金色小狗的出场费。你吃完肉干，才慢悠悠走回阳光里，配合地留下了一张清楚的照片。',
      },
    ],
  },
  {
    id: 'golden-corgi', age: 4, kicker: '金色童年误会', icon: 'paw', pool: 'random', season: '全年', weight: 2, tags: ['金色', '幼年', '毛色', '彩蛋'], condition: { coats: ['golden'] }, softLinks: ['golden-sun'],
    title: () => '那只柯基，是在叫我吗',
    paragraphs: () => [
      '那时你还没长开，趴在地上像一块金色的吐司。楼下奶奶盯着你看了一会儿，问主人：这柯基养得真俊，吃的什么粮？你抬起头，先看看自己，再看看四周，没找到那只叫柯基的小狗。',
      IS_DEMO
        ? '主人蹲下来解释：我们是边牧，只是长了一身金色的毛。你听见了一个新名字，又听见主人语气里的笑，决定亲自证明一下，自己到底是做什么工作的。'
        : '主人告诉奶奶：这是金色边牧。你看了看自己的爪子，又抬头看奶奶——所以，刚才是在叫我？',
    ],
    choices: () => [
      {
        id: 'accept', label: '歪头接受新外号', hint: '叫什么都可以，摸摸不能少', icon: 'heart', effect: { social: 7, mood: 5 },
        result: IS_DEMO
          ? '你歪着头坐好，让奶奶摸了摸白围脖。奶奶笑着说，边牧也好，柯基也好，都是漂亮小狗。你听不懂品种学问，但听懂了漂亮，尾巴在地上扫得啪啪响。主人拍下这一刻，在照片背面写：金色柯基认证照，其实是边牧。'
          : '你歪着头坐好，让奶奶摸了摸白围脖。奶奶说，边牧也好，柯基也好，都是漂亮小狗。你听懂了漂亮，尾巴在地上扫得啪啪响。主人洗出这张歪头照，在背面写：其实是边牧。',
      },
      {
        id: 'prove', label: '展示小狗本领', hint: '先绕半圈，再把球送回来', icon: 'wind', effect: { wit: 6, courage: 4 },
        result: IS_DEMO
          ? '你叼来小球，绕到主人外侧，再稳稳跑回来，把球放进主人手心。主人趁机说：看，我们是爱工作的边牧。奶奶夸你聪明，又补了一句：这只柯基真精神。主人拍下你骄傲咬球的样子，在照片背面写：其实是边牧，今天也证明自己了。'
          : '你叼来小球，绕到主人外侧，再稳稳跑回来，把球放进主人手心。奶奶夸你聪明，又补了一句：这只柯基真精神。主人洗出这张咬球照，在背面写下：其实是边牧。',
      },
    ],
  },
  {
    id: 'panda-bw', age: 4, kicker: '楼下新外号', icon: 'paw', pool: 'random', season: '全年', weight: 2, tags: ['经典黑白', '毛色', '彩蛋'], condition: { coats: ['black-white'] },
    title: () => '小孩叫我熊猫狗',
    paragraphs: () => [
      '楼下的小孩看见你，兴奋地喊：熊猫狗！你左右看看，没有熊猫，只有你。你低头看看自己黑白分明的背，又看看胸前的白围脖，好像明白了点什么。',
      '小孩问能不能摸，主人蹲下来教你坐好。你把白围脖挺了挺，准备接受检阅。',
    ],
    choices: () => [
      {
        id: 'sit', label: '端坐接受', hint: '白围脖，随便摸', icon: 'heart', effect: { social: 7, bond: 5 },
        result: '你坐得端端正正，小孩的手轻轻落在白围脖上，一下，又一下。你舒服得眼睛眯成两条线。小孩临走说明天还来，你看着他的背影，尾巴替他回答了：来呀来呀。',
      },
      {
        id: 'show', label: '甩围脖展示', hint: '熊猫会不会这个？不会吧', icon: 'star', effect: { mood: 7, courage: 4 },
        result: '你站起来转了个圈，白围脖跟着一甩，尾巴再一甩，整套展示行云流水。小孩拍着手笑，主人蹲在一边，教他顺着毛摸。你展示完坐回原地，昂首挺胸：熊猫会不会这个？不会吧。',
      },
    ],
  },
]

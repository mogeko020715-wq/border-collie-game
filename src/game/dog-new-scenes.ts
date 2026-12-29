import type { StoryEvent } from './dog-story'
import { choiceInHistory } from './dog-relationships'

export const NEW_SCENE_EVENTS: StoryEvent[] = [
  {
    id: 'green-dino-tug', age: 4, kicker: '绿恐龙出场', icon: 'gift', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '玩具', '拔河'],
    title: () => '这只恐龙，还会求饶',
    paragraphs: () => [
      '主人从袋子里拿出一只绿色恐龙，捏一下，它就叫。你刚准备扑过去，主人又把另一端举得高高的。',
      '你咬住恐龙肚子，主人捏住另一条腿。吱呀吱呀，谁也抢不过谁。',
    ],
    choices: () => [
      {
        id: 'tug', label: '继续认真拔河', hint: '我今天一定要赢', icon: 'paw', effect: { mood: 7, courage: 4, social: 3 },
        result: '你把脑袋甩成拨浪鼓，恐龙也叫得停不下来。主人松了手，你抱着战利品转了两圈，又放回主人面前：再来一局。',
      },
      {
        id: 'share', label: '抢赢就还给主人', hint: '赢了也要一起玩', icon: 'gift', effect: { wit: 6, bond: 6, social: 2 },
        result: '你抢过恐龙，得意地跑开两步，又转身把它推回主人手里。主人刚举起来，你立刻蹲好，准备下一局。',
      },
    ],
  },
  {
    id: 'crosswalk-cuddle', age: 6, kicker: '第一次过斑马线', icon: 'walk', pool: 'random', season: '全年', weight: 4, tags: ['城市', '幼年', '过马路'], condition: { homes: ['city'] },
    title: () => '车水马龙，先别急着走',
    paragraphs: () => [
      '斑马线就在眼前，车一辆接一辆。你刚把爪子探出去，主人已经蹲下来，把手伸到你面前：要不要抱你过去？',
      '风把车门声吹得一下近一下远。你回头看看主人的手，又看看对面的街角。',
    ],
    choices: () => [
      {
        id: 'cuddle', label: '让主人抱过去', hint: '贴紧一点就很安心', icon: 'heart', effect: { bond: 9, mood: 4 },
        result: '你钻进主人怀里，耳朵贴着主人的衣服。走到路对面，主人把你放下时，你还回头抱了一下那只手。',
      },
      {
        id: 'wait', label: '坐稳等绿灯', hint: '我不赶这一小会儿', icon: 'shield', effect: { wit: 8, courage: 4, bond: 3 },
        result: '你贴着主人的腿坐下，直到灯变绿。主人牵着你一步一步走过去，还夸你等得真有耐心。',
      },
    ],
  },
  {
    id: 'mall-water-share', age: 10, kicker: '商场里的水杯', icon: 'water', pool: 'random', season: '全年', weight: 4, tags: ['城市', '朋友', '喝水'], condition: { homes: ['city'] },
    title: () => '玩渴了，喝谁的',
    paragraphs: () => [
      '你和商场里的小狗追了几圈，舌头都跑热了。主人给你倒了水，旁边那只小狗也趴在水碗边喘气。',
      '你面前有自己那杯水，旁边还有一碗。两只碗都冒着一点凉气。',
    ],
    choices: () => [
      {
        id: 'own', label: '先喝自己这碗', hint: '玩渴了先喝饱再说', icon: 'water', effect: { health: 6, bond: 5 },
        result: '你低头喝得吧嗒响，主人把另一碗也添满。你喝完自己的，鼻尖还挂着两滴水。',
      },
      {
        id: 'share', label: '让同伴先喝', hint: '它看起来也很渴', icon: 'heart', effect: { social: 8, health: 5, mood: 3 },
        result: '你把水杯往同伴那边推了推。它喝得很急，主人又给你倒了一碗新的，你们谁都没抢着。',
      },
    ],
  },
  {
    id: 'mall-water-ask', age: 11, kicker: '水碗边的回头客', icon: 'heart', pool: 'random', season: '全年', weight: 2, tags: ['城市', '朋友', '喝水', '连续剧情'], condition: { homes: ['city'] }, chainOnly: true, softLinks: ['mall-water-share'],
    title: () => '这次，换它来看看我的碗',
    paragraphs: (game) => [
      choiceInHistory(game, 'mall-water-share') === '先喝自己这碗'
        ? '你刚喝饱，那只小狗又凑到你的水碗边。它闻了闻碗沿，再抬头看你。'
        : '你刚把水杯推给同伴，它却又回来了，鼻子都快贴到你的碗上了。原来刚才它还没有喝够。',
      '主人看见了，已经拿起水壶。你低头看看自己的水碗，又看看那只等着的狗。',
    ],
    choices: () => [
      {
        id: 'offer', label: '让它也喝一点', hint: '一碗水，大家一起喝', icon: 'heart', effect: { social: 8, mood: 4, bond: 3 },
        result: (game) => choiceInHistory(game, 'mall-water-share') === '先喝自己这碗'
          ? '你往旁边挪了挪，让出水碗的一角。两只狗头挨着头，主人笑着说你们像拼桌吃饭。'
          : '你把碗又往它那边推了一点。它喝完，你也凑过去喝了两口，谁都没有被落下。',
      },
      {
        id: 'refill', label: '请主人再添一碗', hint: '多一份水，就不用挤啦', icon: 'water', effect: { wit: 7, bond: 5 },
        result: (game) => choiceInHistory(game, 'mall-water-share') === '先喝自己这碗'
          ? '你回头朝主人汪了一声，主人立刻又倒了一碗。你们一人一碗，喝得非常公平。'
          : '你先把旧碗推给同伴，再去闻新倒的那碗。两只狗都喝得下巴湿漉漉，主人也省得猜你们谁让谁。',
      },
    ],
  },
  {
    id: 'sound-button-water', age: 9, kicker: '会说话的按钮', icon: 'sound', pool: 'random', season: '全年', weight: 3, tags: ['黑白', '按钮', '训练', '需求'], condition: { coats: ['black-white'] },
    title: () => '水碗空了，按一下',
    paragraphs: () => [
      '最近家里多了一排按钮。主人按给你看：water。你盯着那只圆圆的按钮，觉得它和你的水碗一样值得研究。',
      '今天水碗空了。你等了一会儿，没人注意到。按钮就在你的爪子下面。',
    ],
    choices: () => [
      {
        id: 'press', label: '连按几下water', hint: '渴了就要说得清楚一点', icon: 'sound', effect: { wit: 8, social: 6, bond: 3 },
        result: '你按出第一声water，又按第二声。主人从房间出来给你添水。你喝完，又按了一下，像在检查这个按钮灵不灵。',
      },
      {
        id: 'show', label: '带主人看空碗', hint: '这次先看看水碗再说', icon: 'eye', effect: { bond: 7, wit: 5 },
        result: '你把主人领到水碗前，主人立刻添满。你先喝了几口，再跟着主人回到按钮旁边，接着练下一声。',
      },
    ],
  },
  {
    id: 'sheep-circle', age: 10, kicker: '草原练习 · 绕一个大圈', icon: 'wind', pool: 'random', season: '全年', weight: 4, tags: ['草原', '牧羊', '配合'], condition: { homes: ['grassland'] },
    title: () => '把散开的云，慢慢拢回来',
    paragraphs: () => [
      '羊群散在坡上，最外面几只还在往草深处钻。主人没有催你，只抬了抬手。你在坡下伏低身子，先看清哪只羊最会掉队。',
      '风从侧面吹来，羊都侧着耳朵。你绕了一个大圈，没有扑向任何一只，羊群的空隙慢慢收拢。',
    ],
    choices: () => [
      {
        id: 'circle', label: '绕大圈收拢', hint: '不追羊，羊也会走', icon: 'wind', effect: { wit: 8, courage: 4, social: 3 },
        result: '你沿着坡底绕到羊后面，主人只点了一次头。羊群顺着你的方向聚成小团，老牧羊犬伏低身子盯着最后一只，轻轻把尾巴垂下来。',
      },
      {
        id: 'observe', label: '先停下看队伍', hint: '先知道羊往哪走，再动', icon: 'eye', effect: { wit: 6, bond: 5 },
        result: '你停在坡下，先看哪只羊最外面。老牧羊犬没有上前，只把身子压低了一点。你们等羊自己靠拢，再一起把最后那只带回队里。',
      },
    ],
  },
]

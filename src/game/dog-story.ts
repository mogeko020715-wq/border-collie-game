import { ADULT_EVENTS, RANDOM_EVENTS } from './dog-expansions'
import { DRAFTED_GENERAL_EVENTS } from './dog-drafted-general'
import { DRAFTED_REGION_EVENTS } from './dog-drafted-regions'
import { DRAFTED_HOUSEHOLD_EVENTS } from './dog-drafted-household'
import { DRAFTED_ADULT_EVENTS } from './dog-drafted-adult'
import { keepsakeForChoice, normalizeKeepsakeId } from './dog-keepsakes'
import { INBOX_ADULT_EVENTS, INBOX_RANDOM_EVENTS } from './dog-inbox-events'
import { SHORT_CORE_EVENTS, SHORT_RANDOM_EVENTS } from './dog-short-stories'
import { MATURE_CORE_EVENTS } from './dog-mature-years'
import { RELATIONSHIP_CORE_EVENTS } from './dog-relationship-events'
import { NEW_SCENE_EVENTS } from './dog-new-scenes'
import { SECOND_SCENE_EVENTS } from './dog-second-scenes'
import { achievementForId, displayAchievementIdsFor, growthStageForAge, ACHIEVEMENT_KEEPSAKE_IDS } from './dog-growth'
import { avatarFrameForId } from './dog-avatar-frames'
import type { AvatarFrameId } from './dog-avatar-frames'
import { DEMO_RANDOM_EVENT_IDS, DEMO_REQUIRED_EVENT_IDS, DEMO_ROTATION_SLOTS, DEMO_RANDOM_EVENTS_PER_LIFE, EDITION_RULES, IS_DEMO } from './edition'
import { advanceStatGrowth, applyAgeMastery, createInitialStatGrowth, normalizeStatGrowth } from './dog-stat-growth'
import type { StatGrowthState } from './dog-stat-growth'
import { addToyToCollection, mergeToyCollections, normalizeToyRecords, toyDefinitionFor, toyForKeepsake, toysFromGameHistory } from './dog-toys'
import type { ToyRecord } from './dog-toys'
import { normalizeCompanionInteractions } from './dog-companion-interactions'
import type { CompanionInteraction } from './dog-companion-interactions'
import { activityEventForIdentity, guaranteeActivityEvent, normalizeCompanionMemories, normalizeCompanionPreferences, normalizeLastCompanionActivity } from './dog-activity-data'
import type { CompanionMemory, CompanionPreference, LastCompanionActivity } from './dog-activity-data'
import { householdCompanionsFor } from './dog-companions'

export type HomeKey = 'city' | 'country' | 'grassland'
export type StatKey = 'health' | 'mood' | 'bond' | 'wit' | 'courage' | 'mischief' | 'social'
export type GamePhase = 'naming' | 'intro' | 'story' | 'result' | 'ending'
export type SexKey = 'male' | 'female'
export type CoatKey = 'black-white' | 'red-white' | 'blue-merle' | 'golden'
export type PersonalityKey = 'careful' | 'foodie' | 'smart' | 'playful' | 'attached' | 'social' | 'brave' | 'happy'

export type Stats = Record<StatKey, number>

export type BirthPosition = 'first' | 'middle' | 'last'

export interface EventCondition {
  homes?: HomeKey[]
  hasDogCompanion?: boolean
  sex?: SexKey
  coats?: CoatKey[]
  litterTogether?: boolean
  hasCatCompanion?: boolean
  onlyPet?: boolean
  birthPositions?: BirthPosition[]
  requiredEvents?: string[]
  requiredChoices?: { eventId: string; choice: string }[]
  requiredToys?: string[]
}

export interface StoryChoice {
  id: string
  label: string
  hint: string
  icon: string
  effect: Partial<Stats>
  friends?: number
  keepsake?: string
  result: string | ((game: GameState) => string)
}

export interface StoryEvent {
  id: string
  age: number
  kicker: string
  icon: string
  collectionTitle?: string
  pool?: 'core' | 'random'
  season?: '春季' | '夏季' | '秋季' | '冬季' | '全年'
  tags?: string[]
  weight?: number
  condition?: EventCondition
  mutexGroup?: string
  softLinks?: string[]
  followUpId?: string
  chainOnly?: boolean
  title: (game: GameState) => string
  paragraphs: (game: GameState) => string[]
  choices: (game: GameState) => StoryChoice[]
}

export interface HistoryEntry {
  eventId: string
  age: number
  title: string
  choice: string
  result: string
  keepsake?: string
}

export interface GameState {
  version: 3
  lifeId?: string
  name: string
  nameOptions: string[]
  home: HomeKey
  sex: SexKey
  coat: CoatKey
  avatarFrameId?: AvatarFrameId
  birthOrder: number
  litterSize: number
  householdDogs: number
  householdCats: number
  litterTogether: boolean
  eventIndex: number
  phase: GamePhase
  stats: Stats
  statGrowth: StatGrowthState
  growthAge: number
  friends: number
  deck: string[]
  keepsakes: string[]
  toys: ToyRecord[]
  favoriteToyId?: string
  companionInteractions: CompanionInteraction[]
  companionPreferences: CompanionPreference[]
  companionMemories: CompanionMemory[]
  lastCompanionActivity?: LastCompanionActivity
  personalityTags: PersonalityKey[]
  achievements: string[]
  unlocked: string[]
  history: HistoryEntry[]
  lastChoice?: string
  lastResult?: string
  lastDelta?: Partial<Stats>
  lastFriendsDelta?: number
  lastKeepsake?: string
  lastPersonality?: PersonalityKey
  lastAchievement?: string
}

export interface GrowthGoal {
  id: string
  title: string
  description: string
  value: number
  target: number
  complete: boolean
}

export const HOME_META: Record<HomeKey, { label: string; short: string; description: string }> = {
  city: { label: '市中心 · 梧桐里', short: '市中心', description: '楼下葱花味、街角公园和总叫个不停的车笛' },
  country: { label: '乡村 · 稻香村', short: '乡村', description: '菜畦、鸭塘和每天等你路过的大鹅' },
  grassland: { label: '草原 · 风口牧场', short: '草原', description: '草浪、羊群和能一路跑进风里的小路' },
}

export const STAT_META: Record<StatKey, { label: string; color: string }> = {
  health: { label: '健康', color: '#a34e3f' },
  mood: { label: '心情', color: '#c3933f' },
  bond: { label: '信任', color: '#6e8660' },
  wit: { label: '聪明', color: '#677d83' },
  courage: { label: '胆量', color: '#a26748' },
  mischief: { label: '顽皮', color: '#997b52' },
  social: { label: '社交', color: '#7b6e8d' },
}

export const SEX_META: Record<SexKey, { label: string; short: string }> = {
  male: { label: '男孩', short: '弟弟' },
  female: { label: '女孩', short: '妹妹' },
}

export const COAT_META: Record<CoatKey, { label: string; dark: string; light: string; accent: string }> = {
  'black-white': { label: '经典黑白', dark: '#353a36', light: '#faf7ed', accent: '#9b7d74' },
  'red-white': { label: '咖啡白', dark: '#76513d', light: '#fff5e5', accent: '#c28e7c' },
  'blue-merle': { label: '蓝陨', dark: '#68747a', light: '#f4f3eb', accent: '#a99ca4' },
  golden: { label: '金色', dark: '#c59a56', light: '#fff7e5', accent: '#a97738' },
}

export const PERSONALITY_META: Record<PersonalityKey, { title: string; description: string }> = {
  careful: { title: '谨慎小观察家', description: '遇到新事物，先竖起耳朵观察，再决定要不要靠近。' },
  foodie: { title: '快乐小吃货', description: '肉干袋一响，所有烦恼都可以暂时放到一边。' },
  smart: { title: '智多星', description: '门扣、指令和主人的小心思，都逃不过你的观察。' },
  playful: { title: '快乐显眼包', description: '普通的一天，也能被你玩成全家反复讲起的趣事。' },
  attached: { title: '黏人小暖炉', description: '你总能准确找到家人的怀抱，也总能带来安心。' },
  social: { title: '汪汪外交官', description: '碰鼻子、摇尾巴，你认识世界的方式是交朋友。' },
  brave: { title: '无畏小探险家', description: '新鲜的风和未知的小路，都值得你勇敢迈出一步。' },
  happy: { title: '快乐永动机', description: '阳光、游戏和家人的笑声，都能让你的尾巴停不下来。' },
}

export const PERSONALITY_KEYS = Object.keys(PERSONALITY_META) as PersonalityKey[]
const COAT_KEYS = Object.keys(COAT_META) as CoatKey[]
const INITIAL_STATS: Stats = { health: 72, mood: 70, bond: 20, wit: 55, courage: 35, mischief: 30, social: 0 }

const NAME_POOLS: Record<HomeKey, string[]> = {
  city: ['豆包', '奥利奥', '年糕', '芝麻', '可乐', '团团', '拿铁', '摩卡', '胡椒', '奶盖', '曲奇', '布丁', '栗子', '墨墨', '桃酥', '可可', '噗噗', '松果'],
  country: ['豆包', '年糕', '芝麻', '团团', '麦穗', '米粒', '地瓜', '土豆', '花生', '麦芽', '谷粒', '米花', '蚕豆', '板栗', '谷雨', '小满', '桃花', '石头'],
  grassland: ['豆包', '芝麻', '可乐', '团团', '追风', '云朵', '星星', '奶茶', '奶昔', '追云', '听风', '星野', '牧云', '风铃', '流星', '遥遥', '牧星'],
}

const COAT_NAME_POOLS: Record<CoatKey, string[]> = {
  'black-white': ['墨点', '围棋', '踏雪', '奶牛'],
  'red-white': ['焦糖', '可可', '栗栗', '曲奇'],
  'blue-merle': ['云石', '雾雾', '水墨', '岚岚'],
  golden: ['麦芽', '蛋黄', '阳阳', '布丁'],
}

const COAT_NAME_CHANCE = 0.45

export function ageLabel(age: number) {
  const years = Math.floor(age / 12)
  const months = age % 12
  if (years === 0) return `${age}月龄`
  if (months === 0) return `${years}岁`
  if (years === 1 && months === 6) return '1岁半'
  return `${years}岁${months}个月`
}

export function householdPetCount(game: GameState) {
  return game.householdDogs + game.householdCats
}

export function householdDescription(game: GameState) {
  if (game.litterTogether) return `同窝 ${game.litterSize} 只一起生活牧羊`
  const parts = []
  if (game.householdDogs > 1) parts.push(`另有 ${game.householdDogs - 1} 只狗伙伴`)
  if (game.householdCats > 0) parts.push(`${game.householdCats} 只猫伙伴`)
  return parts.length > 0 ? parts.join('、') : '主人家里唯一的宠物'
}

function demoBirthParagraphs(game: GameState): [string, string] {
  const litter = `同窝一共有${game.litterSize}只小狗，你排行第${game.birthOrder}，周围几团芝麻汤圆正哼哼唧唧地挤来挤去。`
  const future = game.litterTogether ? '这些同窝伙伴以后还会和你一起留在牧场，学习赶羊。' : '至于以后会去谁家，你现在一点也不关心，鼻子正忙着把这锅汤圆的味道记下来。'
  const versions: Record<HomeKey, [string, string]> = {
    city: [
      '你出生在市中心一栋老公寓里。这些天你的世界只有冰箱低低的嗡鸣、妈妈的味道，和楼下一声长一声短的车笛。直到今天，窗帘缝里漏进来一条亮亮的缝。你眨了眨——原来妈妈不只是一股奶味，还有一条白白的围脖。',
      `${litter}你盯着地板那一小条阳光，外面有人推着自行车经过，影子在墙上晃了一下。你把爪子往前挪了挪，想知道那道亮亮的东西会不会也有味道。${future}`,
    ],
    country: [
      '你出生在乡村一间温暖的柴房里。干草味贴着鼻尖，远处有鸭子扑腾翅膀，鸡叫一声，屋里的小狗就跟着哼一声。直到今天，门缝里漏进来一条亮亮的缝。你眨了眨——原来妈妈不只是一股奶味，还有一条白白的围脖。',
      `${litter}门槛外有鸡踱过去，稻壳在地上轻轻滚。你盯着那条亮缝，闻见缝外比干草更新鲜的泥土味，忽然很想把鼻尖也塞过去试试。${future}`,
    ],
    grassland: [
      '你出生在草原牧场的一座小屋里。风从门边跑过，带来青草与羊群的气息，远处的叫声一阵高一阵低。直到今天，门帘边忽然漏进来一条亮亮的缝。你眨了眨——原来妈妈不只是一股奶味，还有一条白白的围脖。',
      `${litter}风又把门帘吹起一点，外面的草浪亮了一片，又暗下去。你的耳朵跟着风转过去，爪子也往前挪了挪，想知道那一大片绿色到底藏了多少味道。${future}`,
    ],
  }
  return versions[game.home]
}

function birthParagraphs(game: GameState): [string, string] {
  if (IS_DEMO) return demoBirthParagraphs(game)
  const versions: Record<HomeKey, [string, string]> = {
    city: [
      '老公寓里，冰箱低低地响，楼下有长短不一的车笛。今天，窗帘缝漏进一条亮光。你眨了眨眼，第一次看清妈妈的白围脖。',
      '地板上那一小条阳光轻轻晃了晃。你把爪子往前挪：这道亮亮的东西，也会有味道吗？',
    ],
    country: [
      '柴房里都是干草味，远处鸭子扑腾着翅膀。今天，门缝漏进一条亮光。你眨了眨眼，第一次看清妈妈的白围脖。',
      '门槛外有鸡踱过，稻壳在地上滚。你盯着亮缝，想把鼻尖也塞过去试试。',
    ],
    grassland: [
      '风从门边跑过，带来青草和羊群的味道。今天，门帘边漏进一条亮光。你眨了眨眼，第一次看清妈妈的白围脖。',
      '风又吹起门帘，外面的草浪亮了一片。你的耳朵跟过去，爪子也往前挪了挪。',
    ],
  }
  return versions[game.home]
}

function livingSecondParagraph(game: GameState) {
  if (IS_DEMO) {
    return game.litterTogether
      ? '同窝伙伴们就在旁边的窝里。你哼一声，旁边也哼一声。行吧，那就一起等。'
      : game.householdDogs > 1
        ? '家里的狗伙伴趴在不远处陪你。它们未必和你同窝，却已经知道怎样度过看不到主人的漫长白天。'
        : game.householdCats > 0
          ? '家里没有狗伙伴，不过猫伙伴正蹲在高处看你。它不太想讨论心事，但至少这间屋子里还有另一位毛茸茸的住客。'
          : '家里没有其他宠物。你把爪子搭在门边，听着门锁，猜它什么时候会再响。'
  }
  return game.litterTogether
    ? '主人去巡场了。旁边的窝哼了一声，你也哼一声，大家又各自趴好。'
    : game.householdDogs > 1
      ? '狗伙伴把下巴搁在前爪上。门一响，你们同时抬头；脚步远了，又一起趴下。'
      : game.householdCats > 0
        ? '猫伙伴从柜顶跳下来，在门口闻了闻，又回去睡觉。你把爪子收拢，等下一声门锁。'
        : '门外脚步来了又走。你把耳朵贴在门边，等那把熟悉的钥匙响起来。'
}

export const STORY_EVENTS: StoryEvent[] = [
  {
    id: 'birth',
    age: 1,
    kicker: '成长第一章',
    icon: 'birth',
    collectionTitle: '世界先有了光',
    title: () => '世界先有了光',
    paragraphs: birthParagraphs,
    choices: () => [
      {
        id: 'snuggle', label: '先回头找妈妈', hint: '亮亮的明天再看，奶味今天就要', icon: 'heart',
        effect: { health: 5, bond: 8 },
        result: '你转回头，顺着奶味把鼻尖贴到妈妈的围脖上，蹭了蹭，又蹭了蹭。妈妈舔舔你的脑门。亮亮的世界明天再看也行，今天先把这一口熟悉的味道记牢。',
      },
      {
        id: 'explore', label: '往亮处爬', hint: '挪半步，歇三秒，也是出门', icon: 'sparkles',
        effect: { wit: 5, courage: 7 },
        result: IS_DEMO
          ? '你朝着最亮的那块地方挪，挪半步，歇三秒，再挪半步。最后只挪出去一个脑袋的距离，还一头拱进了干草里。主人把你捡回来，摘掉你鼻尖上的草屑，又把你放回妈妈身边。你在路上已经睡着了。'
          : '你朝着最亮的那块地方挪，挪半步，歇三秒，再挪半步。最后挪出去一个脑袋的距离，还一头拱进了干草里。主人把你捡回来，摘掉你鼻尖上的草屑，又把你放回妈妈身边。你在路上已经睡着了。',
      },
    ],
  },
  {
    id: 'vaccine',
    age: 2,
    kicker: '成长必修课',
    icon: 'vaccine',
    title: () => '尖尖的针，暖暖的掌心',
    paragraphs: (game) => [
      '今天要去打第一针预防针。你还不认识“疫苗”这个词，只觉得白大褂身上有奇怪的味道，桌子也凉凉的。',
      game.stats.courage < 40
        ? '主人把你抱得很稳，小声说：“一下下就好。”你盯着那枚细细的针，尾巴慢慢收了回去，喉咙里已经漏出一声细细的嘤。'
        : '主人把你抱得很稳，小声说：“一下下就好。”你闻到肉干袋的香味，立刻乐呵呵地盯住了主人的口袋，连针都忘了看。',
    ],
    choices: (game) => [
      {
        id: 'brave', label: '勇敢坐好', hint: '有主人在，好像没那么可怕', icon: 'shield',
        effect: { health: 12, bond: 8, courage: 5, mood: -2 },
        result: game.stats.courage < 40
          ? '你努力坐好，针头落下时还是忍不住嘤嘤嘤地哼了一串。医生收起针头，主人才把一直憋着的那口气吐出来。肉干袋撕了两次才撕开，第一块还掉在了地上。你吃完，主人摸了摸你的耳朵：刚才你害怕，我也紧张。回去咱们都慢一点。'
          : IS_DEMO
            ? '你乐呵呵地坐着，满脑子都是打完针后的肉干。主人的手本来还挡在你眼前，看见你一直盯口袋，才慢慢放下来。医生夸你勇敢，你只惦记着第二块肉干。'
            : '你乐呵呵地坐着，满脑子都是打完针后的肉干。主人的手本来还挡在你眼前，看见你一直盯口袋，才慢慢放下来。医生夸你勇敢，你的眼睛已经去找第二块肉干了。',
      },
      {
        id: 'hide', label: '往怀里缩', hint: '看不见就等于不存在', icon: 'cloud',
        effect: { health: 12, bond: 5, mood: -4, wit: 3 },
        result: game.stats.courage < 40
          ? '你把脑袋使劲塞进主人臂弯，嘤嘤嘤地哼个不停，屁股却还留在外面。针打完了，你收获一路哄劝和双份肉干。'
          : '你刚把脑袋往主人怀里塞，就听见肉干袋响了。你立刻探出头，乐呵呵地吃完奖励，仿佛刚才躲起来的另有其狗。',
      },
    ],
  },
  {
    id: 'living',
    age: 3,
    kicker: '家庭生活',
    icon: 'home',
    collectionTitle: '学习独处与等待',
    title: (game) => game.home === 'city' ? '小笼子里的大哲学' : '门口这一方小天地',
    paragraphs: (game) => [
      game.home === 'city'
        ? '主人上班前，把你安顿进铺着软垫的围栏笼。里面有水、玩具和一条有家人味道的毛巾，可你还是想跟出门。'
        : '你白天被拴在门口阴凉处的安全绳上，能看见院落和来往的人。绳子长度刚好够到水盆与软垫，却够不到外面那条神秘小路。',
      livingSecondParagraph(game),
    ],
    choices: () => [
      {
        id: 'settle', label: '安心等家人', hint: '啃啃玩具，再睡一觉', icon: 'moon',
        effect: { bond: 9, mood: 4, mischief: -3 },
        result: '你抱着玩具啃了一会儿，不知不觉睡到四脚朝天。门一响，你立刻坐好。主人进门先把包放下，鞋也没换，蹲在围栏前看了你一会儿。你刚把爪子搭过去，主人就把额头抵了上来。那天主人没有马上做饭，先坐在地板上陪你把玩具啃完。',
      },
      {
        id: 'escape', label: '研究脱困办法', hint: '边牧的聪明可不会闲着', icon: 'key',
        effect: { wit: 8, mischief: 9, health: -2 },
        result: gameOnlyEscapeText(),
      },
    ],
  },
  {
    id: 'slipper',
    age: 4,
    kicker: '随机奇遇',
    icon: 'slipper',
    title: () => '那只拖鞋，先动的手',
    paragraphs: () => [
      '换牙期的牙齿痒痒的。你巡视全屋，发现一只无人看管的拖鞋，它歪歪扭扭地躺着，分明是在邀请你。',
      '你低头嗅了嗅：有主人的味道，还有一点点阳光晒过的味道。嘴边的理智正在飞速消失。',
    ],
    choices: () => [
      {
        id: 'chew', label: '先咬为敬', hint: '快乐有时只需要一只拖鞋', icon: 'bone',
        effect: { mood: 10, mischief: 11, bond: -3 },
        result: '三分钟后，拖鞋拥有了独一无二的镂空造型。你叼着战利品摇尾巴，主人举着手机，在“好可爱”和“我的鞋”之间反复挣扎。',
      },
      {
        id: 'toy', label: '改咬磨牙棒', hint: '忍住一小口，换来大肉干', icon: 'bone',
        effect: { wit: 6, bond: 8, mood: 4, mischief: -4 },
        result: '你艰难地转移目标，把磨牙棒咬得咔嚓响。主人如释重负，郑重奖励你一块肉干。你咬着磨牙棒想：这个也不错，就是少了点主人的味道。',
      },
      {
        id: 'fetch', label: '叼给主人', hint: '聪明小狗有自己的理解', icon: 'gift',
        effect: { wit: 8, bond: 9, social: 3 },
        result: '你把拖鞋端端正正放在主人脚边，尾巴摇成螺旋桨。虽然放的是左右各一只不同款式，但还是收获了夸张又真诚的表扬。',
      },
    ],
  },
  {
    id: 'mischief',
    age: 5,
    kicker: '出生地限定',
    icon: 'adventure',
    collectionTitle: '出生地的捣蛋初体验',
    title: (game) => ({
      city: '两个轮子，跑得比我快？',
      country: '鸭群尽头，站着村口一霸',
      grassland: '菜篮子里藏着绿色宝藏',
    })[game.home],
    paragraphs: (game) => [
      {
        city: '巷子口，一辆自行车叮铃铃地经过。两个轮子转得飞快，你的牧羊本能突然觉醒：这东西，需要被管理。',
        country: '你本来只是想撵着鸭子玩，鸭群却嘎嘎乱叫着散开。最后面的大鹅没有跑，它伸长脖子，静静看了你一眼。',
        grassland: '牧场边的菜篮无人看管，几颗嫩绿的菜叶探出头来。你左右看看，觉得这么鲜嫩的宝贝，应该由小狗亲自验收。',
      }[game.home],
      '你的尾巴已经翘了起来，爪子也准备好了。至于主人会不会笑到掏出手机，那是后话。',
    ],
    choices: (game) => {
      if (game.home === 'city') return [
        {
          id: 'chase', label: '追上去看看', hint: '这东西，必须管一管', icon: 'wind',
          effect: { courage: 8, mischief: 9, mood: 5, health: -3 },
          result: '你刚迈开腿就被牵引绳轻轻带回现实。主人蹲下来，把你两条前腿都检查了一遍，又把牵引绳收短。你仍恋恋不舍：下次，下次一定追上。',
        },
        {
          id: 'wait', label: '坐下等它通过', hint: '忍住冲动也是大本领', icon: 'shield',
          effect: { wit: 8, bond: 9, mischief: -3 },
          result: '你屁股牢牢贴地，目光却跟着自行车转了整整一百八十度。骑车人安全离开，主人惊喜地奖励了你。',
        },
      ]
      if (game.home === 'country') return [
        {
          id: 'goose', label: '继续往前冲', hint: '小狗哪知道什么叫村霸', icon: 'wind',
          effect: { courage: 9, mischief: 7, health: -5, mood: -4 },
          result: '大鹅翅膀一张，伸长脖子就叨了一下你的脑门。你嗷地跳回主人身后。从此路过鸭塘，你都会礼貌绕行。主人在草丛里捡到一根大鹅刚落下的羽毛，替你收好，算是这场村霸见面的纪念。',
        },
        {
          id: 'observe', label: '原地观察', hint: '先研究，再决定追不追', icon: 'eye',
          effect: { wit: 9, courage: 3, social: 3 },
          result: '你在大鹅三步外坐下，认真研究它扁扁的嘴。大鹅见你识趣，昂首离开。脑门保住了，大鹅也觉得你挺懂规矩。',
        },
      ]
      return [
        {
          id: 'steal', label: '偷走一棵菜', hint: '动作要快，姿势要帅', icon: 'leaf',
          effect: { mischief: 11, mood: 8, wit: 3, bond: -2 },
          result: '你叼着一棵比自己脸还大的青菜飞奔，菜叶一路拍打脸颊。主人追到草坡边时，你已经开始享用赃物，还大方地留了一半。',
        },
        {
          id: 'guard', label: '帮忙看菜篮', hint: '牧场小狗也要干正经事', icon: 'shield',
          effect: { bond: 10, wit: 6, social: 4, mischief: -3 },
          result: '你在菜篮旁坐得端端正正，连蝴蝶飞过都没有离岗。牧场主人夸你能干，送了一小根胡萝卜作为工资。',
        },
      ]
    },
  },
  {
    id: 'vaccine-boost',
    age: 6,
    kicker: '成长必修课',
    icon: 'vaccine',
    title: () => '预防针毕业日',
    paragraphs: (game) => [
      '又到疫苗加强针的日子。你认出了这条路，也认出了诊所门口那块地砖。不同的是，这一次你的脚步沉稳了许多。',
      game.litterTogether
        ? '同窝伙伴也一起来做检查。你们嗅了嗅彼此，确认对方还是昨天那只狗，短暂的相认以互相扑倒结束。'
        : game.householdDogs > 1
          ? '家里的狗伙伴陪你一起来了。虽然没有血缘关系，它却熟练地坐到你身边，用尾巴碰了碰你的尾巴。'
          : '候诊时没有认识的小狗，你主动把下巴放在主人膝盖上。作为家里唯一的狗狗，你早已习惯独享家人的全部安慰。',
    ],
    choices: () => [
      {
        id: 'done', label: '完成加强针', hint: '健康是出门撒野的底气', icon: 'shield',
        effect: { health: 14, bond: 7, courage: 5 },
        result: IS_DEMO
          ? '这一次你只抖了一下耳朵。主人已经不像上次那样紧张，针还没拿出来，肉干就先掰好了。医生收针，你吃肉干，主人低头把疫苗卡上的日期看了一遍，又看了一遍。确认没记错，才带你回家。'
          : '这一次，你的耳朵轻轻动了一下。主人已经不像上次那样紧张，针还没拿出来，肉干就先掰好了。医生收针，你吃肉干，主人低头把疫苗卡上的日期看了一遍，又看了一遍。确认没记错，才带你回家。',
      },
      {
        id: 'treat', label: '用肉干交换勇气', hint: '有小零食什么都好商量', icon: 'gift',
        effect: { health: 14, mood: 8, wit: 4 },
        result: '你盯着肉干，勉强允许医生操作。主人把肉干掰成三小段，让你看得见，又吃不着急。针打完，最后一段刚好进嘴。你舔嘴时，主人已经收好疫苗卡，蹲下来给你扣牵引绳。',
      },
    ],
  },
  {
    id: 'outing',
    age: 7,
    kicker: '第一次远足',
    icon: 'walk',
    collectionTitle: '第一次远足',
    title: (game) => ({
      city: '街角公园，小狗社交场',
      country: '田埂尽头，全是新味道',
      grassland: '今天，把风追在身后',
    })[game.home],
    paragraphs: (game) => [
      {
        city: '周末的街角公园很热闹。主人扣好牵引绳，带你走过树荫。远处有人小声说：“快看那只小边牧，好可爱！”',
        country: '主人给你系好牵引绳，沿着田埂慢慢走。刚下过雨的泥土有几十种味道，鸭塘另一边，一只小黄狗正在看你。',
        grassland: '你和主人来到牧场外围的缓坡，长绳另一头稳稳握在家人手里。风掠过耳尖，一只牧羊犬伙伴从草浪中跑来。',
      }[game.home],
      '你一半想乖乖跟在主人身边，一半想立刻冲过去认识整个世界。尾巴在空中画了一个着急的圈。',
    ],
    choices: (game) => [
      {
        id: 'leash', label: '乖乖随行', hint: '牵引绳另一头是信任', icon: 'link',
        effect: { bond: 10, wit: 6, mischief: -4 },
        result: '你没有猛冲，而是抬头看了看主人，配合着脚步慢慢走。路人夸你聪明又可爱，主人悄悄把奖励塞进了你嘴里。',
      },
      {
        id: 'friend', label: game.home === 'city' ? '去认识好朋狗' : '跑去打个招呼', hint: '碰一碰鼻子，就是朋友了', icon: 'paw',
        effect: { social: 14, mood: 9, courage: 4 }, friends: 1,
        result: game.home === 'city'
          ? '你和一只比格犬碰了碰鼻子，立刻约好一起追落叶。新朋友把最喜欢的一节树枝推给你，你则把最响的嗷呜送给了它。分别时你们还依依不舍，主人之间也交换了下次见面的时间。'
          : '你们先谨慎地闻了闻，再同时扑进草丛。新朋友把最好玩的树枝让给你，你把最响的嗷呜送给了它。',
      },
      {
        id: 'pose', label: '接受路人夸奖', hint: '可爱这件事，我早就知道', icon: 'sparkles',
        effect: { social: 9, mood: 7, courage: 3 },
        result: '你坐直身体，露出标准歪头杀。围观的人纷纷夸你可爱，你表面淡定，尾巴却把身后的草扫得干干净净。',
      },
    ],
  },
  {
    id: 'summer',
    age: 8,
    kicker: '夏日限定',
    icon: 'summer',
    collectionTitle: '夏日消暑记',
    title: (game) => game.home === 'city' ? '空调、凉水与翻肚皮' : '小河边的摸鱼大师',
    paragraphs: (game) => [
      game.home === 'city'
        ? '盛夏的柏油路发烫，主人把散步改到清晨。回到家，你抱着水碗咕咚咕咚喝了个痛快，又四脚朝天摊在空调风口下。'
        : '夏蝉叫得正响，村边的小河清清凉凉。主人替你挽起裤脚，你已经迫不及待地把四只爪子都踩进浅水里。',
      game.home === 'grassland'
        ? '草原的太阳明亮，河水却凉得让爪子一激灵。几尾小鱼从石缝闪过，你盯着水面，准备展示边牧的捕鱼天赋。'
        : '这个下午没有任务，只有水声、凉风，和一只热得直吐舌头但依然快乐的小狗。',
    ],
    choices: (game) => game.home === 'city' ? [
      {
        id: 'water', label: '再喝一大碗', hint: '夏天的快乐是冰镇凉白开', icon: 'water',
        effect: { health: 8, mood: 7 },
        result: '你喝得下巴湿漉漉，满足地甩了甩头。主人擦干地上的水珠，把你的水碗重新添满。',
      },
      {
        id: 'ac', label: '守着空调躺平', hint: '今日宜翻肚皮，忌运动', icon: 'snow',
        effect: { mood: 10, health: 5, mischief: -3 },
        result: '你在凉爽的客厅睡得四脚朝天，梦里还在轻轻蹬腿。主人调小了风口，又给你盖上一条薄薄的小毯子。',
      },
    ] : [
      {
        id: 'fish', label: '专心摸鱼', hint: '差一点，就真的只差一点', icon: 'fish',
        effect: { wit: 7, courage: 6, mood: 8 },
        result: '你屏住呼吸一爪拍下，只捞到满脸水花。小鱼早跑了，主人笑得直不起腰。你假装自己本来就想洗把脸。',
      },
      {
        id: 'splash', label: '痛痛快快踩水', hint: '抓不住鱼，就抓住夏天', icon: 'water',
        effect: { mood: 12, health: 4, social: 3 },
        result: '你在浅滩来回奔跑，溅起一串亮晶晶的水花。至于摸鱼？快乐小狗不需要向任何人汇报战绩。',
      },
    ],
  },
  {
    id: 'howl',
    age: 9,
    kicker: '每日固定节目',
    icon: 'sound',
    title: () => '车笛一响，全家的主唱登场',
    paragraphs: () => [
      '最近你发现，每天傍晚都有一声熟悉的车笛从远处传来。第一天你只是竖耳朵，第二天开始试探，第三天已经能准确跟上音调。',
      '今天，车笛又响了。“嘟——”你深吸一口气，脖子微微扬起。主人已经笑着放下了手里的事。',
    ],
    choices: () => [
      {
        id: 'howl', label: '一起嗷呜嗷叫', hint: '这是小狗与世界的对唱', icon: 'sound',
        effect: { mood: 12, social: 7, bond: 5 },
        result: '“嗷呜——嗷呜呜——”你唱得抑扬顿挫，最后还来了个漂亮的转音。车笛停了，你又补了两句，确保这场演出完整谢幕。',
      },
      {
        id: 'listen', label: '歪头认真听', hint: '先研究这个声音从哪来', icon: 'ear',
        effect: { wit: 9, courage: 4, mood: 4 },
        result: '你左歪一下，右歪一下，耳朵像两只认真接收信号的小雷达。主人被逗得直笑，你则确认：这个声音，每天都可以期待。',
      },
    ],
  },
  {
    id: 'training',
    age: 10,
    kicker: '边牧的自我修养',
    icon: 'training',
    title: () => '聪明脑袋，今天用来做什么？',
    paragraphs: () => [
      '你长大了不少，已经能听懂“坐下”“等等”和“不可以”。当然，听懂和愿意照做，在你看来是两回事。',
      '主人拿出飞盘和零食，准备上一堂训练课。你盯着零食袋，迅速计算起认真听话与自由发挥各自的收益。',
    ],
    choices: () => [
      {
        id: 'learn', label: '认真学习等待', hint: '冲动的牧羊犬也能很稳重', icon: 'star',
        effect: { wit: 11, bond: 9, mischief: -6 },
        result: '飞盘就在眼前，你却一直等到听见“去吧”才冲出去。主人那声口令激动得破了音，飞盘也扔歪了。你把飞盘捡回来，重新放进主人手里：下一盘，我等我的，你也扔准点。',
      },
      {
        id: 'frisbee', label: '直接表演接飞盘', hint: '规则稍后再说，先看我飞', icon: 'disc',
        effect: { courage: 7, mood: 10, wit: 6, mischief: 4 },
        result: '指令还没说完，你已经腾空接住飞盘，落地时还摆了个漂亮造型。主人只好承认：虽然抢跑，但确实帅。',
      },
    ],
  },
  {
    id: 'birthday',
    age: 12,
    kicker: '一岁纪念',
    icon: 'birthday',
    title: () => '今天，我是一岁的大狗了',
    paragraphs: (game) => [
      `这一年，你从${HOME_META[game.home].short}的一团小芝麻，长成了会开门、会歪头、会用眼神表达意见的边牧。`,
      `你经历过两针预防针，留下${game.history.length}段被家人记住的故事${game.friends > 0 ? `，还交到了${game.friends}位好朋狗` : ''}。生日肉干摆在面前，而你最想要的礼物，似乎不只是肉干。`,
    ],
    choices: () => [
      {
        id: 'family', label: '先抱抱家人', hint: '所有奇遇，都想带回家分享', icon: 'heart',
        effect: { bond: 10, mood: 7 },
        result: '你把脑袋塞进主人怀里，尾巴慢慢摇着。主人还像小时候那样，一只手圈住你，先摸两下耳朵，再喂一口肉干。你也像小时候一样往主人臂弯里钻，只是现在大半个身子都留在了外面。',
      },
      {
        id: 'play', label: '再去痛玩一场', hint: '一岁也要接着玩', icon: 'sun',
        effect: { mood: 12, courage: 5, social: 5 },
        result: '你叼起飞盘冲向门外，白围脖在风里一跳一跳。主人在后面喊你慢一点，你没慢。生日嘛，跑快一点也不过分。',
      },
    ],
  },
]

function gameOnlyEscapeText() {
  return '你研究了门扣和绳结，成功把脑袋探出去，却被肩膀卡住。主人回来解救时，你还一脸镇定，仿佛这一切都在计划之中。'
}

const ALL_RANDOM_EVENTS = [...RANDOM_EVENTS, ...DRAFTED_GENERAL_EVENTS, ...DRAFTED_REGION_EVENTS, ...DRAFTED_HOUSEHOLD_EVENTS, ...INBOX_RANDOM_EVENTS, ...SHORT_RANDOM_EVENTS, ...NEW_SCENE_EVENTS, ...SECOND_SCENE_EVENTS]
export const ALL_EVENTS = [...STORY_EVENTS, ...ADULT_EVENTS, ...DRAFTED_ADULT_EVENTS, ...INBOX_ADULT_EVENTS, ...SHORT_CORE_EVENTS, ...MATURE_CORE_EVENTS, ...RELATIONSHIP_CORE_EVENTS, ...ALL_RANDOM_EVENTS]
export const EDITION_EVENTS = IS_DEMO ? ALL_EVENTS.filter((event) => event.age <= EDITION_RULES.demo.maxAge && !SHORT_CORE_EVENTS.includes(event) && !SHORT_RANDOM_EVENTS.includes(event) && !NEW_SCENE_EVENTS.includes(event) && !SECOND_SCENE_EVENTS.includes(event)) : ALL_EVENTS
const RANDOM_EVENTS_PER_LIFE = 6
const REQUIRED_CHILDHOOD_IDS = new Set(['birth', 'vaccine', 'vaccine-boost', 'outing', 'training', 'birthday'])
const REQUIRED_LIFE_EVENTS = [
  ...SHORT_CORE_EVENTS,
  ...STORY_EVENTS.filter((event) => REQUIRED_CHILDHOOD_IDS.has(event.id)),
  ...ADULT_EVENTS,
  ...DRAFTED_ADULT_EVENTS,
  ...INBOX_ADULT_EVENTS,
  ...(IS_DEMO ? [] : MATURE_CORE_EVENTS),
  ...(IS_DEMO ? [] : RELATIONSHIP_CORE_EVENTS),
]
const CHILDHOOD_ROTATION_EVENTS = STORY_EVENTS.filter((event) => !REQUIRED_CHILDHOOD_IDS.has(event.id))

export type EventIdentity = Pick<GameState, 'home' | 'sex' | 'coat' | 'litterTogether' | 'householdDogs' | 'householdCats' | 'birthOrder' | 'litterSize'> & Partial<Pick<GameState, 'history' | 'toys'>>

export function birthPositionFor(game: Pick<GameState, 'birthOrder' | 'litterSize'>): BirthPosition {
  if (game.birthOrder === 1) return 'first'
  if (game.birthOrder === game.litterSize) return 'last'
  return 'middle'
}

export function matchesEventCondition(condition: EventCondition | undefined, game: EventIdentity, checkHistory = false): boolean {
  if (!condition) return true
  if (condition.homes && !condition.homes.includes(game.home)) return false
  if (condition.hasDogCompanion !== undefined && condition.hasDogCompanion !== (game.householdDogs > 1)) return false
  if (condition.sex !== undefined && condition.sex !== game.sex) return false
  if (condition.coats && !condition.coats.includes(game.coat)) return false
  if (condition.litterTogether !== undefined && condition.litterTogether !== game.litterTogether) return false
  if (condition.hasCatCompanion !== undefined && condition.hasCatCompanion !== (game.householdCats > 0)) return false
  if (condition.onlyPet !== undefined && condition.onlyPet !== (game.householdDogs + game.householdCats === 1)) return false
  if (condition.birthPositions && !condition.birthPositions.includes(birthPositionFor(game))) return false
  if (checkHistory && condition.requiredEvents?.some((eventId) => !game.history?.some((entry) => entry.eventId === eventId))) return false
  if (checkHistory && condition.requiredChoices?.some((required) => !game.history?.some((entry) => entry.eventId === required.eventId && entry.choice === required.choice))) return false
  if (checkHistory && condition.requiredToys?.some((toyId) => !game.toys?.some((toy) => toy.toyId === toyId))) return false
  return true
}

function selectWeightedEvent(pool: StoryEvent[], included: StoryEvent[], seenEventIds: ReadonlySet<string>) {
  const includedIds = new Set(included.map((event) => event.id))
  const weights = pool.map((event) => {
    const linked = event.softLinks?.some((id) => includedIds.has(id)) || included.some((includedEvent) => includedEvent.softLinks?.includes(event.id))
    const collectionWeight = seenEventIds.has(event.id) ? 0.75 : 2.5
    return (event.weight ?? 1) * (linked ? 2 : 1) * collectionWeight
  })
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0)
  let roll = Math.random() * totalWeight
  let index = pool.length - 1
  for (let candidate = 0; candidate < pool.length; candidate++) {
    roll -= weights[candidate]
    if (roll < 0) {
      index = candidate
      break
    }
  }
  return pool[index]
}

export function buildDeck(
  identity: EventIdentity,
  randomEvents: StoryEvent[] = ALL_RANDOM_EVENTS,
  coreEvents: StoryEvent[] = REQUIRED_LIFE_EVENTS,
  randomCount = IS_DEMO ? DEMO_RANDOM_EVENTS_PER_LIFE : RANDOM_EVENTS_PER_LIFE,
  seenEventIds: ReadonlySet<string> = new Set(),
) {
  const core = coreEvents.filter((event) => matchesEventCondition(event.condition, identity) && (!IS_DEMO || DEMO_REQUIRED_EVENT_IDS.some((id) => id === event.id)))
  const coreIds = new Set(core.map((event) => event.id))
  const rotation: StoryEvent[] = []
  if (IS_DEMO) {
    for (const slot of DEMO_ROTATION_SLOTS) {
      const candidates = ALL_EVENTS.filter((event) => slot.eventIds.includes(event.id) && event.age >= slot.minAge && event.age <= slot.maxAge && matchesEventCondition(event.condition, identity) && !coreIds.has(event.id))
      for (let index = 0; index < slot.count && candidates.length > 0; index += 1) {
        const selected = selectWeightedEvent(candidates, [...core, ...rotation], seenEventIds)
        rotation.push(candidates.splice(candidates.indexOf(selected), 1)[0])
      }
    }
  } else {
    const rotationPool = CHILDHOOD_ROTATION_EVENTS.filter((event) => matchesEventCondition(event.condition, identity) && !coreIds.has(event.id))
    while (rotation.length < 2 && rotationPool.length > 0) {
      const selected = selectWeightedEvent(rotationPool, [...core, ...rotation], seenEventIds)
      rotation.push(rotationPool.splice(rotationPool.indexOf(selected), 1)[0])
    }
  }

  const opening = [...core, ...rotation]
  const openingIds = new Set(opening.map((event) => event.id))
  const usedMutexGroups = new Set(opening.map((event) => event.mutexGroup).filter((group): group is string => Boolean(group)))
  const activityEvent = IS_DEMO ? undefined : activityEventForIdentity(identity, randomEvents)
  const randomDrawEvents = activityEvent ? randomEvents.filter((event) => event.id !== activityEvent.id) : randomEvents
  const pool = randomDrawEvents.filter((event) => !event.chainOnly && matchesEventCondition(event.condition, identity) && !openingIds.has(event.id) && (!event.mutexGroup || !usedMutexGroups.has(event.mutexGroup)))
  const drawn: StoryEvent[] = []

  const drawFrom = (candidates: StoryEvent[]) => {
    if (candidates.length === 0) return
    const selected = selectWeightedEvent(candidates, [...opening, ...drawn], seenEventIds)
    drawn.push(selected)
    pool.splice(pool.indexOf(selected), 1)
    if (selected.mutexGroup) {
      usedMutexGroups.add(selected.mutexGroup)
      for (let candidate = pool.length - 1; candidate >= 0; candidate--) {
        if (pool[candidate].mutexGroup === selected.mutexGroup) pool.splice(candidate, 1)
      }
    }
    if (selected.followUpId) {
      const followUp = randomDrawEvents.find((event) => event.id === selected.followUpId && event.chainOnly && matchesEventCondition(event.condition, identity))
      if (followUp && !openingIds.has(followUp.id) && !drawn.some((event) => event.id === followUp.id)) drawn.push(followUp)
    }
  }

  if (!IS_DEMO && randomCount === RANDOM_EVENTS_PER_LIFE) {
    const ageSlots = [
      { minAge: 0, maxAge: 6, count: 3 },
      { minAge: 7, maxAge: 12, count: 2 },
      { minAge: 13, maxAge: 24, count: 1 },
    ]
    for (const slot of ageSlots) {
      for (let index = 0; index < slot.count; index += 1) {
        drawFrom(pool.filter((event) => event.age >= slot.minAge && event.age <= slot.maxAge))
      }
    }
  }
  if (IS_DEMO && randomCount === DEMO_RANDOM_EVENTS_PER_LIFE) {
    const ageSlots = [
      { minAge: 0, maxAge: 6, count: 4 },
      { minAge: 7, maxAge: 12, count: 3 },
    ]
    for (const slot of ageSlots) {
      for (let index = 0; index < slot.count; index += 1) {
        drawFrom(pool.filter((event) => event.age >= slot.minAge && event.age <= slot.maxAge))
      }
    }
  }
  while (drawn.length < randomCount && pool.length > 0) drawFrom(pool)

  const deck = (IS_DEMO ? [...opening, ...drawn] : guaranteeActivityEvent([...opening, ...drawn], identity, randomEvents))
    .sort((left, right) => left.age - right.age)
    .map((event) => event.id)
  if (IS_DEMO && deck.some((id) => (ALL_EVENTS.find((event) => event.id === id)?.age ?? 0) > EDITION_RULES.demo.maxAge)) {
    throw new Error('体验版只能使用两岁以内剧情')
  }
  return deck
}

export function validateStoryEvents(events: StoryEvent[] = ALL_EVENTS) {
  const errors: string[] = []
  const ids = new Set<string>()
  for (const event of events) {
    if (!/^[a-z][a-z0-9-]*$/.test(event.id)) errors.push(`${event.id || '未知事件'}：ID 格式不正确`)
    if (ids.has(event.id)) errors.push(`${event.id}：事件 ID 重复`)
    ids.add(event.id)
    if (!Number.isInteger(event.age) || event.age < 0 || event.age > EDITION_RULES.full.maxAge) errors.push(`${event.id}：age 应在 0—72 月龄`)
    if (event.weight !== undefined && (!Number.isFinite(event.weight) || event.weight <= 0)) errors.push(`${event.id}：weight 必须大于 0`)
    if (event.mutexGroup !== undefined && !event.mutexGroup.trim()) errors.push(`${event.id}：互斥组不能为空`)
  }
  for (const event of events) {
    if (event.followUpId) {
      if (event.followUpId === event.id) errors.push(`${event.id}：后续章不能关联自身`)
      const followUp = events.find((candidate) => candidate.id === event.followUpId)
      if (!followUp) {
        if (!IS_DEMO) errors.push(`${event.id}：关联了不存在的后续章 ${event.followUpId}`)
      } else {
        if (!followUp.chainOnly) errors.push(`${event.id}：后续章 ${followUp.id} 必须标记为仅随前章出现`)
        else if (followUp.age < event.age) errors.push(`${event.id}：后续章 ${followUp.id} 不能早于前章`)
      }
    }
    for (const requiredEventId of event.condition?.requiredEvents ?? []) {
      if (!ids.has(requiredEventId)) errors.push(`${event.id}：需要不存在的经历 ${requiredEventId}`)
    }
    for (const required of event.condition?.requiredChoices ?? []) {
      if (!ids.has(required.eventId)) errors.push(`${event.id}：需要不存在的事件 ${required.eventId}`)
    }
    for (const toyId of event.condition?.requiredToys ?? []) {
      if (!toyDefinitionFor(toyId)) errors.push(`${event.id}：需要不存在的玩具 ${toyId}`)
    }
    for (const linkedId of event.softLinks ?? []) {
      if (linkedId === event.id) errors.push(`${event.id}：不能关联自身`)
      else if (!ids.has(linkedId) && !IS_DEMO) errors.push(`${event.id}：关联了不存在的 ${linkedId}`)
    }
  }
  return errors
}

function createLifeId() {
  if (typeof window !== 'undefined' && typeof window.crypto?.randomUUID === 'function') return window.crypto.randomUUID()
  return `life-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function randomInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1))
}

function drawNameOptions(home: HomeKey, coat: CoatKey) {
  const pool = [...new Set(NAME_POOLS[home])]
  const coatPool = COAT_NAME_POOLS[coat].filter((name) => !pool.includes(name))
  const options: string[] = []
  if (coatPool.length > 0 && Math.random() < COAT_NAME_CHANCE) {
    options.push(coatPool.splice(Math.floor(Math.random() * coatPool.length), 1)[0])
  }
  while (options.length < 3 && pool.length > 0) {
    options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
  }
  for (let index = options.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1))
    const current = options[index]
    options[index] = options[target]
    options[target] = current
  }
  return options
}

function randomCoat(): CoatKey {
  const coats: CoatKey[] = ['black-white', 'red-white', 'blue-merle', 'golden']
  return coats[Math.floor(Math.random() * coats.length)]
}

export function createNewGame(options: { seenEventIds?: string[]; preferredHome?: HomeKey } = {}): GameState {
  if (import.meta.env?.DEV) {
    const issues = validateStoryEvents()
    if (issues.length > 0) throw new Error(`剧情配置校验失败：\n${issues.join('\n')}`)
  }
  const homes: HomeKey[] = ['city', 'country', 'grassland']
  const home = options.preferredHome ?? homes[Math.floor(Math.random() * homes.length)]
  const litterSize = randomInt(2, 6)
  const litterTogether = home === 'grassland' && Math.random() < 0.55
  const companionRoll = Math.random()
  const householdDogs = litterTogether ? litterSize : companionRoll < 0.5 ? 1 : companionRoll < 0.85 ? 2 : 3
  const catRoll = Math.random()
  const householdCats = home === 'grassland' ? 0 : catRoll < 0.6 ? 0 : catRoll < 0.92 ? 1 : 2
  const sex: SexKey = Math.random() < 0.5 ? 'male' : 'female'
  const coat = randomCoat()
  const birthOrder = randomInt(1, litterSize)
  const nameOptions = drawNameOptions(home, coat)
  const randomEvents = IS_DEMO
    ? ALL_RANDOM_EVENTS.filter((event) => DEMO_RANDOM_EVENT_IDS.includes(event.id as typeof DEMO_RANDOM_EVENT_IDS[number]))
    : ALL_RANDOM_EVENTS
  const deck = buildDeck(
    { home, sex, coat, litterTogether, householdDogs, householdCats, birthOrder, litterSize },
    randomEvents,
    REQUIRED_LIFE_EVENTS,
    IS_DEMO ? DEMO_RANDOM_EVENTS_PER_LIFE : RANDOM_EVENTS_PER_LIFE,
    new Set(options.seenEventIds ?? []),
  )
  return {
    version: 3,
    lifeId: createLifeId(),
    name: nameOptions[0],
    nameOptions,
    home,
    sex,
    coat,
    birthOrder,
    litterSize,
    householdDogs,
    householdCats,
    litterTogether,
    eventIndex: 0,
    phase: 'naming',
    stats: { ...INITIAL_STATS },
    statGrowth: createInitialStatGrowth(INITIAL_STATS),
    growthAge: 1,
    friends: 0,
    deck,
    keepsakes: [],
    toys: [],
    companionInteractions: [],
    companionPreferences: [],
    companionMemories: [],
    personalityTags: [],
    achievements: [],
    unlocked: [deck[0]],
    history: [],
  }
}

export function rerollNameOptions(game: GameState): GameState {
  if (game.phase !== 'naming') return game
  const nameOptions = drawNameOptions(game.home, game.coat)
  return { ...game, nameOptions, name: nameOptions[0] }
}

export function confirmName(game: GameState, rawName: string): GameState {
  if (game.phase !== 'naming') return game
  const name = rawName.trim().replace(/\s+/g, ' ')
  const length = Array.from(name).length
  if (length < 1 || length > 12) return game
  return { ...game, name, phase: 'intro' }
}

export function currentEvent(game: GameState) {
  const eventId = game.deck[game.eventIndex]
  return ALL_EVENTS.find((event) => event.id === eventId) ?? STORY_EVENTS[0]
}

const PERSONALITY_MILESTONES = new Set(['vaccine-boost', 'birthday', 'bath-adult'])

function formedPersonality(game: GameState, eventId: string, choiceId: string): PersonalityKey | undefined {
  if (!PERSONALITY_MILESTONES.has(eventId)) return undefined
  let candidates: PersonalityKey[] = []

  if (eventId === 'vaccine-boost') {
    if (choiceId === 'treat') candidates = ['foodie', 'happy', 'attached']
    else if (game.stats.wit >= 80) candidates = ['smart', 'brave', 'careful']
    else if (game.stats.courage >= 50) candidates = ['brave', 'smart', 'careful']
    else candidates = ['careful', 'smart', 'brave']
  } else if (eventId === 'birthday') {
    if (choiceId === 'family') candidates = ['attached', 'smart', 'careful']
    else if (game.friends > 0 || game.stats.social >= 18) candidates = ['social', 'happy', 'playful']
    else if (game.stats.mischief >= 45) candidates = ['playful', 'happy', 'social']
    else candidates = ['happy', 'playful', 'social']
  } else if (eventId === 'bath-adult') {
    if (choiceId === 'towel') {
      candidates = game.stats.wit >= 80 ? ['smart', 'careful', 'attached'] : ['careful', 'smart', 'attached']
    } else {
      candidates = game.stats.courage >= 65 ? ['brave', 'playful', 'happy'] : ['playful', 'brave', 'happy']
    }
  }

  return candidates.find((candidate) => !game.personalityTags.includes(candidate))
}

export function applyStatDelta(value: number, delta: number) {
  if (delta <= 0) return Math.max(0, value + delta)
  const factor = value < 70 ? 1 : value < 85 ? 0.55 : value < 95 ? 0.3 : 0.1
  return Math.min(100, value + Math.floor(delta * factor))
}

export function makeChoice(game: GameState, choiceId: string): GameState {
  if (game.phase !== 'story') return game
  const event = currentEvent(game)
  const choice = event.choices(game).find((item) => item.id === choiceId)
  if (!choice) return game

  const stats = { ...game.stats }
  const actualDelta: Partial<Stats> = {}
  for (const key of Object.keys(choice.effect) as StatKey[]) {
    const before = stats[key]
    stats[key] = applyStatDelta(before, choice.effect[key] ?? 0)
    actualDelta[key] = stats[key] - before
  }
  const result = typeof choice.result === 'function' ? choice.result(game) : choice.result
  const friends = game.friends + (choice.friends ?? 0)
  const keepsake = choice.keepsake ?? keepsakeForChoice(event.id, choice.id)
  const lastPersonality = formedPersonality({ ...game, stats, friends }, event.id, choice.id)
  const toy = keepsake ? toyForKeepsake(keepsake) : undefined
  const toys = toy ? addToyToCollection(game.toys, toy.id, 'familiar', {
    kind: 'story',
    lifeId: game.lifeId,
    eventId: event.id,
    choice: choice.label,
    age: event.age,
  }) : game.toys

  const nextGame: GameState = {
    ...game,
    phase: 'result',
    stats,
    friends,
    keepsakes: keepsake ? [...new Set([...game.keepsakes, keepsake])] : game.keepsakes,
    toys,
    companionInteractions: game.companionInteractions,
    personalityTags: lastPersonality ? [...game.personalityTags, lastPersonality] : game.personalityTags,
    achievements: game.achievements,
    history: [...game.history, {
      eventId: event.id,
      age: event.age,
      title: event.title(game),
      choice: choice.label,
      result,
      keepsake,
    }],
    lastChoice: choice.label,
    lastResult: result,
    lastDelta: actualDelta,
    lastFriendsDelta: choice.friends ?? 0,
    lastKeepsake: keepsake,
    lastPersonality,
    lastAchievement: undefined,
    lastCompanionActivity: undefined,
  }
  if (IS_DEMO) return nextGame

  const grownGame: GameState = {
    ...nextGame,
    statGrowth: advanceStatGrowth(game.statGrowth, choice.effect),
  }
  const achievement = growthStageForAge(event.age).achievement
  const goals = growthGoalsFor(grownGame)
  if (grownGame.achievements.includes(achievement.id) || !goals.every((goal) => goal.complete)) return grownGame
  return {
    ...grownGame,
    achievements: [...grownGame.achievements, achievement.id],
    lastKeepsake: keepsake,
    lastAchievement: achievement.id,
  }
}

export function continueStory(game: GameState): GameState {
  if (game.phase === 'intro') return { ...game, phase: 'story' }
  if (game.phase !== 'result') return game
  const deck = [...game.deck]
  const eventIndex = game.eventIndex + 1
  let nextEventId = deck[eventIndex]
  let nextEvent = ALL_EVENTS.find((event) => event.id === nextEventId)
  while (nextEvent && !matchesEventCondition(nextEvent.condition, game, true)) {
    deck.splice(eventIndex, 1)
    nextEventId = deck[eventIndex]
    nextEvent = ALL_EVENTS.find((event) => event.id === nextEventId)
  }
  if (!nextEvent || eventIndex >= deck.length) return { ...game, deck, phase: 'ending' }
  const nextAge = nextEvent.age
  const mastery = IS_DEMO
    ? { stats: game.stats, delta: {} as Partial<Stats>, changed: false }
    : applyAgeMastery(game.stats, game.statGrowth, game.growthAge, nextAge)
  return {
    ...game,
    deck,
    eventIndex,
    phase: 'story',
    stats: mastery.stats,
    growthAge: nextAge,
    unlocked: [...new Set([...game.unlocked, nextEventId])],
    lastChoice: undefined,
    lastResult: undefined,
    lastDelta: undefined,
    lastFriendsDelta: undefined,
    lastKeepsake: undefined,
    lastPersonality: undefined,
    lastAchievement: undefined,
    lastCompanionActivity: undefined,
  }
}

export function growthGoalsFor(game: GameState): GrowthGoal[] {
  const vaccinations = game.history.filter((entry) => entry.eventId.includes('vaccine')).length
  if (IS_DEMO) return [
    { id: 'vaccines', title: '按时完成免疫', description: '打完两针，疫苗卡收好，出门闻世界才更踏实。', value: Math.min(vaccinations, 2), target: 2, complete: vaccinations >= 2 },
    { id: 'friend', title: '认识第一位好朋狗', description: '和一只陌生小狗碰过鼻子，下次见面就有老朋友了。', value: Math.min(game.friends, 1), target: 1, complete: game.friends >= 1 },
    { id: 'keepsake', title: '收藏一件成长纪念', description: '把乳牙、绒毛或一路遇见的小宝贝，留一件进回忆盒。', value: Math.min(game.keepsakes.length, 1), target: 1, complete: game.keepsakes.length >= 1 },
    { id: 'adult', title: '走完成长终章', description: '从第一次睁眼走到两岁，回头看看都记住了什么。', value: game.phase === 'ending' ? 1 : 0, target: 1, complete: game.phase === 'ending' },
  ]

  const goal = (id: string, title: string, description: string, value: number, target = 1): GrowthGoal => ({
    id, title, description, value: Math.min(value, target), target, complete: value >= target,
  })
  const eventGoal = (eventId: string, title: string, description: string) => goal(eventId, title, description, game.history.some((entry) => entry.eventId === eventId) ? 1 : 0)
  const stageId = growthStageForAge(currentEvent(game).age).id
  if (stageId === 'puppy') return [
    goal('vaccines', '按时完成免疫', '打完两针，疫苗卡收好，出门闻世界才更踏实。', vaccinations, 2),
    goal('early-stories', '完成三次幼年选择', '用自己的方式，认真处理三件小时候的小事。', game.history.filter((entry) => entry.age <= 6).length, 3),
    goal('first-personality', '形成第一枚性格标签', '到 6 月龄，看看主人最先认出了哪种小习惯。', game.personalityTags.length),
  ]
  if (stageId === 'first-year') return [
    goal('friend', '认识第一位好朋狗', '和一只陌生小狗碰过鼻子，下次见面就有老朋友了。', game.friends),
    goal('keepsake', '收藏一件成长纪念', '把乳牙、绒毛或一路遇见的小宝贝，留一件进回忆盒。', game.keepsakes.length),
    eventGoal('birthday', '迎来一岁生日', '把这一年的小事收好，再和主人过一次生日。'),
  ]
  if (stageId === 'young-adult') return [
    eventGoal('leash-adult', '完成成年随行', '和主人找到相同的步频，牵引绳不再打架。'),
    eventGoal('bath-adult', '完成成年洗澡记', '不喜欢吹风机也没关系，家里总有熟悉的毛巾。'),
    eventGoal('adult-two-years', '迎来两岁纪念', '翻一翻旧盒子，看看哪些小事被主人收好了。'),
  ]
  if (stageId === 'responsibility') return [
    eventGoal('adult-independent-day', '学会安排独处时间', '主人忙的时候，自己也能把一天安排好。'),
    eventGoal('adult-region-duty', '完成一次地区责任', '在熟悉的家乡，把学过的事情稳稳做好。'),
    eventGoal('adult-weather-duty', '完成一次天气值班', '在风雨到来以前，和主人一起收好外面的东西。'),
  ]
  return [
    eventGoal('adult-old-friend', '与熟悉的伙伴重逢', '不用着急扑过去，先闻一闻那个还记得的味道。'),
    eventGoal('adult-guide-younger', '引导一位年轻伙伴', '把自己学过的事情，慢慢做给另一只小狗看。'),
    eventGoal('adult-six-years', '完成六岁纪念', '旧物收好，今天的故事也好好留在成长册里。'),
  ]
}

const ENDING_META: Record<StatKey, { title: string; text: string }> = {
  health: { title: '元气小卫士', text: '两针预防针按时打完，饭盆也总舔得干干净净。你现在跑起来，四条腿都有使不完的劲。' },
  bond: { title: '人间小暖炉', text: '主人开门后会先蹲下来，难过时也会把额头靠过来。你早就在主人的日常里占了一个固定的位置。' },
  wit: { title: '智多星边博士', text: '门扣、口令、肉干袋放在哪儿，你全知道。主人到现在也没弄明白，哪扇门是你先学会的。' },
  mischief: { title: '快乐显眼包', text: '拖鞋的洞、藏起来的肉干、满身的草籽，后来都成了主人讲不腻的故事。' },
  social: { title: '汪汪外交官', text: '从第一只碰鼻子的好朋狗开始，你认识的每一张脸，都想再去见一次。' },
  courage: { title: '无畏小探险家', text: '你追过风，也闻过那些一开始有点可怕的东西。下次遇见新味道，你还是会先探出鼻子。' },
  mood: { title: '快乐小狗冠军', text: '肉干袋、飞盘、门口的脚步声，都能让你的尾巴立刻开工。' },
}

const PERSONALITY_ENDINGS: Record<PersonalityKey, StatKey> = {
  careful: 'health',
  foodie: 'mood',
  smart: 'wit',
  playful: 'mischief',
  attached: 'bond',
  social: 'social',
  brave: 'courage',
  happy: 'mood',
}

export function endingFor(game: GameState, archivedTitle?: string) {
  if (archivedTitle) {
    const archived = Object.values(ENDING_META).find((ending) => ending.title === archivedTitle)
    if (archived) return { title: archived.title, text: archived.text }
  }
  const personalityCandidates = [...new Set(game.personalityTags.map((tag) => PERSONALITY_ENDINGS[tag]))]
  const keys = Object.keys(ENDING_META) as StatKey[]
  let candidates = personalityCandidates
  if (candidates.length === 0) {
    const highest = Math.max(...keys.map((key) => game.stats[key]))
    candidates = keys.filter((key) => game.stats[key] === highest)
  }
  const winner = candidates[stableSeed(game.lifeId ?? game.name) % candidates.length]
  return { title: ENDING_META[winner].title, text: ENDING_META[winner].text }
}

type GameSaveValue = Omit<Partial<GameState>, 'version' | 'coat'> & {
  version?: number
  coat?: string
  only?: boolean
}

function stableSeed(value: string) {
  let seed = 0
  for (const character of value) seed = (seed * 31 + (character.codePointAt(0) ?? 0)) >>> 0
  return seed
}

function migrateV2Game(value: GameSaveValue): GameSaveValue | null {
  if (typeof value.only !== 'boolean' || !value.home || !Object.keys(HOME_META).includes(value.home)) return null
  const home = value.home as HomeKey
  const name = typeof value.name === 'string' && value.name.trim() ? value.name : NAME_POOLS[home][0]
  const seed = stableSeed(`${value.lifeId ?? ''}-${name}-${home}`)
  const litterSize = 2 + seed % 5
  const litterTogether = !value.only && home === 'grassland'
  return {
    ...value,
    version: 3,
    nameOptions: [...new Set([name, ...NAME_POOLS[home]])].slice(0, 3),
    sex: seed % 2 === 0 ? 'male' : 'female',
    coat: COAT_KEYS[(seed >>> 2) % COAT_KEYS.length],
    birthOrder: 1 + (seed >>> 4) % litterSize,
    litterSize,
    householdDogs: litterTogether ? litterSize : value.only ? 1 : 2,
    householdCats: 0,
    litterTogether,
    personalityTags: [],
  }
}

export function parseSavedGame(raw: string | null): GameState | null {
  if (!raw) return null
  try {
    let value = JSON.parse(raw) as GameSaveValue
    if (!value || typeof value !== 'object') return null
    if (value.version === 2) {
      const migrated = migrateV2Game(value)
      if (!migrated) return null
      value = migrated
    }
    if (value.coat === 'tricolor') value.coat = 'golden'
    if (value.version !== 3 || typeof value.name !== 'string' || !value.name.trim() || value.name.length > 24) return null
    if (!['city', 'country', 'grassland'].includes(value.home ?? '')) return null
    if (!['male', 'female'].includes(value.sex ?? '') || !Object.keys(COAT_META).includes(value.coat ?? '')) return null
    if (!Number.isInteger(value.litterSize) || (value.litterSize ?? 0) < 2 || (value.litterSize ?? 0) > 6) return null
    if (!Number.isInteger(value.birthOrder) || (value.birthOrder ?? 0) < 1 || (value.birthOrder ?? Infinity) > (value.litterSize ?? 0)) return null
    if (!Number.isInteger(value.householdDogs) || (value.householdDogs ?? 0) < 1 || (value.householdDogs ?? 0) > 12) return null
    if (!Number.isInteger(value.householdCats) || (value.householdCats ?? -1) < 0 || (value.householdCats ?? 0) > 4) return null
    if (typeof value.litterTogether !== 'boolean' || (value.litterTogether && (value.home !== 'grassland' || value.householdDogs !== value.litterSize))) return null
    if (!Array.isArray(value.nameOptions) || value.nameOptions.length !== 3 || new Set(value.nameOptions).size !== 3 || !value.nameOptions.every((name) => typeof name === 'string' && name.trim())) return null
    if (!Array.isArray(value.personalityTags) || !value.personalityTags.every((tag) => PERSONALITY_KEYS.includes(tag))) return null
    if (value.achievements !== undefined && (!Array.isArray(value.achievements) || !value.achievements.every((id) => typeof id === 'string' && achievementForId(id)))) return null
    if (!['naming', 'intro', 'story', 'result', 'ending'].includes(value.phase ?? '')) return null
    if (!Array.isArray(value.deck) || value.deck.length < 2 || new Set(value.deck).size !== value.deck.length) return null
    if (!value.deck.every((id) => typeof id === 'string' && EDITION_EVENTS.some((event) => event.id === id))) return null
    if (!Number.isInteger(value.eventIndex) || (value.eventIndex ?? -1) < 0 || (value.eventIndex ?? Infinity) >= value.deck.length) return null
    if (!value.stats || typeof value.stats !== 'object') return null
    if (!Number.isFinite(value.friends) || (value.friends ?? -1) < 0) return null
    if (!Array.isArray(value.history) || !value.history.every(isHistoryEntry)) return null
    if (!Array.isArray(value.unlocked) || !value.unlocked.every((id) => typeof id === 'string')) return null
    if (!Array.isArray(value.keepsakes) || !value.keepsakes.every((keepsake) => typeof keepsake === 'string')) return null

    const stats = {} as Stats
    for (const key of Object.keys(STAT_META) as StatKey[]) {
      const stat = value.stats[key]
      if (typeof stat !== 'number' || !Number.isFinite(stat)) return null
      stats[key] = Math.max(0, Math.min(100, stat))
    }

    const statGrowth = normalizeStatGrowth(value.statGrowth, stats)
    if (!statGrowth) return null
    const savedEventId = value.deck[value.eventIndex as number]
    const savedAge = savedEventId ? ALL_EVENTS.find((event) => event.id === savedEventId)?.age ?? 1 : 1
    const growthAge = Number.isInteger(value.growthAge) && (value.growthAge ?? -1) >= 0 && (value.growthAge ?? 0) <= EDITION_RULES.full.maxAge ? value.growthAge as number : savedAge
    const lifeId = typeof value.lifeId === 'string' && value.lifeId ? value.lifeId : createLifeId()
    const keepsakes = [...new Set(value.keepsakes.map(normalizeKeepsakeId).filter((keepsake) => !ACHIEVEMENT_KEEPSAKE_IDS.includes(keepsake)))]
    const toys = mergeToyCollections(normalizeToyRecords(value.toys), toysFromGameHistory({ lifeId, keepsakes, history: value.history }))
    const companionInteractions = normalizeCompanionInteractions(value.companionInteractions)

    const lastDelta: Partial<Stats> = {}
    if (value.lastDelta && typeof value.lastDelta === 'object') {
      for (const key of Object.keys(STAT_META) as StatKey[]) {
        const delta = value.lastDelta[key]
        if (typeof delta === 'number' && Number.isFinite(delta)) lastDelta[key] = delta
      }
    }

    const savedCompanions = householdCompanionsFor({ ...value, lifeId } as GameState, true)
    const normalizationContext = {
      validEventIds: new Set(EDITION_EVENTS.map((event) => event.id)),
      validPartnerIds: new Set(['owner', ...savedCompanions.map((companion) => companion.id)]),
      validDogPartnerIds: new Set(savedCompanions.filter((companion) => companion.species === 'dog').map((companion) => companion.id)),
      validCatPartnerIds: new Set(savedCompanions.filter((companion) => companion.species === 'cat').map((companion) => companion.id)),
      currentEventId: savedEventId,
    }

    const avatarFrame = avatarFrameForId(value.avatarFrameId)
    const avatarFrameId = avatarFrame && displayAchievementIdsFor(value as GameState).includes(avatarFrame.id) ? avatarFrame.id : undefined

    return {
      version: 3,
      lifeId,
      name: value.name,
      nameOptions: [...value.nameOptions],
      home: value.home as HomeKey,
      sex: value.sex as SexKey,
      coat: value.coat as CoatKey,
      avatarFrameId,
      birthOrder: value.birthOrder as number,
      litterSize: value.litterSize as number,
      householdDogs: value.householdDogs as number,
      householdCats: value.householdCats as number,
      litterTogether: value.litterTogether,
      eventIndex: value.eventIndex as number,
      phase: value.phase as GamePhase,
      stats,
      statGrowth,
      growthAge,
      friends: Math.floor(value.friends as number),
      deck: [...value.deck],
      keepsakes,
      toys,
      favoriteToyId: toys.some((toy) => toy.toyId === value.favoriteToyId) ? value.favoriteToyId : undefined,
      companionInteractions,
      companionPreferences: IS_DEMO ? [] : normalizeCompanionPreferences(value.companionPreferences, normalizationContext),
      companionMemories: IS_DEMO ? [] : normalizeCompanionMemories(value.companionMemories, normalizationContext),
      lastCompanionActivity: IS_DEMO ? undefined : normalizeLastCompanionActivity(value.lastCompanionActivity, normalizationContext),
      personalityTags: [...new Set(value.personalityTags)],
      achievements: value.achievements ? [...new Set(value.achievements)] : [],
      unlocked: [...new Set(value.unlocked.filter((id) => EDITION_EVENTS.some((event) => event.id === id)))],
      history: value.history,
      lastChoice: typeof value.lastChoice === 'string' ? value.lastChoice : undefined,
      lastResult: typeof value.lastResult === 'string' ? value.lastResult : undefined,
      lastDelta,
      lastFriendsDelta: typeof value.lastFriendsDelta === 'number' && Number.isFinite(value.lastFriendsDelta) ? value.lastFriendsDelta : 0,
      lastKeepsake: typeof value.lastKeepsake === 'string' && !ACHIEVEMENT_KEEPSAKE_IDS.includes(normalizeKeepsakeId(value.lastKeepsake)) ? normalizeKeepsakeId(value.lastKeepsake) : undefined,
      lastPersonality: value.lastPersonality && PERSONALITY_KEYS.includes(value.lastPersonality) ? value.lastPersonality : undefined,
      lastAchievement: typeof value.lastAchievement === 'string' && achievementForId(value.lastAchievement) ? value.lastAchievement : undefined,
    }
  } catch {
    return null
  }
}

function isHistoryEntry(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<HistoryEntry>
  return typeof entry.eventId === 'string' && EDITION_EVENTS.some((event) => event.id === entry.eventId) &&
    typeof entry.age === 'number' && Number.isFinite(entry.age) &&
    typeof entry.title === 'string' && typeof entry.choice === 'string' && typeof entry.result === 'string' &&
    (entry.keepsake === undefined || typeof entry.keepsake === 'string')
}

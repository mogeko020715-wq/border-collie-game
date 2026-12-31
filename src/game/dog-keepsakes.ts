import { IS_DEMO } from './edition'

export type KeepsakeCategory = '成长' | '伙伴' | '家乡' | '工作' | '毛色'

export interface KeepsakeDefinition {
  id: string
  eventId: string
  choiceId?: string
  icon: string
  category: KeepsakeCategory
  description: string
}

export const KEEPSAKES: KeepsakeDefinition[] = [
  { id: '一颗小小的乳牙', eventId: 'teething-keepsake', icon: 'bone', category: '成长', description: '换牙期留下的小小证据，被主人擦干净后收进盒子。' },
  { id: '一小袋春天的绒毛', eventId: 'spring-shed', choiceId: 'comb', icon: 'cloud', category: '成长', description: '第一次认真配合梳毛，留下了一小袋软乎乎的春天。' },
  { id: '一撮初春的羊毛', eventId: 'lamb-spring', icon: 'cloud', category: '家乡', description: '产羔季的工作纪念，来自第一次安静守护小羊的下午。' },
  { id: '第一只小黄鸭', eventId: 'first-duck-toy', icon: 'gift', category: '成长', description: '第一只属于小狗的玩具，碰一碰，还会吱呀响。' },
  { id: '第一只漏食球', eventId: IS_DEMO ? 'light-spot' : 'light-ball-followup', icon: 'disc', category: '成长', description: IS_DEMO ? '把追光的下午换成有饭吃的工作，抱着它睡着过。' : '追过墙上的光斑以后，换成了能推出肉干的新游戏。' },
  { id: '和前辈共享的塑料骨头', eventId: 'bed-negotiation', choiceId: 'trade', icon: 'gift', category: '伙伴', description: '蓝色塑料骨头换过一次太阳地，后来成了和前辈共享的玩具。' },
  { id: '好朋狗送的树枝', eventId: 'outing', choiceId: 'friend', icon: 'leaf', category: '伙伴', description: '第一位朋友分享的玩具，两端都留着快乐的牙印。' },
  { id: '一根大鹅的羽毛', eventId: 'mischief', choiceId: 'goose', icon: 'feather', category: '家乡', description: '从村霸身边平安撤退后，主人捡起的一枚乡村纪念。' },
  { id: '牧场学徒牌', eventId: 'sheepdog-mentor', icon: 'award', category: '工作', description: '老牧羊犬认可的小学徒，第一次拥有自己的工作牌。' },
  { id: '蓝陨云朵照片', eventId: 'merle-misread', icon: 'camera', category: '毛色', description: '深深浅浅的背毛像云，照片背面写着“我没有脏”。' },
  { id: '巧克力鼻子特写', eventId: 'red-nose', icon: 'camera', category: '毛色', description: '拍了好多张才留下的一张，鼻尖还沾着一点阳光。' },
  { id: '“金色柯基”认证照', eventId: 'golden-corgi', icon: 'camera', category: '毛色', description: '照片里的金色奶狗十分精神，背面注明“其实是边牧”。' },
  { id: '熊猫狗画像', eventId: 'panda-bw', icon: 'palette', category: '毛色', description: '楼下小孩亲手画的，比例不完全准确，白围脖尤其认真。' },
  { id: '会响的绿恐龙', eventId: 'green-dino-tug', choiceId: 'share', icon: 'gift', category: '成长', description: '一捏就叫。你咬着它和主人拔河，抢到以后也没忘记放回主人手里，准备下一局。' },
  { id: '软软的护肘衣', eventId: 'elbow-jacket', choiceId: 'try', icon: 'cloud', category: '成长', description: '袖口刚撑开时，你往后退了半步。后来手肘底下多了一层软，主人也记住了把最紧的松紧带放松一点。' },
  { id: '下班后的旧网球', eventId: 'adult-off-duty-ball', choiceId: 'bring', icon: 'disc', category: '工作', description: '羊群刚回栏，它从车门边滚到你面前。你追出去，又叼回来。哨子收好了，这一局轮到旧网球出场。' },
  { id: '塑料雨衣', eventId: 'village-bag-raincoat', choiceId: 'patrol', icon: 'cloud', category: '家乡', description: '主人用干净袋料改的，领口改了两回。你穿着它巡完村，它被挂到门后，等下一次去地里。' },
]

export function keepsakeForChoice(eventId: string, choiceId: string) {
  return KEEPSAKES.find((keepsake) => keepsake.eventId === eventId && (!keepsake.choiceId || keepsake.choiceId === choiceId))?.id
}

export function normalizeKeepsakeId(id: string) {
  return id === '前辈让出来的小黄鸭' || id === '和前辈共享的旧布骨' ? '和前辈共享的塑料骨头' : id
}

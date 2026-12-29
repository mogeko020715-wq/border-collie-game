import type { GameState } from './dog-story'
import type { CompanionActivityId, CompanionActivityOutcomeId } from './dog-activity-data'
import { dogMentorFor } from './dog-relationships'
import { householdCompanionsFor } from './dog-companions'

export interface CompanionActivityTextVariant {
  immediate: string
  discovery: string
  memory: string
}

export const COMPANION_ACTIVITY_TEXT: Record<CompanionActivityId, {
  opening: string
  skip: string
  outcomes: Partial<Record<CompanionActivityOutcomeId, CompanionActivityTextVariant>>
}> = {
  'dog-tug': {
    opening: '前辈把蓝色骨头放在你们中间，自己咬住一头，尾巴在地板上扫了两下。它抬头看你，没有马上用力。你也低下头，咬住另一头。骨头两端的牙印都在动，谁也没有先抢到谁。',
    skip: '你选择“就到这里”，前辈用鼻尖碰了碰蓝色骨头，没有硬拉。你们以后可以找到下一回合，但这次不需要先把谁分出胜负。',
    outcomes: {
      'dog-tug-share': {
        immediate: '你松开口，骨头在地板上滑了半截。前辈没有趁机把它叼跑，反而用鼻尖把骨头往中间推了推。它看看你，又看看骨头，像在说下一头也可以给你。',
        discovery: '前辈愿意把蓝色骨头放在中间，不急着独占。你们一个向左用力，一个向右用力，最后却一起松了口。',
        memory: '一张两只狗同时松口、骨头留在正中间的合影。',
      },
      'dog-tug-turn': {
        immediate: '你拉一下，前辈回拉一下，蓝色骨头在你们之间移过去，又移回来。第二回合结束时，前辈没有加力，只把下巴搭在骨头旁边，等你决定谁先松口。',
        discovery: '前辈喜欢一人拉一下，轮到你时也会等你。你们还留了一张谁也不让谁的合影，骨头两端都留下了新的牙印。',
        memory: '一张两只狗各咬一头、谁也没有抢走的合影。',
      },
      'dog-tug-rest': {
        immediate: '你停住嘴，耳朵也松下来。前辈立刻没有继续拽，它把骨头放在你们中间，走到水碗边喝了两口。你过去时，它往旁边挪了一点，给你也留出位置。',
        discovery: '你想停时，前辈也会停下来。骨头还在原地，你们已经一起趴到了水碗边。',
        memory: '一张骨头无人看守、两只狗并肩喝水的合影。',
      },
    },
  },
  'name-wait': {
    opening: '主人摆好两块软垫，先叫了{{伙伴名字}}的名字。{{伙伴名字}}走到主人面前，你刚要起身，主人回头朝你的垫子点了点头。你的软垫上放着一只漏食玩具，主人的另一只手还握着给你的肉干。',
    skip: '你看了一眼两块软垫，没有马上出列。主人仍然给你留着位置和肉干，{{伙伴名字}}也继续它的那一轮。',
    outcomes: {
      'name-wait-patience': {
        immediate: '{{伙伴名字}}完成动作时，你屁股还贴着软垫，耳朵却已经先转过去。直到自己的名字真的响起，你才起身走到主人面前。主人把肉干递过来，{{伙伴名字}}也回到了另一块软垫上。',
        discovery: '你会等名字响起再出列，等待没有让你漏掉自己的课。两块软垫之间，谁都有轮到自己的时候。',
        memory: '一张你坐得端端正正、{{伙伴名字}}在另一块软垫上等待的合影。',
      },
      'name-wait-self-occupation': {
        immediate: '你低头咬了两下漏食玩具，耳朵仍听着主人的声音。名字一响，你就把玩具留在垫子中央，小跑过去。{{伙伴名字}}没有趁机把玩具叼走，只回到自己的位置等下一声口令。',
        discovery: '等名字时，你会先玩自己的漏食玩具，轮到你了再放下。等待不一定只能坐着发呆。',
        memory: '一张漏食玩具留在软垫中央、你小跑向主人的合影。',
      },
    },
  },
  'cat-approach': {
    opening: '猫伙伴在窗台上晒太阳，尾巴尖一勾一勾。你把布偶放在窗台下面，抬头看它。它没有伸爪，只把眼睛睁开一条缝。你往后退了半步，布偶留在原地，谁也不用马上决定靠近多少。',
    skip: '你收回鼻子，猫也收回爪子。布偶还留在窗台下，猫继续晒它的太阳，你不用先把这份安静变成游戏。',
    outcomes: {
      'cat-approach-space': {
        immediate: '你退到窗台下，把下巴搁在前爪上。过了一会儿，猫从窗台跳下来，先用爪子按住布偶，再抬头看你。它仍然给你留了一点距离，却没有再把爪子抬起来。',
        discovery: '猫愿意把窗台边让一点给你，但它仍然可以自己决定去留。你这次没有追着它靠近。',
        memory: '一张猫按着布偶、你安静趴在旁边的合影。',
      },
      'cat-approach-high-place': {
        immediate: '你看了看窗台，没有再往前凑。猫把尾巴收回来，继续蹲在高处看你。你把布偶留在下面，自己找了个晒得到一点太阳的位置趴下。过了一会儿，它的眼睛又慢慢合上了。',
        discovery: '猫喜欢先在高处观察。你不靠近时，它也会继续待在那里；今天窗台上和窗台下都各自有一块位置。',
        memory: '一张猫在窗台、你在窗台下晒太阳的合影。',
      },
    },
  },
  'owner-touch': {
    opening: '灯已经关了，主人把你抱上床，手也抬了起来，却没有直接落下。被角带着熟悉的睡衣味。你往被窝里拱了拱，先盯着那只手：这一下要落在哪里，你准备自己决定。',
    skip: '你看了看主人的手，没有凑过去。主人便把手收回去，把被角往你这边拢了拢。你把整个身子朝主人身旁贴去。今晚，不摸摸你也要待在主人身边。',
    outcomes: {
      'owner-touch-chin': {
        immediate: '主人的手托住你的下巴，用拇指慢慢挠了两下。你闭上眼睛，刚才还在乱扫的尾巴慢慢停在被子上。主人换另一只手拢被角时，你又把下巴往那只手里送了一点。',
        discovery: '主人发现你会主动把下巴送过来，先挠这里时你最容易安静下来。被角最后落在你的肚皮旁边。',
        memory: '一张主人托着你的下巴、你眯起眼睛的合影。',
      },
      'owner-touch-ear': {
        immediate: '主人的手指绕到耳后，轻轻挠了两下。你先把耳朵抖开，又自己把头偏了回去。主人停下来时，你用鼻尖顶了顶那只手。',
        discovery: '主人发现你更喜欢先挠耳后，手一停下来，你还会把耳朵送回去。今晚的“下不为例”又得推迟一会儿。',
        memory: '一张你侧着头、主人挠到耳后的合影。',
      },
      'owner-touch-back': {
        immediate: '主人的手掌顺着你的背慢慢往下抚，没有一上来就乱揉。你往前挪了半步，又停下来，让那只手刚好落在最舒服的位置。主人的动作越来越慢，最后替你把被角拉了过来。',
        discovery: '主人发现顺着背慢慢抚更适合你，太着急的手法你会避开。主人的手机滑到枕边，屏幕已经暗了下去。',
        memory: '一张你安静趴好、主人顺着背轻轻抚摸的合影。',
      },
      'owner-touch-stop': {
        immediate: '你转头避开那只手，往被子另一端挪了两步。主人立刻把手收回去，没有再追过来，只把水碗往你这边推了推。你喝完水，又自己走回来，主人这才把手放在你主动靠近的位置。',
        discovery: '被摸累时你会转头，主人也会停手，等你再主动靠近。今晚先摸到这里，被子仍然给你留着位置。',
        memory: '一张主人收回手、你喝完水又自己回来的合影。',
      },
    },
  },
}

export function activityTextFor(activityId: CompanionActivityId, outcomeId: string) {
  return COMPANION_ACTIVITY_TEXT[activityId].outcomes[outcomeId as CompanionActivityOutcomeId]
}

export function hasActivityPreference(game: GameState, outcomeId: string) {
  return game.companionPreferences.some(record => record.preferenceId === outcomeId)
}

export function companionActivityText(game: GameState, text: string) {
  const companionName = dogMentorFor(game)?.name ?? householdCompanionsFor(game, true).find(companion => companion.species === 'cat')?.name ?? '同住伙伴'
  return text.split('{{伙伴名字}}').join(companionName)
}

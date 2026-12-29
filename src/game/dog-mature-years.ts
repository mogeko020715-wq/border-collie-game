import type { GameState, StoryEvent } from './dog-story'
import { canChainSkills, hasSkill, learnedSkillsFor } from './dog-skills'
import type { SkillId } from './dog-skills'
import { hasActivityPreference } from './dog-activity-text'

const SKILL_ACTIONS: Record<SkillId, string> = {
  handshake: '先伸出爪子',
  wait: '先坐下等口令',
  fetch: '把玩具叼回主人手里',
  frisbee: '等主人抛出玩具，再起身接住',
  recall: '听见名字先回头',
}

const SKILL_IMITATIONS: Record<SkillId, string> = {
  handshake: '年轻小狗看了一会儿，也把爪子搭上来',
  wait: '年轻小狗也跟着坐好',
  fetch: '年轻小狗追着玩具跑出去，又回头找你',
  frisbee: '年轻小狗跟着追了一小段',
  recall: '年轻小狗也竖起耳朵看向主人',
}

function sharedToyResult(game: GameState) {
  if (hasSkill(game, 'fetch')) return '你把现在最爱的玩具叼到盒子旁边，又按以前学过的样子等主人推回来。主人没有把现在的玩具收进去，先陪你玩了一轮，才继续整理。'
  if (hasSkill(game, 'frisbee')) return '你把现在最爱的玩具放到脚边，又抬头等主人再抛一次。主人没有把玩具收进盒子，先陪你完成一次接盘，才把盒子盖好。'
  return '你把现在最爱的玩具放到盒子旁边，又抬头看主人。主人没有把现在的玩具收进去，又推回你脚边，让你接着玩。'
}

function guideYoungerResult(game: GameState) {
  const skills = learnedSkillsFor(game)
  if (skills.length === 0) return '你慢慢坐下，又慢慢站起，那只小狗跟着做了一遍。主人把两块肉干分别放在你们面前，你先低头吃自己的，没有去抢旁边那一份。'
  if (canChainSkills(game)) {
    const [first, second] = skills.slice(-2)
    return `你${SKILL_ACTIONS[first.id]}，随后${SKILL_ACTIONS[second.id]}。${SKILL_IMITATIONS[second.id]}。主人把肉干分成两份，你们各自吃完自己那一份。`
  }
  const latest = skills[skills.length - 1]
  return `你${SKILL_ACTIONS[latest.id]}。${SKILL_IMITATIONS[latest.id]}。主人把两块肉干分别放在你们面前，你先低头吃自己的，没有去抢旁边那一份。`
}

export const MATURE_CORE_EVENTS: StoryEvent[] = [
  {
    id: 'adult-daily-rhythm', age: 26, kicker: '两岁后的日常', icon: 'sun', pool: 'core', season: '全年', tags: ['成年', '日常', '习惯'], softLinks: ['leash-adult'],
    title: () => '不用看钟，我也知道什么时候了',
    paragraphs: () => [
      '阳光刚挪到客厅第二块地砖，你就醒了。主人的水杯还在桌上，牵引绳挂在老位置，厨房里的碗也开始响了。你没有等谁叫，先把前爪伸了个长长的懒腰。',
      '现在的你已经认得一天的顺序：早上的风，下午的软垫，晚上的脚步。主人还在找钥匙，你已经叼着牵引绳坐在门口。',
    ],
    choices: () => [
      {
        id: 'leash', label: '叼绳子去等', hint: '钥匙可以慢慢找，散步不能迟到', icon: 'link', effect: { bond: 8, wit: 6 },
        result: '你把牵引绳放在主人脚边，又坐回门垫上。主人终于找到钥匙，顺手把水碗添满。门打开时，你先回头看了一眼，等那只熟悉的手跟上来。',
      },
      {
        id: 'water', label: '先把水碗推过去', hint: '出门以前，主人也该喝一口', icon: 'water', effect: { bond: 9, mood: 6 },
        result: '你用鼻子碰了碰水碗，又看看主人手里的杯子。主人停下来喝了几口水，你也低头喝了几口。两个人都准备好以后，牵引绳才轻轻扣好。',
      },
    ],
  },
  {
    id: 'adult-independent-day', age: 30, kicker: '独立生活课', icon: 'moon', pool: 'core', season: '全年', weight: 4, tags: ['成年', '独立', '独处'], softLinks: ['alone-but-loved', 'light-spot'],
    title: () => '主人忙的时候，我也有自己的安排',
    paragraphs: () => [
      '主人今天要忙到很晚，玩具、水和软垫都已经放好。门关上以后，屋里没有脚步声，你竖起耳朵听了一会儿，又低头闻了闻自己的漏食球。',
      '小时候，这样的日子总是很长。现在你知道窗帘会慢慢变亮，软垫会一直暖，主人也会按熟悉的钥匙声回来。你决定先给自己排一份工作表。',
    ],
    choices: () => [
      {
        id: 'toys', label: '整理玩具再休息', hint: '球在左边，鸭子在右边', icon: 'gift', effect: { wit: 8, mood: 6 },
        result: '你把球推到左边，把小黄鸭摆到右边，又在中间给自己留了一个位置。做完这些，你抱着漏食球睡着了。主人回来时，你先伸了个懒腰，才跑去门口。',
      },
      {
        id: 'rest', label: '晒着太阳睡觉', hint: '今天的任务，就是好好休息', icon: 'sun', effect: { health: 7, mood: 7 },
        result: '你跟着阳光挪了两次位置，最后睡在窗帘边。主人开门时，你没有慌张，抖了抖耳朵，再慢悠悠走过去迎接。',
      },
    ],
  },
  {
    id: 'adult-region-duty', age: 36, kicker: '三岁责任章', icon: 'award', pool: 'core', season: '全年', tags: ['成年', '地区', '责任'], softLinks: ['guard-gate', 'adult-official-herding', 'leash-adult'],
    title: (game) => ({ city: '这条路，我会带主人走了', country: '这扇门，交给我看着', grassland: '今天，我也能带队了' })[game.home],
    paragraphs: (game) => [
      {
        city: '街角的桂花又开了，电梯、梧桐树和便利店的灯牌，你都已经认识。主人在门口换鞋，你先走到电梯边，又回头等那个熟悉的身影。',
        country: '院门外有风吹过来，卖豆腐的铃声、邻居的自行车和陌生脚步，你一听就能分开。主人还在厨房，你已经坐到了自己的老位置。',
        grassland: '羊群刚从坡下转过来，风把口令吹得很远。你站在老牧羊犬旁边，不再需要每一步都先看它，等主人给出今天的第一个手势。',
      }[game.home],
      '这不是第一次做这件事了。你知道什么时候该快，什么时候该停，也知道主人就在身后。',
    ],
    choices: (game) => [
      {
        id: 'steady', label: '稳稳完成任务', hint: '先看好，再行动', icon: 'check', effect: { wit: 8, bond: 7 },
        result: game.home === 'city'
          ? '你在电梯门前坐好，等主人进来，再在熟悉的楼层第一个走出去。主人跟在后面，轻轻放松了牵引绳。'
          : game.home === 'country'
            ? '熟人进门时你摇尾巴，陌生脚步停下时你才叫一声。主人从厨房出来，把一块肉干放在你的岗位旁边。'
            : '你绕到羊群外侧，把离队的小羊慢慢带回去。主人没有再多发口令，你回来时，主人拍了拍你的肩。',
      },
      {
        id: 'share', label: '回头叫主人一起', hint: '我会做，也要和主人一起', icon: 'heart', effect: { social: 6, bond: 8, mood: 5 },
        result: '你走了两步，又停下来等主人。等那只手靠近，你才继续往前。今天的任务没有什么惊险，一件熟悉的小事，被你们一起做好了。',
      },
    ],
  },
  {
    id: 'adult-skilled-work', age: 40, kicker: '三岁后的熟练工', icon: 'check', pool: 'core', season: '全年', tags: ['成年', '工作', '熟练'], softLinks: ['adult-region-duty'],
    title: (game) => ({ city: '电梯到了，我会先等', country: '院门的事，不用提醒了', grassland: '羊群一动，我知道往哪边' })[game.home],
    paragraphs: (game) => [
      {
        city: '楼道里的铁盒子“叮”了一声，你不再探头研究里面换了什么味道，往旁边让出半步，给要出来的人留出位置。',
        country: '院门被风吹开一条缝，你正在软垫上趴着。听见那一点门轴声，你就起身走过去，先把门边闻了一圈。',
        grassland: '坡上的羊慢慢散开，你没有立刻冲过去，顺着风向绕到外侧。老牧羊犬坐在后面，连站都没有站起来。',
      }[game.home],
      '主人还没有开口。你已经知道这件事该怎么做，但也记得留一点时间，等那个熟悉的口令。',
    ],
    choices: () => [
      {
        id: 'lead', label: '自己先做好', hint: '学过的步骤，我都记得', icon: 'check', effect: { wit: 8, courage: 5 },
        result: (game) => game.home === 'city'
          ? '你等人出来，再和主人一起走进去。门关上时，你稳稳坐在主人脚边，没有再被换楼层的味道吓一跳。'
          : game.home === 'country'
            ? '你先检查门缝，再坐到主人平时站的位置。主人赶来时，院门已经关好，你正端坐在旁边等下一步。'
            : '你从外侧慢慢收拢羊群，没有多抢一步。主人吹响收工的哨子时，老牧羊犬这才起身和你一起回去。',
      },
      {
        id: 'cooperate', label: '和主人配合', hint: '我会做，也听主人的', icon: 'heart', effect: { bond: 9, social: 4 },
        result: '你先做好自己的那一半，再回头看主人。主人补上下一步口令，你们把这件做过许多次的小事，又稳稳完成了一次。',
      },
    ],
  },
  {
    id: 'adult-little-help', age: 44, kicker: '生活里的搭把手', icon: 'gift', pool: 'core', season: '全年', tags: ['成年', '主人', '责任'],
    title: () => '主人掉了东西，我先看见了',
    paragraphs: () => [
      '主人抱着今天买回来的东西，手臂上挂着一个袋子，怀里还有一盒。钥匙从袋口滑出来，落在地上，轻轻响了一声。主人没有听见。',
      '你低头闻了闻钥匙，又抬头看看主人。那串东西有家门口的味道，也有主人手掌的味道。它不能就这么躺在地上。',
    ],
    choices: () => [
      {
        id: 'pickup', label: '叼起来送回去', hint: '轻轻咬住，不让它再跑', icon: 'gift', effect: { wit: 7, bond: 7 },
        result: '你小心叼起钥匙，追上主人，再把它们放进空下来的手里。主人把怀里的东西放到桌上，蹲下来摸了摸你的头，又把钥匙收进口袋。',
      },
      {
        id: 'alert', label: '叫主人回头看', hint: '我不碰，主人来捡也好', icon: 'sound', effect: { social: 6, bond: 6, mood: 4 },
        result: '你站在钥匙旁边汪了一声，主人回头看见，立刻腾出手捡起来。你跟着主人走到桌边，看他把钥匙和晚饭都放稳。',
      },
    ],
  },
  {
    id: 'adult-weather-duty', age: 48, kicker: '四岁天气值班', icon: 'cloud', pool: 'core', season: '全年', tags: ['成年', '天气', '责任'], softLinks: ['thunder-night', 'adult-calm-thunder'],
    title: () => '雨还没下，我先去喊主人',
    paragraphs: (game) => [
      '风忽然变重了，云后面有低低的响声。你没有躲起来，抬头闻了闻：湿土味越来越近，今天的主人还没有把外面的东西收回来。',
      {
        city: '阳台上的毛巾被吹得一鼓一鼓，主人的衣服还挂在外面。你跑到门边，又回头看了看客厅。',
        country: '院里的粮食还铺在阳光下，装谷物的筐没有盖好。你绕着院墙跑了一步，又看向厨房。',
        grassland: '围栏边的工具还没有收，羊群也开始往有遮蔽的地方挪。你站在风口，主人正在不远处整理缰绳。',
      }[game.home],
    ],
    choices: () => [
      {
        id: 'notify', label: '叫主人来收', hint: '先报信，再一起做', icon: 'sound', effect: { bond: 8, wit: 5 },
        result: '你冲着主人叫了两声，等他看见外面的天，再带他走到该收的地方。第一滴雨落下时，你们已经把最后一样东西放回了屋里。',
      },
      {
        id: 'guard', label: '守着要收的东西', hint: '主人来以前，我先看着', icon: 'shield', effect: { courage: 5, mood: 6, bond: 4 },
        result: '你坐在该收的东西旁边，没有自己乱拖。主人赶来时，你往旁边让出一步，再陪他把东西一件件收好。雨下起来以后，你已经趴在干燥的窝边了。',
      },
    ],
  },
  {
    id: 'adult-home-rearranged', age: 52, kicker: '四岁后的新变化', icon: 'home', pool: 'core', season: '全年', tags: ['成年', '家庭变化', '适应'], softLinks: ['home-arrival'],
    title: () => '家里的味道，换了个位置',
    paragraphs: (game) => [
      hasActivityPreference(game, 'cat-approach-space')
        ? '今天主人挪了桌子，又换了一张更软的地毯。你的窝被挪到离窗户更近的地方，猫伙伴也把窗台边让出一小块。你跳上去时，它往旁边看了一眼，没有躲。'
        : hasActivityPreference(game, 'cat-approach-high-place')
          ? '今天主人挪了桌子，又换了一张更软的地毯。你的窝被挪到离窗户更近的地方，猫伙伴仍蹲在老位置看你们。主人把窝放下后，特意给它留了一条回高处的路。'
          : '今天主人挪了桌子，又换了一张更软的地毯。你的窝从墙角挪到了离窗户更近的地方，水碗也换到了地毯边。那些熟悉的味道没有不见，只是换了一个地方。',
      '你站在门口闻了一会儿。桌子腿还是原来的，主人的毛巾也在，只是你现在要绕另一条路去吃饭。你决定先检查一下这条新路线。',
    ],
    choices: () => [
      {
        id: 'explore', label: '先闻一圈新路线', hint: '从窝到水碗，都要记住', icon: 'eye', effect: { wit: 7, courage: 5 },
        result: '你从窝边闻到水碗，再绕回主人脚边。主人没有催，把挡路的椅子往里收了一点。第三次走过去时，你已经不用低头找了。',
      },
      {
        id: 'move', label: '把玩具搬过去', hint: '玩具到了，这里就是新窝', icon: 'gift', effect: { mood: 7, bond: 6 },
        result: '你把小黄鸭和漏食球陆续叼进新窝，再趴到它们中间。主人把最后一件东西摆好，又替你把毯子边角铺平。',
      },
    ],
  },
  {
    id: 'adult-old-friend', age: 56, kicker: '熟悉的伙伴', icon: 'paw', pool: 'core', season: '全年', tags: ['成年', '伙伴', '重逢'], softLinks: ['outing', 'bed-negotiation'],
    title: () => '这个味道，我记得',
    paragraphs: (game) => [
      `${{ city: '公园', country: '田埂', grassland: '草场边' }[game.home]}有一股风把熟悉的味道送过来。你抬头时，那只曾经一起追过球的小狗也停下了。它先竖起耳朵，你也一样。`,
      '你们隔着几步看了一会儿，谁也没有立刻冲过去。主人松开一点牵引绳，让你自己决定要不要过去。你把鼻子往前伸了伸，那个味道还是熟的。',
    ],
    choices: () => [
      {
        id: 'greet', label: '上前碰碰鼻子', hint: '先问个好，再决定玩什么', icon: 'heart', effect: { social: 8, mood: 6 },
        result: '你们轻轻碰了碰鼻子，又同时摇了摇尾巴。你们没有扑成一团，低头闻了同一根树枝。主人们站在旁边，把这段时间留给了你们。',
      },
      {
        id: 'walk', label: '并肩走一小段', hint: '不用闹，一起走也很好', icon: 'walk', effect: { bond: 7, social: 5, mood: 5 },
        result: '你们并排走过熟悉的小路，步子一开始不一样，慢慢就合上了。分别时你回头看了一眼，那只小狗也正好回头。',
      },
    ],
  },
  {
    id: 'adult-shared-years', age: 60, kicker: '五岁共同生活', icon: 'gift', pool: 'core', season: '全年', tags: ['成年', '旧物', '陪伴'], softLinks: ['teething-keepsake', 'adult-two-years'],
    title: () => '那些旧东西，主人还收着',
    paragraphs: (game) => [
      `周末，主人把柜子里的旧盒子拿出来整理。${game.keepsakes.length > 0 ? `里面有一件你熟悉的东西：${game.keepsakes[0]}，还收得好好的。` : '里面没有特意留下的物件，只有几张照片和一条洗得干净的旧毛巾。'}你凑过去闻了闻，主人把盒子放低了一点。`,
      '桌边还放着你现在最喜欢的玩具。旧的收在盒子里，新的还在脚边。你看了一会儿，决定把今天也喜欢的东西拿给主人看看。',
    ],
    choices: () => [
      {
        id: 'show', label: '把现在的玩具叼来', hint: '旧的收好，新的也给你看', icon: 'gift', effect: { mood: 8, bond: 7 },
        result: sharedToyResult,
      },
      {
        id: 'stay', label: '陪主人慢慢整理', hint: '我不急，主人也不用急', icon: 'heart', effect: { bond: 9, wit: 4 },
        result: '你趴在主人旁边，等他把东西一件件放回去。盒子合上以后，主人把照片收好，又顺手把你的水碗添满了。',
      },
    ],
  },
  {
    id: 'adult-guide-younger', age: 64, kicker: '可靠的大狗', icon: 'paw', pool: 'core', season: '全年', tags: ['成年', '伙伴', '引导'], softLinks: ['adult-old-friend', 'sheepdog-mentor'],
    title: () => '那只小狗，也在看我怎么做',
    paragraphs: (game) => [
      hasActivityPreference(game, 'name-wait-patience')
        ? '邻居带回来一只年轻小狗。它对门口的每一步都很好奇，爪子总比别人快半拍。你没有急着带它走，先坐好，等它看清你的动作。'
        : hasActivityPreference(game, 'name-wait-self-occupation')
          ? '邻居带回来一只年轻小狗。它迟迟不肯靠近，你把玩具推到离它不远的地方，让它先有事做，自己则趴在一旁等。'
          : '邻居带回来一只年轻小狗。它对门口的每一步都很好奇，爪子总比别人快半拍。你坐在旁边看了一会儿，忽然发现它正在学你：你坐下，它也坐下；你回头，它也回头。',
      '主人把牵引绳放松一点，让那只小狗自己决定靠近多少。你趴低一点，把鼻尖留在它能够到的地方。',
    ],
    choices: () => [
      {
        id: 'show', label: '慢慢做给它看', hint: '先坐下，再等一等', icon: 'check', effect: { wit: 8, social: 6 },
        result: guideYoungerResult,
      },
      {
        id: 'wait', label: '等它自己靠近', hint: '不催它，熟悉需要一点时间', icon: 'heart', effect: { bond: 7, mood: 5, social: 4 },
        result: '你趴在原地，没有追着闻。那只小狗绕了半圈，最后主动把鼻子伸过来。你们碰了一下鼻尖，主人这才带你们一起往前走。',
      },
    ],
  },
  {
    id: 'adult-longtime-magic', age: 68, kicker: '长期生活默契', icon: 'heart', pool: 'core', season: '全年', tags: ['成年', '主人', '默契'], softLinks: ['adult-daily-rhythm', 'leash-adult'],
    title: () => '主人一个眼神，我就知道了',
    paragraphs: (game) => [
      hasActivityPreference(game, 'owner-touch-chin')
        ? '主人先看了一眼牵引绳，又回头看你。等你走近时，他先把手停在你下巴底下，轻轻挠了两下，再去拿水杯。'
        : hasActivityPreference(game, 'owner-touch-ear')
          ? '主人先看了一眼牵引绳，又回头看你。等你走近时，他先把手绕到你耳后，轻轻挠了两下，又停下来等你的反应。'
          : hasActivityPreference(game, 'owner-touch-back')
            ? '主人先看了一眼牵引绳，又回头看你。等你走近时，他把手放在你背上，顺着毛慢慢往下抚，不再一上来就乱揉。'
            : hasActivityPreference(game, 'owner-touch-stop')
              ? '主人抬手要摸你，你转头避开，他便收回手，把水碗推近了一点。等你重新靠过去，他才起身拿牵引绳。'
              : '主人先看了一眼牵引绳，又回头看你，什么也没说。你已经从软垫上站起来，抖了抖毛。你知道这不是立刻冲出门的意思，还要等主人把水杯装好。',
      '这些小事练了许多年。主人找钥匙时，你会等；主人坐下来时，你也会先看看他的脸。今天你们没有急着赶时间。',
    ],
    choices: () => [
      {
        id: 'walk', label: '叼绳子陪主人出门', hint: '水杯装好，我们就可以走了', icon: 'link', effect: { mood: 8, bond: 8 },
        result: '你把牵引绳叼到主人脚边，等他装好水杯。门打开以后，你先走下台阶，又回头等了一步。主人跟上来，绳子松松地垂在你们之间。',
      },
      {
        id: 'rest', label: '陪主人先坐一会儿', hint: '今天不赶时间，坐好再走', icon: 'moon', effect: { bond: 9, health: 5 },
        result: '你走到主人旁边趴下，把下巴放在前爪上。主人坐了一会儿，才起身拿牵引绳。你们出门的时间晚了一点，风还等在门口。',
      },
    ],
  },
  {
    id: 'adult-six-years', age: 72, kicker: '六岁纪念', icon: 'birthday', pool: 'core', season: '全年', tags: ['成年', '六岁', '纪念'], softLinks: ['adult-two-years', 'adult-shared-years'],
    title: () => '六岁的我，还是主人的小狗',
    paragraphs: (game) => [
      `今天是你的六岁生日。主人把旧盒子放到你鼻子旁边，${game.keepsakes.length > 0 ? `里面有${game.keepsakes[game.keepsakes.length - 1]}，还有几张这些年的照片。` : '里面没有特意留下的物件，只有几张这些年的照片。'}你闻了一下，又抬头看主人。`,
      '主人叫了你的名字，声音和许多年前一样。桌上有给你的肉干，门外的风也在等你。你没有急着选，先走过去，把脑袋放进主人手心。',
    ],
    choices: () => [
      {
        id: 'photos', label: '陪主人看旧照片', hint: '每一张里，都有我们', icon: 'heart', effect: { bond: 10, mood: 8 },
        result: '你趴在主人身边，看他一张张翻过去。看到那张耳朵一高一低的，主人把屏幕转过来给你看。你闻了闻屏幕，又闻了闻主人的手，今天的肉干还完整地留在碗里。',
      },
      {
        id: 'walk', label: '一起出门走走', hint: '生日也要去闻闻今天', icon: 'walk', effect: { mood: 10, courage: 5, bond: 5 },
        result: '你和主人一起走到熟悉的小路上。你仍然会在前面快两步，再回头等一等。回家时，主人把生日肉干放进你的饭盆，你先喝了一口水，再慢慢吃完。',
      },
    ],
  },
]

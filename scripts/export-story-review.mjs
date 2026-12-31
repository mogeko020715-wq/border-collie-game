import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const outputDir = join(root, 'docs', 'story-pool')
mkdirSync(outputDir, { recursive: true })

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })

try {
  const story = await server.ssrLoadModule('/src/game/dog-story.ts')
  const { ADULT_EVENTS } = await server.ssrLoadModule('/src/game/dog-expansions.ts')
  const { DEMO_RANDOM_EVENT_IDS } = await server.ssrLoadModule('/src/game/edition.ts')
  const { SHORT_CORE_EVENTS, SHORT_RANDOM_EVENTS } = await server.ssrLoadModule('/src/game/dog-short-stories.ts')
  const { householdCompanionsFor } = await server.ssrLoadModule('/src/game/dog-companions.ts')
  const base = { ...story.createNewGame(), lifeId: 'story-review-export' }
  const gameSources = readdirSync(join(root, 'src', 'game'))
    .filter((file) => file.endsWith('.ts'))
    .map((file) => ({ file: `src/game/${file}`, text: readFileSync(join(root, 'src', 'game', file), 'utf8') }))

  const householdVariants = [
    { label: '城市·独宠', home: 'city', litterTogether: false, householdDogs: 1, householdCats: 0 },
    { label: '城市·狗伙伴', home: 'city', litterTogether: false, householdDogs: 2, householdCats: 0 },
    { label: '城市·猫伙伴', home: 'city', litterTogether: false, householdDogs: 1, householdCats: 1 },
    { label: '乡村·独宠', home: 'country', litterTogether: false, householdDogs: 1, householdCats: 0 },
    { label: '乡村·多宠', home: 'country', litterTogether: false, householdDogs: 2, householdCats: 1 },
    { label: '草原·狗前辈', home: 'grassland', litterTogether: false, householdDogs: 2, householdCats: 0 },
    { label: '草原·同窝留任', home: 'grassland', litterTogether: true, householdDogs: 4, householdCats: 0 },
    { label: '草原·独宠', home: 'grassland', litterTogether: false, householdDogs: 1, householdCats: 0 },
  ]
  const coats = ['black-white', 'red-white', 'blue-merle', 'golden']
  const keepsakes = ['一颗小小的乳牙', '一小袋春天的绒毛', '一撮初春的羊毛']
  const demoCoreIds = new Set([
    ...story.STORY_EVENTS.map((event) => event.id),
    ...ADULT_EVENTS.map((event) => event.id),
  ])
  const demoRandomIds = new Set(DEMO_RANDOM_EVENT_IDS)
  const fullOnlyIds = new Set([...SHORT_CORE_EVENTS, ...SHORT_RANDOM_EVENTS].map((event) => event.id))

  function effectText(effect) {
    return Object.entries(effect).map(([key, value]) => `${story.STAT_META[key]?.label ?? key} ${value > 0 ? '+' : ''}${value}`).join('；')
  }

  function readVariant(event, game) {
    const paragraphs = event.paragraphs(game)
    const choices = event.choices(game).map((choice) => ({
      label: choice.label,
      hint: choice.hint,
      effect: effectText(choice.effect),
      result: typeof choice.result === 'function' ? choice.result(game) : choice.result,
      friends: choice.friends ?? 0,
      keepsake: choice.keepsake ?? '',
    }))
    const title = event.title(game)
    return { title, paragraphs, choices, signature: JSON.stringify({ title, paragraphs, choices }) }
  }

  function conditionText(condition = {}) {
    const parts = []
    if (condition.homes) parts.push(`出生地=${condition.homes.join('/')}`)
    if (condition.hasDogCompanion !== undefined) parts.push(`狗伙伴=${condition.hasDogCompanion ? '有' : '无'}`)
    if (condition.hasCatCompanion !== undefined) parts.push(`猫伙伴=${condition.hasCatCompanion ? '有' : '无'}`)
    if (condition.onlyPet !== undefined) parts.push(`独宠=${condition.onlyPet ? '是' : '否'}`)
    if (condition.litterTogether !== undefined) parts.push(`同窝留任=${condition.litterTogether ? '是' : '否'}`)
    if (condition.sex) parts.push(`性别=${condition.sex}`)
    if (condition.coats) parts.push(`毛色=${condition.coats.join('/')}`)
    if (condition.birthPositions) parts.push(`排行=${condition.birthPositions.join('/')}`)
    if (condition.requiredEvents) parts.push(`需经历=${condition.requiredEvents.join('＋')}`)
    if (condition.requiredChoices) parts.push(`需选择=${condition.requiredChoices.map((required) => `${required.eventId}：${required.choice}`).join('＋')}`)
    if (condition.requiredToys) parts.push(`需玩具=${condition.requiredToys.join('＋')}`)
    return parts.join('；') || '通用'
  }

  function sourceFor(id) {
    const escaped = id.replaceAll('-', '\\-')
    const pattern = new RegExp(`id:\\s*['\"]${escaped}['\"]`)
    return gameSources.find((source) => pattern.test(source.text))?.file ?? '待定位'
  }

  function riskFor(text, title, length) {
    const risks = []
    if (/讨饭|要饭|捣蛋鬼|闯祸精|名犬|端庄|超模/.test(title)) risks.push('标题身份或贬义')
    if (length > 140) risks.push('信息偏密')
    if (/只把|只抖|只露/.test(text)) risks.push('副词收束')
    if (/没有[^。！？]{0,40}只/.test(text)) risks.push('没有X只Y')
    if (/忽然明白|最后都变成|都是真的|共同成长|治愈主人|世界很大/.test(text)) risks.push('AI模板')
    if (/主人[^。！？]{0,30}(笑|抱|夸)/.test(text)) risks.push('主人反应待看')
    return risks.length > 0 ? risks.join('；') : '需人工通读'
  }

  function ageBand(age) {
    if (age <= 6) return '0—6月龄'
    if (age <= 12) return '7—12月龄'
    if (age <= 24) return '13—24月龄'
    if (age <= 36) return '2—3岁'
    if (age <= 48) return '3—4岁'
    if (age <= 60) return '4—5岁'
    return '5—6岁'
  }

  const rows = []
  for (const event of story.ALL_EVENTS) {
    const variants = new Map()
    const mentorEvent = ['mentor-separation', 'mentor-reunion', 'mentor-rhythm'].includes(event.id)
    const playableHouseholds = mentorEvent
      ? householdVariants.filter((household) => household.householdDogs > 1 && !household.litterTogether)
      : householdVariants
    for (const household of playableHouseholds) {
      for (const courage of [20, 80]) {
        for (const sex of ['male', 'female']) {
          for (const coat of coats) {
            for (const birthOrder of [1, 2, 4]) {
              for (const friends of [0, 2]) {
                for (const hasKeepsakes of [false, true]) {
                  const game = {
                    ...base,
                    ...household,
                    name: '豆包', sex, coat, birthOrder, litterSize: 4, friends,
                    keepsakes: hasKeepsakes ? keepsakes : [],
                    stats: { ...base.stats, courage },
                  }
                  const { title, paragraphs, choices, signature } = readVariant(event, game)
                  if (!variants.has(signature)) {
                    const variantLabel = [
                      household.label,
                      courage < 40 ? '低胆量' : '高胆量',
                      sex === 'male' ? '男孩' : '女孩', story.COAT_META[coat].label,
                      `排行${birthOrder}`, friends ? '有朋友' : '无朋友', hasKeepsakes ? '有旧物' : '无旧物',
                    ].join('·')
                    variants.set(signature, { title, paragraphs, choices, variantLabel })
                  }
                }
              }
            }
          }
        }
      }
    }

    const historyCases = event.id === 'mentor-reunion'
      ? [
          { eventId: 'mentor-separation', choice: '在门口安静目送', label: '上次安静目送' },
          { eventId: 'mentor-separation', choice: '把玩具推到门口', label: '上次推玩具' },
        ]
      : event.id === 'mentor-rhythm'
        ? [
            { eventId: 'mentor-reunion', choice: '上前碰碰鼻子', label: '重逢时碰鼻子' },
            { eventId: 'mentor-reunion', choice: '邀请它追一次玩具', label: '重逢时追玩具' },
          ]
        : event.id === 'good-friend-water-rest'
          ? [
              { eventId: 'good-friend-street-reunion', choice: '加快脚步迎上去', label: '重逢时加快脚步' },
              { eventId: 'good-friend-street-reunion', choice: '回头催主人跟上', label: '重逢时催主人' },
            ]
          : null
    if (historyCases) {
      variants.clear()
      for (const household of playableHouseholds) {
        for (const historyCase of historyCases) {
          const game = {
            ...base, ...household, name: '豆包', litterSize: 4,
            history: [{ eventId: historyCase.eventId, age: 28, title: '关系回忆', choice: historyCase.choice, result: '关系回忆' }],
          }
          const variant = readVariant(event, game)
          variants.set(variant.signature, { ...variant, variantLabel: `${household.label}·${historyCase.label}` })
        }
      }
    }

    const preferenceCases = {
      'mentor-rhythm': ['dog-tug-share', 'dog-tug-turn', 'dog-tug-rest'],
      'adult-guide-younger': ['name-wait-patience', 'name-wait-self-occupation'],
      'adult-home-rearranged': ['cat-approach-space', 'cat-approach-high-place'],
      'adult-longtime-magic': ['owner-touch-chin', 'owner-touch-ear', 'owner-touch-back', 'owner-touch-stop'],
    }[event.id] ?? []
    for (const household of playableHouseholds) {
      for (const preferenceId of preferenceCases) {
        if (preferenceId.startsWith('owner-touch') && household.householdDogs + household.householdCats !== 1) continue
        if (preferenceId.startsWith('cat-approach') && household.householdCats === 0) continue
        if (preferenceId.startsWith('name-wait') && (!household.litterTogether || household.householdDogs < 2)) continue
        const game = { ...base, ...household, name: '豆包', litterSize: 4 }
        const sourceEventId = preferenceId.startsWith('dog-tug')
          ? 'mentor-reunion'
          : preferenceId.startsWith('name-wait')
            ? 'multi-dog-name-turns'
            : preferenceId.startsWith('cat-approach') ? 'cat-slap' : 'only-pet-bed-pleading'
        const age = { 'mentor-reunion': 34, 'multi-dog-name-turns': 32, 'cat-slap': 4, 'only-pet-bed-pleading': 38 }[sourceEventId]
        const partnerId = preferenceId.startsWith('owner-touch')
          ? 'owner'
          : householdCompanionsFor(game).find(companion => companion.species === (preferenceId.startsWith('cat-approach') ? 'cat' : 'dog'))?.id
        if (!partnerId) continue
        game.companionPreferences = [{ partnerId, preferenceId, sourceEventId, age }]
        const variant = readVariant(event, game)
        variants.set(variant.signature, { ...variant, variantLabel: `${household.label}·偏好 ${preferenceId}` })
      }
    }

    if (event.id === 'mentor-rhythm') {
      for (const household of playableHouseholds) {
        const game = {
          ...base, ...household, name: '豆包', litterSize: 4,
          history: [{ eventId: 'mentor-reunion', age: 34, title: '关系回忆', choice: '和前辈拔河', result: '关系回忆' }],
        }
        const variant = readVariant(event, game)
        variants.set(variant.signature, { ...variant, variantLabel: `${household.label}·重逢时拔河` })
      }
    }

    let variantIndex = 0
    for (const [signature, variant] of variants) {
      variantIndex += 1
      const title = variant.title
      const paragraphs = variant.paragraphs
      const choices = variant.choices
      const text = [title, ...paragraphs, ...choices.flatMap((choice) => [choice.label, choice.hint, choice.result])].join('\n')
      const length = paragraphs.join('').length
      const risk = riskFor(text, title, length)
      const priority = length > 140 || risk.includes('标题') ? '高' : risk === '需人工通读' ? '低' : '中'
      const demoBoundary = fullOnlyIds.has(event.id) || event.age > 24
        ? '仅完整版'
        : demoCoreIds.has(event.id) || demoRandomIds.has(event.id)
          ? 'Demo共享·修改需隔离'
          : '完整版随机内容'
      const row = {
        '审核状态': '未审',
        '结构处理': '待判断',
        '人工优先级': priority,
        '系统风险提示': risk,
        '事件ID': event.id,
        '变体序号': variantIndex,
        '变体说明': variant.variantLabel,
        '月龄': event.age,
        '年龄段': ageBand(event.age),
        '剧情池': event.pool === 'random' ? '随机' : '主线',
        '档案条件': conditionText(event.condition),
        '连续剧情': event.followUpId ? `前章→${event.followUpId}` : event.chainOnly ? '仅随前章出现' : '',
        'Demo边界': demoBoundary,
        '原标题': title,
        '原正文1': paragraphs[0] ?? '',
        '原正文2': paragraphs[1] ?? '',
        '原其他正文': paragraphs.slice(2).join('\n\n'),
        '原选项A': choices[0]?.label ?? '',
        '原A提示': choices[0]?.hint ?? '',
        '原A数值': choices[0]?.effect ?? '',
        '原A结果': choices[0]?.result ?? '',
        '原选项B': choices[1]?.label ?? '',
        '原B提示': choices[1]?.hint ?? '',
        '原B数值': choices[1]?.effect ?? '',
        '原B结果': choices[1]?.result ?? '',
        '原选项C': choices[2]?.label ?? '',
        '原C提示': choices[2]?.hint ?? '',
        '原C数值': choices[2]?.effect ?? '',
        '原C结果': choices[2]?.result ?? '',
        '正文字数': length,
        '返工标题': '',
        '返工正文1': '',
        '返工正文2': '',
        '返工其他正文': '',
        '返工选项A': '',
        '返工A提示': '',
        '返工A结果': '',
        '返工选项B': '',
        '返工B提示': '',
        '返工B结果': '',
        '返工选项C': '',
        '返工C提示': '',
        '返工C结果': '',
        '审核备注': '',
        '源文件': sourceFor(event.id),
        '原文指纹': createHash('sha256').update(signature).digest('hex').slice(0, 12),
        '审核键': `${event.id}#${variantIndex}`,
      }
      rows.push(row)
    }
  }

  const headers = Object.keys(rows[0])
  const escapeCsv = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
  const csv = [headers.map(escapeCsv).join(','), ...rows.map((row) => headers.map((header) => escapeCsv(row[header])).join(','))].join('\r\n')
  writeFileSync(join(outputDir, 'source-review.csv'), `\uFEFF${csv}`)
  writeFileSync(join(outputDir, 'source-review.json'), `${JSON.stringify(rows, null, 2)}\n`)
  console.log(`导出 ${story.ALL_EVENTS.length} 个事件、${rows.length} 个文案变体到 docs/story-pool/`)
} finally {
  await server.close()
}

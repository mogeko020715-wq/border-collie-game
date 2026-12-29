import type { GameState, HomeKey } from './dog-story'

export interface HouseholdCompanion {
  id: string
  species: 'cat' | 'dog'
  name: string
  breed: string
  note: string
}

interface CompanionProfile {
  name: string
  breed: string
  note: string
}

const CAT_PROFILES: CompanionProfile[] = [
  { name: '棉棉', breed: '布偶', note: '软乎乎的，喜欢趴在窗边看你。' },
  { name: '汤圆', breed: '银渐层', note: '安静，爱蹲在高处观察你。' },
  { name: '大白', breed: '中华田园大白猫', note: '胆子不小，偶尔来闻闻你的饭碗。' },
]

const DOG_PROFILES: Record<HomeKey, CompanionProfile[]> = {
  city: [
    { name: '豆豆', breed: '比格', note: '鼻子很灵，喜欢和你一起闻遍街角。' },
    { name: '阿黄', breed: '田园犬', note: '稳重，总会给你留一块晒暖的软垫。' },
    { name: '奥利', breed: '边境牧羊犬', note: '另一只边牧，最喜欢和你比谁跑得快。' },
  ],
  country: [
    { name: '阿黄', breed: '田园犬', note: '稳重，总会给你留一块晒暖的软垫。' },
    { name: '豆豆', breed: '比格', note: '鼻子很灵，喜欢和你一起闻遍田埂。' },
    { name: '奥利', breed: '边境牧羊犬', note: '另一只边牧，最喜欢和你比谁跑得快。' },
  ],
  grassland: [
    { name: '奥利', breed: '边境牧羊犬', note: '另一只边牧，最喜欢和你比谁跑得快。' },
    { name: '阿黄', breed: '田园犬', note: '稳重，总会给你留一块晒暖的软垫。' },
    { name: '豆豆', breed: '比格', note: '鼻子很灵，喜欢和你一起追风。' },
  ],
}

function hashString(value: string) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

export function householdCompanionsFor(game: GameState, includeAllSpecies = false): HouseholdCompanion[] {
  const seed = hashString(game.lifeId ?? `${game.home}-${game.birthOrder}-${game.litterSize}-${game.householdDogs}-${game.householdCats}`)
  const companions: HouseholdCompanion[] = []
  const dogCount = game.litterTogether ? Math.min(game.litterSize - 1, 2) : Math.min(game.householdDogs - 1, 2)

  for (let index = 0; index < dogCount; index += 1) {
    const profile = DOG_PROFILES[game.home][(seed + index) % DOG_PROFILES[game.home].length]
    companions.push({
      id: `dog-${index}-${profile.name}`,
      species: 'dog',
      name: profile.name === game.name ? `${profile.name}哥` : profile.name,
      breed: profile.breed,
      note: game.litterTogether ? '同窝伙伴，以后一起学牧羊。' : profile.note,
    })
  }

  const catCount = Math.min(game.householdCats, includeAllSpecies ? 2 : 2 - companions.length)
  for (let index = 0; index < catCount; index += 1) {
    const profile = CAT_PROFILES[(seed + index + 1) % CAT_PROFILES.length]
    companions.push({
      id: `cat-${index}-${profile.name}`,
      species: 'cat',
      name: profile.name === game.name ? `${profile.name}姐` : profile.name,
      breed: profile.breed,
      note: profile.note,
    })
  }

  return companions
}

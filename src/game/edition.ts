export type Edition = 'demo' | 'full'

export const IS_DEMO = typeof document !== 'undefined' && document.documentElement.dataset.edition === 'demo'
export const EDITION: Edition = IS_DEMO ? 'demo' : 'full'
export const STORAGE_SUFFIX = IS_DEMO ? '-demo' : ''

export const EDITION_RULES = {
  demo: {
    label: '免费体验版',
    maxAge: 24,
    frozen: true,
    milestones: [1, 2, 6, 12, 18, 24],
  },
  full: {
    label: '完整版',
    maxAge: 72,
    frozen: false,
    milestones: [1, 2, 6, 12, 18, 24, 36, 48, 72],
  },
} as const

export const DEMO_REQUIRED_EVENT_IDS = [
  'birth', 'vaccine', 'vaccine-boost', 'outing', 'birthday', 'bath-adult', 'adult-two-years',
] as const

export const DEMO_ROTATION_SLOTS = [
  { minAge: 3, maxAge: 6, count: 1, eventIds: ['living', 'slipper', 'mischief'] },
  { minAge: 7, maxAge: 12, count: 1, eventIds: ['summer', 'howl', 'training'] },
  { minAge: 15, maxAge: 20, count: 2, eventIds: ['rain-adult', 'adult-recall-test', 'adult-official-herding', 'adult-calm-thunder', 'leash-adult'] },
]

export const DEMO_RANDOM_EVENTS_PER_LIFE = 9

export const DEMO_FULL_ONLY_EVENT_IDS: ReadonlySet<string> = new Set([
  'roast-duck-thief', 'bone-scare', 'meal-wait-adult',
  'elbow-jacket', 'owner-wrong-cue', 'late-night-companion',
])

export const DEMO_FULL_ONLY_KEEPSAKE_IDS: ReadonlySet<string> = new Set([
  '一撮初春的羊毛', '第一只漏食球',
  '会响的绿恐龙', '软软的护肘衣', '下班后的旧网球', '塑料雨衣',
])

export const DEMO_RANDOM_EVENT_IDS = [
  'morning-call', 'name-response', 'potty-training', 'meat-dry-tricks',
  'teething-keepsake', 'sibling-meal', 'rain-puppy', 'bath-puppy', 'autumn-seeds',
  'first-meal', 'bite-inhibition', 'fear-plastic-bag', 'ear-meeting',
  'heel-nip', 'thunder-night', 'spring-shed', 'teenage-selective-hearing',
  'robot-vacuum', 'elevator', 'mud-roll', 'frog-pond', 'first-sheep-eye', 'sheepdog-mentor',
  'litter-rank-milk', 'bed-negotiation', 'cat-slap', 'alone-but-loved', 'litter-teamwork',
  'first-heat', 'leg-lift',
  'merle-misread', 'red-nose', 'golden-corgi', 'panda-bw',
  'tomato-taste', 'first-duck-toy', 'meal-beg-puppy', 'potty-praise', 'toilet-buddy', 'no-petting-today',
] as const

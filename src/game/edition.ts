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

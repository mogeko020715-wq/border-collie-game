export const IS_DEMO = typeof document !== 'undefined' && document.documentElement.dataset.edition === 'demo'
export const STORAGE_SUFFIX = IS_DEMO ? '-demo' : ''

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

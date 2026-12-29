export type AvatarFrameId = 'puppy-graduate' | 'first-year-explorer' | 'young-adult-graduate' | 'responsibility-graduate' | 'companionship-graduate'

export interface AvatarFrameDefinition {
  id: AvatarFrameId
  label: string
  color: string
  soft: string
}

export const AVATAR_FRAMES: AvatarFrameDefinition[] = [
  { id: 'puppy-graduate', label: '幼年', color: '#8a9b79', soft: '#e9eddc' },
  { id: 'first-year-explorer', label: '一岁', color: '#c39a55', soft: '#f5ead1' },
  { id: 'young-adult-graduate', label: '两岁', color: '#b87863', soft: '#f3e1d8' },
  { id: 'responsibility-graduate', label: '担当', color: '#758d8b', soft: '#dfe9e5' },
  { id: 'companionship-graduate', label: '同行', color: '#9a7d78', soft: '#eee2df' },
]

export function avatarFrameForId(id?: string) {
  return AVATAR_FRAMES.find(frame => frame.id === id)
}

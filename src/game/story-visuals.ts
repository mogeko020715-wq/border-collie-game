export type RegionCoverKind = 'birth' | 'vaccine' | 'slipper' | 'disc' | 'birthday' | 'duty'

const EVENT_COVERS: Record<string, RegionCoverKind> = {
  birth: 'birth',
  vaccine: 'vaccine',
  slipper: 'slipper',
  training: 'disc',
  birthday: 'birthday',
  'adult-region-duty': 'duty',
}

export function regionCoverForEvent(eventId: string) {
  return EVENT_COVERS[eventId] as RegionCoverKind | undefined
}

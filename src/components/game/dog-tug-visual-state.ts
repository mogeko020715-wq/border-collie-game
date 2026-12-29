export type DogTugAction = 'pull' | 'release'

export interface DogTugVisualState {
  round: number
  released: boolean
  stopped: boolean
  motion: DogTugAction | null
  motionKey: number
}

export function nextDogTugVisualState(current: DogTugVisualState, action: DogTugAction): DogTugVisualState {
  if (current.stopped || current.released || current.round >= 2 || (action === 'release' && current.round === 0)) return current
  return {
    ...current,
    round: action === 'release' ? Math.max(1, current.round) : Math.min(2, current.round + 1),
    released: current.released || action === 'release',
    motion: action,
    motionKey: current.motionKey + 1,
  }
}

export function stopDogTugVisualState(current: DogTugVisualState): DogTugVisualState {
  if (current.round === 0 || current.stopped) return current
  return { ...current, stopped: true, motion: null, motionKey: current.motionKey + 1 }
}

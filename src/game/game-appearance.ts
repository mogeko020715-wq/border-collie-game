import { readStorage, writeStorage } from './dog-storage'

export type AppearanceMode = 'day' | 'night'
export const APPEARANCE_STORAGE_KEY = 'border-collie-appearance-v1'

export function loadAppearanceMode(): AppearanceMode {
  return readStorage(APPEARANCE_STORAGE_KEY) === 'night' ? 'night' : 'day'
}

export function saveAppearanceMode(mode: AppearanceMode) {
  return writeStorage(APPEARANCE_STORAGE_KEY, mode)
}

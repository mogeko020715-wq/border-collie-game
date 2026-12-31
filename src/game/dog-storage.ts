import { IS_DEMO, STORAGE_SUFFIX } from './edition'

interface MiniToolStorageResult {
  errMsg?: string
  data?: string | null
}

interface MiniToolEnvironment {
  buildVersion?: number | string
}

interface MiniToolStorageApi {
  getStorage: (options: { key: string }) => Promise<MiniToolStorageResult>
  setStorage: (options: { key: string; data: string }) => Promise<MiniToolStorageResult>
  getLaunchOptions?: () => Promise<{ miniToolEnv?: MiniToolEnvironment }>
  saveImageToPhotosAlbum?: (options: { filePath: string }) => Promise<{ errMsg?: string }>
  navigateToMiniTool?: (options: { appId: string; extraData?: Record<string, string> }) => Promise<unknown>
}

declare global {
  interface Window {
    xhs?: {
      miniTool?: MiniToolStorageApi
      launchOptions?: { miniToolEnv?: MiniToolEnvironment }
    }
  }
}

export const GAME_STORAGE_KEY = `border-collie-life-v3${STORAGE_SUFFIX}`
export const PREVIOUS_GAME_STORAGE_KEYS = IS_DEMO ? [] : ['border-collie-life-v2']
const MIGRATION_KEY = `border-collie-storage-migration-v1${STORAGE_SUFFIX}`
const STORAGE_MIN_CLIENT_VERSION = 9460
const ERROR_EVENT = 'border-collie-storage-error'
const SUCCESS_EVENT = 'border-collie-storage-success'

const cache = new Map<string, string>()
const unreadableKeys = new Set<string>()
const writeQueues = new Map<string, Promise<boolean>>()
const failedKeys = new Set<string>()
let storageClientVersion: number | null = null

export function isMiniToolRuntime() {
  return typeof window !== 'undefined' && Boolean(window.xhs?.miniTool)
}

function miniToolStorage() {
  if (!isMiniToolRuntime() || storageClientVersion === null || storageClientVersion < STORAGE_MIN_CLIENT_VERSION) return null
  const miniTool = window.xhs?.miniTool
  if (!miniTool || typeof miniTool.getStorage !== 'function' || typeof miniTool.setStorage !== 'function') return null
  return miniTool
}

function readBrowserStorage(key: string) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function normalizeBuildVersion(value: unknown) {
  const buildVersion = Number(value)
  return Number.isSafeInteger(buildVersion) && buildVersion > 0 ? Math.floor(buildVersion / 1000) : null
}

async function getBuildVersion() {
  const synchronous = normalizeBuildVersion(window.xhs?.launchOptions?.miniToolEnv?.buildVersion)
  if (synchronous !== null) return synchronous
  const miniTool = window.xhs?.miniTool
  if (!miniTool || typeof miniTool.getLaunchOptions !== 'function') return null
  try {
    const options = await miniTool.getLaunchOptions()
    return normalizeBuildVersion(options?.miniToolEnv?.buildVersion)
  } catch {
    return null
  }
}

async function readMiniStorage(key: string) {
  const miniTool = miniToolStorage()
  if (!miniTool) throw new Error('Storage API unavailable')
  const result = await miniTool.getStorage({ key })
  if (!result || result.errMsg !== 'getStorage:ok') throw new Error(result?.errMsg || 'Storage read was not confirmed')
  if (result.data === null || result.data === '' || result.data === undefined) return null
  if (typeof result.data !== 'string') throw new Error('Storage returned a non-string value')
  return result.data
}

async function writeMiniStorage(key: string, value: string) {
  const miniTool = miniToolStorage()
  if (!miniTool) throw new Error('Storage API unavailable')
  const result = await miniTool.setStorage({ key, data: value })
  if (!result || result.errMsg !== 'setStorage:ok') throw new Error(result?.errMsg || 'Storage write was not confirmed')
  const confirmed = await readMiniStorage(key)
  if (confirmed !== value) throw new Error('Storage readback did not match')
}

export async function hydrateStorage(keys: string[]) {
  if (!isMiniToolRuntime()) {
    for (const key of keys) {
      const value = readBrowserStorage(key)
      if (value !== null) cache.set(key, value)
    }
    return
  }

  storageClientVersion = await getBuildVersion()
  if (!miniToolStorage()) return

  let migrationConfirmed = false
  try {
    migrationConfirmed = await readMiniStorage(MIGRATION_KEY) === 'true'
    unreadableKeys.delete(MIGRATION_KEY)
  } catch {
    unreadableKeys.add(MIGRATION_KEY)
  }

  for (const key of keys) {
    try {
      const stored = await readMiniStorage(key)
      unreadableKeys.delete(key)
      if (stored !== null) {
        cache.set(key, stored)
        continue
      }
      if (migrationConfirmed) continue
      const previous = readBrowserStorage(key)
      if (previous !== null) {
        await writeMiniStorage(key, previous)
        cache.set(key, previous)
      }
    } catch {
      unreadableKeys.add(key)
    }
  }

  if (!migrationConfirmed && ![...unreadableKeys].some((key) => key === MIGRATION_KEY || keys.includes(key))) {
    try {
      await writeMiniStorage(MIGRATION_KEY, 'true')
      unreadableKeys.delete(MIGRATION_KEY)
    } catch {
      unreadableKeys.add(MIGRATION_KEY)
    }
  }
}

export function readStorage(key: string): string | null {
  if (isMiniToolRuntime()) return cache.get(key) ?? null
  return readBrowserStorage(key)
}

export function writeStorage(key: string, value: string): boolean {
  if (!isMiniToolRuntime()) {
    try {
      window.localStorage.setItem(key, value)
      cache.set(key, value)
      return true
    } catch {
      return false
    }
  }
  if (!miniToolStorage() || unreadableKeys.has(key)) return false
  cache.set(key, value)
  const previous = writeQueues.get(key) ?? Promise.resolve(true)
  const next = previous.catch(() => false).then(async () => {
    try {
      await writeMiniStorage(key, value)
      failedKeys.delete(key)
      window.dispatchEvent(new CustomEvent(SUCCESS_EVENT, { detail: { key } }))
      return true
    } catch {
      failedKeys.add(key)
      window.dispatchEvent(new CustomEvent(ERROR_EVENT, { detail: { key } }))
      return false
    }
  })
  writeQueues.set(key, next)
  return true
}

export async function writeStorageAndWait(key: string, value: string) {
  if (!writeStorage(key, value)) return false
  if (!isMiniToolRuntime()) return true
  return writeQueues.get(key) ?? false
}

export async function flushStorage() {
  const pending = [...writeQueues.values()]
  if (pending.length === 0) return true
  const results = await Promise.all(pending)
  return results.every(Boolean)
}

export function subscribeToStorageErrors(listener: (failed: boolean) => void) {
  const handleError = () => listener(failedKeys.size > 0)
  const handleSuccess = () => listener(failedKeys.size > 0)
  listener(failedKeys.size > 0)
  window.addEventListener(ERROR_EVENT, handleError)
  window.addEventListener(SUCCESS_EVENT, handleSuccess)
  return () => {
    window.removeEventListener(ERROR_EVENT, handleError)
    window.removeEventListener(SUCCESS_EVENT, handleSuccess)
  }
}

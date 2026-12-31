import { IS_DEMO } from './edition'
import { isMiniToolRuntime } from './dog-storage'

export const FULL_VERSION_APP_ID = '6b2b70ffa0a2a200156ab214'
export type FullVersionEntry = 'demo-ending' | 'demo-full-record'
export type FullVersionNavigationResult =
  | { status: 'opened'; appId: string; entry: FullVersionEntry }
  | { status: 'unavailable'; reason: 'not-demo' | 'runtime' | 'method' }
  | { status: 'failed'; appId: string; entry: FullVersionEntry; error: unknown }

export type OpenFullVersionResult = FullVersionNavigationResult | { status: 'storage-failed' } | { status: 'busy' }
export type OpenFullVersionHandler = (entry: FullVersionEntry) => Promise<OpenFullVersionResult>

let pendingNavigation: Promise<FullVersionNavigationResult> | null = null

function errorText(error: unknown) {
  if (error instanceof Error) return error.message
  if (error && typeof error === 'object' && 'errMsg' in error && typeof error.errMsg === 'string') return error.errMsg
  return '平台未完成这次跳转'
}

export function fullVersionErrorMessage(result: OpenFullVersionResult) {
  if (result.status === 'storage-failed') return '这次保存未完成，请先导出体验存档后再试。'
  if (result.status === 'unavailable') return '当前环境暂不支持直接打开完整版，请先导出体验存档。'
  if (result.status === 'failed') return `打开完整版失败：${errorText(result.error)}`
  return ''
}

export async function navigateToMiniTool(entry: FullVersionEntry): Promise<FullVersionNavigationResult> {
  if (pendingNavigation) return pendingNavigation
  pendingNavigation = (async (): Promise<FullVersionNavigationResult> => {
    if (!IS_DEMO) return { status: 'unavailable', reason: 'not-demo' }
    if (!isMiniToolRuntime()) return { status: 'unavailable', reason: 'runtime' }
    const miniTool = window.xhs?.miniTool
    if (typeof miniTool?.navigateToMiniTool !== 'function') return { status: 'unavailable', reason: 'method' }
    try {
      const result = await miniTool.navigateToMiniTool({ appId: FULL_VERSION_APP_ID, extraData: { entry } })
      const errMsg = result && typeof result === 'object' && 'errMsg' in result
        ? (result as { errMsg?: unknown }).errMsg
        : undefined
      if (typeof errMsg === 'string' && errMsg !== 'navigateToMiniTool:ok') {
        return { status: 'failed', appId: FULL_VERSION_APP_ID, entry, error: result }
      }
      return { status: 'opened', appId: FULL_VERSION_APP_ID, entry }
    } catch (error) {
      return { status: 'failed', appId: FULL_VERSION_APP_ID, entry, error }
    }
  })()
  try {
    return await pendingNavigation
  } finally {
    pendingNavigation = null
  }
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { GAME_STORAGE_KEY, PREVIOUS_GAME_STORAGE_KEYS, hydrateStorage } from './game/dog-storage'
import { LEGACY_STORAGE_KEY } from './game/dog-progress'
import { SAVE_SLOTS_STORAGE_KEY } from './game/dog-saves'
import { EXPERIENCE_STORAGE_KEY } from './game/dog-experience'
import { AUDIO_SETTINGS_STORAGE_KEY } from './game/game-audio'
import { APPEARANCE_STORAGE_KEY } from './game/game-appearance'

async function bootstrap() {
  await hydrateStorage([
    GAME_STORAGE_KEY,
    ...PREVIOUS_GAME_STORAGE_KEYS,
    LEGACY_STORAGE_KEY,
    SAVE_SLOTS_STORAGE_KEY,
    EXPERIENCE_STORAGE_KEY,
    AUDIO_SETTINGS_STORAGE_KEY,
    APPEARANCE_STORAGE_KEY,
  ])
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

function applyFlexGapFallback() {
  const flex = document.createElement('div')
  flex.style.position = 'absolute'
  flex.style.visibility = 'hidden'
  flex.style.display = 'flex'
  flex.style.flexDirection = 'column'
  flex.style.rowGap = '1px'
  flex.appendChild(document.createElement('div'))
  flex.appendChild(document.createElement('div'))
  document.body.appendChild(flex)
  if (flex.scrollHeight !== 1) document.documentElement.classList.add('no-flex-gap')
  document.body.removeChild(flex)
}

applyFlexGapFallback()
void bootstrap().catch(() => {
  const root = document.getElementById('root')!
  const message = document.createElement('p')
  message.className = 'startup-error'
  message.textContent = '本地存档暂时无法初始化，请重新打开后再试。'
  root.textContent = ''
  root.appendChild(message)
})

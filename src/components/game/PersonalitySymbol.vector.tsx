import type { PersonalityKey } from '../../game/dog-story'

interface PersonalitySymbolProps {
  personality: PersonalityKey
  size?: number
}

export default function PersonalitySymbol({ personality, size = 24 }: PersonalitySymbolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {personality === 'careful' && <><circle cx="13" cy="13" r="7" /><path d="m18 18 7 7M13 17q-5-5 0-9 5 3 0 9Z" /></>}
      {personality === 'smart' && <><circle cx="10" cy="11" r="5" /><path d="m14 14 10 10m-4-4 3-3m-7 7 3-3M24 4v5m-2.5-2.5h5" /></>}
      {personality === 'foodie' && <><path d="M5 13h22l-2 7q-2 7-9 7t-9-7Z" /><path d="M4 27h24M12 8q-3-3 0-5 3-1 4 1 2-3 5-1 2 3-1 5Z" /></>}
      {personality === 'playful' && <><circle cx="16" cy="16" r="11" /><path d="M8 9q9 5 16 0M8 23q9-5 16 0M16 5q-6 11 0 22M3 10 1 8m28 12 2 2" /></>}
      {personality === 'attached' && <path d="M16 27Q2 17 5 9q2-6 8-3 2 1 3 4 2-4 6-4 6 0 6 6 0 6-12 15Z" />}
      {personality === 'social' && <><g><ellipse cx="10" cy="17" rx="4" ry="3.5" /><circle cx="5" cy="12" r="1.8" /><circle cx="9" cy="9" r="1.8" /><circle cx="13" cy="10" r="1.8" /><circle cx="15" cy="14" r="1.8" /></g><g opacity=".55"><ellipse cx="22" cy="24" rx="3.5" ry="3" /><circle cx="18" cy="20" r="1.5" /><circle cx="21" cy="18" r="1.5" /><circle cx="25" cy="19" r="1.5" /><circle cx="27" cy="22" r="1.5" /></g></>}
      {personality === 'brave' && <><path d="m4 27 12-17 12 17ZM12 10V3m1 1 10 3-10 4" /></>}
      {personality === 'happy' && <><circle cx="16" cy="13" r="6" /><path d="M16 2v3m0 16v3M5 13H2m28 0h-3M8 5 6 3m20 20 2 2M8 21l-2 2M24 5l2-2M9 28l2-5m12 5-2-5" /></>}
    </svg>
  )
}

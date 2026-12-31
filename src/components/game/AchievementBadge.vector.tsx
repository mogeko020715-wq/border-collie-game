import type { GrowthStage } from '../../game/dog-growth'

interface AchievementBadgeProps {
  stage: GrowthStage
  unlocked?: boolean
  className?: string
}

const PALETTES = {
  puppy: { main: '#8a9b79', dark: '#596d50', soft: '#e9eddc', accent: '#c5a878' },
  'first-year': { main: '#c39a55', dark: '#896835', soft: '#f5ead1', accent: '#8fa080' },
  'young-adult': { main: '#b87863', dark: '#855242', soft: '#f3e1d8', accent: '#d1aa64' },
  responsibility: { main: '#758d8b', dark: '#4b6765', soft: '#dfe9e5', accent: '#c5a66a' },
  companionship: { main: '#9a7d78', dark: '#6b5353', soft: '#eee2df', accent: '#b99b62' },
}

export default function AchievementBadge({ stage, unlocked = true, className = '' }: AchievementBadgeProps) {
  const palette = PALETTES[stage.id as keyof typeof PALETTES] ?? PALETTES.puppy
  const main = unlocked ? palette.main : '#b9b6ab'
  const dark = unlocked ? palette.dark : '#8e8b81'
  const soft = unlocked ? palette.soft : '#e9e6dc'
  return (
    <svg className={`achievement-badge ${unlocked ? 'is-unlocked' : 'is-locked'} ${className}`} viewBox="0 0 160 184" role="img" aria-label={`${stage.achievement.title}，${unlocked ? '已解锁' : '未解锁'}`}>
      <path d="M42 119 30 174l25-12 17 18 9-54ZM118 119l12 55-25-12-17 18-9-54Z" fill={dark} opacity={unlocked ? 1 : .55} />
      <path d="m44 127-7 34 17-8 13 13 6-38ZM116 127l7 34-17-8-13 13-6-38Z" fill={main} opacity=".85" />
      <circle cx="80" cy="76" r="62" fill="#f9f4e8" stroke={main} strokeWidth="3" />
      <circle cx="80" cy="76" r="53" fill={soft} stroke={dark} strokeWidth="1.5" strokeDasharray="2 5" strokeLinecap="round" />
      <circle cx="80" cy="76" r="44" fill="#fbf7ec" stroke={main} strokeWidth="2" />
      <g opacity={unlocked ? 1 : .28} stroke={dark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {stage.id === 'puppy' && <>
          <path d="M57 81c-8-2-12-9-9-15 3-5 9-4 13 1 2-7 10-8 13-2 5-5 13-2 13 4 8-1 12 7 8 13-5 8-18 13-25 12-7-1-9-8-13-13Z" fill={soft} />
          <path d="M91 47v15m-7-15h14l-2-12H96l-5 12Z" fill={soft} />
        </>}
        {stage.id === 'first-year' && <>
          <circle cx="80" cy="75" r="25" fill={soft} />
          <path d="m91 58-6 20-17 14 5-22 18-12Z" fill={main} />
          <path d="M80 45v6m0 48v6M50 75h6m48 0h6" />
        </>}
        {stage.id === 'young-adult' && <>
          <path d="m52 58 28 14 28-14-5 35-23 17-23-17-5-35Z" fill={soft} />
          <path d="m80 61 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" fill={main} strokeWidth="2.5" />
        </>}
        {stage.id === 'responsibility' && <>
          <path d="M80 48c10 8 19 9 25 10v19c0 17-12 27-25 34-13-7-25-17-25-34V58c6-1 15-2 25-10Z" fill={soft} />
          <path d="M68 84c11-2 19-10 24-20 3 17-2 29-19 32m4-17-9-8" />
        </>}
        {stage.id === 'companionship' && <>
          <path d="M80 92C59 79 52 71 56 61c4-10 17-10 24 1 7-11 20-11 24-1 4 10-3 18-24 31Z" fill={soft} />
          <path d="M49 93c13 13 49 13 62 0M48 54c-7 7-9 15-6 23m70-23c7 7 9 15 6 23" />
        </>}
      </g>
      {!unlocked && <g transform="translate(65 60)" stroke={dark} strokeWidth="3" fill="#f5f1e7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="14" width="30" height="25" rx="6" />
        <path d="M7 14V9a8 8 0 0 1 16 0v5" fill="none" />
        <circle cx="15" cy="26" r="2" fill={dark} stroke="none" />
      </g>}
      <path d="M48 122h64" stroke={main} strokeWidth="1.5" />
      <text x="80" y="139" fill={dark} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="10" letterSpacing="1" textAnchor="middle">{stage.minAge}–{stage.maxAge} 月</text>
    </svg>
  )
}

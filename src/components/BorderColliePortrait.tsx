import { COAT_META } from '../game/dog-story'
import type { CoatKey } from '../game/dog-story'
import AvatarFrameArt from './game/AvatarFrameArt'
import type { AvatarFrameId } from '../game/dog-avatar-frames'

interface BorderColliePortraitProps {
  name: string
  coat?: CoatKey
  large?: boolean
  frameId?: AvatarFrameId
}

export default function BorderColliePortrait({ name, coat = 'black-white', large = false, frameId }: BorderColliePortraitProps) {
  const colors = COAT_META[coat]
  return (
    <span className={`border-collie-avatar ${large ? 'is-large' : ''}`}>
      <svg
      className={large ? 'border-collie-portrait is-large' : 'border-collie-portrait'}
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${COAT_META[coat].label}边牧${name}的手绘头像${frameId ? '，佩戴成就头像框' : ''}`}
    >
      <circle cx="60" cy="60" r="58" fill="#e8eddf" />
      <path d="M11 76c16-12 27-8 37 2 13-18 38-22 61-9v39H11z" fill="#d6dfc9" />
      <path d="M22 51 16 18c-1-5 4-8 8-5l25 21M98 51l6-33c1-5-4-8-8-5L71 34" fill={colors.dark} stroke={colors.dark} strokeWidth="5" strokeLinejoin="round" />
      <path d="m25 27 15 16-12 5zM95 27 80 43l12 5z" fill={colors.accent} />
      <path d="M24 52c0-22 16-32 36-32s36 10 36 32v20c0 24-16 38-36 38S24 96 24 72z" fill={colors.dark} />
      {coat === 'blue-merle' && <path d="M29 45c8-12 14-14 21-14l-5 19-13 13zM91 47c-7-11-12-14-20-16l5 20 13 12z" fill={colors.accent} opacity=".65" />}
      {coat === 'golden' && <path d="M25 48c5-13 13-20 23-23l-4 16-13 17zM95 48c-5-13-13-20-23-23l4 16 13 17z" fill={colors.accent} opacity=".45" />}
      <path d="M51 22c4-2 14-2 18 0l-3 19 9 21-4 35-11 11-11-11-4-35 9-21z" fill={colors.light} />
      <path d="M27 67c5 6 12 9 22 10l-1 23c-13-5-21-15-21-33zM93 67c-5 6-12 9-22 10l1 23c13-5 21-15 21-33z" fill={colors.light} />
      <ellipse cx="60" cy="82" rx="23" ry="20" fill={colors.light} />
      <path d="M50 77c3-4 17-4 20 0 1 5-4 10-10 10s-11-5-10-10z" fill="#2b302d" />
      <path d="M60 86v5m0 0c-5 0-8 3-9 5m9-5c5 0 8 3 9 5" fill="none" stroke="#52453e" strokeWidth="2" strokeLinecap="round" />
      <path d="M53 94c2 7 12 7 14 0-4 1-10 1-14 0z" fill="#d9928c" />
      <ellipse cx="40" cy="60" rx="5" ry="6" fill="#202521" />
      <ellipse cx="80" cy="60" rx="5" ry="6" fill="#202521" />
      <circle cx="42" cy="58" r="1.6" fill="#fff" />
      <circle cx="82" cy="58" r="1.6" fill="#fff" />
      <path d="M32 49c4-3 9-4 14-1M74 48c5-3 10-2 14 1" fill="none" stroke={colors.dark} strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="76" r="5" fill="#dca39a" opacity=".22" />
      <circle cx="86" cy="76" r="5" fill="#dca39a" opacity=".22" />
      <circle cx="60" cy="60" r="57" fill="none" stroke="#f9f6ed" strokeWidth="3" />
    </svg>
      {frameId && <AvatarFrameArt frameId={frameId} />}
    </span>
  )
}

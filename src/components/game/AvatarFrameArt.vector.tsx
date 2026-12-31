import { avatarFrameForId } from '../../game/dog-avatar-frames'
import type { AvatarFrameId } from '../../game/dog-avatar-frames'

interface AvatarFrameArtProps {
  frameId: AvatarFrameId
  className?: string
}

export default function AvatarFrameArt({ frameId, className = '' }: AvatarFrameArtProps) {
  const frame = avatarFrameForId(frameId)
  if (!frame) return null
  return (
    <svg className={`avatar-frame-art ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke={frame.color} strokeWidth="2.6" />
      <circle cx="60" cy="60" r="52.5" fill="none" stroke={frame.color} strokeWidth=".8" opacity=".42" />
      <path d="M17 36a55 55 0 0 1 14-17M103 36a55 55 0 0 0-14-17" fill="none" stroke={frame.color} strokeWidth="3.2" strokeLinecap="round" />
      <g transform="translate(60 5)">
        <circle r="9" fill="#fffaf0" stroke={frame.color} strokeWidth="1.8" />
        {frameId === 'puppy-graduate' && <g fill={frame.color}><ellipse cy="2" rx="3.4" ry="3" /><circle cx="-4" cy="-2" r="1.5" /><circle cy="-4" r="1.5" /><circle cx="4" cy="-2" r="1.5" /></g>}
        {frameId === 'first-year-explorer' && <path d="m0-5 4 5-4 5-4-5Z" fill={frame.color} />}
        {frameId === 'young-adult-graduate' && <path d="m0-5 1.7 3.5 3.8.5-2.8 2.7.7 3.8L0 3.2l-3.4 1.3.7-3.8-2.8-2.7 3.8-.5Z" fill={frame.color} />}
        {frameId === 'responsibility-graduate' && <path d="M0-5c2 1.3 4 1.6 5 1.8v3.4C5 2 2.8 4.1 0 5.5-2.8 4.1-5 2-5 .2v-3.4C-4-3.4-2-3.7 0-5Z" fill="none" stroke={frame.color} strokeWidth="1.6" strokeLinejoin="round" />}
        {frameId === 'companionship-graduate' && <path d="M0 4.5C-7 .5-5-4-2.5-4 0-4 0-2 0-2s1-2 2.5-2C5-4 7 .5 0 4.5Z" fill={frame.color} />}
      </g>
    </svg>
  )
}

export type CompanionPropId = 'cloth-doll' | 'fish'

interface CompanionPropSvgProps {
  kind: CompanionPropId
}

export function CompanionPropSvg({ kind }: CompanionPropSvgProps) {
  return (
    <svg viewBox="0 0 160 160" role="img" aria-label={kind === 'cloth-doll' ? '猫伙伴的布偶' : '放在碗边的小鱼干'}>
      <circle cx="80" cy="80" r="70" fill="#f4ead3" opacity=".42" />
      {kind === 'cloth-doll' ? (
        <g transform="translate(20 20) scale(1.5)">
          <path d="M25 27 20 9l18 12M55 27 60 9 42 21" fill="#b9a895" stroke="#9e8e7c" strokeWidth="3" strokeLinejoin="round" />
          <path d="M19 35q0-20 21-20t21 20v15q0 20-21 20T19 50Z" fill="#d8c8b4" stroke="#a99984" strokeWidth="3" />
          <path d="M24 61 12 73m44-12 12 12" stroke="#a99984" strokeWidth="7" strokeLinecap="round" />
          <circle cx="32" cy="37" r="3" fill="#655f56" /><circle cx="48" cy="37" r="3" fill="#655f56" />
          <path d="m36 46 4 3 4-3M40 49v7" fill="none" stroke="#8f766c" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 25q16 9 32 0" fill="none" stroke="#eee4d4" strokeWidth="3" strokeDasharray="3 4" />
        </g>
      ) : (
        <>
          <ellipse cx="80" cy="124" rx="55" ry="13" fill="#9eac96" opacity=".18" />
          <path d="M28 105q52 22 104 0l-9 25q-43 20-86 0Z" fill="#d8e0d5" stroke="#91a69b" strokeWidth="3" />
          <g transform="rotate(-9 80 77)">
            <path d="M41 69q31-25 72 1-33 30-72 1Z" fill="#c79558" stroke="#9c7044" strokeWidth="3" />
            <path d="m112 70 25-17-3 34Z" fill="#b9834d" stroke="#9c7044" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="56" cy="66" r="2.5" fill="#5d5143" />
            <path d="m70 57 8 25m9-23 8 24" stroke="#e0b779" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g transform="translate(9 22) rotate(8 80 77) scale(.82)">
            <path d="M41 69q31-25 72 1-33 30-72 1Z" fill="#d0a164" stroke="#9c7044" strokeWidth="3" />
            <path d="m112 70 25-17-3 34Z" fill="#ba8951" stroke="#9c7044" strokeWidth="3" strokeLinejoin="round" />
            <path d="m70 57 8 25m9-23 8 24" stroke="#e5bd7d" strokeWidth="3" strokeLinecap="round" />
          </g>
        </>
      )}
    </svg>
  )
}

export default function CompanionPropArt({ kind }: CompanionPropSvgProps) {
  return <span className={`companion-prop-art ${kind}`}><CompanionPropSvg kind={kind} /></span>
}

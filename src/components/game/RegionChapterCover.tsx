import { HOME_META } from '../../game/dog-story'
import type { HomeKey } from '../../game/dog-story'
import type { RegionCoverKind } from '../../game/story-visuals'

function EventProp({ kind }: { kind: RegionCoverKind }) {
  if (kind === 'vaccine') return <g transform="translate(455 98)" fill="none" stroke="#a45242" strokeWidth="6" strokeLinecap="round"><circle cx="0" cy="0" r="34" fill="#f4ead3" /><path d="M0-17v34M-17 0h34" /></g>
  if (kind === 'slipper') return <path d="M420 128q30-39 60-13l26 26q11 15-8 24h-69q-21-2-9-37Z" fill="#b99872" stroke="#826d51" strokeWidth="4" />
  if (kind === 'disc') return <g><circle cx="455" cy="120" r="40" fill="#d4b06d" stroke="#8d744c" strokeWidth="4" /><path d="M427 100q30 18 56 0M428 139q28-17 54 0" fill="none" stroke="#f3e2b7" strokeWidth="4" /></g>
  if (kind === 'birthday') return <g><path d="M415 112h80v48h-80z" fill="#e7c7a5" /><path d="M405 100h100v20H405z" fill="#f4ead3" /><path d="M455 72v25" stroke="#a45242" strokeWidth="5" /><circle cx="455" cy="68" r="7" fill="#d7a956" /><path d="M432 132h46" stroke="#a45242" strokeWidth="4" /></g>
  if (kind === 'duty') return <g><circle cx="455" cy="116" r="41" fill="#d4b676" stroke="#9f814a" strokeWidth="4" /><path d="m437 116 12 12 24-28" fill="none" stroke="#566f56" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
  return <g><circle cx="455" cy="109" r="34" fill="#f4ddb0" /><path d="M455 55V39m0 140v-16m-54-54h-16m140 0h-16m-95-38-11-11m95 95-11-11m0-73 11-11m-95 95 11 11" stroke="#c8a568" strokeWidth="4" strokeLinecap="round" /></g>
}

export default function RegionChapterCover({ home, kind }: { home: HomeKey; kind: RegionCoverKind }) {
  return (
    <div className={`region-chapter-cover ${home} ${kind}`}>
      <svg viewBox="0 0 600 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${HOME_META[home].short}章节封面`}>
        {home === 'city' && (
          <>
            <rect width="600" height="190" fill="#d7e0d8" />
            <path d="M0 38h95v152H0zM78 0h96v190H78zM480 24h120v166H480z" fill="#a8b8aa" />
            <path d="M20 60h20v26H20zM51 60h20v26H51zM102 28h20v26h-20zM134 28h20v26h-20zM509 52h22v26h-22zM548 52h22v26h-22z" fill="#ece5cf" opacity=".8" />
            <path d="M0 156q175-37 310-4t290-1v39H0Z" fill="#94a88e" />
            <path d="M242 0v190M258 0v190" stroke="#f4ead3" strokeWidth="3" strokeDasharray="8 8" opacity=".55" />
            <path d="M340 24 318 74m52-40-24 51m53-36-18 35" stroke="#f4f6ec" strokeWidth="3" strokeLinecap="round" opacity=".55" />
          </>
        )}
        {home === 'country' && (
          <>
            <rect width="600" height="190" fill="#e9dcbc" />
            <path d="M0 128q150-48 298-9t302-6v77H0Z" fill="#b3b77f" />
            <path d="M0 162q160-35 310-8t290-3v39H0Z" fill="#8f9f70" />
            <path d="M46 91h87v62H46z" fill="#e8ddc3" /><path d="m34 94 55-42 58 42z" fill="#9d6850" />
            <path d="M18 12v178M582 12v178" stroke="#f5ecd4" strokeWidth="3" strokeDasharray="4 6" />
            <g stroke="#6f805b" strokeWidth="3" strokeLinecap="round"><path d="M510 153v-57m0 24-14-14m14 25 15-15M545 163v-60m0 24-13-13m13 25 14-14" /></g>
            <path d="M160 147q94-31 189-9" fill="none" stroke="#e5d3a4" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {home === 'grassland' && (
          <>
            <rect width="600" height="190" fill="#cfddd7" />
            <path d="m-30 143 127-97 85 67 77-78 117 108 89-61 135 71v37H-30Z" fill="#9db3a6" />
            <path d="M0 150q149-35 298-4t302-7v51H0Z" fill="#829a77" />
            <path d="M0 174q167-34 318-9t282-4v29H0Z" fill="#6f8764" />
            <path d="M284 190q-3-46 54-88 35-25 34-52 36 52-9 95-24 22-27 45Z" fill="#ddd2ae" opacity=".8" />
            <g fill="#f4f0df" opacity=".85"><ellipse cx="78" cy="137" rx="16" ry="10" /><circle cx="91" cy="133" r="6" /><ellipse cx="124" cy="151" rx="15" ry="9" /><circle cx="135" cy="147" r="5" /><ellipse cx="524" cy="126" rx="14" ry="9" /><circle cx="535" cy="122" r="5" /></g>
            <path d="M310 33h96m-74 24h112m-82 24h72" fill="none" stroke="#f0f2e8" strokeWidth="4" strokeLinecap="round" opacity=".65" />
          </>
        )}
        <EventProp kind={kind} />
        <rect x="18" y="17" width="126" height="28" fill="#f8f4e9" opacity=".88" />
        <text x="30" y="36" fill="#425344" fontSize="13" letterSpacing="1">{HOME_META[home].short} · 成长一章</text>
      </svg>
    </div>
  )
}

import type { CSSProperties } from 'react'
import type { HouseholdCompanion } from '../../game/dog-companions'

export function CompanionPortrait({ companion }: { companion: HouseholdCompanion }) {
  const isCat = companion.species === 'cat'
  const isBeagle = companion.breed === '比格'
  const isBorderCollie = companion.breed === '边境牧羊犬'
  const isRagdoll = companion.breed === '布偶'
  const isSilver = companion.breed === '银渐层'
  const base = isCat ? (isRagdoll ? '#c7b8aa' : isSilver ? '#a8b0b0' : '#f6f0df') : isBeagle ? '#a8764f' : isBorderCollie ? '#4b514d' : '#bd8c55'
  const pale = isCat ? '#f8f3e8' : isBorderCollie ? '#faf7ed' : '#f1dfc2'
  const eye = isCat ? (isRagdoll ? '#7293a0' : isSilver ? '#71836a' : '#b08a46') : '#2c312d'
  const background = isCat ? '#e5ded3' : '#dce4d6'

  return (
    <svg viewBox="0 0 160 160" role="img" aria-label={`${companion.breed}${companion.name}的插画`}>
      <circle cx="80" cy="78" r="68" fill={background} />
      <path d="M23 136q54-34 114 0" fill="#c7d2bb" opacity=".65" />
      <ellipse cx="80" cy="122" rx="38" ry="29" fill={base} />
      <path d="M61 102q19 18 38 0l8 39H53Z" fill={pale} />
      {isCat ? (
        <>
          <path d="m43 61 5-38 28 25M117 61l-5-38-28 25" fill={base} stroke={base} strokeWidth="5" strokeLinejoin="round" />
          <path d="m49 43 13 12-12 5ZM111 43l-13 12 12 5Z" fill="#d8a9a1" opacity=".7" />
        </>
      ) : isBeagle ? (
        <>
          <path d="M46 52Q20 50 27 93q7 32 29 13ZM114 52q26-2 19 41-7 32-29 13Z" fill="#72503d" />
        </>
      ) : (
        <>
          <path d="m43 62-8-40q-1-8 7-3l34 28M117 62l8-40q1-8-7-3L84 47" fill={base} stroke={base} strokeWidth="5" strokeLinejoin="round" />
        </>
      )}
      <path d="M39 70q0-38 41-38t41 38v22q0 37-41 37T39 92Z" fill={base} />
      {isBorderCollie && <path d="M72 34h16l-4 29 8 22-12 24-12-24 8-22Z" fill={pale} />}
      {isCat && isRagdoll && <path d="M45 64q11-29 35-29t35 29l-12 8-23-23-23 23Z" fill="#91877f" opacity=".7" />}
      {isCat && isSilver && <path d="M56 46h48l-7 12H63Z" fill="#899494" opacity=".55" />}
      <ellipse cx="80" cy="91" rx="28" ry="23" fill={pale} />
      <ellipse cx="61" cy="74" rx="4.5" ry="5.5" fill={eye} />
      <ellipse cx="99" cy="74" rx="4.5" ry="5.5" fill={eye} />
      <circle cx="62.5" cy="72.5" r="1.4" fill="#fff" />
      <circle cx="100.5" cy="72.5" r="1.4" fill="#fff" />
      <path d="M74 88q6-5 12 0 1 6-6 7-7-1-6-7Z" fill={isCat ? '#a67870' : '#2d332f'} />
      <path d="M80 95v4m0 0q-6 0-8 4m8-4q6 0 8 4" fill="none" stroke="#6f5c52" strokeWidth="1.8" strokeLinecap="round" />
      {isCat && <g stroke="#8e8070" strokeWidth="1.5" strokeLinecap="round" opacity=".65"><path d="M51 91 24 86m28 12-25 4M109 91l27-5m-28 12 25 4" /></g>}
      <ellipse cx="61" cy="137" rx="17" ry="8" fill={pale} />
      <ellipse cx="99" cy="137" rx="17" ry="8" fill={pale} />
    </svg>
  )
}

export default function OpeningCompanions({ companions }: { companions: HouseholdCompanion[] }) {
  return (
    <div className={`opening-family-illustration count-${companions.length}`}>
      <span className="opening-window" aria-hidden="true" />
      <span className="opening-plant" aria-hidden="true" />
      <div className="opening-family-figures">
        {companions.map((companion, index) => (
          <figure key={companion.id} style={{ '--companion-order': index } as CSSProperties}>
            <CompanionPortrait companion={companion} />
            <figcaption><strong>{companion.name}</strong><span>{companion.breed}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

import { COAT_META, PERSONALITY_META } from '../../game/dog-story'
import type { CoatKey, PersonalityKey } from '../../game/dog-story'
import { PERSONALITY_ACCENTS } from '../../game/dog-ending'

const PERSONALITY_BACKGROUNDS: Record<PersonalityKey, string> = {
  careful: '#dce5e4',
  foodie: '#eee1c5',
  smart: '#dce6da',
  playful: '#edddca',
  attached: '#edd9d3',
  social: '#d9e6dc',
  brave: '#dfe4d2',
  happy: '#f0e5bf',
}

function PersonalityProp({ personality, accent }: { personality?: PersonalityKey; accent: string }) {
  if (personality === 'smart') {
    return (
      <g fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="445" cy="254" r="28" />
        <path d="m466 276 50 53m-18-19 14-14m-2 27 13-13" />
        <path d="M423 103v28m-14-14h28M483 139v19m-10-9h20" strokeWidth="4" />
      </g>
    )
  }
  if (personality === 'careful') {
    return (
      <g fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="442" cy="256" r="49" fill="rgba(255,253,247,.22)" />
        <path d="m477 292 46 52" />
        <path d="M443 276q-30-20-5-45 29 8 5 45Zm0 0 1-34" strokeWidth="4" />
        <path d="M121 102q25-18 49 0M124 116q19-11 37 0" strokeWidth="4" opacity=".55" />
      </g>
    )
  }
  if (personality === 'foodie') {
    return (
      <g stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M398 277h105-12 59q-12 43-91 43t-49-43Z" fill="#f7efd9" />
        <path d="M393 334h116" fill="none" />
        <path d="M428 250q-15-16 0-27 12-7 20 4 10-10 21-1 10 15-8 26Z" fill={accent} />
        <path d="M467 226q-8-13 3-20 10-4 15 5 9-6 15 2 4 12-10 18Z" fill={accent} opacity=".7" />
      </g>
    )
  }
  if (personality === 'playful') {
    return (
      <g fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round">
        <circle cx="449" cy="280" r="57" fill="#f4e5cf" />
        <path d="M405 242q49 23 88 0M405 318q49-23 88 0M449 223q-28 56 0 114" />
        <path d="M404 196q22-17 43-17M390 216l24-7M496 203l18-15" strokeWidth="4" />
      </g>
    )
  }
  if (personality === 'attached') {
    return (
      <g fill={accent}>
        <path d="M449 321q-79-48-61-91 12-27 41-13 16 8 20 24 7-17 24-22 29-8 38 20 12 35-62 82Z" opacity=".88" />
        <path d="M487 166q-35-23-25-44 7-12 20-5 7 4 9 12 4-8 12-10 14-3 18 10 5 16-34 37Z" opacity=".5" />
        <path d="M399 147q-25-17-17-31 5-9 14-4 5 3 7 8 2-6 8-7 10-2 13 7 3 12-25 27Z" opacity=".35" />
      </g>
    )
  }
  if (personality === 'social') {
    return (
      <g fill={accent}>
        <g transform="translate(423 261) rotate(-12)">
          <ellipse cx="0" cy="18" rx="25" ry="22" /><circle cx="-28" cy="-10" r="10" /><circle cx="-9" cy="-27" r="10" /><circle cx="13" cy="-27" r="10" /><circle cx="31" cy="-8" r="10" />
        </g>
        <g transform="translate(494 302) rotate(14) scale(.72)" opacity=".48">
          <ellipse cx="0" cy="18" rx="25" ry="22" /><circle cx="-28" cy="-10" r="10" /><circle cx="-9" cy="-27" r="10" /><circle cx="13" cy="-27" r="10" /><circle cx="31" cy="-8" r="10" />
        </g>
        <path d="M413 128q37-29 75 0" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity=".55" />
      </g>
    )
  }
  if (personality === 'brave') {
    return (
      <g stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m378 337 75-104 78 104Z" fill="rgba(255,253,247,.25)" />
        <path d="m415 337 42-57 40 57Z" fill="rgba(255,253,247,.38)" />
        <path d="M455 231V111" fill="none" />
        <path d="m459 116 64 20-64 25Z" fill={accent} />
        <path d="M106 148h54M126 128v42" fill="none" strokeWidth="4" opacity=".45" />
      </g>
    )
  }
  if (personality === 'happy') {
    return (
      <g stroke={accent} strokeWidth="5" strokeLinecap="round">
        <circle cx="459" cy="112" r="37" fill="#f6d88a" />
        <path d="M459 54V36m0 152v-18m58-58h19m-152 0h18m111-41 14-14m-108 108 14-14m81 0 14 14M399 71l14 14" fill="none" />
        <path d="M442 334v-66m43 66v-52" fill="none" />
        <g fill="#f7efcf">
          <circle cx="442" cy="254" r="15" /><circle cx="427" cy="267" r="15" /><circle cx="457" cy="267" r="15" /><circle cx="485" cy="272" r="14" /><circle cx="472" cy="284" r="14" /><circle cx="498" cy="284" r="14" />
        </g>
        <circle cx="442" cy="265" r="10" fill={accent} /><circle cx="485" cy="281" r="9" fill={accent} />
      </g>
    )
  }
  return (
    <g fill={accent} transform="translate(453 266)">
      <ellipse cx="0" cy="23" rx="34" ry="30" /><circle cx="-35" cy="-14" r="13" /><circle cx="-12" cy="-36" r="13" /><circle cx="15" cy="-36" r="13" /><circle cx="38" cy="-12" r="13" />
    </g>
  )
}

interface KeepsakePersonalityArtProps {
  name: string
  coat: CoatKey
  personality?: PersonalityKey
}

export default function KeepsakePersonalityArt({ name, coat, personality }: KeepsakePersonalityArtProps) {
  const colors = COAT_META[coat]
  const accent = personality ? PERSONALITY_ACCENTS[personality] : '#687b63'
  const background = personality ? PERSONALITY_BACKGROUNDS[personality] : '#e1e6d9'
  const closedEyes = personality === 'happy' || personality === 'attached'
  const tongue = personality !== 'careful' && personality !== 'brave'
  const tilt = personality === 'smart' ? -9 : personality === 'playful' ? 7 : personality === 'careful' ? 1 : -3
  const label = personality ? PERSONALITY_META[personality].title : '成长称号'

  return (
    <div className="keepsake-illustration personality-illustration">
      <svg className="personality-artwork" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${name}的${label}性格插画`}>
        <rect width="600" height="420" fill={background} />
        <path d="M74 420V220C74 91 175 26 300 26s226 65 226 194v200Z" fill={accent} opacity=".12" />
        <path d="M96 420V225C96 112 184 50 300 50s204 62 204 175v195" fill="none" stroke={accent} strokeWidth="2" opacity=".2" />
        <circle cx="300" cy="202" r="151" fill="#fff9eb" opacity=".22" />
        <PersonalityProp personality={personality} accent={accent} />
        <ellipse cx="300" cy="391" rx="118" ry="16" fill={accent} opacity=".08" />
        <g transform={`translate(108 48) rotate(${tilt} 180 150)`}>
          <path d="M116 230q8-63 65-63t70 63l13 126q-3 30-37 30h-91q-36 0-35-31Z" fill={colors.dark} />
          <path d="M121 238q8 70 23 103l-11 26q-35-5-35-32l13-104Z" fill="#1f2925" opacity=".12" />
          <path d="M145 218q35 25 70 0l16 105-22 54h-60l-21-54Z" fill={colors.light} />
          <path d="M155 248q13 8 25 4m-19 20q14 8 27 3m-16 21q12 6 23 2" fill="none" stroke={colors.dark} strokeWidth="3" strokeLinecap="round" opacity=".1" />
          <path d="m113 121-31-81q-5-17 11-9l60 43ZM209 72l59-40q17-9 11 10l-23 88Z" fill={colors.dark} stroke={colors.dark} strokeWidth="5" strokeLinejoin="round" />
          <path d="m103 55 31 31-25 13ZM256 57l-29 31 24 12Z" fill={colors.accent} opacity=".8" />
          <path d="m108 63 17 20-14 4ZM250 64l-17 19 14 5Z" fill={colors.light} opacity=".22" />
          <path d="M102 124C99 77 132 54 179 54c49 0 82 25 79 76l-6 49c-6 42-34 63-72 63-40 0-68-23-74-64Z" fill={colors.dark} />
          {coat === 'blue-merle' && <>
            <path d="M111 102q17-34 48-38l-12 41-31 30ZM243 91q-18-25-39-27l9 40 29 25Z" fill={colors.accent} opacity=".65" />
            <path d="m121 151 18-13 12 8-7 19-18 4Zm102-45 13-9 9 7-3 15-15 2ZM132 251l13-8 11 9-5 18-14-2Z" fill={colors.accent} opacity=".42" />
            <g fill={colors.light} opacity=".2"><circle cx="137" cy="95" r="4" /><circle cx="224" cy="126" r="5" /><circle cx="133" cy="277" r="4" /></g>
          </>}
          {coat === 'golden' && <path d="M110 105q16-33 42-39l-9 35-30 34ZM245 101q-15-29-37-35l7 36 28 28Z" fill={colors.accent} opacity=".5" />}
          {coat === 'red-white' && <path d="M113 114q12-27 34-34l-7 23-25 24ZM242 105q-11-22-29-28l5 25 22 18Z" fill={colors.accent} opacity=".28" />}
          <path d="M165 59q15-7 30 0l-5 46q12 29 7 57l-18 24-20-24q-6-29 8-58Z" fill={colors.light} />
          <path d="M169 76q5 9 3 19m13-14q4 8 2 16m-29 28q8 3 12 0m22-1q7 2 12-1" fill="none" stroke={colors.dark} strokeWidth="2.4" strokeLinecap="round" opacity=".12" />
          <path d="M109 157q16 17 43 18l-3 48q-33-10-39-45ZM250 155q-16 18-43 19l3 48q32-10 38-45Z" fill={colors.light} />
          {personality && <>
            <path d="M139 220q41 17 82 0l2 12q-43 19-86 0l2-12Z" fill={accent} opacity=".84" />
            <circle cx="180" cy="238" r="8" fill="#fff9eb" stroke={accent} strokeWidth="2" />
            <path d="m180 233 1.7 3.4 3.8.6-2.7 2.6.6 3.8-3.4-1.8-3.4 1.8.6-3.8-2.7-2.6 3.8-.6Z" fill={accent} />
          </>}
          <ellipse cx="180" cy="183" rx="38" ry="31" fill={colors.light} />
          <path d="M151 187q11 18 29 19t29-19q-4 26-29 27t-29-27Z" fill={colors.dark} opacity=".055" />
          {closedEyes ? (
            <g fill="none" stroke="#202521" strokeWidth="5" strokeLinecap="round"><path d="M134 140q9 10 19 0M207 140q9 10 19 0" /></g>
          ) : (
            <>
              <ellipse cx="143" cy="139" rx="6" ry="7.5" fill="#202521" />
              <ellipse cx="143" cy="141" rx="2.8" ry="3.4" fill="#79634b" opacity=".72" />
              <circle cx="145" cy="136" r="2" fill="#fff" />
              <circle cx="141" cy="143" r=".9" fill="#fff" opacity=".55" />
              {personality === 'playful' ? <path d="M207 140q9 9 19 0" fill="none" stroke="#202521" strokeWidth="5" strokeLinecap="round" /> : <>
                <ellipse cx="216" cy="139" rx="6" ry="7.5" fill="#202521" />
                <ellipse cx="216" cy="141" rx="2.8" ry="3.4" fill="#79634b" opacity=".72" />
                <circle cx="218" cy="136" r="2" fill="#fff" />
                <circle cx="214" cy="143" r=".9" fill="#fff" opacity=".55" />
              </>}
            </>
          )}
          <path d={personality === 'brave' ? 'M131 125q10-9 21-4M205 120q11-4 21 5' : 'M131 125q10-7 21-2M205 122q11-5 21 3'} fill="none" stroke={colors.dark} strokeWidth="4" strokeLinecap="round" />
          <path d="M165 174q15-9 30 0 2 12-15 16-17-4-15-16Z" fill="#29302c" />
          <path d="M171 175q7-3 13-1" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".28" />
          <path d="M180 189v7m0 0q-10 0-15 8m15-8q10 0 15 8" fill="none" stroke="#594a42" strokeWidth="2.6" strokeLinecap="round" />
          {tongue && <path d="M169 204q11 15 23 0-2 20-12 20t-11-20Z" fill="#d9928c" />}
          <circle cx="128" cy="177" r="7" fill="#dca39a" opacity=".22" />
          <circle cx="232" cy="177" r="7" fill="#dca39a" opacity=".22" />
        </g>
      </svg>
      <span className="keepsake-photo-tape" aria-hidden="true" />
    </div>
  )
}

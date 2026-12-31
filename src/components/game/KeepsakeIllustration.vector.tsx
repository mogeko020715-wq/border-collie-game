import DogFigure from './DogFigure.vector'
import { HOME_META } from '../../game/dog-story'
import type { CoatKey, HomeKey } from '../../game/dog-story'

interface KeepsakeIllustrationProps {
  name: string
  home: HomeKey
  coat: CoatKey
  stage?: 'puppy' | 'young' | 'adult'
}

export function HomeLandscape({ home }: { home: HomeKey }) {
  if (home === 'country') {
    return (
      <>
        <rect width="600" height="420" fill="#e8d9b8" />
        <circle cx="458" cy="88" r="53" fill="#f7e9bf" />
        <path d="M0 219Q115 164 236 211T600 188V420H0Z" fill="#b9b982" />
        <path d="M0 269Q151 213 302 254T600 226V420H0Z" fill="#9fa878" />
        <path d="M0 329Q158 266 326 310T600 283V420H0Z" fill="#7f936d" />
        <path d="M55 195h93v69H55z" fill="#e8ddc3" />
        <path d="m42 198 60-48 61 48z" fill="#9d6850" />
        <rect x="91" y="222" width="25" height="42" fill="#80654d" />
        <rect x="126" y="211" width="14" height="17" fill="#b7c7b1" />
        <g fill="none" stroke="#e6d6a5" strokeWidth="4" strokeLinecap="round" opacity=".75">
          <path d="M24 338q123-45 248-13t284-5" />
          <path d="M-9 374q123-45 248-13t284-5" />
          <path d="M345 284q72-28 157-17" />
        </g>
        <g stroke="#667c5c" strokeWidth="3" strokeLinecap="round">
          <path d="M476 284v-44m0 22-13-12m13 23 15-14M514 302v-48m0 22-14-13m14 25 15-15" />
        </g>
      </>
    )
  }
  if (home === 'grassland') {
    return (
      <>
        <rect width="600" height="420" fill="#ceddd7" />
        <circle cx="104" cy="82" r="46" fill="#f4e4b8" />
        <path d="m-30 256 132-135 87 86 78-111 151 160 87-91 125 102v153H-30Z" fill="#9fb5aa" />
        <path d="m-30 288 153-105 95 76 103-86 114 92 76-51 119 76v130H-30Z" fill="#7f9b88" />
        <path d="M0 292q147-53 299-4t301-8v140H0Z" fill="#92a578" />
        <path d="M0 346q141-48 287-14t313-8v96H0Z" fill="#778e68" />
        <path d="M273 420q-3-70 68-122 44-35 37-75 52 79-17 137-34 29-34 60Z" fill="#d7ceaa" opacity=".82" />
        <g fill="none" stroke="#f3f0df" strokeWidth="5" strokeLinecap="round" opacity=".7">
          <path d="M350 83h78m-54 25h105M51 143h63" />
        </g>
        <g fill="#596f5b">
          <path d="m72 287 9-23 9 23zM99 293l11-29 11 29zM493 275l9-24 9 24z" />
        </g>
      </>
    )
  }
  return (
    <>
      <rect width="600" height="420" fill="#cbd8d1" />
      <circle cx="455" cy="81" r="54" fill="#f2ddb0" />
      <path d="M0 177h89v146H0zM74 124h102v199H74zM161 202h83v121h-83zM420 148h82v175h-82zM489 99h111v224H489z" fill="#9caea2" />
      <g fill="#e8e2c9" opacity=".75">
        <path d="M96 151h17v22H96zM128 151h17v22h-17zM96 190h17v22H96zM128 190h17v22h-17zM514 127h18v22h-18zM551 127h18v22h-18zM514 166h18v22h-18zM551 166h18v22h-18zM443 177h15v20h-15zM443 213h15v20h-15z" />
      </g>
      <path d="M0 295q137-40 292-9t308-4v138H0Z" fill="#a7b99d" />
      <path d="M0 348q154-45 301-16t299-6v94H0Z" fill="#82997b" />
      <path d="M231 420q22-93 101-137 62-35 81-86 5 85-53 133-38 31-48 90Z" fill="#d9d2b8" opacity=".9" />
      <g fill="#6e876b">
        <circle cx="75" cy="269" r="55" /><circle cx="39" cy="289" r="37" /><circle cx="520" cy="271" r="58" /><circle cx="566" cy="294" r="37" />
      </g>
      <g stroke="#5f745b" strokeWidth="8" strokeLinecap="round">
        <path d="M75 289v65M524 294v60" />
      </g>
    </>
  )
}

export default function KeepsakeIllustration({ name, home, coat, stage = 'adult' }: KeepsakeIllustrationProps) {
  return (
    <div className={`keepsake-illustration ${home}`}>
      <svg className="keepsake-landscape" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <HomeLandscape home={home} />
      </svg>
      <span className="keepsake-location">{HOME_META[home].label}</span>
      <DogFigure name={name} coat={coat} stage={stage} contextLabel="成长纪念插画" />
      <span className="keepsake-photo-tape" aria-hidden="true" />
    </div>
  )
}

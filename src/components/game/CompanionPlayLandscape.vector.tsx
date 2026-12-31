import type { HomeKey } from '../../game/dog-story'

export default function CompanionPlayLandscape({ home }: { home: HomeKey }) {
  if (home === 'country') {
    return (
      <>
        <rect width="600" height="300" fill="#e8d9b8" />
        <circle cx="482" cy="51" r="33" fill="#f7e7bb" />
        <path d="M0 155q133-50 275-10t325-7v162H0Z" fill="#aeb77e" />
        <path d="M0 212q157-47 311-10t289-5v103H0Z" fill="#8e9f70" />
        <path d="M37 91h96v92H37z" fill="#e8ddc3" />
        <path d="m23 95 62-49 63 49z" fill="#9d6850" />
        <path d="M65 133h25v50H65z" fill="#80654d" />
        <path d="M177 138h223v13H177zM189 102h10v82h-10zM231 102h10v82h-10zM273 102h10v82h-10zM315 102h10v82h-10zM357 102h10v82h-10z" fill="#b69c72" />
        <path d="M332 300q-8-58 57-105 45-32 45-65 49 65-10 117-27 23-34 53Z" fill="#d8caa4" opacity=".85" />
        <g stroke="#6f805b" strokeWidth="3" strokeLinecap="round"><path d="M491 185v-53m0 22-13-12m13 23 14-14M529 202v-55m0 23-13-12m13 24 14-14" /></g>
      </>
    )
  }
  if (home === 'grassland') {
    return (
      <>
        <rect width="600" height="300" fill="#ceddd7" />
        <path d="m-30 173 129-113 86 74 80-88 128 133 90-73 147 110v84H-30Z" fill="#9fb5aa" />
        <path d="M0 177q147-45 298-5t302-8v136H0Z" fill="#92a578" />
        <path d="M0 224q145-38 293-11t307-7v94H0Z" fill="#778e68" />
        <path d="M280 300q-5-62 57-110 42-34 37-70 52 72-12 124-29 26-32 56Z" fill="#d7ceaa" opacity=".8" />
        <path d="M351 43h93m-68 24h103m-81 24h70" fill="none" stroke="#f3f0df" strokeWidth="4" strokeLinecap="round" opacity=".65" />
        <g fill="#f4f0df" opacity=".88"><ellipse cx="76" cy="208" rx="18" ry="11" /><circle cx="90" cy="202" r="6" /><ellipse cx="126" cy="225" rx="16" ry="10" /><circle cx="138" cy="220" r="5" /><ellipse cx="507" cy="184" rx="15" ry="9" /><circle cx="519" cy="180" r="5" /></g>
        <path d="M492 211V91" stroke="#60775f" strokeWidth="5" /><path d="m495 95 55 17-55 21Z" fill="#a26748" />
      </>
    )
  }
  return (
    <>
      <rect width="600" height="300" fill="#e5dfd2" />
      <path d="M0 213h600v87H0z" fill="#c7bda7" />
      <path d="M44 35h174v143H44z" fill="#f4efdf" stroke="#b7b9a4" strokeWidth="5" />
      <path d="M131 35v143M44 105h174" stroke="#b7b9a4" strokeWidth="4" />
      <path d="M61 143h45v35H61zM83 97h33v35H83zM140 63h44v35h-44zM166 112h32v31h-32z" fill="#a7b6a7" />
      <path d="M0 201h184v63H0z" fill="#a4b09b" />
      <path d="M0 181h180v35H0z" fill="#b8c2ad" />
      <path d="M31 264v27m126-27v27" stroke="#7c8775" strokeWidth="8" />
      <path d="M238 201h290v77H238z" fill="#d8c7a7" />
      <path d="M260 214h246v51H260z" fill="#e6d6b7" />
      <path d="M272 226h222M272 240h222M272 254h222" stroke="#c2aa85" strokeWidth="3" opacity=".65" />
      <path d="M529 198h44v69h-44z" fill="#b0936c" /><path d="M521 187h60v16h-60z" fill="#927959" />
      <path d="M548 151q-18 16-9 36h18q9-20-9-36Z" fill="#91a17c" />
      <path d="M55 226q75-20 143 0" fill="none" stroke="#f0e5cc" strokeWidth="4" opacity=".6" />
    </>
  )
}

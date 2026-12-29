import { IS_DEMO } from '../../game/edition'

interface KeepsakeArtProps {
  id: string
  animated?: boolean
  className?: string
}

function motionFor(id: string) {
  if (id === '一颗小小的乳牙') return 'shine'
  if (id.includes('绒毛') || id.includes('羊毛')) return 'float'
  if (id.includes('小黄鸭') || id === '和前辈共享的塑料骨头') return 'bob'
  if (id === '第一只漏食球') return 'roll'
  if (id === '好朋狗送的树枝') return 'sway'
  if (id === '一根大鹅的羽毛') return 'flutter'
  if (id === '牧场学徒牌') return 'stamp'
  return 'develop'
}

function Tooth() {
  return (
    <>
      <path d="M58 60q-9-35 14-43 17-6 24 9 9-15 25-7 22 12 8 45L97 99q-7 14-17 1l-7-14-8 14q-11 12-17-2Z" fill="#fffaf0" stroke="#c8bda6" strokeWidth="4" />
      <path d="M67 62q14 10 33 0" fill="none" stroke="#e7dcc5" strokeWidth="3" strokeLinecap="round" />
      <g className="keepsake-sparkle" fill="none" stroke="#c49a4c" strokeWidth="4" strokeLinecap="round"><path d="M116 28v18m-9-9h18M39 76v13m-7-6h14" /></g>
    </>
  )
}

function Fur({ wool }: { wool: boolean }) {
  if (wool) {
    return (
      <>
        <path d="M42 96Q27 82 42 67 38 49 57 44 70 27 88 38q20-7 31 10 20 8 13 27 13 19-1 33-7 20-27 19-17 10-31 1-20 4-26-12-13-2-6-20Z" fill="#f8f3e7" stroke="#d8cbb5" strokeWidth="2.5" />
        <path d="M52 70q-4-13 8-16 11 0 10 10-1 8-9 7M82 53q10-8 18 0 5 10-4 14-10 2-12-6M95 84q13-8 20 2 4 11-6 15-11 1-13-8M58 96q9-9 18-2 5 10-4 14" fill="none" stroke="#d0c2a9" strokeWidth="3" strokeLinecap="round" />
        <path d="M47 83q14 7 25 0M73 78q11 8 22 1M77 112q13 4 24-3" fill="none" stroke="#e0d3bd" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M93 109q10-7 18 1-8 11-18-1Z" fill="#c8b28a" />
        <path d="m101 112 9 17m-18-15-5 17" fill="none" stroke="#bca27a" strokeWidth="3" strokeLinecap="round" />
      </>
    )
  }
  return (
    <>
      <path d="M48 67h64l10 70H38Z" fill="#e8d9b9" opacity=".6" />
      <path d="M48 67h64M54 55h52" fill="none" stroke="#a98b5c" strokeWidth="4" strokeLinecap="round" />
      <path d="m57 55 23-13 23 13" fill="none" stroke="#a98b5c" strokeWidth="4" strokeLinecap="round" />
      <g fill="#fffaf0" stroke="#d5cbb8" strokeWidth="2">
        <circle cx="58" cy="76" r="18" /><circle cx="78" cy="67" r="23" /><circle cx="101" cy="79" r="19" /><circle cx="78" cy="91" r="25" /><circle cx="53" cy="99" r="14" /><circle cx="105" cy="102" r="13" />
      </g>
      <g fill="none" stroke="#d5cbb8" strokeWidth="2.5" strokeLinecap="round">
        <path d="M48 44q-9-11 0-19M76 33q-6-12 4-19M105 45q10-11 2-20" />
      </g>
      <path d="M56 118q22 9 46 0" fill="none" stroke="#c0a979" strokeWidth="3" strokeLinecap="round" opacity=".65" />
    </>
  )
}

function Duck() {
  return (
    <>
      <ellipse cx="77" cy="126" rx="49" ry="8" fill="#9eac96" opacity=".2" />
      <path d="M35 91q5-25 31-23 12 1 21 12 1-31 24-35 23-3 27 17 2 12-9 20 16 11 13 28-4 23-39 24H65q-35 0-30-43Z" fill="#edc854" stroke="#c49b42" strokeWidth="3" strokeLinejoin="round" />
      <path d="m122 62 26 8-23 12q-8-7-3-20Z" fill="#d88b45" />
      <circle cx="116" cy="55" r="3.5" fill="#3d413a" />
      <path d="M52 99q18-15 36 2-17 19-36-2Z" fill="#f5d974" stroke="#c49b42" strokeWidth="2" />
      <path d="M27 139q25-8 48 0t48 0" fill="none" stroke="#8ea9a0" strokeWidth="3" strokeLinecap="round" opacity=".65" />
    </>
  )
}

function PlasticBone() {
  return (
    <>
      <ellipse cx="80" cy="124" rx="52" ry="8" fill="#82999a" opacity=".18" />
      <path d="M39 56q-15-18 2-29 13-8 25 3h28q12-11 25-3 17 11 2 29 15 18-2 29-13 8-25-3H66q-12 11-25 3-17-11-2-29Z" fill="#789eaa" stroke="#4f7580" strokeWidth="4" strokeLinejoin="round" />
      <path d="M56 45h48M54 99h48" fill="none" stroke="#a9c8cc" strokeWidth="4" strokeLinecap="round" opacity=".65" />
      <path d="M67 63h27" fill="none" stroke="#c1d9d9" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      <g fill="#edf3e9" opacity=".85" transform="translate(80 81) scale(.36)">
        <ellipse cx="-18" cy="10" rx="12" ry="10" /><circle cx="-29" cy="-5" r="5" /><circle cx="-17" cy="-13" r="5" /><circle cx="-4" cy="-10" r="5" />
        <ellipse cx="20" cy="10" rx="12" ry="10" /><circle cx="9" cy="-5" r="5" /><circle cx="21" cy="-13" r="5" /><circle cx="34" cy="-10" r="5" />
      </g>
    </>
  )
}

function FoodBall() {
  return (
    <>
      <circle cx="78" cy="79" r="51" fill="#91a68b" stroke="#607a62" strokeWidth="4" />
      <path d="M44 47q37 25 70 0M42 109q37-25 70 0M78 28q-25 51 0 102" fill="none" stroke="#d8e0c8" strokeWidth="4" />
      <g fill="#f4ead3"><circle cx="54" cy="60" r="7" /><circle cx="103" cy="74" r="7" /><circle cx="61" cy="102" r="7" /></g>
      <path d="M113 123q-8-9 0-14l20-3q2-10 12-7 9 4 5 13 9 5 5 14-5 8-14 3l-20 3q-10 0-8-9Z" fill="#c69a61" />
    </>
  )
}

function Branch() {
  return (
    <g fill="none" stroke="#876847" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
      <path d="M39 120 119 37M70 87 58 50M91 65l35 5" />
      <path d="M57 54q-20-22-29-4 8 18 29 4ZM123 70q19-19 29-1-10 17-29 1Z" fill="#82936d" stroke="#82936d" strokeWidth="4" />
      <path d="m48 112 8 8m50-72 8 8" stroke="#c49b6c" strokeWidth="3" />
    </g>
  )
}

function Feather() {
  return (
    <>
      <path d="M44 122Q129 79 117 24 59 27 44 122Z" fill="#f6f2e5" stroke="#b8b4a4" strokeWidth="3" />
      <path d="M43 132 104 40" fill="none" stroke="#9c927c" strokeWidth="4" strokeLinecap="round" />
      <path d="m61 102-15-22m28 3-20-26m34 4-20-24m30 10-9-19M70 91l26-8m-14-9 27-9m-15-10 20-10" fill="none" stroke="#c8c1af" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 139q24-7 42 0" fill="none" stroke="#aab6a0" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </>
  )
}

function Badge() {
  return (
    <>
      <path d="m53 80-15 57 30-14 12 23 17-54M105 80l17 57-30-14-12 23-17-54" fill="#a85c4c" />
      <circle cx="80" cy="66" r="50" fill="#d4b676" stroke="#9f814a" strokeWidth="4" />
      <circle cx="80" cy="66" r="39" fill="#f1e3b9" stroke="#b69a5c" strokeWidth="2" strokeDasharray="3 5" />
      <g fill="#65775b" transform="translate(80 65) scale(.65)"><ellipse cx="0" cy="18" rx="25" ry="22" /><circle cx="-28" cy="-10" r="10" /><circle cx="-9" cy="-27" r="10" /><circle cx="13" cy="-27" r="10" /><circle cx="31" cy="-8" r="10" /></g>
    </>
  )
}

function Photo({ id }: { id: string }) {
  const golden = id.includes('金色')
  const red = id.includes('巧克力')
  const panda = id.includes('熊猫')
  const dark = golden ? '#c59a56' : red ? '#76513d' : panda ? '#353a36' : '#68747a'
  return (
    <g transform="rotate(-4 80 80)">
      <path d="M36 15h88v129H36z" fill="#fffaf0" stroke="#d8cdb8" strokeWidth="3" />
      <path d="M46 27h68v79H46z" fill={golden ? '#eee0b9' : red ? '#e5d4c2' : '#dbe4dc'} />
      <path d="m57 70-4-28 21 15M103 70l4-28-21 15" fill={dark} stroke={dark} strokeWidth="4" strokeLinejoin="round" />
      <path d="M55 67q0-25 25-25t25 25v16q0 23-25 23T55 83Z" fill={dark} />
      <path d="M73 44h14l-3 22 6 16-10 16-10-16 6-16Z" fill="#fff7e8" />
      <ellipse cx="80" cy="84" rx="18" ry="14" fill="#fff7e8" />
      <circle cx="69" cy="67" r="3" fill="#252b27" /><circle cx="91" cy="67" r="3" fill="#252b27" />
      <path d="M74 79q6-4 12 0 1 6-6 7-7-1-6-7Z" fill="#2d332f" />
      {panda && <path d="m46 113 13-7m42 7 13-7M52 35l11 5m35-5 11 5" fill="none" stroke="#c78672" strokeWidth="3" strokeLinecap="round" />}
      <path d="M54 121h52" stroke="#c6b99f" strokeWidth="3" strokeLinecap="round" />
      <path className="photo-flash" d="M45 26h70v81H45z" fill="#fff" opacity="0" />
    </g>
  )
}

function isSharedPlasticBone(id: string) {
  return id === '和前辈共享的塑料骨头' || (!IS_DEMO && (id === '前辈让出来的小黄鸭' || id === '和前辈共享的旧布骨'))
}

export default function KeepsakeArt({ id, animated = false, className = '' }: KeepsakeArtProps) {
  const motion = motionFor(id)
  return (
    <span className={`keepsake-art motion-${motion} ${animated ? 'is-animated' : ''} ${className}`}>
      <svg viewBox="0 0 160 160" role="img" aria-label={id}>
        <circle cx="80" cy="80" r="70" fill="#f4ead3" opacity=".42" />
        {motion === 'shine' && <Tooth />}
        {motion === 'float' && <Fur wool={id.includes('羊毛')} />}
        {motion === 'bob' && (isSharedPlasticBone(id) ? <PlasticBone /> : <Duck />)}
        {motion === 'roll' && <FoodBall />}
        {motion === 'sway' && <Branch />}
        {motion === 'flutter' && <Feather />}
        {motion === 'stamp' && <Badge />}
        {motion === 'develop' && <Photo id={id} />}
      </svg>
    </span>
  )
}

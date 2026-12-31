import { COAT_META } from '../../game/dog-story'
import type { CoatKey } from '../../game/dog-story'

interface DogFigureProps {
  name: string
  coat: CoatKey
  className?: string
  contextLabel?: string
  x?: number | string
  y?: number | string
  width?: number | string
  height?: number | string
  stage?: 'puppy' | 'young' | 'adult'
  pose?: 'sit' | 'tug'
  playDirection?: 'left' | 'right'
  expression?: 'neutral' | 'relaxed'
}

export default function DogFigure({ name, coat, className = '', contextLabel = '两岁纪念插画', x, y, width, height, stage = 'adult', pose = 'sit', playDirection = 'right', expression = 'neutral' }: DogFigureProps) {
  const colors = COAT_META[coat]
  const bodyTransform = stage === 'puppy' ? 'translate(24 22) scale(.86 .9)' : stage === 'young' ? 'translate(9 8) scale(.95 .96)' : 'translate(0 0)'
  const stageHeadTransform = stage === 'puppy' ? 'translate(-12 -4) rotate(-3 180 145) scale(1.12)' : stage === 'young' ? 'translate(-4 0) rotate(-3 180 145) scale(1.04)' : 'rotate(-3 180 145)'
  const headTransform = pose === 'tug' ? `${stageHeadTransform} rotate(${playDirection === 'right' ? 6 : -6} 180 145)` : stageHeadTransform
  return (
    <svg className={`border-collie-portrait keepsake-dog ${className}`} viewBox="0 0 360 360" role="img" aria-label={`${COAT_META[coat].label}边牧${name}的${contextLabel}`} x={x} y={y} width={width} height={height}>
      <ellipse cx="184" cy="330" rx={stage === 'puppy' ? 82 : stage === 'young' ? 94 : 102} ry="15" fill="#435344" opacity=".16" />
      <g transform={bodyTransform}>
      <path className="dog-tail" d="M247 262q75-35 76 21-2 36-54 33" fill="none" stroke={colors.dark} strokeWidth="25" strokeLinecap="round" />
      <path className="dog-tail-tip" d="M312 276q19 12 5 29-9 12-28 10" fill="none" stroke={colors.light} strokeWidth="18" strokeLinecap="round" />
      <path d="M112 207q5-62 69-62t75 62l15 102q-2 28-39 28H133q-39 0-38-30Z" fill={colors.dark} />
      <path d="M143 202q38 25 75 0l18 92-23 42h-68l-23-42Z" fill={colors.light} />
      <path d="M119 254q-7 35-5 65l26 8 14-13-4-63M225 251l-3 64 14 13 27-8q1-34-8-67" fill={colors.dark} />
      <ellipse cx="132" cy="321" rx="31" ry="16" fill={colors.light} />
      <ellipse cx="229" cy="321" rx="31" ry="16" fill={colors.light} />
      </g>
      {pose === 'tug' && <path className="dog-tug-paw" d={playDirection === 'right' ? 'M123 254q24-18 38 3' : 'M237 254q-24-18-38 3'} fill="none" stroke={colors.dark} strokeWidth="13" strokeLinecap="round" />}
      <g transform={headTransform}>
        <path d="m113 121-31-81q-5-17 11-9l60 43ZM209 72l59-40q17-9 11 10l-23 88Z" fill={colors.dark} stroke={colors.dark} strokeWidth="5" strokeLinejoin="round" />
        <path d="m103 55 31 31-25 13ZM256 57l-29 31 24 12Z" fill={colors.accent} opacity=".8" />
        <path d="M102 124C99 77 132 54 179 54c49 0 82 25 79 76l-6 49c-6 42-34 63-72 63-40 0-68-23-74-64Z" fill={colors.dark} />
        {coat === 'blue-merle' && <path d="M111 102q17-34 48-38l-12 41-31 30ZM243 91q-18-25-39-27l9 40 29 25Z" fill={colors.accent} opacity=".65" />}
        {coat === 'golden' && <path d="M110 105q16-33 42-39l-9 35-30 34ZM245 101q-15-29-37-35l7 36 28 28Z" fill={colors.accent} opacity=".5" />}
        <path d="M165 59q15-7 30 0l-5 46q12 29 7 57l-18 24-20-24q-6-29 8-58Z" fill={colors.light} />
        <path d="M109 157q16 17 43 18l-3 48q-33-10-39-45ZM250 155q-16 18-43 19l3 48q32-10 38-45Z" fill={colors.light} />
        <ellipse cx="180" cy="183" rx="38" ry="31" fill={colors.light} />
        {expression === 'relaxed' ? (
          <path d="M137 140q6 5 12 0M210 140q6 5 12 0" fill="none" stroke="#202521" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="143" cy="139" rx="6" ry="7.5" fill="#202521" />
            <ellipse cx="216" cy="139" rx="6" ry="7.5" fill="#202521" />
            <circle cx="145" cy="136" r="2" fill="#fff" />
            <circle cx="218" cy="136" r="2" fill="#fff" />
          </>
        )}
        <path d="M131 125q10-7 21-2M205 122q11-5 21 3" fill="none" stroke={colors.dark} strokeWidth="4" strokeLinecap="round" />
        <path d="M165 174q15-9 30 0 2 12-15 16-17-4-15-16Z" fill="#29302c" />
        <path d="M180 189v7m0 0q-10 0-15 8m15-8q10 0 15 8" fill="none" stroke="#594a42" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M169 204q11 15 23 0-2 20-12 20t-11-20Z" fill="#d9928c" />
        <circle cx="128" cy="177" r="7" fill="#dca39a" opacity=".22" />
        <circle cx="232" cy="177" r="7" fill="#dca39a" opacity=".22" />
      </g>
    </svg>
  )
}

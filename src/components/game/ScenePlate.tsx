import type { HomeKey } from '../../game/dog-story'

interface ScenePlateProps {
  home: HomeKey
  mode?: 'play' | 'cover' | 'birth'
  width?: number | string
  height?: number | string
  x?: number | string
  y?: number | string
}

export default function ScenePlate({ home, mode = 'play', width = 600, height = 300, x = 0, y = 0 }: ScenePlateProps) {
  const directory = mode === 'birth' ? 'art/cg-archive/birth-scenes' : 'art/cg-archive/scene-plates'
  const base = typeof document === 'undefined' ? `../../${directory.replace(/^art\//, '')}` : `/${directory}`
  return (
    <image
      href={mode === 'birth' ? `${base}/${home}.webp` : `${base}/${home}-${mode}.webp`}
      width={width}
      height={height}
      x={x}
      y={y}
      preserveAspectRatio="xMidYMid slice"
      data-scene-plate={home}
      data-scene-mode={mode}
      aria-hidden="true"
    />
  )
}

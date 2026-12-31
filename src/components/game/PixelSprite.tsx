import type { CSSProperties, ReactNode } from 'react'
import type { PixelSpriteData } from '../../game/pixel-sprites'

interface PixelSpriteProps {
  data: PixelSpriteData
  label?: string
  className?: string
  width?: number | string
  height?: number | string
  x?: number | string
  y?: number | string
  style?: CSSProperties
  preserveAspectRatio?: string
  children?: ReactNode
}

export default function PixelSprite({ data, label, className = '', width = data.width, height = data.height, x, y, style, preserveAspectRatio, children }: PixelSpriteProps) {
  return (
    <svg
      className={`pixel-sprite ${className}`}
      viewBox={`0 0 ${data.width} ${data.height}`}
      width={width}
      height={height}
      x={x}
      y={y}
      style={style}
      preserveAspectRatio={preserveAspectRatio}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {data.rows.flatMap((row, rowIndex) => {
        const runs: { x: number; width: number; color: string }[] = []
        let start = -1
        for (let column = 0; column <= row.length; column += 1) {
          const value = row[column] ?? '.'
          if (start < 0 && value !== '.') {
            start = column
          } else if (start >= 0 && value !== row[start]) {
            runs.push({ x: start, width: column - start, color: data.palette[row[start]] })
            start = value === '.' ? -1 : column
          }
        }
        return runs.map(run => <rect key={`${rowIndex}-${run.x}`} x={run.x} y={rowIndex} width={run.width} height="1" fill={run.color} />)
      })}
      {children}
    </svg>
  )
}

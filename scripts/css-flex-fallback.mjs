import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

const rootDirectory = path.resolve(import.meta.dirname, '..')
const sourcePath = path.join(rootDirectory, 'src/pages/DogGame.css')
const outputPath = path.join(rootDirectory, 'src/pages/DogGame.compat.css')
const root = postcss.parse(fs.readFileSync(sourcePath, 'utf8'))

root.walkRules((rule) => {
  if (rule.selector.includes('.no-flex-gap')) return
  const declarations = rule.nodes.filter((node) => node.type === 'decl')
  const display = declarations.find((node) => node.prop === 'display' && node.value.trim() === 'flex')
  const gap = declarations.find((node) => node.prop === 'gap')
  if (!display || !gap) return

  const direction = declarations.find((node) => node.prop === 'flex-direction')?.value.trim() ?? 'row'
  const wrap = declarations.find((node) => node.prop === 'flex-wrap')?.value.trim() === 'wrap'
  const [rowGap, columnGap = rowGap] = gap.value.trim().split(/\s+/)
  const selector = rule.selector.split(',').map((part) => `.no-flex-gap ${part.trim()} > * + *`).join(', ')
  const fallback = rule.clone({ selector, nodes: [] })

  if (direction === 'column') fallback.append({ prop: 'margin-top', value: rowGap })
  else {
    fallback.append({ prop: 'margin-left', value: columnGap })
    if (wrap) fallback.append({ prop: 'margin-top', value: rowGap })
  }
  rule.cloneAfter(fallback)
})

fs.writeFileSync(outputPath, root.toString())
console.log(`Generated ${path.relative(rootDirectory, outputPath)}`)

import ts from 'typescript'

const CONTENT_FILE = /src\/game\/(dog-expansions|dog-drafted-general|dog-drafted-regions|dog-drafted-household|dog-drafted-adult|dog-inbox-events|dog-short-stories|dog-mature-years|dog-new-scenes|dog-second-scenes|dog-relationship-events)\.ts$/

function propertyValue(object, name) {
  const property = object.properties.find((item) => {
    if (!ts.isPropertyAssignment(item)) return false
    return (ts.isIdentifier(item.name) || ts.isStringLiteral(item.name)) && item.name.text === name
  })
  return property?.initializer
}

function eventInfo(object) {
  const id = propertyValue(object, 'id')
  const age = propertyValue(object, 'age')
  const pool = propertyValue(object, 'pool')
  if (!id || !ts.isStringLiteral(id)) return null
  return {
    id: id.text,
    age: age && ts.isNumericLiteral(age) ? Number(age.text) : null,
    pool: pool && ts.isStringLiteral(pool) ? pool.text : undefined,
  }
}

export function demoContentFilter(demoIds, fullOnlyIds = []) {
  const allowed = new Set([...demoIds, ...fullOnlyIds])
  return {
    name: 'demo-content-filter',
    apply: 'build',
    transform(code, id) {
      if (!CONTENT_FILE.test(id)) return null
      const source = ts.createSourceFile(id, code, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TS)
      const removals = []

      const visit = (node) => {
        if (ts.isArrayLiteralExpression(node) && node.elements.length > 0 && node.elements.every(ts.isObjectLiteralExpression)) {
          node.elements.forEach((element) => {
            const record = eventInfo(element)
            if (!record) return
            const keep = record.pool === 'random' ? allowed.has(record.id) : record.age === null || record.age <= 24
            if (keep) return
            let end = element.end
            if (code[end] === ',') end += 1
            removals.push({ start: element.getFullStart(), end })
          })
        }
        ts.forEachChild(node, visit)
      }

      visit(source)
      if (removals.length === 0) return null
      let output = code
      for (const removal of removals.sort((left, right) => right.start - left.start)) {
        output = output.slice(0, removal.start) + output.slice(removal.end)
      }
      return { code: output, map: null }
    },
  }
}

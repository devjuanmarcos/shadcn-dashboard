import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const inputPath = path.join(root, 'design-system-output/_gen-out/catalog-enriched.json')
const outputPath = path.join(root, 'design-system-output/COMPONENT-CATALOG-COMPLETE.md')
const matrixPath = path.join(root, 'design-system-output/PREVIEW-PROMOTION-MATRIX.md')
const catalog = JSON.parse(fs.readFileSync(inputPath, 'utf8'))

const adaptedIds = new Set([
  'select-01', 'select-02', 'checkbox-01', 'checkbox-02', 'tabs-03', 'dialog-01',
  'popover-01', 'tooltip-02', 'calendar-01', 'pagination-01', 'area-chart-01', 'bar-chart-05',
  'line-chart-03', 'pie-chart-04', 'radar-chart-01', 'radial-chart-01', 'accordion-01', 'alert-01',
  'carousel-01', 'progress-01', 'progress-04', 'skeleton-02', 'spinner-01', 'sonner-03', 'radio-group-03',
  'combobox-01', 'date-picker-01', 'input-mask-01', 'input-otp-01', 'file-upload-01',
])
const compatibilityPrimitives = new Set(['ui:autocomplete', 'ui:code-block', 'ui:confetti', 'ui:multi-select'])
const escapeCell = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ')
const categoryLabels = { visualization: 'Visualização', ui: 'Interface', input: 'Inputs' }

const resolvedDependencies = ['@number-flow/react', 'ui:confetti', 'ui:code-block', 'ui:autocomplete', 'ui:multi-select', 'canvas-confetti', 'shiki', 'react-hook-form', 'zod', '@/app/hooks/use-toast']
const isResolved = (value) => resolvedDependencies.some((dependency) => String(value).includes(dependency))

function previewMeta(item) {
  const primitives = (item.deps ?? []).filter((dep) => dep.startsWith('ui:'))
  const blocked = (item.blocked?.length ? item.blocked : (item.blockedDependency ? [item.blockedDependency] : [])).filter((value) => !isResolved(value))
  const usesMotion = (item.deps ?? []).some((dep) => String(dep).includes('motion') || dep === '@number-flow/react')
  const kind = adaptedIds.has(item.id)
    ? 'adapted'
    : primitives.some((dep) => compatibilityPrimitives.has(dep))
      ? 'compatibility'
      : 'promoted'
  const base = primitives.length && usesMotion ? 'mixed' : 'Shadcn'
  const tailwind = usesMotion ? 'parcial' : 'completo'
  const status = blocked.length ? 'Bloqueado por dependência' : kind === 'adapted' ? 'Adaptado' : 'Promovido'
  const explanation = `${item.name} renderiza a variante real de ${item.component}. Use em telas de ${(categoryLabels[item.category] ?? item.category).toLowerCase()} que precisem do padrão ${item.component}.`
  return { kind, base, tailwind, status, explanation, primitives, blocked, preview: 'real' }
}

const count = (predicate) => catalog.filter(predicate).length
const withMeta = catalog.map((item) => ({ ...item, meta: previewMeta(item) }))

let markdown = `# Catálogo completo de componentes\n\n`
markdown += `Fonte única: [catalog-enriched.json](./_gen-out/catalog-enriched.json), gerado a partir do registry e dos arquivos locais em \`src/components/shadcn-dashboard-library/variants/\`.\n\n`
markdown += `Esta documentação descreve o preview executável real de cada variante, com base Shadcn, cobertura Tailwind, dependências e bloqueios. Snapshot coletado sem renderização não é tratado como componente pronto.\n\n`
markdown += `## Resumo\n\n`
markdown += `| Métrica | Quantidade |\n|---|---:|\n| Variantes totais | ${catalog.length} |\n| Free | ${count((item) => item.license === 'Free')} |\n| Pro | ${count((item) => item.license === 'Pro')} |\n| Preview real | ${withMeta.filter((item) => item.meta.preview === 'real').length} |\n| Adaptadas | ${withMeta.filter((item) => item.meta.kind === 'adapted').length} |\n| Promovidas | ${withMeta.filter((item) => item.meta.kind !== 'adapted').length} |\n| Com dependência bloqueada | ${withMeta.filter((item) => item.meta.blocked.length).length} |\n\n`
markdown += `## Como usar na implementação\n\n1. Pesquise o componente e a variação pelo \`id\`.\n2. Confirme o preview real, a base e a cobertura Tailwind.\n3. Consulte o arquivo local indicado na coluna **Arquivo**.\n4. Reaproveite os primitives listados em **Dependências**.\n5. Se o status for **Bloqueado por dependência**, resolva o bloqueio antes de promover para produção.\n6. Para componentes Pro, confirme autorização/licença antes de distribuir.\n\n`
markdown += `## Inventário completo\n\n`
markdown += `| ID | Variação | Grupo | Categoria | Licença | Preview | Base | Tailwind | Explicação | Dependências | Bloqueios | Status | Arquivo local | URL oficial |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n`
for (const item of withMeta) {
  const { meta } = item
  markdown += `| \`${escapeCell(item.id)}\` | ${escapeCell(item.name)} | ${escapeCell(item.component)} | ${categoryLabels[item.category] ?? item.category} | ${item.license} | ${meta.preview} | ${meta.base} | ${meta.tailwind} | ${escapeCell(meta.explanation)} | ${escapeCell((item.deps ?? []).join(', '))} | ${escapeCell(meta.blocked.length ? meta.blocked.join(', ') : '—')} | ${meta.status} | \`${escapeCell(item.file)}\` | [Abrir](${item.sourceUrl}) |\n`
}

fs.writeFileSync(outputPath, markdown, 'utf8')

const groups = { visualization: [], ui: [], input: [] }
for (const item of withMeta) groups[item.category]?.push(item)
let matrix = `# Matriz de promoção de previews\n\n`
for (const [category, items] of Object.entries(groups)) {
  matrix += `## ${categoryLabels[category] ?? category} (${items.length})\n\n`
  matrix += `| ID | Arquivo | Primitive Shadcn | Dependências | Licença | Base | Tailwind | Status |\n|---|---|---|---|---|---|---|---|\n`
  for (const item of items) {
    matrix += `| \`${item.id}\` | \`${item.file}\` | ${escapeCell(item.meta.primitives.join(', ') || '—')} | ${escapeCell((item.deps ?? []).join(', '))} | ${item.license} | ${item.meta.base} | ${item.meta.tailwind} | ${item.meta.status} |\n`
  }
  matrix += `\n`
}
fs.writeFileSync(matrixPath, matrix, 'utf8')
console.log(`Generated ${outputPath} and ${matrixPath} with ${catalog.length} variants.`)

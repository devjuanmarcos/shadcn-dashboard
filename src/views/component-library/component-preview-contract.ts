import { adaptedVariantIds } from '@/components/shadcn-dashboard-library/registry'
import { categoryLabels, type CatalogVariant } from './component-catalog'

export type PreviewKind = 'adapted' | 'promoted' | 'compatibility'
export type TailwindCoverage = 'complete' | 'partial' | 'none'

export interface ComponentPreviewMeta {
  kind: PreviewKind
  explanation: string
  base: 'Shadcn' | 'custom' | 'mixed'
  tailwind: TailwindCoverage
  dependencies: string[]
  blockedDependencies: string[]
  statusLabel: 'Adaptado' | 'Promovido' | 'Bloqueado por dependência'
  primitives: string[]
}

const ADAPTED_IDS = new Set<string>(adaptedVariantIds)
const COMPATIBILITY_PRIMITIVES = new Set([
  'ui:autocomplete',
  'ui:code-block',
  'ui:confetti',
  'ui:multi-select',
])
const MOTION_DEPS = new Set(['motion', 'motion/react', 'framer-motion', '@number-flow/react'])

const RESOLVED_DEPENDENCIES = [
  '@number-flow/react',
  'ui:confetti',
  'ui:code-block',
  'ui:autocomplete',
  'ui:multi-select',
  'canvas-confetti',
  'shiki',
  'react-hook-form',
  'zod',
  '@/app/hooks/use-toast',
]

function isResolvedBlocker(value: string) {
  return RESOLVED_DEPENDENCIES.some((dependency) => value.includes(dependency))
}

function blockedDependenciesOf(variant: CatalogVariant) {
  const fromArray = variant.blocked ?? []
  const merged = variant.blockedDependency && !fromArray.includes(variant.blockedDependency)
    ? [...fromArray, variant.blockedDependency]
    : fromArray
  return merged.filter((item) => !isResolvedBlocker(item))
}

export function getPreviewMeta(variant: CatalogVariant): ComponentPreviewMeta {
  const dependencies = variant.deps
  const blockedDependencies = blockedDependenciesOf(variant)
  const primitives = dependencies.filter((dep) => dep.startsWith('ui:'))
  const usesMotion = dependencies.some((dep) => MOTION_DEPS.has(dep) || dep.includes('motion'))
  const usesShadcn = primitives.length > 0
  const kind: PreviewKind = ADAPTED_IDS.has(variant.id)
    ? 'adapted'
    : primitives.some((dep) => COMPATIBILITY_PRIMITIVES.has(dep))
      ? 'compatibility'
      : 'promoted'
  const base: ComponentPreviewMeta['base'] = usesShadcn && usesMotion ? 'mixed' : usesShadcn ? 'Shadcn' : 'mixed'
  const usesExternalCss = ['button-02', 'button-04', 'animated-text-01'].includes(variant.id)
  const tailwind: TailwindCoverage = usesExternalCss || usesMotion ? 'partial' : 'complete'
  const statusLabel = blockedDependencies.length
    ? 'Bloqueado por dependência'
    : kind === 'adapted'
      ? 'Adaptado'
      : 'Promovido'
  const whenToUse = `Use em telas de ${categoryLabels[variant.category].toLowerCase()} que precisem do padrão ${variant.component}.`
  const explanation = `${variant.name} renderiza a variante real de ${variant.component}. ${whenToUse}`

  return {
    kind,
    explanation,
    base,
    tailwind,
    dependencies,
    blockedDependencies,
    statusLabel,
    primitives,
  }
}

export function tailwindLabel(coverage: TailwindCoverage) {
  if (coverage === 'complete') return 'Tailwind: completo'
  if (coverage === 'partial') return 'Tailwind: parcial'
  return 'Tailwind: nenhum'
}

export function baseLabel(base: ComponentPreviewMeta['base']) {
  return base === 'custom' ? 'Base: custom' : 'Base: Shadcn'
}

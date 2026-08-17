import enrichedCatalog from '../../../design-system-output/_gen-out/catalog-enriched.json'

export type ComponentCategory = 'visualization' | 'ui' | 'input'
export type ComponentLicense = 'Free' | 'Pro'
export type ComponentStatus = 'observed' | 'adapted' | 'collected' | 'needs-adaptation'

export interface CatalogVariant {
  id: string
  name: string
  component: string
  category: ComponentCategory
  license: ComponentLicense
  status: ComponentStatus
  sourceUrl: string
  file: string
  deps: string[]
  blockedDependency: string | null
  blocked?: string[]
}

export const catalogVariants = enrichedCatalog as CatalogVariant[]

export const categoryLabels: Record<ComponentCategory, string> = {
  visualization: 'Visualização',
  ui: 'Interface',
  input: 'Inputs',
}

export const statusLabels: Record<ComponentStatus, string> = {
  observed: 'Promovido',
  adapted: 'Adaptado',
  collected: 'Promovido',
  'needs-adaptation': 'Bloqueado por dependência',
}

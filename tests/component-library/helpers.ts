import fs from 'node:fs'
import path from 'node:path'

export interface CatalogFixture {
  id: string
  name: string
  component: string
  category: 'visualization' | 'ui' | 'input'
  license: 'Free' | 'Pro'
  file: string
}

export function loadCatalog(): CatalogFixture[] {
  const file = path.join(process.cwd(), 'design-system-output/_gen-out/catalog-enriched.json')
  return JSON.parse(fs.readFileSync(file, 'utf8')) as CatalogFixture[]
}

export function catalogByCategory(category: CatalogFixture['category']) {
  return loadCatalog().filter((item) => item.category === category)
}

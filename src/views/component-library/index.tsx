import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Toaster } from '@/components/ui/sonner'
import { ComponentPreview } from './component-preview'
import { ComponentFilters } from './component-filters'
import { catalogVariants } from './component-catalog'
import { getPreviewMeta } from './component-preview-contract'
import { FoundationShowcase } from './foundation-showcase'
import { ChartShowcase } from './chart-showcase'
import { CompositeShowcase } from './composite-showcase'
import { FormShowcase } from './form-showcase'
import { PreviewErrorBoundary } from './preview-error-boundary'
import IsolationCrashPreview from './isolation-crash-preview'

export default function ComponentLibraryPage() {
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [license, setLicense] = useState('all')
  const [status, setStatus] = useState('all')
  const showIsolationCrash = searchParams.get('isolation') === '1'

  const filtered = useMemo(() => catalogVariants.filter((variant) => {
    const meta = getPreviewMeta(variant)
    const matchesSearch = `${variant.id} ${variant.component}`.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = status === 'all'
      || (status === 'adapted' && meta.kind === 'adapted')
      || (status === 'promoted' && (meta.kind === 'promoted' || meta.kind === 'compatibility'))
      || (status === 'blocked' && meta.blockedDependencies.length > 0)
    return matchesSearch && (category === 'all' || variant.category === category) && (license === 'all' || variant.license === license) && matchesStatus
  }), [category, license, search, status])

  const freeCount = catalogVariants.filter((variant) => variant.license === 'Free').length
  const proCount = catalogVariants.length - freeCount

  return (
    <main className="min-h-screen overflow-x-hidden bg-background px-4 py-6 sm:px-6 lg:px-8">
      <Toaster />
      <div className="mx-auto max-w-[1600px] space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Biblioteca interna</p>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Shadcn Dashboard Components</h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Catálogo local completo das variantes coletadas do registry oficial, com preview real, base Shadcn, cobertura Tailwind, arquivo, dependências e origem para orientar novas telas clonadas.</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs sm:gap-3">
              <div className="rounded-lg border border-border/70 bg-card px-4 py-3"><strong className="block text-lg text-foreground">{catalogVariants.length}</strong><span className="text-muted-foreground">Total</span></div>
              <div className="rounded-lg border border-border/70 bg-card px-4 py-3"><strong className="block text-lg text-emerald-600">{freeCount}</strong><span className="text-muted-foreground">Free</span></div>
              <div className="rounded-lg border border-border/70 bg-card px-4 py-3"><strong className="block text-lg text-amber-600">{proCount}</strong><span className="text-muted-foreground">Pro</span></div>
            </div>
          </div>
        </header>
        <FoundationShowcase />
        <ChartShowcase />
        <CompositeShowcase />
        <FormShowcase />
        {showIsolationCrash ? (
          <PreviewErrorBoundary id="isolation-crash">
            <IsolationCrashPreview />
          </PreviewErrorBoundary>
        ) : null}
        <ComponentFilters search={search} category={category} license={license} status={status} onSearchChange={setSearch} onCategoryChange={setCategory} onLicenseChange={setLicense} onStatusChange={setStatus} />
        <div className="flex items-center justify-between text-sm text-muted-foreground"><span>{filtered.length} variantes exibidas</span><span>Fonte: shadcndashboard.dev</span></div>
        <section data-testid="component-catalog" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((variant) => <ComponentPreview key={variant.id} variant={variant} />)}
        </section>
        {filtered.length === 0 && <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">Nenhuma variante encontrada para os filtros atuais.</div>}
      </div>
    </main>
  )
}

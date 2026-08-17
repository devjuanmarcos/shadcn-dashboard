import { ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { categoryLabels, type CatalogVariant } from './component-catalog'
import { baseLabel, getPreviewMeta, tailwindLabel } from './component-preview-contract'
import { ComponentPreviewRuntime } from './component-preview-runtime'

export function ComponentPreview({ variant }: { variant: CatalogVariant }) {
  const isPro = variant.license === 'Pro'
  const meta = getPreviewMeta(variant)
  const primitives = meta.primitives.length ? meta.primitives.join(', ') : '—'

  return (
    <Card className="min-h-44 min-w-0 border-border/70 shadow-none">
      <CardHeader className="gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="font-mono text-sm">{variant.id}</CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">{variant.name} · {categoryLabels[variant.category]}</p>
          </div>
          <span className={`rounded-full px-2 py-1 text-[11px] font-medium ${isPro ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'}`}>
            {isPro ? 'Pro' : 'Free'}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <ComponentPreviewRuntime variant={variant} />
        <div
          data-testid={`preview-explanation-${variant.id}`}
          className="space-y-1 text-[11px] leading-5 text-muted-foreground"
        >
          <p>{meta.explanation}</p>
          <p data-testid={`preview-base-${variant.id}`}>{baseLabel(meta.base)}{meta.base === 'mixed' ? ' · mixed' : ''}</p>
          <p data-testid={`preview-tailwind-${variant.id}`}>{tailwindLabel(meta.tailwind)}</p>
          <p>Primitives: {primitives}</p>
          <p>Status: {meta.statusLabel}</p>
          <p>Licença: {variant.license}</p>
          <p className="truncate" title={variant.file}>Arquivo: {variant.file}</p>
          <p className="truncate" title={meta.dependencies.join(', ') || '—'}>Dependências: {meta.dependencies.join(', ') || '—'}</p>
          <p>Bloqueios: {meta.blockedDependencies.length ? meta.blockedDependencies.join(', ') : '—'}</p>
        </div>
        <a href={variant.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
          Ver origem <ExternalLink className="size-3.5" />
        </a>
      </CardContent>
    </Card>
  )
}

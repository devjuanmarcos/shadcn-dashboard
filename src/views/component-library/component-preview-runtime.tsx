import { useEffect, useState, type ComponentType } from 'react'
import type { CatalogVariant } from './component-catalog'
import { PreviewErrorBoundary } from './preview-error-boundary'

const adaptedLoaders = import.meta.glob<{ default: ComponentType }>(
  '../../components/shadcn-dashboard-library/adapted/**/*.tsx',
)
const variantLoaders = import.meta.glob<{ default: ComponentType }>([
  '../../components/shadcn-dashboard-library/variants/**/*.tsx',
  '!../../components/shadcn-dashboard-library/variants/checkbox/checkbox-02.tsx',
  '!../../components/shadcn-dashboard-library/variants/select/select-02.tsx',
])

type PreviewLoader = () => Promise<{ default: ComponentType }>

function loadersById(modules: Record<string, PreviewLoader>) {
  const map = new Map<string, PreviewLoader>()
  for (const [filePath, loader] of Object.entries(modules)) {
    const id = filePath.split('/').pop()?.replace(/\.tsx$/, '')
    if (id) map.set(id, loader)
  }
  return map
}

const adaptedById = loadersById(adaptedLoaders)
const variantsById = loadersById(variantLoaders)

export function resolvePreviewLoader(id: string) {
  return adaptedById.get(id) ?? variantsById.get(id) ?? null
}

export function ComponentPreviewRuntime({ variant }: { variant: CatalogVariant }) {
  const loader = resolvePreviewLoader(variant.id)
  const [Preview, setPreview] = useState<ComponentType | null>(null)
  const [loadError, setLoadError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!loader) {
      setLoadError(new Error(`Nenhum módulo executável encontrado para ${variant.id}`))
      return
    }

    loader()
      .then((module) => {
        if (cancelled) return
        if (!module.default) {
          throw new Error(`Export default ausente em ${variant.id}`)
        }
        setPreview(() => module.default)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setLoadError(error instanceof Error ? error : new Error(String(error)))
      })

    return () => {
      cancelled = true
    }
  }, [loader, variant.id])

  if (loadError) {
    return (
      <div data-testid={`preview-${variant.id}`} data-preview-host="true" className="w-full">
        <div
          data-testid={`preview-error-${variant.id}`}
          className="w-full rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive"
        >
          <p className="font-medium">Falha ao renderizar</p>
          <p className="mt-1 text-destructive/80">{loadError.message}</p>
          {variant.blockedDependency ? <p className="mt-2">Bloqueado por dependência: {variant.blockedDependency}</p> : null}
        </div>
      </div>
    )
  }

  return (
    <div
      data-testid={`preview-${variant.id}`}
      data-preview-host="true"
      className="flex min-h-32 w-full items-center justify-center overflow-visible rounded-lg border border-border/80 bg-muted/20 p-4 [&>*]:max-w-full"
    >
      <PreviewErrorBoundary id={variant.id}>
        {Preview ? <Preview /> : <span className="text-xs text-muted-foreground">Carregando preview…</span>}
      </PreviewErrorBoundary>
    </div>
  )
}

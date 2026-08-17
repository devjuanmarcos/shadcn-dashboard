import { Search } from 'lucide-react'

interface ComponentFiltersProps {
  search: string
  category: string
  license: string
  status: string
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onLicenseChange: (value: string) => void
  onStatusChange: (value: string) => void
}

export function ComponentFilters({ search, category, license, status, onSearchChange, onCategoryChange, onLicenseChange, onStatusChange }: ComponentFiltersProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-border/70 bg-card p-4 md:grid-cols-[minmax(220px,1fr)_repeat(3,minmax(140px,180px))]">
      <label className="relative block">
        <span className="sr-only">Buscar variante</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Buscar componente ou variante" className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30" />
      </label>
      <select value={category} onChange={(event) => onCategoryChange(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30">
        <option value="all">Todas as categorias</option>
        <option value="visualization">Visualização</option>
        <option value="ui">Interface</option>
        <option value="input">Inputs</option>
      </select>
      <select value={license} onChange={(event) => onLicenseChange(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30">
        <option value="all">Todas as licenças</option>
        <option value="Free">Free</option>
        <option value="Pro">Pro</option>
      </select>
      <select value={status} onChange={(event) => onStatusChange(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30">
        <option value="all">Todos os estados</option>
        <option value="adapted">Adaptado</option>
        <option value="promoted">Promovido</option>
        <option value="blocked">Bloqueado por dependência</option>
      </select>
    </div>
  )
}

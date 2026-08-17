/**
 * Mapping between the official collection and the existing project tokens.
 * The source snapshots remain immutable; adapted components consume this map.
 */
export const dashboardLibraryTokens = {
  typography: {
    sans: 'font-sans',
    mono: 'font-mono',
    body: 'text-sm',
    heading: 'font-semibold tracking-tight',
  },
  surfaces: {
    background: 'bg-background',
    card: 'bg-card text-card-foreground',
    muted: 'bg-muted text-muted-foreground',
    border: 'border-border',
  },
  actions: {
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    destructive: 'bg-destructive text-destructive-foreground',
    focus: 'focus-visible:ring-2 focus-visible:ring-ring/30',
  },
  shape: {
    control: 'rounded-lg',
    card: 'rounded-xl',
    pill: 'rounded-full',
  },
  charts: {
    series: ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'],
    grid: 'var(--border)',
    muted: 'var(--muted-foreground)',
  },
  motion: {
    fast: 'duration-150',
    standard: 'duration-300',
    slow: 'duration-700',
    easing: 'ease-out',
  },
} as const

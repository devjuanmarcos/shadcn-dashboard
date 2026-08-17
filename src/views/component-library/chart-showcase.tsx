import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AreaChartDefault from '@/components/shadcn-dashboard-library/adapted/area-chart/area-chart-01'
import BarChartMultiple from '@/components/shadcn-dashboard-library/adapted/bar-chart/bar-chart-05'
import LineChartArea from '@/components/shadcn-dashboard-library/adapted/line-chart/line-chart-03'
import PieChartSimple from '@/components/shadcn-dashboard-library/adapted/pie-chart/pie-chart-04'
import RadarChartBasic from '@/components/shadcn-dashboard-library/adapted/radar-chart/radar-chart-01'
import RadialChartDefault from '@/components/shadcn-dashboard-library/adapted/radial-chart/radial-chart-01'

const charts = [
  ['Area Chart 01', AreaChartDefault],
  ['Bar Chart 05 Pro', BarChartMultiple],
  ['Line Chart 03 Pro', LineChartArea],
  ['Pie Chart 04 Pro', PieChartSimple],
  ['Radar Chart 01', RadarChartBasic],
  ['Radial Chart 01', RadialChartDefault],
] as const

export function ChartShowcase() {
  return <Card className="border-primary/20 shadow-none"><CardHeader><CardTitle>Visualizações adaptadas</CardTitle><p className="text-sm text-muted-foreground">Variantes Recharts oficiais com tooltip, legenda e animação preservados.</p></CardHeader><CardContent className="grid gap-6 md:grid-cols-2">{charts.map(([name, Chart]) => <div key={name} className="min-w-0 space-y-2 overflow-hidden rounded-lg border border-border/60 p-3"><p className="text-xs font-medium text-muted-foreground">{name}</p><Chart /></div>)}</CardContent></Card>
}

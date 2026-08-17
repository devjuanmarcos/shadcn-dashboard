import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

type SalesChartDatum = { date: string; teamA: number; teamB: number; teamC: number };

const chartConfig = {
  teamA: { label: 'Team A', color: 'var(--primary)' },
  teamB: { label: 'Team B', color: 'color-mix(in oklch, var(--primary) 60%, transparent)' },
  teamC: { label: 'Team C', color: 'color-mix(in oklch, var(--primary) 20%, transparent)' },
} satisfies ChartConfig;

export function SalesOverviewChart({ data }: { data: SalesChartDatum[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart accessibilityLayer data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }} barGap={0} barCategoryGap="10%">
        <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
        <XAxis dataKey="date" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} tickLine={false} axisLine={false} interval={0} />
        <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(value) => value === 0 ? '0' : `${value}k`} domain={[0, 30]} ticks={[0, 5, 10, 15, 20, 25, 30]} width={34} />
        <ChartTooltip cursor={{ fill: 'var(--muted)', opacity: 0.35 }} content={<ChartTooltipContent indicator="dot" />} />
        <Bar dataKey="teamA" stackId="sales" fill="var(--color-teamA)" barSize={30} isAnimationActive animationDuration={700} />
        <Bar dataKey="teamB" stackId="sales" fill="var(--color-teamB)" barSize={30} isAnimationActive animationDuration={800} />
        <Bar dataKey="teamC" stackId="sales" fill="var(--color-teamC)" barSize={30} radius={[3, 3, 0, 0]} isAnimationActive animationDuration={900} />
      </BarChart>
    </ChartContainer>
  );
}

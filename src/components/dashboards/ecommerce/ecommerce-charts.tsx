import { Bar, BarChart, CartesianGrid, Line, LineChart, RadialBar, RadialBarChart, ReferenceLine, XAxis, YAxis } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const orders = [
  { day: 'Mar 30', orders: 400 }, { day: 'Apr 1', orders: 345 }, { day: 'Apr 4', orders: 390 }, { day: 'Apr 6', orders: 300 },
  { day: 'Apr 9', orders: 350 }, { day: 'Apr 11', orders: 285 }, { day: 'Apr 14', orders: 325 }, { day: 'Apr 16', orders: 220 },
  { day: 'Apr 19', orders: 285 }, { day: 'Apr 21', orders: 205 }, { day: 'Apr 24', orders: 245 }, { day: 'Apr 26', orders: 175 },
  { day: 'Apr 29', orders: 210 },
];

const miniBars = [[4, 4, 4, 4], [5, 5, 5, 5, 5], [5, 5, 5, 5, 5, 5], [6, 6, 6, 6, 6, 6, 6], [4, 4, 4, 4, 4], [7, 7, 7, 7, 7, 7, 7], [4, 4, 4, 4]];

export function MonthlySalesChart() {
  const data = [{ value: 18 }, { value: 24 }, { value: 21 }, { value: 31 }, { value: 27 }, { value: 38 }, { value: 34 }, { value: 44 }];
  return <ChartContainer config={{ value: { label: 'Sales', color: 'var(--primary)' } } satisfies ChartConfig} className="h-[74px] w-[210px]"><LineChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}><Line type="monotone" dataKey="value" stroke="var(--color-value)" strokeWidth={2} dot={false} isAnimationActive animationDuration={850} /></LineChart></ChartContainer>;
}

export function MiniBars({ variant = 'sales' }: { variant?: 'sales' | 'growth' }) {
  const values = variant === 'growth' ? [[3, 3, 3], [4, 4, 4, 4], [6, 6, 6, 6, 6, 6], [4, 4, 4], [4, 4, 4, 4, 4], [7, 7, 7, 7, 7, 7, 7], [4, 4, 4, 4]] : miniBars;
  return <div className="ecommerce-mini-bars" aria-label={`${variant} trend chart`}>{values.map((column, index) => <span className={index === 5 ? 'is-active' : ''} key={index}>{column.map((_, dot) => <i key={dot} />)}</span>)}</div>;
}

export function OrderOverviewChart() {
  const comparison = orders.map((item, index) => ({ ...item, comparison: [100, 160, 120, 190, 145, 220, 180, 250, 195, 275, 235, 315, 280][index] }));
  return <ChartContainer config={{ orders: { label: 'Sales', color: 'var(--primary)' }, comparison: { label: 'Previous period', color: 'var(--primary)' } } satisfies ChartConfig} className="h-[230px] w-full">
    <LineChart data={comparison} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
      <XAxis dataKey="day" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} interval={2} />
      <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} width={35} ticks={[0, 100, 200, 300, 400]} tickFormatter={(value) => `${value / 10}k`} domain={[0, 450]} />
      <ReferenceLine x="Apr 14" stroke="var(--border)" strokeDasharray="4 4" />
      <ChartTooltip cursor={{ stroke: 'var(--primary)', strokeDasharray: '4 4' }} content={<ChartTooltipContent indicator="dot" />} />
      <Line type="monotone" dataKey="orders" stroke="var(--color-orders)" strokeWidth={2} dot={false} isAnimationActive animationDuration={950} />
      <Line type="monotone" dataKey="comparison" stroke="var(--color-comparison)" strokeOpacity={.25} strokeDasharray="3 3" strokeWidth={1.5} dot={false} isAnimationActive animationDuration={1050} />
    </LineChart>
  </ChartContainer>;
}

export function UserActivityChart() {
  const data = [
    { day: 'M', activity: 11 }, { day: 'T', activity: 15 }, { day: 'W', activity: 18 },
    { day: 'T2', activity: 16 }, { day: 'F', activity: 17 }, { day: 'S', activity: 22 }, { day: 'S2', activity: 14 },
  ];
  const config = { activity: { label: 'Activity', color: 'var(--primary)' } } satisfies ChartConfig;
  return <ChartContainer config={config} className="h-[200px] w-full" aria-label="User activity chart">
    <BarChart data={data} margin={{ top: 8, right: 14, left: 14, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
      <XAxis dataKey="day" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(value) => String(value).replace(/[0-9]/g, '')} />
      <YAxis hide domain={[0, 24]} />
      <ChartTooltip cursor={{ fill: 'var(--muted)', opacity: .25 }} content={<ChartTooltipContent indicator="dot" />} />
      <Bar dataKey="activity" fill="var(--color-activity)" radius={[3, 3, 0, 0]} maxBarSize={16} isAnimationActive animationDuration={700} />
    </BarChart>
  </ChartContainer>;
}

export function CustomerSegmentationChart() {
  const data = Array.from({ length: 48 }, (_, index) => ({ name: `segment-${index + 1}`, value: index < 31 ? 100 : index < 43 ? 62 : 34 }));
  const config = { value: { label: 'Customers', color: 'var(--primary)' } } satisfies ChartConfig;
  return <ChartContainer config={config} className="h-[190px] w-[190px]" aria-label="Customer segmentation chart">
    <RadialBarChart data={data} innerRadius="72%" outerRadius="92%" startAngle={90} endAngle={-270} barSize={6}>
      <RadialBar dataKey="value" background={{ fill: 'var(--border)' }} cornerRadius={3} fill="var(--color-value)" isAnimationActive animationDuration={800} />
      <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
    </RadialBarChart>
  </ChartContainer>;
}

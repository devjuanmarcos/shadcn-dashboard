import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowDownUp,
  ArrowRight,
  Box,
  ChevronDown,
  Ellipsis,
  Handbag,
  HardDrive,
  Info,
  Megaphone,
  ShoppingBag,
  Star,
  Users,
  WalletCards,
} from 'lucide-react';
import { Icon } from '@iconify/react';
import { SalesOverviewChart } from './analytics-charts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import analyticUser from '@/assets/images/backgrounds/analytic-user.svg';

export const chartData = [
  ['Jan 1', 7.098, 4.448, 4.448],
  ['Jan 4', 12.5, 7.8, 5.4],
  ['Jan 6', 9.8, 8.9, 7.2],
  ['Jan 8', 14.8, 9.6, 8.1],
  ['Jan 12', 10.6, 8.7, 6.4],
  ['Jan 16', 18.2, 10.8, 8.8],
  ['Jan 20', 13.4, 9.4, 7.1],
  ['Jan 24', 16.8, 11.2, 9.6],
  ['Jan 28', 15.1, 10.1, 8.4],
  ['Feb 1', 19.5, 11.8, 8.9],
  ['Feb 5', 17.8, 10.9, 9.2],
  ['Feb 8', 21.5, 12.6, 10.4],
].map(([date, teamA, teamB, teamC]) => ({
  date: String(date),
  teamA: Number(teamA),
  teamB: Number(teamB),
  teamC: Number(teamC),
}));

export const products = [
  {
    name: 'AeroBeat X9 Earbuds',
    description: 'High resolution drone',
    price: 1499,
    status: 'High Demand',
    rating: 4,
  },
  {
    name: 'DataDrive Secure X',
    description: 'External SSD 2TB',
    price: 199,
    status: 'Low Demand',
    rating: 4,
  },
  {
    name: 'FlexBook Infinity',
    description: 'Convertible laptop',
    price: 1499,
    status: 'High Demand',
    rating: 4,
  },
  {
    name: 'PulseFit Tracker 2',
    description: 'Advanced fitness watch',
    price: 1499,
    status: 'Low Demand',
    rating: 4,
  },
];

export const channels = [
  ['Website', '$4,385', '+4.7%'],
  ['Marketing', '$4,590', '+2.1%'],
  ['Affiliate', '$18,356', '+1.7%'],
];
type Product = (typeof products)[number];

export function DistributionTicks({
  active,
  highlightedGroup,
}: {
  active: number;
  highlightedGroup: number | null;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredGroup = hovered === null ? null : hovered < 20 ? 0 : hovered < 40 ? 1 : 2;
  const ticks = Array.from({ length: 60 }, (_, index) => {
    const angle = (index * 6 * Math.PI) / 180;
    const outer = 100;
    const inner = index < 18 ? 90 : 88;
    return {
      x1: 100 + Math.sin(angle) * inner,
      y1: 100 - Math.cos(angle) * inner,
      x2: 100 + Math.sin(angle) * outer,
      y2: 100 - Math.cos(angle) * outer,
      highlighted: index < 18 || Math.abs(index - active) < 3,
      group: index < 20 ? 0 : index < 40 ? 1 : 2,
    };
  });
  return (
    <svg
      className="analytics-distribution-svg"
      width="210"
      height="210"
      viewBox="0 0 200 200"
      aria-label="Sales distribution"
    >
      <g>
        {ticks.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className={`${tick.highlighted ? 'is-highlighted' : ''} ${hoveredGroup === tick.group ? 'is-group-hovered' : ''} ${highlightedGroup !== null && tick.group !== highlightedGroup ? 'is-dimmed' : ''}`}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
      </g>
    </svg>
  );
}

export function InsightBars() {
  const [hovered, setHovered] = useState<number | null>(null);
  const bars = Array.from({ length: 52 }, (_, index) => ({
    group: index < 30 ? 'Asia' : index < 42 ? 'USA' : 'Europe',
    value: index < 30 ? 60 : index < 42 ? 25 : 15,
  }));
  return (
    <div
      className="analytics-insight-bars flex items-end gap-px"
      aria-label="Regional revenue distribution"
    >
      {bars.map((bar, index) => (
        <span
          key={index}
          className={`analytics-insight-bar ${bar.group.toLowerCase()} ${hovered === index ? 'is-hovered' : ''}`}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
        >
          {hovered === index && (
            <span className="analytics-insight-tooltip">
              {bar.group}: {bar.value}%
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function CampaignIcon({ index }: { index: number }) {
  return (
    <Icon
      icon={['simple-icons:instagram', 'devicon:google', 'logos:facebook', 'pajamas:x'][index]}
      width="16"
      height="16"
    />
  );
}

export function AnalyticsHero() {
  return (
    <section className="analytics-hero analytics-surface-grid">
      <div className="analytics-hero-copy">
        <h1>Good Morning, Katrina</h1>
        <p>Stay informed with today’s analytics. Get a quick snapshot of key statistics.</p>
        <Button className="analytics-primary-button" type="button">
          View Full Report <ArrowRight size={17} />
        </Button>
      </div>
      <div className="analytics-hero-art">
        <img src={analyticUser} alt="Analytics workspace" />
      </div>
      <aside className="analytics-insight">
        <div className="analytics-section-heading">
          <Info size={16} /> Key Insights
        </div>
        <div className="analytics-insight-body">
          <strong>$20,320</strong>
          <p>
            <span>+40%</span> vs last month
          </p>
          <InsightBars />
          <div className="analytics-legend">
            <span>● Asia</span>
            <span>● USA</span>
            <span>● Europe</span>
          </div>
        </div>
      </aside>
    </section>
  );
}

export function SalesOverview({
  period,
  setPeriod,
  hoveredChannel,
  setHoveredChannel,
  selectedChannel,
  setSelectedChannel,
}: {
  period: string | null;
  setPeriod: (value: string | null) => void;
  hoveredChannel: number | null;
  setHoveredChannel: (value: number | null) => void;
  selectedChannel: number;
  setSelectedChannel: (value: number) => void;
}) {
  const selectedName = channels[selectedChannel][0];
  return (
    <section className="analytics-section analytics-surface-grid">
      <div className="analytics-section-heading">
        <Activity size={16} /> Sales Overview <span className="analytics-positive">↗ +18.0%</span>
      </div>
      <div className="analytics-sales-grid">
        <div className="analytics-chart-panel">
          <div className="analytics-chart-summary">
            <p className="analytics-eyebrow">Revenue Overview</p>
            <div className="analytics-revenue">
              <strong>$640,000</strong>
              <span>+18.0%</span>
              <small>vs last month</small>
            </div>
          </div>
          <div className="analytics-chart-controls">
            <div className="analytics-legend">
              <span>● Team A</span>
              <span>● Team B</span>
              <span>● Team C</span>
            </div>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="analytics-select" aria-label="Period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Last 30 Days">Last 30 Days</SelectItem>
                <SelectItem value="Last 7 Days">Last 7 Days</SelectItem>
                <SelectItem value="Last 90 Days">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="analytics-recharts">
            <SalesOverviewChart data={chartData} />
          </div>
        </div>
        <div className="analytics-distribution">
          <div className="analytics-section-heading">
            <HardDrive size={16} /> Sales Distribution
          </div>
          <div className="analytics-donut">
            <div className="analytics-donut-visual">
              <DistributionTicks
                active={selectedChannel * 10 + 1}
                highlightedGroup={hoveredChannel}
              />
              <div className="analytics-donut-center">
                <span className="analytics-wallet-icon">
                  <WalletCards size={16} />
                </span>
                <small>TOTAL REVENUE</small>
                <strong>$284,920.00</strong>
              </div>
            </div>
          </div>
          <div className="analytics-channel-list">
            {channels.map(([name, amount, change], index) => (
              <Button
                variant="ghost"
                type="button"
                className={`analytics-channel ${selectedName === name ? 'selected' : ''}`}
                aria-pressed={selectedName === name}
                aria-label={`Select ${name} channel`}
                onMouseEnter={() => setHoveredChannel(index)}
                onMouseLeave={() => setHoveredChannel(null)}
                onClick={() => setSelectedChannel(index)}
                key={name}
              >
                <span>{name}</span>
                <strong>{amount}</strong>
                <em>{change}</em>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MetricCard({
  icon: IconComponent,
  label,
  value,
  change,
  filled,
}: {
  icon: typeof Handbag;
  label: string;
  value: string;
  change: string;
  filled?: boolean;
}) {
  return (
    <article className="analytics-metric-card">
      <div className="analytics-metric-content">
        <div className="analytics-metric-topline">
          <div>
            <p className="analytics-eyebrow">{label}</p>
            <div className="analytics-metric-value-row">
              <h3>{value}</h3>
              <Badge
                variant={filled ? 'default' : 'outline'}
                className={filled ? 'analytics-badge-filled' : 'analytics-badge'}
              >
                {change}
              </Badge>
            </div>
          </div>
          <div className="analytics-metric-icon">
            <IconComponent size={16} />
          </div>
        </div>
        <Button variant="outline" className="analytics-outline-button" type="button">
          See Statistics <ArrowRight size={18} />
        </Button>
      </div>
    </article>
  );
}
export function MetricGrid() {
  return (
    <section className="analytics-metric-grid">
      <MetricCard icon={Handbag} label="Weekly sales" value="714k" change="40%" filled />
      <MetricCard icon={Users} label="New users" value="1.35m" change="20%" />
      <MetricCard icon={Box} label="Purchase Orders" value="1.72m" change="40%" filled />
    </section>
  );
}

export function CampaignPerformance() {
  return (
    <section className="analytics-section analytics-campaigns">
      <div className="analytics-section-heading">
        <Megaphone size={16} /> Campaign Performance
      </div>
      <div className="analytics-campaign-list">
        {[
          ['Instagram', '8.49k users', 'Completed'],
          ['Google', '9.12k users', 'Running'],
          ['Facebook', '6.98k users', 'Stopped'],
          ['X/Twitter', '8.92k users', 'Stopped'],
        ].map(([name, users, status], index) => (
          <div className="analytics-campaign" key={name}>
            <div className="analytics-campaign-brand">
              <span className={`analytics-campaign-icon campaign-${index}`}>
                <CampaignIcon index={index} />
              </span>
              <div>
                <h5>{name}</h5>
                <small>{users}</small>
              </div>
            </div>
            <Badge
              variant="default"
              className={`analytics-campaign-status ${status.toLowerCase()}`}
            >
              {status}
            </Badge>
            {index < 4 && <span className="analytics-campaign-separator" />}
          </div>
        ))}
      </div>
      <Button variant="outline" className="analytics-text-button" type="button">
        See Report <ArrowRight size={18} />
      </Button>
    </section>
  );
}

export function TopSellingProducts() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [sort, setSort] = useState<{ key: keyof Product; direction: 'asc' | 'desc' }>({
    key: 'name',
    direction: 'asc',
  });
  const sortedProducts = useMemo(
    () =>
      [...products].sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        const result =
          typeof av === 'number' && typeof bv === 'number'
            ? av - bv
            : String(av).localeCompare(String(bv));
        return sort.direction === 'asc' ? result : -result;
      }),
    [sort],
  );
  const toggleSort = (key: keyof Product) =>
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  return (
    <section className="analytics-section analytics-products">
      <div className="analytics-section-heading">
        <ShoppingBag size={16} /> Top Selling Products
      </div>
      <div className="analytics-table-wrap">
        <table>
          <thead>
            <tr>
              <th>
                <Checkbox
                  aria-label="Select all products"
                  checked={selectedRows.length === products.length}
                  onCheckedChange={(checked) =>
                    setSelectedRows(checked ? products.map((product) => product.name) : [])
                  }
                />
              </th>
              {(['name', 'rating', 'price', 'status'] as const).map((key) => (
                <th key={key}>
                  <Button
                    variant="ghost"
                    className="analytics-sort-button"
                    onClick={() => toggleSort(key)}
                  >
                    {key === 'name' ? 'Item' : key[0].toUpperCase() + key.slice(1)}{' '}
                    <ArrowDownUp size={16} />
                  </Button>
                </th>
              ))}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedProducts.map((product) => (
              <tr key={product.name}>
                <td>
                  <Checkbox
                    aria-label={`Select ${product.name}`}
                    checked={selectedRows.includes(product.name)}
                    onCheckedChange={(checked) =>
                      setSelectedRows((rows) =>
                        checked
                          ? [...rows, product.name]
                          : rows.filter((row) => row !== product.name),
                      )
                    }
                  />
                </td>
                <td>
                  <strong>{product.name}</strong>
                  <small>{product.description}</small>
                </td>
                <td>
                  <span className="analytics-stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={16}
                        fill={index < product.rating ? 'currentColor' : 'none'}
                        className={index < product.rating ? '' : 'empty'}
                      />
                    ))}
                  </span>
                </td>
                <td>${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td>
                  <Badge
                    variant="default"
                    className={`analytics-status ${product.status === 'High Demand' ? 'high' : 'low'}`}
                  >
                    {product.status}
                  </Badge>
                </td>
                <td>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="analytics-row-action"
                          aria-label={`Open ${product.name} actions`}
                        />
                      }
                    >
                      <Ellipsis size={18} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit item</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="analytics-table-footer">
        <span>
          Show{' '}
          <button type="button" className="analytics-page-size">
            5 <ChevronDown size={14} />
          </button>{' '}
          per page
        </span>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" text="" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" text="" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </section>
  );
}

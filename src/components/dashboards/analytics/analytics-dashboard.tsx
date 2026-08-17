import { useState } from 'react';
import StyleDivider from '@/components/shared/StyleDivider';
import {
  AnalyticsHero,
  CampaignPerformance,
  MetricGrid,
  SalesOverview,
  TopSellingProducts,
} from './analytics-sections';

/**
 * Composition root for the Analytics route.
 * Section behavior lives in analytics-sections.tsx so future dashboard routes
 * can reuse the same visual and interaction patterns without copying the page.
 */
export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState<string | null>('Last 30 Days');
  const [selectedChannel, setSelectedChannel] = useState(0);
  const [hoveredChannel, setHoveredChannel] = useState<number | null>(null);

  return (
    <main className="analytics-page">
      <AnalyticsHero />
      <StyleDivider />

      <SalesOverview
        period={period}
        setPeriod={setPeriod}
        hoveredChannel={hoveredChannel}
        setHoveredChannel={setHoveredChannel}
        selectedChannel={selectedChannel}
        setSelectedChannel={setSelectedChannel}
      />
      <StyleDivider />

      <MetricGrid />
      <StyleDivider />

      <div className="analytics-lower-grid">
        <CampaignPerformance />
        <TopSellingProducts />
      </div>
    </main>
  );
}

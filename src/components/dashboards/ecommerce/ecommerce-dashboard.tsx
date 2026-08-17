import StyleDivider from '@/components/shared/StyleDivider';
import { EcommerceLowerCards, EcommerceMetrics, EcommerceMiddle, EcommerceTopCards, RecentOrders } from './ecommerce-sections';
import './ecommerce.css';

export default function EcommerceDashboard() { return <main className="ecommerce-page"><EcommerceTopCards /><StyleDivider /><EcommerceMiddle /><StyleDivider /><EcommerceMetrics /><StyleDivider /><RecentOrders /><StyleDivider /><EcommerceLowerCards /></main>; }

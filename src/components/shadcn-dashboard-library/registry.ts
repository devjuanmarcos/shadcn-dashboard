import type { ComponentType } from 'react';

export type ComponentLicense = 'Free' | 'Pro';

export interface DashboardComponentVariant {
  id: string;
  name: string;
  component: string;
  slug: string;
  category: 'visualization' | 'ui' | 'input';
  license: ComponentLicense;
  sourceUrl: string;
  implementation?: ComponentType;
  status: 'pending' | 'collected' | 'adapted' | 'validated' | 'blocked-license';
}

/**
 * Registry entries are appended as variants are collected. Keeping this
 * registry explicit makes missing variants visible to the showcase and audit.
 */
export const dashboardComponentRegistry: DashboardComponentVariant[] = [];

/** Variants promoted to the local design-system layer after initial validation. */
export const adaptedVariantIds = [
  'button-01',
  'badge-01',
  'input-16',
  'select-01',
  'checkbox-01',
  'checkbox-02',
  'tabs-03',
  'dialog-01',
  'popover-01',
  'tooltip-02',
  'calendar-01',
  'pagination-01',
  'area-chart-01',
  'bar-chart-05',
  'line-chart-03',
  'pie-chart-04',
  'radar-chart-01',
  'radial-chart-01',
  'accordion-01',
  'alert-01',
  'carousel-01',
  'progress-01',
  'skeleton-02',
  'spinner-01',
  'sonner-03',
  'radio-group-03',
  'combobox-01',
  'date-picker-01',
  'input-mask-01',
  'input-otp-01',
  'file-upload-01',
  'progress-04',
] as const;

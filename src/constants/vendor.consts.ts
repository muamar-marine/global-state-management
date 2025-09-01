import type { TagProps } from 'antd';

export const kVendorStatus = {
  active: 'Active',
  inactive: 'Inactive',
  created: 'Created',
} as const;

export const kVendorType = {
  agency: 'Agency',
  consultant: 'Consultant',
  contractor: 'Contractor',
  logistics: 'Logistics',
  technology: 'Technology',
} as const;

export const kVendorStatusColor: Record<
  keyof typeof kVendorStatus,
  TagProps['color']
> = {
  active: 'green-inverse',
  inactive: 'red-inverse',
  created: 'blue-inverse',
};

export const CHART_COLORS = {
  primary: '#1e2a6e',
  secondary: '#06b6d4',
  accent: '#22d3ee',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1',
  teal: '#14b8a6'
};

export const CATEGORY_COLORS = {
  Technology: '#6366f1',
  'Office Supplies': '#10b981',
  Furniture: '#f59e0b'
};

export const REGION_COLORS = {
  Jakarta: '#1e2a6e',
  Bogor: '#06b6d4',
  Bandung: '#8b5cf6',
  Surabaya: '#f59e0b',
  Medan: '#ef4444'
};

export const SEGMENT_COLORS = {
  Consumer: '#6366f1',
  Corporate: '#06b6d4',
  'Home Office': '#10b981'
};

export const PIE_COLORS = ['#1e2a6e', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'];

export function formatAxisValue(value) {
  if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
  if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value;
}

export function getChartMargin() {
  return { top: 10, right: 30, left: 10, bottom: 10 };
}

export const chartAnimationConfig = {
  duration: 800,
  easing: 'ease-in-out'
};

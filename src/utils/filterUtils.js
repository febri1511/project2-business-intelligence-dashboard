export function applyFilters(data, filters) {
  let filtered = [...data];

  if (filters.dateRange && filters.dateRange.start) {
    filtered = filtered.filter(d => d.order_date >= filters.dateRange.start);
  }
  if (filters.dateRange && filters.dateRange.end) {
    filtered = filtered.filter(d => d.order_date <= filters.dateRange.end);
  }
  if (filters.region && filters.region !== 'All') {
    filtered = filtered.filter(d => d.region === filters.region);
  }
  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter(d => d.category === filters.category);
  }
  if (filters.segment && filters.segment !== 'All') {
    filtered = filtered.filter(d => d.customer_segment === filters.segment);
  }
  if (filters.paymentMethod && filters.paymentMethod !== 'All') {
    filtered = filtered.filter(d => d.payment_method === filters.paymentMethod);
  }
  if (filters.search && filters.search.trim()) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(d =>
      d.product_name.toLowerCase().includes(searchLower) ||
      d.customer_name.toLowerCase().includes(searchLower) ||
      d.city.toLowerCase().includes(searchLower) ||
      d.order_id.toLowerCase().includes(searchLower)
    );
  }

  return filtered;
}

export function getUniqueValues(data, field) {
  return [...new Set(data.map(d => d[field]))].sort();
}

export const defaultFilters = {
  dateRange: { start: '', end: '' },
  region: 'All',
  category: 'All',
  segment: 'All',
  paymentMethod: 'All',
  search: ''
};

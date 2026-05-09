import { format, parseISO, startOfMonth, endOfMonth, subMonths, differenceInMonths } from 'date-fns';

export function calculateKPIs(data) {
  if (!data || data.length === 0) return null;

  const totalRevenue = data.reduce((sum, d) => sum + d.sales, 0);
  const totalProfit = data.reduce((sum, d) => sum + d.profit, 0);
  const totalOrders = data.length;
  const uniqueCustomers = new Set(data.map(d => d.customer_name)).size;
  const avgOrderValue = totalRevenue / totalOrders;
  const profitMargin = (totalProfit / totalRevenue) * 100;

  // Calculate growth - compare last month vs previous month
  const dates = data.map(d => new Date(d.order_date));
  const maxDate = new Date(Math.max(...dates));
  const lastMonthStart = startOfMonth(maxDate);
  const prevMonthStart = startOfMonth(subMonths(maxDate, 1));
  const prevMonthEnd = endOfMonth(subMonths(maxDate, 1));

  const lastMonthRevenue = data
    .filter(d => new Date(d.order_date) >= lastMonthStart)
    .reduce((sum, d) => sum + d.sales, 0);

  const prevMonthRevenue = data
    .filter(d => {
      const date = new Date(d.order_date);
      return date >= prevMonthStart && date <= prevMonthEnd;
    })
    .reduce((sum, d) => sum + d.sales, 0);

  const revenueGrowth = prevMonthRevenue > 0 
    ? ((lastMonthRevenue - prevMonthRevenue) / prevMonthRevenue) * 100 
    : 0;

  // Monthly growth average
  const monthlyData = getMonthlyRevenue(data);
  let totalGrowth = 0;
  let growthCount = 0;
  for (let i = 1; i < monthlyData.length; i++) {
    if (monthlyData[i - 1].revenue > 0) {
      totalGrowth += ((monthlyData[i].revenue - monthlyData[i - 1].revenue) / monthlyData[i - 1].revenue) * 100;
      growthCount++;
    }
  }
  const monthlyGrowth = growthCount > 0 ? totalGrowth / growthCount : 0;

  return {
    totalRevenue,
    totalProfit,
    totalOrders,
    totalCustomers: uniqueCustomers,
    avgOrderValue,
    profitMargin,
    revenueGrowth,
    monthlyGrowth
  };
}

export function getMonthlyRevenue(data) {
  const monthly = {};
  data.forEach(d => {
    const month = d.order_date.substring(0, 7);
    if (!monthly[month]) {
      monthly[month] = { month, revenue: 0, profit: 0, orders: 0 };
    }
    monthly[month].revenue += d.sales;
    monthly[month].profit += d.profit;
    monthly[month].orders += 1;
  });
  return Object.values(monthly).sort((a, b) => a.month.localeCompare(b.month));
}

export function getRevenueByCategory(data) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.category]) grouped[d.category] = { category: d.category, revenue: 0, profit: 0 };
    grouped[d.category].revenue += d.sales;
    grouped[d.category].profit += d.profit;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue);
}

export function getRevenueByRegion(data) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.region]) grouped[d.region] = { region: d.region, revenue: 0, profit: 0, orders: 0 };
    grouped[d.region].revenue += d.sales;
    grouped[d.region].profit += d.profit;
    grouped[d.region].orders += 1;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue);
}

export function getRevenueBySegment(data) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.customer_segment]) {
      grouped[d.customer_segment] = { segment: d.customer_segment, revenue: 0, profit: 0, customers: new Set() };
    }
    grouped[d.customer_segment].revenue += d.sales;
    grouped[d.customer_segment].profit += d.profit;
    grouped[d.customer_segment].customers.add(d.customer_name);
  });
  return Object.values(grouped).map(g => ({
    segment: g.segment,
    revenue: g.revenue,
    profit: g.profit,
    customers: g.customers.size
  })).sort((a, b) => b.revenue - a.revenue);
}

export function getTopProducts(data, limit = 10) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.product_name]) {
      grouped[d.product_name] = { product: d.product_name, revenue: 0, profit: 0, quantity: 0, category: d.category };
    }
    grouped[d.product_name].revenue += d.sales;
    grouped[d.product_name].profit += d.profit;
    grouped[d.product_name].quantity += d.quantity;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}

export function getTopCustomers(data, limit = 10) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.customer_name]) {
      grouped[d.customer_name] = { customer: d.customer_name, revenue: 0, profit: 0, orders: 0, segment: d.customer_segment };
    }
    grouped[d.customer_name].revenue += d.sales;
    grouped[d.customer_name].profit += d.profit;
    grouped[d.customer_name].orders += 1;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}

export function getTopCities(data, limit = 10) {
  const grouped = {};
  data.forEach(d => {
    if (!grouped[d.city]) {
      grouped[d.city] = { city: d.city, region: d.region, revenue: 0, profit: 0, orders: 0 };
    }
    grouped[d.city].revenue += d.sales;
    grouped[d.city].profit += d.profit;
    grouped[d.city].orders += 1;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}

export function getSubCategoryPerformance(data) {
  const grouped = {};
  data.forEach(d => {
    const key = `${d.category} - ${d.sub_category}`;
    if (!grouped[key]) {
      grouped[key] = { subCategory: d.sub_category, category: d.category, revenue: 0, profit: 0, quantity: 0 };
    }
    grouped[key].revenue += d.sales;
    grouped[key].profit += d.profit;
    grouped[key].quantity += d.quantity;
  });
  return Object.values(grouped).sort((a, b) => b.revenue - a.revenue);
}

export function getCustomerMetrics(data) {
  const customerOrders = {};
  data.forEach(d => {
    if (!customerOrders[d.customer_name]) customerOrders[d.customer_name] = 0;
    customerOrders[d.customer_name]++;
  });
  
  const totalCustomers = Object.keys(customerOrders).length;
  const repeatCustomers = Object.values(customerOrders).filter(o => o > 1).length;
  const repeatRate = (repeatCustomers / totalCustomers) * 100;
  const avgRevenuePerCustomer = data.reduce((sum, d) => sum + d.sales, 0) / totalCustomers;

  return {
    totalCustomers,
    repeatCustomers,
    repeatRate,
    avgRevenuePerCustomer
  };
}

export function formatCurrency(value) {
  if (value >= 1000000000) return `Rp ${(value / 1000000000).toFixed(1)}B`;
  if (value >= 1000000) return `Rp ${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `Rp ${(value / 1000).toFixed(0)}K`;
  return `Rp ${value.toLocaleString('id-ID')}`;
}

export function formatNumber(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toLocaleString('id-ID');
}

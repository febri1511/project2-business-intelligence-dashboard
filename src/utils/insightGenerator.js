import { getMonthlyRevenue, getRevenueByCategory, getRevenueByRegion, getTopProducts, getCustomerMetrics } from './analyticsUtils';

export function generateInsights(data) {
  if (!data || data.length === 0) return [];
  
  const insights = [];
  
  // Category insights
  const categoryData = getRevenueByCategory(data);
  if (categoryData.length > 0) {
    const topCategory = categoryData[0];
    const totalRevenue = categoryData.reduce((sum, c) => sum + c.revenue, 0);
    const pct = ((topCategory.revenue / totalRevenue) * 100).toFixed(1);
    insights.push({
      type: 'revenue',
      icon: 'TrendingUp',
      title: 'Top Revenue Category',
      description: `${topCategory.category} menghasilkan revenue tertinggi sebesar ${pct}% dari total revenue.`,
      priority: 'high'
    });
  }

  // Region insights
  const regionData = getRevenueByRegion(data);
  if (regionData.length > 0) {
    const topRegion = regionData[0];
    insights.push({
      type: 'region',
      icon: 'MapPin',
      title: 'Top Performing Region',
      description: `${topRegion.region} memiliki profit tertinggi dengan ${topRegion.orders.toLocaleString()} orders.`,
      priority: 'high'
    });
  }

  // Product insights
  const topProducts = getTopProducts(data, 5);
  if (topProducts.length > 0) {
    insights.push({
      type: 'product',
      icon: 'Package',
      title: 'Best Selling Product',
      description: `${topProducts[0].product} adalah produk dengan penjualan tertinggi (${topProducts[0].quantity.toLocaleString()} units terjual).`,
      priority: 'medium'
    });
  }

  // Monthly trend insight
  const monthlyData = getMonthlyRevenue(data);
  if (monthlyData.length >= 2) {
    const lastMonth = monthlyData[monthlyData.length - 1];
    const prevMonth = monthlyData[monthlyData.length - 2];
    const growth = ((lastMonth.revenue - prevMonth.revenue) / prevMonth.revenue * 100).toFixed(1);
    
    if (growth > 0) {
      insights.push({
        type: 'growth',
        icon: 'ArrowUpRight',
        title: 'Revenue Growth',
        description: `Revenue meningkat ${growth}% dibanding bulan sebelumnya. Trend positif berlanjut.`,
        priority: 'high'
      });
    } else {
      insights.push({
        type: 'decline',
        icon: 'ArrowDownRight',
        title: 'Revenue Alert',
        description: `Revenue menurun ${Math.abs(growth)}% dibanding bulan sebelumnya. Perlu evaluasi strategi.`,
        priority: 'critical'
      });
    }
  }

  // Customer insights
  const customerMetrics = getCustomerMetrics(data);
  insights.push({
    type: 'customer',
    icon: 'Users',
    title: 'Customer Retention',
    description: `${customerMetrics.repeatRate.toFixed(1)}% customers melakukan repeat order. Rata-rata revenue per customer Rp ${Math.round(customerMetrics.avgRevenuePerCustomer / 1000000).toLocaleString()}M.`,
    priority: 'medium'
  });

  // Profit margin insight
  const totalRevenue = data.reduce((sum, d) => sum + d.sales, 0);
  const totalProfit = data.reduce((sum, d) => sum + d.profit, 0);
  const profitMargin = (totalProfit / totalRevenue * 100).toFixed(1);
  insights.push({
    type: 'profit',
    icon: 'DollarSign',
    title: 'Profit Margin Analysis',
    description: `Overall profit margin adalah ${profitMargin}%. ${profitMargin > 15 ? 'Margin sehat dan stabil.' : 'Perlu optimasi pricing strategy.'}`,
    priority: profitMargin > 15 ? 'medium' : 'high'
  });

  // Seasonal insight
  const q4Data = data.filter(d => {
    const month = new Date(d.order_date).getMonth();
    return month >= 9 && month <= 11;
  });
  const q4Revenue = q4Data.reduce((sum, d) => sum + d.sales, 0);
  const avgQuarterRevenue = totalRevenue / 4;
  if (q4Revenue > avgQuarterRevenue * 1.1) {
    insights.push({
      type: 'seasonal',
      icon: 'Calendar',
      title: 'Seasonal Pattern Detected',
      description: `Q4 menunjukkan peningkatan revenue ${((q4Revenue / avgQuarterRevenue - 1) * 100).toFixed(0)}% di atas rata-rata. Optimalkan inventory untuk Q4.`,
      priority: 'medium'
    });
  }

  // Payment method insight
  const paymentMethods = {};
  data.forEach(d => {
    if (!paymentMethods[d.payment_method]) paymentMethods[d.payment_method] = 0;
    paymentMethods[d.payment_method]++;
  });
  const topPayment = Object.entries(paymentMethods).sort((a, b) => b[1] - a[1])[0];
  if (topPayment) {
    const pct = ((topPayment[1] / data.length) * 100).toFixed(1);
    insights.push({
      type: 'payment',
      icon: 'CreditCard',
      title: 'Payment Preference',
      description: `${topPayment[0]} adalah metode pembayaran paling populer (${pct}% transaksi). Pastikan integrasi optimal.`,
      priority: 'low'
    });
  }

  return insights;
}

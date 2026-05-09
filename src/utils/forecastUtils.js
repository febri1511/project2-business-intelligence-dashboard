/**
 * Simple forecasting utilities using moving average and trend projection
 */

export function movingAverage(data, windowSize = 3) {
  const result = [];
  for (let i = 0; i < data.length; i++) {
    if (i < windowSize - 1) {
      result.push(null);
    } else {
      let sum = 0;
      for (let j = 0; j < windowSize; j++) {
        sum += data[i - j];
      }
      result.push(sum / windowSize);
    }
  }
  return result;
}

export function linearTrend(data) {
  const n = data.length;
  if (n < 2) return { slope: 0, intercept: data[0] || 0 };
  
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += data[i];
    sumXY += i * data[i];
    sumX2 += i * i;
  }
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  return { slope, intercept };
}

export function generateForecast(monthlyData, forecastMonths = 3) {
  if (!monthlyData || monthlyData.length < 3) return [];
  
  const revenues = monthlyData.map(d => d.revenue);
  const profits = monthlyData.map(d => d.profit);
  
  const revenueTrend = linearTrend(revenues);
  const profitTrend = linearTrend(profits);
  
  // Use weighted combination of moving average and trend
  const revenueMA = movingAverage(revenues, 3);
  const profitMA = movingAverage(profits, 3);
  
  const lastRevenueMA = revenueMA.filter(v => v !== null).slice(-1)[0] || revenues[revenues.length - 1];
  const lastProfitMA = profitMA.filter(v => v !== null).slice(-1)[0] || profits[profits.length - 1];
  
  const forecast = [];
  const lastMonth = monthlyData[monthlyData.length - 1].month;
  const [year, month] = lastMonth.split('-').map(Number);
  
  for (let i = 1; i <= forecastMonths; i++) {
    const newMonth = month + i;
    const forecastYear = year + Math.floor((newMonth - 1) / 12);
    const forecastMonth = ((newMonth - 1) % 12) + 1;
    const monthStr = `${forecastYear}-${String(forecastMonth).padStart(2, '0')}`;
    
    const trendRevenue = revenueTrend.slope * (revenues.length + i - 1) + revenueTrend.intercept;
    const trendProfit = profitTrend.slope * (profits.length + i - 1) + profitTrend.intercept;
    
    // Weighted average: 60% trend, 40% moving average projection
    const forecastRevenue = Math.round(trendRevenue * 0.6 + lastRevenueMA * 0.4);
    const forecastProfit = Math.round(trendProfit * 0.6 + lastProfitMA * 0.4);
    
    forecast.push({
      month: monthStr,
      revenue: Math.max(0, forecastRevenue),
      profit: Math.max(0, forecastProfit),
      isForecast: true
    });
  }
  
  return forecast;
}

export function getConfidenceInterval(value, uncertainty = 0.15) {
  return {
    lower: Math.round(value * (1 - uncertainty)),
    upper: Math.round(value * (1 + uncertainty))
  };
}

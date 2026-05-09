import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { getMonthlyRevenue, formatCurrency } from '../utils/analyticsUtils';
import { generateForecast } from '../utils/forecastUtils';
import { formatAxisValue, CHART_COLORS } from '../utils/chartUtils';
import { TrendingUp, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  const isForecast = payload[0]?.payload?.isForecast;
  return (
    <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
        {label} {isForecast && <span className="text-cyan-500">(Forecast)</span>}
      </p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function ForecastChart({ data }) {
  const monthlyData = getMonthlyRevenue(data);
  const forecast = generateForecast(monthlyData, 3);
  
  // Combine actual and forecast data
  const combinedData = [
    ...monthlyData.map(d => ({ ...d, month: d.month.substring(2), isForecast: false })),
    ...forecast.map(d => ({ ...d, month: d.month.substring(2), forecastRevenue: d.revenue, forecastProfit: d.profit }))
  ];

  // Add bridge point - last actual data connects to first forecast
  if (monthlyData.length > 0 && forecast.length > 0) {
    const lastActual = combinedData[monthlyData.length - 1];
    const firstForecast = combinedData[monthlyData.length];
    if (firstForecast) {
      firstForecast.revenue = lastActual.revenue;
      firstForecast.profit = lastActual.profit;
    }
  }

  const lastActualMonth = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].month.substring(2) : '';

  return (
    <div className={clsx(
      'rounded-2xl p-5',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50'
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue & Profit Forecast</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">3-month projection using trend analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 text-xs font-medium">
          <AlertCircle className="w-3 h-3" />
          Forecast
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={combinedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis tickFormatter={formatAxisValue} tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {lastActualMonth && (
              <ReferenceLine x={lastActualMonth} stroke="#94a3b8" strokeDasharray="5 5" label="" />
            )}
            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue (Actual)"
              stroke={CHART_COLORS.primary}
              strokeWidth={2.5}
              dot={{ r: 3, fill: CHART_COLORS.primary }}
              animationDuration={1000}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="profit"
              name="Profit (Actual)"
              stroke={CHART_COLORS.success}
              strokeWidth={2.5}
              dot={{ r: 3, fill: CHART_COLORS.success }}
              animationDuration={1200}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="forecastRevenue"
              name="Revenue (Forecast)"
              stroke={CHART_COLORS.primary}
              strokeWidth={2}
              strokeDasharray="8 4"
              dot={{ r: 4, fill: CHART_COLORS.primary, strokeDasharray: '' }}
              animationDuration={1400}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="forecastProfit"
              name="Profit (Forecast)"
              stroke={CHART_COLORS.success}
              strokeWidth={2}
              strokeDasharray="8 4"
              dot={{ r: 4, fill: CHART_COLORS.success, strokeDasharray: '' }}
              animationDuration={1600}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast Summary */}
      {forecast.length > 0 && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {forecast.map((f, i) => (
            <div key={i} className="p-3 rounded-xl bg-gray-50 dark:bg-slate-700/30 border border-gray-100 dark:border-gray-600/30">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{f.month}</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Revenue: {formatCurrency(f.revenue)}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Profit: {formatCurrency(f.profit)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

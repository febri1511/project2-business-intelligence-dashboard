import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatAxisValue, CHART_COLORS } from '../utils/chartUtils';
import { getMonthlyRevenue, formatCurrency } from '../utils/analyticsUtils';
import clsx from 'clsx';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          Profit: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function ProfitChart({ data }) {
  const monthlyData = getMonthlyRevenue(data);
  const chartData = monthlyData.map(d => ({
    ...d,
    month: d.month.substring(2)
  }));

  return (
    <div className={clsx(
      'rounded-2xl p-5 transition-all duration-300',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50',
      'hover:shadow-lg'
    )}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profit Analysis</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monthly profit breakdown</p>
        </div>
      </div>
      
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis 
              tickFormatter={formatAxisValue}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="profit" 
              radius={[6, 6, 0, 0]}
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={index} 
                  fill={entry.profit > 0 ? CHART_COLORS.secondary : CHART_COLORS.danger} 
                  opacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

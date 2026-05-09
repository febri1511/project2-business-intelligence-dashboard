import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getRevenueByRegion, formatCurrency } from '../utils/analyticsUtils';
import { formatAxisValue, REGION_COLORS, PIE_COLORS } from '../utils/chartUtils';
import clsx from 'clsx';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload[0]) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
      <p className="text-sm font-medium text-gray-900 dark:text-white">{data.region}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Revenue: {formatCurrency(data.revenue)}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Profit: {formatCurrency(data.profit)}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Orders: {data.orders.toLocaleString()}</p>
    </div>
  );
}

export default function RegionChart({ data }) {
  const regionData = getRevenueByRegion(data);

  return (
    <div className={clsx(
      'rounded-2xl p-5 transition-all duration-300',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50',
      'hover:shadow-lg'
    )}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue by Region</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Regional sales performance</p>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={regionData} layout="vertical" margin={{ top: 0, right: 10, left: 60, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} horizontal={false} />
            <XAxis 
              type="number" 
              tickFormatter={formatAxisValue}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <YAxis 
              type="category" 
              dataKey="region"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]} animationDuration={1000}>
              {regionData.map((entry, index) => (
                <Cell key={index} fill={REGION_COLORS[entry.region] || PIE_COLORS[index]} opacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

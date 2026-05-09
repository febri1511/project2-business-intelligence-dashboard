import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getRevenueByCategory, formatCurrency } from '../utils/analyticsUtils';
import { CATEGORY_COLORS, PIE_COLORS } from '../utils/chartUtils';
import clsx from 'clsx';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload[0]) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
      <p className="text-sm font-medium text-gray-900 dark:text-white">{data.category}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Revenue: {formatCurrency(data.revenue)}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">Profit: {formatCurrency(data.profit)}</p>
    </div>
  );
}

function CustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export default function CategoryChart({ data }) {
  const categoryData = getRevenueByCategory(data);
  const colors = categoryData.map(d => CATEGORY_COLORS[d.category] || PIE_COLORS[0]);

  return (
    <div className={clsx(
      'rounded-2xl p-5 transition-all duration-300',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50',
      'hover:shadow-lg'
    )}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue by Category</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Product category distribution</p>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="revenue"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={50}
              labelLine={false}
              label={CustomLabel}
              animationDuration={1000}
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={colors[index]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span className="text-sm text-gray-600 dark:text-gray-300">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

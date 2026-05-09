import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { getTopProducts, getSubCategoryPerformance, getRevenueByCategory, formatCurrency } from '../utils/analyticsUtils';
import { formatAxisValue, CATEGORY_COLORS, PIE_COLORS } from '../utils/chartUtils';
import { Package, TrendingUp, TrendingDown, Award } from 'lucide-react';
import clsx from 'clsx';

export default function ProductAnalytics({ data }) {
  const topProducts = getTopProducts(data, 10);
  const subCategoryData = getSubCategoryPerformance(data);
  const categoryData = getRevenueByCategory(data);
  
  // Worst performing (lowest profit)
  const allProducts = getTopProducts(data, 100);
  const worstProducts = [...allProducts].sort((a, b) => a.profit - b.profit).slice(0, 5);
  
  // Most profitable
  const mostProfitable = [...allProducts].sort((a, b) => b.profit - a.profit).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top Products Chart */}
      <div className={clsx(
        'rounded-2xl p-5',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50'
      )}>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top 10 Products by Revenue</h3>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topProducts} layout="vertical" margin={{ top: 0, right: 10, left: 120, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} horizontal={false} />
              <XAxis type="number" tickFormatter={formatAxisValue} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis 
                type="category" 
                dataKey="product" 
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                width={120}
                axisLine={false}
              />
              <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ borderRadius: '12px' }} />
              <Bar dataKey="revenue" radius={[0, 6, 6, 0]} animationDuration={1000}>
                {topProducts.map((entry, index) => (
                  <Cell key={index} fill={CATEGORY_COLORS[entry.category] || PIE_COLORS[index % PIE_COLORS.length]} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Profitable Products */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Most Profitable</h3>
          </div>
          <div className="space-y-3">
            {mostProfitable.map((product, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs font-bold text-emerald-600 dark:text-emerald-400">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{product.product}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{product.category}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(product.profit)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Worst Performing Products */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-rose-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Lowest Profit Products</h3>
          </div>
          <div className="space-y-3">
            {worstProducts.map((product, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-xs font-bold text-rose-600 dark:text-rose-400">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{product.product}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{product.category}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">{formatCurrency(product.profit)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className={clsx(
        'rounded-2xl p-5',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50'
      )}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categoryData.map((cat, i) => (
            <div key={i} className="p-4 rounded-xl bg-gray-50 dark:bg-slate-700/30 border border-gray-100 dark:border-gray-600/30">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[cat.category] }}></div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{cat.category}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Revenue</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{formatCurrency(cat.revenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Profit</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{formatCurrency(cat.profit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Margin</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{((cat.profit / cat.revenue) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-Category Table */}
      <div className={clsx(
        'rounded-2xl p-5 overflow-hidden',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50'
      )}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sub-Category Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Sub-Category</th>
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Category</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Revenue</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Profit</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Margin</th>
              </tr>
            </thead>
            <tbody>
              {subCategoryData.slice(0, 15).map((item, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-slate-700/30">
                  <td className="py-3 px-2 font-medium text-gray-900 dark:text-white">{item.subCategory}</td>
                  <td className="py-3 px-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ 
                      backgroundColor: `${CATEGORY_COLORS[item.category]}20`,
                      color: CATEGORY_COLORS[item.category]
                    }}>
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-gray-700 dark:text-gray-300">{formatCurrency(item.revenue)}</td>
                  <td className="py-3 px-2 text-right text-gray-700 dark:text-gray-300">{formatCurrency(item.profit)}</td>
                  <td className="py-3 px-2 text-right">
                    <span className={clsx(
                      'text-sm font-medium',
                      (item.profit / item.revenue) > 0.2 ? 'text-emerald-600' : 'text-amber-600'
                    )}>
                      {((item.profit / item.revenue) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

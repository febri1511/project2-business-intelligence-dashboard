import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { getRevenueByRegion, getTopCities, formatCurrency } from '../utils/analyticsUtils';
import { formatAxisValue, REGION_COLORS, PIE_COLORS } from '../utils/chartUtils';
import { MapPin, TrendingUp } from 'lucide-react';
import clsx from 'clsx';

export default function RegionalAnalytics({ data }) {
  const regionData = getRevenueByRegion(data);
  const topCities = getTopCities(data, 10);
  
  // Regional comparison data for radar chart
  const maxRevenue = Math.max(...regionData.map(r => r.revenue));
  const radarData = regionData.map(r => ({
    region: r.region,
    revenue: Math.round((r.revenue / maxRevenue) * 100),
    profit: Math.round((r.profit / Math.max(...regionData.map(x => x.profit))) * 100),
    orders: Math.round((r.orders / Math.max(...regionData.map(x => x.orders))) * 100),
  }));

  return (
    <div className="space-y-6">
      {/* Region Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {regionData.map((region, i) => (
          <div key={i} className={clsx(
            'rounded-2xl p-4 border',
            'bg-white dark:bg-slate-800/50',
            'border-gray-100 dark:border-gray-700/50',
            'hover:shadow-md transition-all'
          )}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: REGION_COLORS[region.region] }}></div>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">{region.region}</span>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(region.revenue)}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{region.orders.toLocaleString()} orders</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Region */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profit by Region</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="region" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tickFormatter={formatAxisValue} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ borderRadius: '12px' }} />
                <Bar dataKey="profit" radius={[6, 6, 0, 0]} animationDuration={1000}>
                  {regionData.map((entry, index) => (
                    <Cell key={index} fill={REGION_COLORS[entry.region] || PIE_COLORS[index]} opacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Comparison Radar */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Regional Comparison</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="region" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <PolarRadiusAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar name="Revenue" dataKey="revenue" stroke="#1e2a6e" fill="#1e2a6e" fillOpacity={0.3} animationDuration={1000} />
                <Radar name="Profit" dataKey="profit" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} animationDuration={1200} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Cities */}
      <div className={clsx(
        'rounded-2xl p-5',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50'
      )}>
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-cyan-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Cities by Revenue</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">#</th>
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">City</th>
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Region</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Revenue</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Profit</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Orders</th>
              </tr>
            </thead>
            <tbody>
              {topCities.map((city, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-slate-700/30">
                  <td className="py-3 px-2 text-gray-400">{i + 1}</td>
                  <td className="py-3 px-2 font-medium text-gray-900 dark:text-white">{city.city}</td>
                  <td className="py-3 px-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{
                      backgroundColor: `${REGION_COLORS[city.region]}20`,
                      color: REGION_COLORS[city.region]
                    }}>
                      {city.region}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right font-medium text-gray-700 dark:text-gray-300">{formatCurrency(city.revenue)}</td>
                  <td className="py-3 px-2 text-right text-gray-700 dark:text-gray-300">{formatCurrency(city.profit)}</td>
                  <td className="py-3 px-2 text-right text-gray-600 dark:text-gray-400">{city.orders.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

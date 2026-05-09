import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { getTopCustomers, getRevenueBySegment, getCustomerMetrics, formatCurrency } from '../utils/analyticsUtils';
import { SEGMENT_COLORS, PIE_COLORS, formatAxisValue } from '../utils/chartUtils';
import { Users, Repeat, DollarSign, UserCheck } from 'lucide-react';
import clsx from 'clsx';

function MetricCard({ icon: Icon, label, value, subtext, color }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-slate-700/50">
      <div className={clsx('p-2 rounded-lg', color)}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div>
        <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
  );
}

export default function CustomerAnalytics({ data }) {
  const metrics = getCustomerMetrics(data);
  const topCustomers = getTopCustomers(data, 8);
  const segmentData = getRevenueBySegment(data);

  return (
    <div className="space-y-6">
      {/* Customer Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard icon={Users} label="Total Customers" value={metrics.totalCustomers} color="bg-cyan-500" />
        <MetricCard icon={Repeat} label="Repeat Rate" value={`${metrics.repeatRate.toFixed(1)}%`} color="bg-emerald-500" />
        <MetricCard icon={UserCheck} label="Repeat Customers" value={metrics.repeatCustomers} color="bg-indigo-500" />
        <MetricCard icon={DollarSign} label="Avg Revenue/Customer" value={formatCurrency(metrics.avgRevenuePerCustomer)} color="bg-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Customers</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCustomers} layout="vertical" margin={{ top: 0, right: 10, left: 80, bottom: 0 }}>
                <XAxis type="number" tickFormatter={formatAxisValue} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis 
                  type="category" 
                  dataKey="customer" 
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  width={80}
                  axisLine={false}
                />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="revenue" fill="#06b6d4" radius={[0, 6, 6, 0]} animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Segmentation */}
        <div className={clsx(
          'rounded-2xl p-5',
          'bg-white dark:bg-slate-800/50',
          'border border-gray-100 dark:border-gray-700/50'
        )}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Segmentation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentData}
                  dataKey="revenue"
                  nameKey="segment"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  animationDuration={1000}
                >
                  {segmentData.map((entry, index) => (
                    <Cell key={index} fill={SEGMENT_COLORS[entry.segment] || PIE_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ borderRadius: '12px' }} />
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
      </div>

      {/* Customer Table */}
      <div className={clsx(
        'rounded-2xl p-5 overflow-hidden',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50'
      )}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Contribution</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">#</th>
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Customer</th>
                <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Segment</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Revenue</th>
                <th className="text-right py-3 px-2 text-gray-500 dark:text-gray-400 font-medium">Orders</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map((customer, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-slate-700/30">
                  <td className="py-3 px-2 text-gray-400">{i + 1}</td>
                  <td className="py-3 px-2 font-medium text-gray-900 dark:text-white">{customer.customer}</td>
                  <td className="py-3 px-2">
                    <span className={clsx(
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      customer.segment === 'Consumer' && 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
                      customer.segment === 'Corporate' && 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
                      customer.segment === 'Home Office' && 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
                    )}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right font-medium text-gray-900 dark:text-white">{formatCurrency(customer.revenue)}</td>
                  <td className="py-3 px-2 text-right text-gray-600 dark:text-gray-300">{customer.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

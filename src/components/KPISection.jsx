import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { formatCurrency, formatNumber } from '../utils/analyticsUtils';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, BarChart3, Percent, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

function KPICard({ title, value, formattedValue, icon: Icon, trend, trendLabel, color, delay = 0 }) {
  const animatedValue = useAnimatedCounter(value, 1500);
  const isPositive = trend >= 0;

  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-2xl p-5 transition-all duration-300',
        'bg-white dark:bg-slate-800/50',
        'border border-gray-100 dark:border-gray-700/50',
        'hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-slate-900/50',
        'hover:-translate-y-1 hover:border-gray-200 dark:hover:border-gray-600',
        'group cursor-default'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background decoration */}
      <div className={clsx(
        'absolute top-0 right-0 w-20 h-20 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-125',
        color
      )} />
      
      <div className="flex items-start justify-between mb-3">
        <div className={clsx(
          'p-2.5 rounded-xl',
          color === 'bg-cyan-500' && 'bg-cyan-50 dark:bg-cyan-900/30',
          color === 'bg-emerald-500' && 'bg-emerald-50 dark:bg-emerald-900/30',
          color === 'bg-indigo-500' && 'bg-indigo-50 dark:bg-indigo-900/30',
          color === 'bg-amber-500' && 'bg-amber-50 dark:bg-amber-900/30',
          color === 'bg-violet-500' && 'bg-violet-50 dark:bg-violet-900/30',
          color === 'bg-rose-500' && 'bg-rose-50 dark:bg-rose-900/30',
          color === 'bg-blue-500' && 'bg-blue-50 dark:bg-blue-900/30',
          color === 'bg-teal-500' && 'bg-teal-50 dark:bg-teal-900/30',
        )}>
          <Icon className={clsx(
            'w-5 h-5',
            color === 'bg-cyan-500' && 'text-cyan-600 dark:text-cyan-400',
            color === 'bg-emerald-500' && 'text-emerald-600 dark:text-emerald-400',
            color === 'bg-indigo-500' && 'text-indigo-600 dark:text-indigo-400',
            color === 'bg-amber-500' && 'text-amber-600 dark:text-amber-400',
            color === 'bg-violet-500' && 'text-violet-600 dark:text-violet-400',
            color === 'bg-rose-500' && 'text-rose-600 dark:text-rose-400',
            color === 'bg-blue-500' && 'text-blue-600 dark:text-blue-400',
            color === 'bg-teal-500' && 'text-teal-600 dark:text-teal-400',
          )} />
        </div>
        
        {trend !== undefined && (
          <div className={clsx(
            'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
            isPositive 
              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' 
              : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
          )}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend).toFixed(1)}%
          </div>
        )}
      </div>

      <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">
        {formattedValue || formatNumber(animatedValue)}
      </p>
      {trendLabel && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{trendLabel}</p>
      )}
    </div>
  );
}

export default function KPISection({ kpis }) {
  if (!kpis) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-36 rounded-2xl skeleton" />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Revenue',
      value: kpis.totalRevenue,
      formattedValue: formatCurrency(kpis.totalRevenue),
      icon: DollarSign,
      trend: kpis.revenueGrowth,
      trendLabel: 'vs last month',
      color: 'bg-cyan-500'
    },
    {
      title: 'Total Profit',
      value: kpis.totalProfit,
      formattedValue: formatCurrency(kpis.totalProfit),
      icon: TrendingUp,
      trend: kpis.revenueGrowth * 0.8,
      trendLabel: 'vs last month',
      color: 'bg-emerald-500'
    },
    {
      title: 'Total Orders',
      value: kpis.totalOrders,
      formattedValue: formatNumber(kpis.totalOrders),
      icon: ShoppingCart,
      trend: kpis.monthlyGrowth,
      trendLabel: 'monthly avg',
      color: 'bg-indigo-500'
    },
    {
      title: 'Total Customers',
      value: kpis.totalCustomers,
      formattedValue: formatNumber(kpis.totalCustomers),
      icon: Users,
      color: 'bg-amber-500'
    },
    {
      title: 'Revenue Growth',
      value: Math.abs(kpis.revenueGrowth),
      formattedValue: `${kpis.revenueGrowth >= 0 ? '+' : ''}${kpis.revenueGrowth.toFixed(1)}%`,
      icon: ArrowUpRight,
      trendLabel: 'month over month',
      color: 'bg-violet-500'
    },
    {
      title: 'Profit Margin',
      value: kpis.profitMargin,
      formattedValue: `${kpis.profitMargin.toFixed(1)}%`,
      icon: Percent,
      trendLabel: 'of total revenue',
      color: 'bg-rose-500'
    },
    {
      title: 'Avg Order Value',
      value: kpis.avgOrderValue,
      formattedValue: formatCurrency(kpis.avgOrderValue),
      icon: BarChart3,
      color: 'bg-blue-500'
    },
    {
      title: 'Monthly Growth',
      value: Math.abs(kpis.monthlyGrowth),
      formattedValue: `${kpis.monthlyGrowth >= 0 ? '+' : ''}${kpis.monthlyGrowth.toFixed(1)}%`,
      icon: TrendingUp,
      trendLabel: 'average growth',
      color: 'bg-teal-500'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <KPICard key={card.title} {...card} delay={index * 100} />
      ))}
    </div>
  );
}

import { generateInsights } from '../utils/insightGenerator';
import { TrendingUp, MapPin, Package, ArrowUpRight, ArrowDownRight, Users, DollarSign, Calendar, CreditCard, Lightbulb, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const iconMap = {
  TrendingUp,
  MapPin,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  DollarSign,
  Calendar,
  CreditCard
};

const priorityStyles = {
  critical: 'border-l-rose-500 bg-rose-50/50 dark:bg-rose-900/10',
  high: 'border-l-amber-500 bg-amber-50/50 dark:bg-amber-900/10',
  medium: 'border-l-cyan-500 bg-cyan-50/50 dark:bg-cyan-900/10',
  low: 'border-l-gray-300 bg-gray-50/50 dark:bg-gray-800/30'
};

const priorityBadge = {
  critical: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  high: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  medium: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  low: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
};

export default function InsightsPanel({ data }) {
  const insights = generateInsights(data);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={clsx(
        'rounded-2xl p-6',
        'bg-gradient-to-r from-navy-900 to-navy-800 dark:from-slate-800 dark:to-slate-700',
        'border border-navy-700/50'
      )}>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-cyan-500/20">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI-Powered Business Insights</h2>
            <p className="text-sm text-gray-300">Auto-generated insights based on your data patterns</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></div>
            <span className="text-xs text-gray-300">{insights.filter(i => i.priority === 'critical').length} Critical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            <span className="text-xs text-gray-300">{insights.filter(i => i.priority === 'high').length} High Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
            <span className="text-xs text-gray-300">{insights.filter(i => i.priority === 'medium').length} Medium</span>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, i) => {
          const Icon = iconMap[insight.icon] || Lightbulb;
          return (
            <div
              key={i}
              className={clsx(
                'rounded-xl p-4 border-l-4 transition-all duration-200',
                'border border-gray-100 dark:border-gray-700/50',
                'hover:shadow-md hover:-translate-y-0.5',
                priorityStyles[insight.priority]
              )}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-700 shadow-sm">
                  <Icon className="w-4 h-4 text-navy-800 dark:text-cyan-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{insight.title}</h4>
                    <span className={clsx('px-2 py-0.5 rounded-full text-[10px] font-medium uppercase', priorityBadge[insight.priority])}>
                      {insight.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

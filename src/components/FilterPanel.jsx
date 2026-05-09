import { Filter, X, RotateCcw } from 'lucide-react';
import { defaultFilters } from '../utils/filterUtils';
import clsx from 'clsx';

export default function FilterPanel({ filters, setFilters, data }) {
  const regions = ['All', ...new Set(data.map(d => d.region))];
  const categories = ['All', ...new Set(data.map(d => d.category))];
  const segments = ['All', ...new Set(data.map(d => d.customer_segment))];
  const paymentMethods = ['All', ...new Set(data.map(d => d.payment_method))];

  const hasActiveFilters = JSON.stringify(filters) !== JSON.stringify(defaultFilters);

  const handleReset = () => setFilters(defaultFilters);

  return (
    <div className={clsx(
      'rounded-2xl p-5',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50'
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Filters</h3>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs font-medium">
              Active
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Date Start */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Start Date</label>
          <input
            type="date"
            value={filters.dateRange.start}
            onChange={(e) => setFilters({ ...filters, dateRange: { ...filters.dateRange, start: e.target.value } })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          />
        </div>

        {/* Date End */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">End Date</label>
          <input
            type="date"
            value={filters.dateRange.end}
            onChange={(e) => setFilters({ ...filters, dateRange: { ...filters.dateRange, end: e.target.value } })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          />
        </div>

        {/* Region */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Region</label>
          <select
            value={filters.region}
            onChange={(e) => setFilters({ ...filters, region: e.target.value })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Category</label>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Segment */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Segment</label>
          <select
            value={filters.segment}
            onChange={(e) => setFilters({ ...filters, segment: e.target.value })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            {segments.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Payment</label>
          <select
            value={filters.paymentMethod}
            onChange={(e) => setFilters({ ...filters, paymentMethod: e.target.value })}
            className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            {paymentMethods.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}

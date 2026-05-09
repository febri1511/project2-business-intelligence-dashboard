import { useState, useMemo } from 'react';
import { formatCurrency } from '../utils/analyticsUtils';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import clsx from 'clsx';

export default function TransactionsTable({ data }) {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('order_date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterCategory, setFilterCategory] = useState('All');
  
  const itemsPerPage = 15;

  const filteredData = useMemo(() => {
    let result = [...data];
    
    // Search
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(d =>
        d.order_id.toLowerCase().includes(searchLower) ||
        d.customer_name.toLowerCase().includes(searchLower) ||
        d.product_name.toLowerCase().includes(searchLower) ||
        d.region.toLowerCase().includes(searchLower)
      );
    }
    
    // Filter
    if (filterCategory !== 'All') {
      result = result.filter(d => d.category === filterCategory);
    }
    
    // Sort
    result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (sortDirection === 'asc') return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });
    
    return result;
  }, [data, search, sortField, sortDirection, filterCategory]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return sortDirection === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
  };

  const categories = ['All', ...new Set(data.map(d => d.category))];

  return (
    <div className={clsx(
      'rounded-2xl overflow-hidden',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50'
    )}>
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-700/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Transactions</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{filteredData.length.toLocaleString()} records found</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2 rounded-lg text-sm bg-gray-100 dark:bg-slate-700 border-0 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="pl-9 pr-4 py-2 rounded-lg text-sm bg-gray-100 dark:bg-slate-700 border-0 text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 w-48"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-slate-700/50">
            <tr>
              {[
                { key: 'order_id', label: 'Order ID' },
                { key: 'order_date', label: 'Date' },
                { key: 'customer_name', label: 'Customer' },
                { key: 'product_name', label: 'Product' },
                { key: 'category', label: 'Category' },
                { key: 'sales', label: 'Sales' },
                { key: 'profit', label: 'Profit' },
                { key: 'region', label: 'Region' },
              ].map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left py-3 px-3 text-gray-500 dark:text-gray-400 font-medium cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none"
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    <SortIcon field={col.key} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-gray-400 dark:text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                    <Search className="w-8 h-8 opacity-50" />
                    <p>No transactions found</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((row, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-gray-500">{row.order_id}</td>
                  <td className="py-3 px-3 text-gray-700 dark:text-gray-300">{row.order_date}</td>
                  <td className="py-3 px-3 font-medium text-gray-900 dark:text-white">{row.customer_name}</td>
                  <td className="py-3 px-3 text-gray-700 dark:text-gray-300 max-w-[150px] truncate">{row.product_name}</td>
                  <td className="py-3 px-3">
                    <span className={clsx(
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      row.category === 'Technology' && 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
                      row.category === 'Office Supplies' && 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
                      row.category === 'Furniture' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
                    )}>
                      {row.category}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-medium text-gray-900 dark:text-white">{formatCurrency(row.sales)}</td>
                  <td className={clsx('py-3 px-3 text-right font-medium', row.profit >= 0 ? 'text-emerald-600' : 'text-rose-600')}>
                    {formatCurrency(row.profit)}
                  </td>
                  <td className="py-3 px-3 text-gray-600 dark:text-gray-400">{row.region}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-gray-100 dark:border-gray-700/50">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let page;
            if (totalPages <= 5) page = i + 1;
            else if (currentPage <= 3) page = i + 1;
            else if (currentPage >= totalPages - 2) page = totalPages - 4 + i;
            else page = currentPage - 2 + i;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={clsx(
                  'w-8 h-8 rounded-lg text-sm font-medium transition-colors',
                  currentPage === page 
                    ? 'bg-navy-800 text-white dark:bg-cyan-600' 
                    : 'hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300'
                )}
              >
                {page}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
}

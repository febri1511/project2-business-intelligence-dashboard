import { exportToCSV, exportToExcel, exportDashboardSummary } from '../utils/exportUtils';
import { Download, FileSpreadsheet, FileText, BarChart3 } from 'lucide-react';
import clsx from 'clsx';

export default function ExportButtons({ data, kpis }) {
  return (
    <div className={clsx(
      'rounded-2xl p-5',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50'
    )}>
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-4 h-4 text-cyan-500" />
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Export Data</h3>
      </div>
      
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => exportToCSV(data, 'transactions-data')}
          className={clsx(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
            'bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
            'dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40',
            'border border-emerald-200 dark:border-emerald-800'
          )}
        >
          <FileText className="w-4 h-4" />
          Export CSV
        </button>
        
        <button
          onClick={() => exportToExcel(data, 'transactions-data')}
          className={clsx(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
            'bg-indigo-50 text-indigo-700 hover:bg-indigo-100',
            'dark:bg-indigo-900/20 dark:text-indigo-400 dark:hover:bg-indigo-900/40',
            'border border-indigo-200 dark:border-indigo-800'
          )}
        >
          <FileSpreadsheet className="w-4 h-4" />
          Export Excel
        </button>
        
        {kpis && (
          <button
            onClick={() => exportDashboardSummary(kpis, 'dashboard-summary')}
            className={clsx(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              'bg-cyan-50 text-cyan-700 hover:bg-cyan-100',
              'dark:bg-cyan-900/20 dark:text-cyan-400 dark:hover:bg-cyan-900/40',
              'border border-cyan-200 dark:border-cyan-800'
            )}
          >
            <BarChart3 className="w-4 h-4" />
            Export Summary
          </button>
        )}
      </div>
    </div>
  );
}

import { Search, Moon, Sun, Bell, Download, Menu } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar({ darkMode, toggleDarkMode, searchQuery, setSearchQuery, onExport, sidebarCollapsed }) {
  return (
    <header className={clsx(
      'sticky top-0 z-30 transition-all duration-300',
      'bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl',
      'border-b border-gray-200/50 dark:border-gray-700/50',
      'px-4 lg:px-6 py-3'
    )}>
      <div className="flex items-center justify-between gap-4">
        {/* Mobile brand */}
        <div className="flex items-center gap-3 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-800 to-cyan-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">BI</span>
          </div>
          <h1 className="font-bold text-lg dark:text-white">Dashboard</h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products, customers, cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={clsx(
                'w-full pl-10 pr-4 py-2.5 rounded-xl text-sm',
                'bg-gray-100 dark:bg-slate-800',
                'border border-transparent focus:border-cyan-500 dark:focus:border-cyan-400',
                'text-gray-700 dark:text-gray-200 placeholder-gray-400',
                'focus:outline-none focus:ring-2 focus:ring-cyan-500/20',
                'transition-all duration-200'
              )}
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Export Button */}
          <button
            onClick={onExport}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-navy-800 to-navy-900 dark:from-cyan-600 dark:to-cyan-700 text-white hover:shadow-lg hover:shadow-navy-500/25 transition-all duration-200"
          >
            <Download className="w-4 h-4" />
            <span className="hidden lg:inline">Export</span>
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-500 rounded-full"></span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Profile */}
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-gray-200 dark:border-gray-700 ml-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-navy-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-medium dark:text-white">Admin</p>
              <p className="text-xs text-gray-500">BI Analyst</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

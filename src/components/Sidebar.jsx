import { useState } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Users, 
  Package, 
  MapPin, 
  FileText, 
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import clsx from 'clsx';

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'sales', label: 'Sales Analytics', icon: TrendingUp },
  { id: 'customers', label: 'Customer Analytics', icon: Users },
  { id: 'products', label: 'Product Analytics', icon: Package },
  { id: 'regional', label: 'Regional Analytics', icon: MapPin },
  { id: 'transactions', label: 'Transactions', icon: FileText },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar({ activeSection, setActiveSection, collapsed, setCollapsed }) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={clsx(
        'hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40 transition-all duration-300',
        'bg-gradient-to-b from-navy-900 to-navy-950 text-white',
        collapsed ? 'w-20' : 'w-64'
      )}>
        {/* Logo */}
        <div className="flex items-center gap-3 p-5 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-lg leading-tight">BI Dashboard</h1>
              <p className="text-xs text-gray-400">Analytics Platform</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={clsx(
                  'w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200',
                  'hover:bg-white/10',
                  isActive 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-cyan-400/10 text-cyan-400 shadow-lg shadow-cyan-500/10' 
                    : 'text-gray-300 hover:text-white'
                )}
                title={collapsed ? item.label : ''}
              >
                <Icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-cyan-400')} />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            {!collapsed && <span className="text-sm">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-700 px-2 py-2">
        <div className="flex justify-around items-center">
          {menuItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={clsx(
                  'flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-colors',
                  isActive ? 'text-cyan-500' : 'text-gray-500 dark:text-gray-400'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

import { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import KPISection from './components/KPISection';
import RevenueChart from './components/RevenueChart';
import ProfitChart from './components/ProfitChart';
import CategoryChart from './components/CategoryChart';
import RegionChart from './components/RegionChart';
import CustomerAnalytics from './components/CustomerAnalytics';
import ProductAnalytics from './components/ProductAnalytics';
import RegionalAnalytics from './components/RegionalAnalytics';
import ForecastChart from './components/ForecastChart';
import TransactionsTable from './components/TransactionsTable';
import InsightsPanel from './components/InsightsPanel';
import FilterPanel from './components/FilterPanel';
import ExportButtons from './components/ExportButtons';
import Footer from './components/Footer';
import { useDarkMode } from './hooks/useDarkMode';
import { calculateKPIs } from './utils/analyticsUtils';
import { applyFilters, defaultFilters } from './utils/filterUtils';
import { exportToCSV } from './utils/exportUtils';
import salesData from './data/salesData';
import clsx from 'clsx';

export default function App() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState(defaultFilters);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Apply filters and search
  const filteredData = useMemo(() => {
    const withSearch = { ...filters, search: searchQuery };
    return applyFilters(salesData, withSearch);
  }, [filters, searchQuery]);

  // Calculate KPIs from filtered data
  const kpis = useMemo(() => calculateKPIs(filteredData), [filteredData]);

  const handleExport = () => {
    exportToCSV(filteredData, 'bi-dashboard-export');
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-800 to-cyan-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white text-xl font-bold">BI</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Loading Dashboard...</p>
          <div className="mt-4 w-48 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-gradient-to-r from-navy-800 to-cyan-500 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} data={salesData} />
            <KPISection kpis={kpis} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChart data={filteredData} />
              <ProfitChart data={filteredData} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryChart data={filteredData} />
              <RegionChart data={filteredData} />
            </div>
            <ForecastChart data={filteredData} />
            <ExportButtons data={filteredData} kpis={kpis} />
            {/* Recent Transactions */}
            <div className={clsx(
              'rounded-2xl p-5',
              'bg-white dark:bg-slate-800/50',
              'border border-gray-100 dark:border-gray-700/50'
            )}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <th className="text-left py-2 px-2 text-gray-500 dark:text-gray-400 font-medium text-xs">Order</th>
                      <th className="text-left py-2 px-2 text-gray-500 dark:text-gray-400 font-medium text-xs">Customer</th>
                      <th className="text-left py-2 px-2 text-gray-500 dark:text-gray-400 font-medium text-xs">Product</th>
                      <th className="text-right py-2 px-2 text-gray-500 dark:text-gray-400 font-medium text-xs">Amount</th>
                      <th className="text-left py-2 px-2 text-gray-500 dark:text-gray-400 font-medium text-xs">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.slice(-8).reverse().map((row, i) => (
                      <tr key={i} className="border-b border-gray-50 dark:border-gray-700/30">
                        <td className="py-2.5 px-2 font-mono text-xs text-gray-500">{row.order_id}</td>
                        <td className="py-2.5 px-2 text-gray-900 dark:text-white text-xs font-medium">{row.customer_name}</td>
                        <td className="py-2.5 px-2 text-gray-600 dark:text-gray-300 text-xs max-w-[120px] truncate">{row.product_name}</td>
                        <td className="py-2.5 px-2 text-right text-xs font-medium text-gray-900 dark:text-white">Rp {row.sales.toLocaleString('id-ID')}</td>
                        <td className="py-2.5 px-2">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-medium">
                            Completed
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
      case 'sales':
        return (
          <div className="space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} data={salesData} />
            <KPISection kpis={kpis} />
            <RevenueChart data={filteredData} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProfitChart data={filteredData} />
              <CategoryChart data={filteredData} />
            </div>
            <RegionChart data={filteredData} />
            <ForecastChart data={filteredData} />
          </div>
        );
      case 'customers':
        return (
          <div className="space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} data={salesData} />
            <CustomerAnalytics data={filteredData} />
          </div>
        );
      case 'products':
        return (
          <div className="space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} data={salesData} />
            <ProductAnalytics data={filteredData} />
          </div>
        );
      case 'regional':
        return (
          <div className="space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} data={salesData} />
            <RegionalAnalytics data={filteredData} />
          </div>
        );
      case 'transactions':
        return (
          <div className="space-y-6">
            <ExportButtons data={filteredData} kpis={kpis} />
            <TransactionsTable data={filteredData} />
          </div>
        );
      case 'insights':
        return <InsightsPanel data={filteredData} />;
      default:
        return null;
    }
  };

  const sectionTitles = {
    overview: { title: 'Dashboard Overview', subtitle: 'Real-time business performance metrics' },
    sales: { title: 'Sales Analytics', subtitle: 'Revenue, profit & sales trends' },
    customers: { title: 'Customer Analytics', subtitle: 'Customer behavior & segmentation' },
    products: { title: 'Product Analytics', subtitle: 'Product performance & category analysis' },
    regional: { title: 'Regional Analytics', subtitle: 'Geographic sales distribution' },
    transactions: { title: 'Transaction Records', subtitle: 'Complete order history & export' },
    insights: { title: 'Business Insights', subtitle: 'AI-powered recommendations & analysis' },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      
      <div className={clsx(
        'transition-all duration-300',
        sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
      )}>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onExport={handleExport}
          sidebarCollapsed={sidebarCollapsed}
        />
        
        <main className="p-4 lg:p-6 pb-24 lg:pb-6">
          {/* Section Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {sectionTitles[activeSection]?.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {sectionTitles[activeSection]?.subtitle}
            </p>
            {filteredData.length !== salesData.length && (
              <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-2">
                Showing {filteredData.length.toLocaleString()} of {salesData.length.toLocaleString()} records (filtered)
              </p>
            )}
          </div>

          {renderSection()}
          <Footer />
        </main>
      </div>
    </div>
  );
}

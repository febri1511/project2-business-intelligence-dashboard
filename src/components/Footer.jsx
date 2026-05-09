import { BarChart3, Github, Linkedin, Globe } from 'lucide-react';
import clsx from 'clsx';

export default function Footer() {
  return (
    <footer className={clsx(
      'mt-8 rounded-2xl p-6',
      'bg-white dark:bg-slate-800/50',
      'border border-gray-100 dark:border-gray-700/50'
    )}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-800 to-cyan-500 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Business Intelligence Dashboard</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Built with React, Tailwind CSS & Recharts</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
            <Github className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </a>
          <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
            <Linkedin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </a>
          <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
            <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </a>
        </div>
        
        <p className="text-xs text-gray-400 dark:text-gray-500">
          &copy; 2024 BI Dashboard. Portfolio Project.
        </p>
      </div>
    </footer>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Receipt, 
  PieChart, 
  Users, 
  Settings,
  Wallet
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Expenses', icon: Receipt, path: '/expenses' },
    { name: 'Reports', icon: PieChart, path: '/reports' },
    { name: 'Team', icon: Users, path: '/team' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="flex flex-col w-64 bg-dark-900 border-r border-slate-800 text-slate-300">
      <div className="flex items-center gap-3 h-16 px-6 bg-dark-900 border-b border-slate-800">
        <div className="bg-primary-600 p-1.5 rounded-lg shadow-sm">
          <Wallet className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">ExpenseTracker</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-600/10 border border-primary-500/20 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className={`mr-3 h-5 w-5 relative z-10 transition-colors ${isActive ? 'text-primary-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-gradient-to-br from-primary-900/40 to-slate-800/40 rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
          <p className="text-xs font-medium text-primary-300 uppercase tracking-wider mb-1">Pro Plan</p>
          <p className="text-sm text-slate-300 mb-3">Upgrade for receipt OCR & advanced analytics.</p>
          <button className="w-full bg-primary-600 hover:bg-primary-500 text-white text-xs font-semibold py-2 rounded-lg transition-colors shadow-lg shadow-primary-500/20">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, DollarSign, WalletCards, Activity } from 'lucide-react';

const data = [
  { name: 'Jan', expenses: 4000 },
  { name: 'Feb', expenses: 3000 },
  { name: 'Mar', expenses: 5000 },
  { name: 'Apr', expenses: 2780 },
  { name: 'May', expenses: 1890 },
  { name: 'Jun', expenses: 2390 },
  { name: 'Jul', expenses: 3490 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Dashboard() {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-slate-500 mt-1">Here's what's happening with your finances today.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors"
        >
          + New Expense
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI Card 1 */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign className="h-16 w-16 text-primary-500" />
          </div>
          <div className="flex items-center">
            <div className="p-3 bg-primary-50 rounded-xl">
              <DollarSign className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-medium text-slate-500">Total Expenses</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">$12,450</p>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <ArrowUpRight className="h-4 w-4 text-red-500 mr-1" />
            <span className="text-red-500 font-medium">12%</span>
            <span className="text-slate-400 ml-2">vs last month</span>
          </div>
        </motion.div>

        {/* KPI Card 2 */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <WalletCards className="h-16 w-16 text-emerald-500" />
          </div>
          <div className="flex items-center">
            <div className="p-3 bg-emerald-50 rounded-xl">
              <WalletCards className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-medium text-slate-500">Monthly Budget</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">$15,000</p>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-emerald-500 font-medium">83%</span>
            <span className="text-slate-400 ml-2">budget utilized</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '83%' }}></div>
          </div>
        </motion.div>

        {/* KPI Card 3 */}
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-2xl p-6 shadow-lg border border-slate-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <div className="flex items-center">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                <Activity className="h-6 w-6 text-primary-400" />
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm font-medium text-slate-400">Active Members</p>
              <p className="text-3xl font-bold text-white mt-1">24</p>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">3</span>
              <span className="text-slate-400 ml-2">new this week</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Chart Section */}
      <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Spending Overview</h2>
            <p className="text-sm text-slate-500">Last 7 months of aggregated expenses</p>
          </div>
          <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2 outline-none">
            <option>This Year</option>
            <option>Last Year</option>
            <option>All Time</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                formatter={(value) => [`$${value}`, 'Expenses']}
              />
              <Area type="monotone" dataKey="expenses" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorExpenses)" activeDot={{ r: 6, fill: '#4f46e5', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  );
}

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { Leaf, Award, Database, RefreshCw, Layers, TrendingUp, Activity, Sprout } from 'lucide-react';
import axios from 'axios';
import dashboardBg from '../assets/dashboard_bg.png';

const Dashboard = ({ t }) => {
  const [data, setData] = useState({
    summary: { total: 0, high: 0, medium: 0, low: 0 },
    recentPredictions: []
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/dashboard');
      setData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  const mockChartData = [
    { name: 'Jan', Predictions: 12 },
    { name: 'Feb', Predictions: 19 },
    { name: 'Mar', Predictions: 32 },
    { name: 'Apr', Predictions: 48 },
    { name: 'May', Predictions: 64 },
    { name: 'Jun', Predictions: data.summary.total || 80 }
  ];

  const barData = [
    { name: 'Wheat', yield: 82 },
    { name: 'Rice', yield: 67 },
    { name: 'Corn', yield: 91 },
    { name: 'Soya', yield: 55 },
    { name: 'Cotton', yield: 74 },
  ];

  const pieData = [
    { name: 'High Risk', value: data.summary.high || 1 },
    { name: 'Medium Risk', value: data.summary.medium || 2 },
    { name: 'Low Risk', value: data.summary.low || 4 }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, type: 'spring', stiffness: 80, damping: 15 }
    })
  };

  const kpis = [
    { label: 'Total Scans', value: data.summary.total, icon: Database, color: 'emerald', suffix: '' },
    { label: 'High Risk', value: data.summary.high, icon: Award, color: 'red', suffix: '' },
    { label: 'Medium Risk', value: data.summary.medium, icon: Layers, color: 'blue', suffix: '' },
    { label: 'Low Risk', value: data.summary.low, icon: Leaf, color: 'emerald', suffix: '' },
  ];

  const colorMap = {
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  };

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* ── Full-page background image ── */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${dashboardBg})` }}
      />
      {/* Multi-layer dark overlays */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-950/80 via-slate-900/70 to-slate-950/90" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/50" />
      {/* Green accent glow */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[70vw] h-[30vw] bg-emerald-500/8 blur-[140px] rounded-full pointer-events-none" />

      {/* ── Page Content ── */}
      <div className="max-w-7xl mx-auto px-6 py-28 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              Live Analytics
            </div>
            <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent mb-2">
              System Analytics
            </h1>
            <p className="text-slate-400 text-sm">Real-time statistics queried from MongoDB prediction logs.</p>
          </div>
          <button
            onClick={fetchData}
            className="btn-outline py-2.5 px-5 text-sm flex items-center gap-2 border-white/10 hover:border-emerald-500/30 backdrop-blur-md self-start md:self-auto"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {kpis.map(({ label, value, icon: Icon, color, suffix }, i) => (
            <motion.div
              key={label}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="relative rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 p-6 hover:bg-white/8 transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-black/30 group"
            >
              <div className={`absolute top-4 right-4 p-2.5 rounded-xl ${colorMap[color]} border`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">{label}</span>
              <span className="text-4xl font-black text-white">
                {value}<span className="text-emerald-400 text-xl">{suffix}</span>
              </span>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                <span>Updated live</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

          {/* Line Chart */}
          <motion.div
            custom={4}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 p-6 hover:bg-white/7 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">System Utilization over Time</h3>
                <p className="text-xs text-slate-500 mt-0.5">Monthly prediction activity</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                +12% MoM
              </span>
            </div>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockChartData}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(12px)' }}
                    labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Line type="monotone" dataKey="Predictions" stroke="url(#lineGrad)" strokeWidth={3} dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#0f172a' }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Donut Pie Chart */}
          <motion.div
            custom={5}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-4 rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 p-6 flex flex-col justify-between hover:bg-white/7 transition-all duration-300"
          >
            <div>
              <h3 className="text-base font-bold text-white mb-1">Health Risk Distribution</h3>
              <p className="text-xs text-slate-500 mb-4">Current cycle breakdown</p>
            </div>
            <div className="w-full h-48 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={78} paddingAngle={4} dataKey="value">
                    {pieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center pointer-events-none">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total</span>
                <span className="text-2xl font-black text-white">{data.summary.high + data.summary.medium + data.summary.low}</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 text-xs font-semibold mt-2">
              <div className="flex items-center gap-1.5 text-emerald-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />Low</div>
              <div className="flex items-center gap-1.5 text-blue-400"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />Med</div>
              <div className="flex items-center gap-1.5 text-amber-400"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />High</div>
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 — Bar Chart */}
        <motion.div
          custom={6}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 p-6 mb-6 hover:bg-white/7 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2"><Sprout className="w-4 h-4 text-emerald-400" /> Crop Yield Analysis</h3>
              <p className="text-xs text-slate-500 mt-0.5">Predicted yield index by crop type</p>
            </div>
          </div>
          <div className="w-full h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barCategoryGap="35%">
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#065f46" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(12px)' }}
                  labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                  itemStyle={{ color: '#10b981' }}
                  formatter={(v) => [`${v}%`, 'Yield Index']}
                />
                <Bar dataKey="yield" fill="url(#barGrad)" radius={[8, 8, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Diagnostics Table */}
        <motion.div
          custom={7}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 p-6 md:p-8 overflow-hidden hover:bg-white/7 transition-all duration-300"
        >
          <h3 className="text-base font-bold text-white mb-6">Recent Diagnostics Logs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/8 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-4">Age</th>
                  <th className="pb-4">BP</th>
                  <th className="pb-4">Sugar</th>
                  <th className="pb-4">Level</th>
                  <th className="pb-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium text-slate-300">
                {loading ? (
                  <tr><td colSpan={5} className="py-8 text-center text-slate-500">Querying database...</td></tr>
                ) : data.recentPredictions.length === 0 ? (
                  <tr><td colSpan={5} className="py-8 text-center text-slate-500">No predictions recorded yet.</td></tr>
                ) : (
                  data.recentPredictions.map((row) => (
                    <tr key={row._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 font-mono">{row.age}</td>
                      <td className="py-4 font-mono">{row.bp}</td>
                      <td className="py-4 font-mono">{row.sugar}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          row.prediction === 'High Risk' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          row.prediction === 'Medium Risk' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {row.prediction}
                        </span>
                      </td>
                      <td className="py-4 text-xs text-slate-500 font-mono">{new Date(row.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

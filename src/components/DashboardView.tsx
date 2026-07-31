import React from 'react';
import { ActiveTab, Language, UserProfile } from '../types';
import { translations } from '../lib/translations';
import { 
  Coins, 
  HardDrive, 
  Image as ImageIcon, 
  Sparkles, 
  Wand2, 
  Maximize2, 
  Scissors, 
  FileText, 
  ArrowUpRight, 
  Clock, 
  TrendingUp, 
  CheckCircle2 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardViewProps {
  lang: Language;
  user: UserProfile | null;
  setActiveTab: (tab: ActiveTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ lang, user, setActiveTab }) => {
  const t = translations[lang];

  // Sample analytics data for charts
  const usageData = [
    { day: 'Mon', ops: 140, credits: 280 },
    { day: 'Tue', ops: 210, credits: 420 },
    { day: 'Wed', ops: 180, credits: 360 },
    { day: 'Thu', ops: 310, credits: 620 },
    { day: 'Fri', ops: 290, credits: 580 },
    { day: 'Sat', ops: 450, credits: 900 },
    { day: 'Sun', ops: 380, credits: 760 },
  ];

  const formatData = [
    { name: 'PNG (Lossless)', value: 45, color: '#00f2fe' },
    { name: 'WEBP (Web)', value: 30, color: '#8a2be2' },
    { name: 'JPG (HD)', value: 15, color: '#ec4899' },
    { name: 'TIFF / RAW', value: 10, color: '#10b981' },
  ];

  const recentActivities = [
    { id: '1', tool: '16K Ultra Upscale', file: 'Studio_Portrait_8K.png', time: '10 mins ago', status: 'Success', latency: '0.9s' },
    { id: '2', tool: 'GFPGAN Face Restore', file: 'Family_Vintage_1984.jpg', time: '42 mins ago', status: 'Success', latency: '1.4s' },
    { id: '3', tool: 'AI Background Removal', file: 'Nike_Sneaker_Ecom.webp', time: '2 hours ago', status: 'Success', latency: '0.6s' },
    { id: '4', tool: 'OCR Text Extractor', file: 'Contract_Scan_Page3.pdf', time: '5 hours ago', status: 'Success', latency: '0.8s' },
  ];

  const storageGB = (user?.storageUsedBytes || 4.2 * 1024 * 1024 * 1024) / (1024 * 1024 * 1024);
  const maxStorageGB = (user?.maxStorageBytes || 50 * 1024 * 1024 * 1024) / (1024 * 1024 * 1024);
  const storagePercent = Math.round((storageGB / maxStorageGB) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#0a0a0f] border border-white/10 p-4 rounded-xl">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <span>{t.dashTitle}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider">
              PRO ACCOUNT
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">{t.dashSubtitle}</p>
        </div>

        <button
          onClick={() => setActiveTab('workspace')}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>{t.actionNewUpload}</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Credits */}
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t.creditsAvailable}</span>
            <Coins className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-mono font-black text-white">
            {user?.creditsRemaining || 2450}
            <span className="text-xs text-slate-500 font-normal"> / {user?.maxCredits || 2500}</span>
          </p>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/10">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: '92%' }} />
          </div>
        </div>

        {/* Storage */}
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t.storageUsed}</span>
            <HardDrive className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-mono font-black text-white">
            {storageGB.toFixed(1)} GB
            <span className="text-xs text-slate-500 font-normal"> / {maxStorageGB} GB</span>
          </p>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/10">
            <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${storagePercent}%` }} />
          </div>
        </div>

        {/* Images Processed */}
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t.imagesProcessedCount}</span>
            <ImageIcon className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-mono font-black text-white">1,842</p>
          <p className="text-[10px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+24.5% this week</span>
          </p>
        </div>

        {/* Active Projects */}
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t.activeProjectsCount}</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-mono font-black text-white">48</p>
          <p className="text-[10px] font-mono text-slate-400 font-semibold">Saved in Cloud Storage</p>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="space-y-2">
        <h3 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">{t.quickActions}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => setActiveTab('workspace')}
            className="p-3.5 rounded-xl bg-[#0a0a0f] border border-white/10 hover:border-cyan-500/50 flex flex-col items-center text-center gap-1.5 group transition-all"
          >
            <Maximize2 className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-slate-200">{t.actionBatchUpscale}</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className="p-3.5 rounded-xl bg-[#0a0a0f] border border-white/10 hover:border-purple-500/50 flex flex-col items-center text-center gap-1.5 group transition-all"
          >
            <Scissors className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-slate-200">{t.actionBgRemove}</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className="p-3.5 rounded-xl bg-[#0a0a0f] border border-white/10 hover:border-amber-500/50 flex flex-col items-center text-center gap-1.5 group transition-all"
          >
            <Sparkles className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-slate-200">{t.actionRestore}</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className="p-3.5 rounded-xl bg-[#0a0a0f] border border-white/10 hover:border-indigo-500/50 flex flex-col items-center text-center gap-1.5 group transition-all"
          >
            <FileText className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-slate-200">{t.actionOcr}</span>
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recharts Area Chart */}
        <div className="lg:col-span-2 p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.aiUsageChartTitle}</h3>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
              Real-Time Stream
            </span>
          </div>

          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageData}>
                <defs>
                  <linearGradient id="colorOps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#07070b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="ops" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorOps)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recharts Format Pie Chart */}
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.formatDistributionTitle}</h3>
          
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={formatData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {formatData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#07070b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 pt-2 border-t border-white/10">
            {formatData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-300">{item.name}</span>
                </div>
                <span className="font-mono font-bold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.recentActivity}</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left ltr:text-left rtl:text-right text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-white/10 pb-2 text-[10px] font-mono uppercase tracking-wider">
                <th className="py-2.5 px-2">AI Tool</th>
                <th className="py-2.5 px-2">File Name</th>
                <th className="py-2.5 px-2">Timestamp</th>
                <th className="py-2.5 px-2">Status</th>
                <th className="py-2.5 px-2">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentActivities.map((act) => (
                <tr key={act.id} className="hover:bg-white/5 text-slate-200">
                  <td className="py-2.5 px-2 font-bold text-indigo-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{act.tool}</span>
                  </td>
                  <td className="py-2.5 px-2 text-slate-300 font-mono text-xs">{act.file}</td>
                  <td className="py-2.5 px-2 text-slate-400 flex items-center gap-1 text-xs">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>{act.time}</span>
                  </td>
                  <td className="py-2.5 px-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{act.status}</span>
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-slate-400 font-mono text-xs">{act.latency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

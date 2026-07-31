import React, { useState } from 'react';
import { AdminStats, Language } from '../types';
import { translations } from '../lib/translations';
import { 
  ShieldCheck, 
  Users, 
  Activity, 
  CreditCard, 
  FileCode2, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  Coins,
  Cpu
} from 'lucide-react';

interface AdminViewProps {
  lang: Language;
}

export const AdminView: React.FC<AdminViewProps> = ({ lang }) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'users' | 'models' | 'billing' | 'logs'>('users');

  const [usersList, setUsersList] = useState([
    { id: '1', name: 'Sarah Jenkins', email: 'sarah@designcorp.com', role: 'Pro Creator', credits: 2450, status: 'Active' },
    { id: '2', name: 'Ahmed Mansoor', email: 'ahmed@pixels.sa', role: 'Business Team', credits: 14200, status: 'Active' },
    { id: '3', name: 'Dev Team Lead', email: 'lead@enterprise.io', role: 'Enterprise', credits: 99999, status: 'Active' },
    { id: '4', name: 'John Doe', email: 'john@gmail.com', role: 'Free Starter', credits: 12, status: 'Active' },
  ]);

  const handleGrantCredits = (userId: string) => {
    setUsersList(usersList.map((u) => u.id === userId ? { ...u, credits: u.credits + 500 } : u));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>{t.adminTitle}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">{t.adminSubtitle}</p>
        </div>

        {/* Admin Navigation Pills */}
        <div className="flex items-center gap-1.5 bg-[#0a0a0f] p-1.5 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'users' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t.tabUsers}</span>
          </button>

          <button
            onClick={() => setActiveTab('models')}
            className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'models' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.tabModels}</span>
          </button>

          <button
            onClick={() => setActiveTab('billing')}
            className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'billing' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>{t.tabBilling}</span>
          </button>
        </div>
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.tabUsers}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left ltr:text-left rtl:text-right text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-white/10 pb-2 text-[10px] font-mono uppercase tracking-wider">
                  <th className="py-2.5 px-2">{t.userName}</th>
                  <th className="py-2.5 px-2">Email</th>
                  <th className="py-2.5 px-2">{t.userRole}</th>
                  <th className="py-2.5 px-2">{t.userCredits}</th>
                  <th className="py-2.5 px-2">{t.userStatus}</th>
                  <th className="py-2.5 px-2">{t.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {usersList.map((usr) => (
                  <tr key={usr.id} className="hover:bg-white/5 text-slate-200">
                    <td className="py-2.5 px-2 font-bold text-white">{usr.name}</td>
                    <td className="py-2.5 px-2 text-slate-400 font-mono text-xs">{usr.email}</td>
                    <td className="py-2.5 px-2 text-indigo-400 font-semibold">{usr.role}</td>
                    <td className="py-2.5 px-2 text-amber-400 font-bold font-mono">{usr.credits}</td>
                    <td className="py-2.5 px-2">
                      <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {t.activeStatus}
                      </span>
                    </td>
                    <td className="py-2.5 px-2">
                      <button
                        onClick={() => handleGrantCredits(usr.id)}
                        className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/30 font-bold font-mono text-[10px]"
                      >
                        + 500 {t.grantCredits}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Model Telemetry Tab */}
      {activeTab === 'models' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2">
            <h4 className="text-xs font-bold text-cyan-400 font-mono">gemini-3.6-flash</h4>
            <p className="text-2xl font-mono font-black text-white">840 ms <span className="text-xs text-slate-500 font-normal">Avg Latency</span></p>
            <p className="text-xs text-slate-400 font-mono">99.98% Success Rate (1.2M requests)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2">
            <h4 className="text-xs font-bold text-purple-400 font-mono">gemini-3.1-flash-lite-image</h4>
            <p className="text-2xl font-mono font-black text-white">1,240 ms <span className="text-xs text-slate-500 font-normal">Avg Latency</span></p>
            <p className="text-xs text-slate-400 font-mono">99.92% Success Rate (420K generations)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2">
            <h4 className="text-xs font-bold text-indigo-400 font-mono">GFPGAN v1.4 Engine</h4>
            <p className="text-2xl font-mono font-black text-white">910 ms <span className="text-xs text-slate-500 font-normal">Avg Latency</span></p>
            <p className="text-xs text-slate-400 font-mono">100% Success Rate (850K restorations)</p>
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Subscriptions & Revenue Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-lg bg-[#050508] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Recurring Revenue</span>
              <p className="text-xl font-mono font-black text-emerald-400 mt-0.5">$48,250 USD</p>
            </div>
            <div className="p-3.5 rounded-lg bg-[#050508] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Active Paid Subscriptions</span>
              <p className="text-xl font-mono font-black text-cyan-400 mt-0.5">1,420</p>
            </div>
            <div className="p-3.5 rounded-lg bg-[#050508] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Payment Gateways</span>
              <p className="text-xl font-mono font-black text-indigo-400 mt-0.5">Stripe & PayPal</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

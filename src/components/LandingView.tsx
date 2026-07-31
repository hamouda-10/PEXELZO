import React, { useState } from 'react';
import { ActiveTab, Language } from '../types';
import { translations } from '../lib/translations';
import { 
  Sparkles, 
  Wand2, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Maximize2, 
  UserCheck, 
  Scissors, 
  Palette, 
  FileText, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Upload, 
  Star,
  CheckCircle2
} from 'lucide-react';

interface LandingViewProps {
  lang: Language;
  setActiveTab: (tab: ActiveTab) => void;
  onSelectSampleImage: (url: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ lang, setActiveTab, onSelectSampleImage }) => {
  const t = translations[lang];
  const [splitPos, setSplitPos] = useState(50);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const sampleBeforeUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop&sat=-100&blur=3';
  const sampleAfterUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="space-y-16 pb-16 overflow-hidden bg-grid-pattern">
      {/* Hero Section */}
      <section className="relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 text-center max-w-7xl mx-auto">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-400/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative space-y-5 max-w-4xl mx-auto">
          {/* Hero Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-[11px] font-mono uppercase font-bold tracking-wider shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>{t.heroBadge}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {t.heroTitle.split(' ').map((word, i) => 
              word.toLowerCase().includes('restore') || word.toLowerCase().includes('enterprise') || word.toLowerCase().includes('دقة') || word.toLowerCase().includes('فائقة') ? (
                <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                  {word}{' '}
                </span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            {t.heroSubtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('workspace')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-cyan-200" />
              <span>{t.heroCtaPrimary}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="#features"
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-bold text-xs transition-all hover:bg-white/10 hover:text-white"
            >
              {t.heroCtaSecondary}
            </a>
          </div>

          {/* Live Stats Ticker */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-8 border-t border-white/10 max-w-3xl mx-auto">
            <div className="p-3 rounded-xl bg-[#0a0a0f] border border-white/10">
              <p className="text-lg sm:text-xl font-mono font-black text-cyan-400">45M+</p>
              <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t.statsProcessed}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0f] border border-white/10">
              <p className="text-lg sm:text-xl font-mono font-black text-purple-400">99.8%</p>
              <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t.statsAccuracy}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0f] border border-white/10">
              <p className="text-lg sm:text-xl font-mono font-black text-indigo-400">120K+</p>
              <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t.statsUsers}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0f] border border-white/10">
              <p className="text-lg sm:text-xl font-mono font-black text-emerald-400">&lt; 1.2s</p>
              <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t.statsLatency}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Before / After Split Slider Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px] font-mono uppercase tracking-wider font-bold">
            Interactive AI Canvas
          </div>
          <h2 className="text-xl font-black text-white">16K AI Restoration & GFPGAN Face Enhancement</h2>
          <p className="text-xs text-slate-400">Drag comparison slider in real-time</p>
        </div>

        <div className="relative w-full h-[360px] sm:h-[450px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#07070b] select-none">
          {/* After Image (Full width background) */}
          <img 
            src={sampleAfterUrl}
            alt="AI Restored Result"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-3 right-3 bg-emerald-500/90 text-slate-950 font-black text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md shadow-lg">
            ✨ AI Restored (4K Ultra Sharp)
          </div>

          {/* Before Image (Clipped by splitPos) */}
          <div 
            className="absolute top-0 left-0 bottom-0 overflow-hidden border-r-2 border-cyan-400 shadow-2xl"
            style={{ width: `${splitPos}%` }}
          >
            <img 
              src={sampleBeforeUrl}
              alt="Original Blurred Photo"
              className="absolute top-0 left-0 w-full max-w-none h-full object-cover"
              style={{ width: '100%', height: '100%' }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 bg-[#07070b]/90 text-slate-300 font-bold text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10">
              Original (Low Res)
            </div>
          </div>

          {/* Drag Handle */}
          <input 
            type="range"
            min="0"
            max="100"
            value={splitPos}
            onChange={(e) => setSplitPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          />
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-20 pointer-events-none flex items-center justify-center"
            style={{ left: `${splitPos}%` }}
          >
            <div className="w-7 h-7 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg shadow-cyan-500/50">
              ↔
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => setActiveTab('workspace')}
            className="px-5 py-2 rounded-xl bg-[#0a0a0f] border border-white/10 text-cyan-400 hover:border-cyan-500/40 text-xs font-mono font-bold transition-all"
          >
            Launch Interactive AI Workspace →
          </button>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white">4-Step Vision Pipeline</h2>
          <p className="text-xs text-slate-400 mt-1">High-throughput GPU inference engine</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 relative space-y-2">
            <span className="text-2xl font-mono font-black text-cyan-500/40">01</span>
            <h3 className="text-sm font-bold text-white">{t.step1Title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.step1Desc}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 relative space-y-2">
            <span className="text-2xl font-mono font-black text-indigo-500/40">02</span>
            <h3 className="text-sm font-bold text-white">{t.step2Title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.step2Desc}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 relative space-y-2">
            <span className="text-2xl font-mono font-black text-purple-500/40">03</span>
            <h3 className="text-sm font-bold text-white">{t.step3Title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.step3Desc}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 relative space-y-2">
            <span className="text-2xl font-mono font-black text-emerald-500/40">04</span>
            <h3 className="text-sm font-bold text-white">{t.step4Title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.step4Desc}</p>
          </div>
        </div>
      </section>

      {/* Complete AI Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-1">
          <h2 className="text-2xl font-black text-white">{t.featuresTitle}</h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">{t.featuresSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-cyan-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featAnalysisTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featAnalysisDesc}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-indigo-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Maximize2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featUpscaleTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featUpscaleDesc}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-purple-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Scissors className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featRemovalTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featRemovalDesc}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-amber-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Palette className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featRestoreTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featRestoreDesc}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-emerald-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <UserCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featEcomTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featEcomDesc}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 hover:border-blue-500/40 transition-all">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <FileText className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">{t.featDocsTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{t.featDocsDesc}</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-1">
          <h2 className="text-2xl font-black text-white">{t.pricingTitle}</h2>
          <p className="text-xs text-slate-400">{t.pricingSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Free */}
          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 flex flex-col justify-between space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white">{t.planFree}</h3>
              <div className="mt-3 flex items-baseline text-2xl font-black text-white font-mono">
                $0 <span className="text-xs text-slate-400 font-normal">{t.mo}</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> {t.freeCredits}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> 2K Max Resolution</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Standard Queue</li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('workspace')}
              className="w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold text-xs transition-all border border-white/10"
            >
              Get Started Free
            </button>
          </div>

          {/* Pro */}
          <div className="p-5 rounded-xl bg-[#0a0a0f] border-2 border-indigo-500/60 relative flex flex-col justify-between space-y-5 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <span className="absolute -top-3 right-4 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white text-[9px] font-mono font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              MOST POPULAR
            </span>
            <div>
              <h3 className="text-sm font-bold text-white">{t.planPro}</h3>
              <div className="mt-3 flex items-baseline text-2xl font-black text-white font-mono">
                $29 <span className="text-xs text-slate-400 font-normal">{t.mo}</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> {t.proCredits}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> 8K Ultra Resolution</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> Fast GPU Pipeline</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> Watermark Removal</li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('workspace')}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {t.upgradeNow}
            </button>
          </div>

          {/* Business */}
          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 flex flex-col justify-between space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white">{t.planBusiness}</h3>
              <div className="mt-3 flex items-baseline text-2xl font-black text-white font-mono">
                $99 <span className="text-xs text-slate-400 font-normal">{t.mo}</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> {t.bizCredits}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> 16K Extreme Upscaling</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Team Workspace (5 Seats)</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Dedicated API Key</li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('workspace')}
              className="w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold text-xs transition-all border border-white/10"
            >
              {t.upgradeNow}
            </button>
          </div>

          {/* Enterprise */}
          <div className="p-5 rounded-xl bg-[#0a0a0f] border border-white/10 flex flex-col justify-between space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white">{t.planEnterprise}</h3>
              <div className="mt-3 flex items-baseline text-xl font-black text-white font-mono">
                Custom Quote
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> {t.entCredits}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> On-Prem Private Cloud</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Model Fine-Tuning</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> 24/7 Dedicated Support</li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('workspace')}
              className="w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold text-xs transition-all border border-white/10"
            >
              {t.contactSales}
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-white">{t.faqTitle}</h2>
        </div>

        <div className="space-y-2">
          {[
            { q: t.faqQ1, a: t.faqA1 },
            { q: t.faqQ2, a: t.faqA2 },
            { q: t.faqQ3, a: t.faqA3 },
          ].map((item, idx) => (
            <div 
              key={idx}
              className="rounded-xl bg-[#0a0a0f] border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left ltr:text-left rtl:text-right p-3.5 flex items-center justify-between font-bold text-xs text-white hover:text-cyan-400 transition-colors"
              >
                <span>{item.q}</span>
                {openFaq === idx ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
              </button>
              {openFaq === idx && (
                <div className="px-3.5 pb-3.5 text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-2.5">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

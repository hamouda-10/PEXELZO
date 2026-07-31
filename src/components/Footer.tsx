import React from 'react';
import { Language } from '../types';
import { translations } from '../lib/translations';
import { Sparkles, ShieldCheck, Heart, Github, Twitter, Linkedin, Send } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="bg-[#07070b] border-t border-white/10 text-slate-400 py-10 px-4 sm:px-6 lg:px-8 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Brand Info */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 p-0.5 flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.3)]">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-base text-white tracking-tight">
              PIXELZO AI
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.tagline}
          </p>
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-mono uppercase font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Models Operational 99.99%</span>
          </div>
        </div>

        {/* AI Solutions */}
        <div className="space-y-2.5">
          <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">AI Tools Suite</h4>
          <ul className="space-y-1.5 text-xs">
            <li><a href="#workspace" className="hover:text-cyan-400 transition-colors">16K Ultra HD Upscaler</a></li>
            <li><a href="#workspace" className="hover:text-cyan-400 transition-colors">GFPGAN Face Restoration</a></li>
            <li><a href="#workspace" className="hover:text-cyan-400 transition-colors">AI Background Removal</a></li>
            <li><a href="#workspace" className="hover:text-cyan-400 transition-colors">Vintage Photo Colorizer</a></li>
            <li><a href="#workspace" className="hover:text-cyan-400 transition-colors">OCR Document Extractor</a></li>
          </ul>
        </div>

        {/* Enterprise */}
        <div className="space-y-2.5">
          <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">Enterprise & Security</h4>
          <ul className="space-y-1.5 text-xs">
            <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing Plans</a></li>
            <li><a href="#faq" className="hover:text-indigo-400 transition-colors">Security & Privacy (AES-256)</a></li>
            <li><a href="#admin" className="hover:text-indigo-400 transition-colors">Admin Governance</a></li>
            <li><a href="#api" className="hover:text-indigo-400 transition-colors">REST & gRPC API Specs</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-2.5">
          <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">Stay Updated</h4>
          <p className="text-xs text-slate-400">
            Subscribe to receive new AI computer vision model release notes.
          </p>
          <div className="flex items-center gap-2">
            <input 
              type="email"
              placeholder="name@company.com"
              className="bg-white/5 border border-white/10 text-xs px-3 py-1.5 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full"
            />
            <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white p-1.5 rounded-lg hover:opacity-90 transition-opacity">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
        <p>© 2026 PIXELZO AI Inc. {t.footerRights}</p>
        <div className="flex items-center gap-4">
          <Github className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          <Twitter className="w-4 h-4 hover:text-cyan-400 cursor-pointer transition-colors" />
          <Linkedin className="w-4 h-4 hover:text-indigo-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
};

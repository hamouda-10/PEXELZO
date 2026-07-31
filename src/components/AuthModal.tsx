import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { translations } from '../lib/translations';
import { X, Lock, Mail, Key, ShieldCheck, Check, Sparkles, User } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onAuthSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, lang, onAuthSuccess }) => {
  const t = translations[lang];
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('creator@pixelzo.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [enable2FA, setEnable2FA] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const mockUser: UserProfile = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        name: email.split('@')[0] || 'Enterprise Creator',
        email: email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
        plan: 'Pro',
        creditsRemaining: 2450,
        maxCredits: 2500,
        storageUsedBytes: 4.2 * 1024 * 1024 * 1024,
        maxStorageBytes: 50 * 1024 * 1024 * 1024,
        apiKey: 'pxz_live_' + Math.random().toString(36).substring(2, 16),
        role: 'user',
      };
      setLoading(false);
      onAuthSuccess(mockUser);
      onClose();
    }, 600);
  };

  const handleOAuth = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      const mockUser: UserProfile = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        name: `${provider} User`,
        email: `user@${provider.toLowerCase()}.com`,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
        plan: 'Pro',
        creditsRemaining: 2500,
        maxCredits: 2500,
        storageUsedBytes: 2.1 * 1024 * 1024 * 1024,
        maxStorageBytes: 50 * 1024 * 1024 * 1024,
        apiKey: 'pxz_live_oauth_' + Math.random().toString(36).substring(2, 12),
        role: 'user',
      };
      setLoading(false);
      onAuthSuccess(mockUser);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-sm bg-[#07070b] border border-white/10 rounded-2xl p-6 shadow-2xl text-slate-100 overflow-hidden">
        {/* Glow Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 ltr:right-4 rtl:left-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1.5 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 mx-auto">
            <div className="w-full h-full bg-[#050508] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <h3 className="text-lg font-extrabold text-white">
            {t.signInTitle}
          </h3>
          <p className="text-xs text-slate-400">
            {t.signInDesc}
          </p>
        </div>

        {/* Social OAuth Buttons */}
        <div className="space-y-2 mb-4 font-mono text-xs">
          <button
            onClick={() => handleOAuth('Google')}
            className="w-full py-2 px-3 rounded-xl bg-[#0a0a0f] border border-white/10 hover:bg-white/5 text-xs font-semibold flex items-center justify-center gap-2.5 transition-all text-slate-200"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.8s.7 5.1 1.9 7.5l3.7-2.9c-.6-1.4-.9-2.9-.9-4.6z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.8 7.5 23 12 23z"/>
            </svg>
            <span>{t.googleAuth}</span>
          </button>

          <button
            onClick={() => handleOAuth('Microsoft')}
            className="w-full py-2 px-3 rounded-xl bg-[#0a0a0f] border border-white/10 hover:bg-white/5 text-xs font-semibold flex items-center justify-center gap-2.5 transition-all text-slate-200"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 23 23">
              <path fill="#f35325" d="M1 1h10v10H1z"/>
              <path fill="#81bc06" d="M12 1h10v10H12z"/>
              <path fill="#05a6f0" d="M1 12h10v10H1z"/>
              <path fill="#ffba08" d="M12 12h10v10H12z"/>
            </svg>
            <span>{t.microsoftAuth}</span>
          </button>
        </div>

        <div className="relative flex items-center justify-center mb-4">
          <div className="border-t border-white/10 w-full" />
          <span className="bg-[#07070b] px-3 text-[10px] font-mono text-slate-500 uppercase font-semibold">
            {t.orEmail}
          </span>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-3 font-mono text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              {t.emailLabel}
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 ltr:left-3 rtl:right-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#050508] border border-white/10 rounded-xl py-2 px-8 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              {t.passwordLabel}
            </label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-slate-500 absolute left-3 ltr:left-3 rtl:right-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#050508] border border-white/10 rounded-xl py-2 px-8 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/20 bg-[#050508] text-indigo-500 focus:ring-0"
              />
              <span>{t.rememberMe}</span>
            </label>
            <a href="#forgot" className="text-cyan-400 hover:underline text-[10px]">
              {t.forgotPassword}
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>{mode === 'signin' ? t.signInTitle : t.signUp}</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-xs font-mono text-slate-400">
          <span>{mode === 'signin' ? t.dontHaveAccount : t.alreadyHaveAccount} </span>
          <button
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            className="text-cyan-400 font-bold hover:underline"
          >
            {mode === 'signin' ? t.signUp : t.signInTitle}
          </button>
        </div>
      </div>
    </div>
  );
};

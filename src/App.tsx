import React, { useState, useEffect } from 'react';
import { ActiveTab, Language, ThemeMode } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingView } from './components/LandingView';
import { WorkspaceView } from './components/WorkspaceView';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // Target Workspace Image URL for quick launch from Landing
  const [workspaceTargetUrl, setWorkspaceTargetUrl] = useState<string | undefined>(undefined);

  // Update HTML dir for RTL/LTR language support
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSelectForWorkspace = (url: string) => {
    setWorkspaceTargetUrl(url);
    setActiveTab('workspace');
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      theme === 'dark'
        ? 'bg-[#050508] text-slate-100 selection:bg-indigo-500 selection:text-white'
        : 'bg-slate-50 text-slate-900 selection:bg-purple-500 selection:text-white'
    }`}>
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main View Renderer */}
      <main className="min-h-[calc(100vh-180px)]">
        {activeTab === 'home' && (
          <LandingView
            lang={lang}
            setActiveTab={setActiveTab}
            onSelectSampleImage={handleSelectForWorkspace}
          />
        )}

        {activeTab === 'workspace' && (
          <WorkspaceView
            lang={lang}
            onSaveProject={() => {}}
            initialImageUrl={workspaceTargetUrl}
          />
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} />
    </div>
  );
}

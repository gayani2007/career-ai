import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { PathwaysView } from './components/PathwaysView';
import { AssessmentView } from './components/AssessmentView';
import { CareersView } from './components/CareersView';
import { CollegesView } from './components/CollegesView';
import { ScholarshipsView } from './components/ScholarshipsView';
import { ChatbotView } from './components/ChatbotView';
import type { ActiveView } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [chatPrefill, setChatPrefill] = useState<string | null>(null);

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAskChatbot = (prompt: string) => {
    setChatPrefill(prompt);
    setActiveView('chat');
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopNav activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' && <HomeView onNavigate={handleNavigate} />}
        {activeView === 'pathways' && <PathwaysView />}
        {activeView === 'assessment' && (
          <AssessmentView onNavigate={handleNavigate} onAskChatbot={handleAskChatbot} />
        )}
        {activeView === 'careers' && <CareersView />}
        {activeView === 'colleges' && <CollegesView />}
        {activeView === 'scholarships' && <ScholarshipsView />}
        {activeView === 'chat' && (
          <ChatbotView
            initialPrompt={chatPrefill}
            onClearInitialPrompt={() => setChatPrefill(null)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-slate-900">CareerPath</p>
            <p className="mt-1">
              Educational guidance for Class 10 students in India &amp; Telangana. Verify exact annual dates and fees
              on official board portals before applying.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 font-medium text-slate-600">
            <button type="button" onClick={() => handleNavigate('pathways')} className="hover:text-slate-900 cursor-pointer">
              Pathways
            </button>
            <button type="button" onClick={() => handleNavigate('careers')} className="hover:text-slate-900 cursor-pointer">
              Careers
            </button>
            <button type="button" onClick={() => handleNavigate('colleges')} className="hover:text-slate-900 cursor-pointer">
              Colleges
            </button>
            <button type="button" onClick={() => handleNavigate('scholarships')} className="hover:text-slate-900 cursor-pointer">
              Scholarships
            </button>
            <button type="button" onClick={() => handleNavigate('chat')} className="hover:text-slate-900 cursor-pointer">
              AI Guide
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

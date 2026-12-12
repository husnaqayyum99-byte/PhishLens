import { useState } from 'react';
import { AnalysisResults } from './components/AnalysisResults';
import { AwarenessSection } from './components/AwarenessSection';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { MessageScanner } from './components/MessageScanner';
import { type AppScreen, TopNav } from './components/TopNav';
import { UrlScanner } from './components/UrlScanner';
import type { AnyAnalysisResult } from './types/analysis';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<AppScreen>('landing');
  const [latestResult, setLatestResult] = useState<AnyAnalysisResult | null>(null);
  const [prefilledUrl, setPrefilledUrl] = useState<string>('');

  const navigateTo = (screen: AppScreen) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisResult = (result: AnyAnalysisResult) => {
    setLatestResult(result);
    navigateTo('results');
  };

  const handleInspectUrl = (url: string) => {
    setPrefilledUrl(url);
    navigateTo('url-scanner');
  };

  const handleScanAnother = () => {
    if (latestResult?.kind === 'url') {
      setPrefilledUrl('');
      navigateTo('url-scanner');
    } else {
      navigateTo('message-scanner');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav activeScreen={activeScreen} onNavigate={navigateTo} />

      <main className="flex-1">
        {activeScreen === 'landing' && <LandingPage onNavigate={navigateTo} />}

        {activeScreen === 'message-scanner' && (
          <MessageScanner
            onResult={handleAnalysisResult}
            onSwitchToUrl={() => navigateTo('url-scanner')}
          />
        )}

        {activeScreen === 'url-scanner' && (
          <UrlScanner
            initialUrl={prefilledUrl}
            onResult={handleAnalysisResult}
            onSwitchToMessage={() => navigateTo('message-scanner')}
          />
        )}

        {activeScreen === 'results' && latestResult && (
          <AnalysisResults
            result={latestResult}
            onScanAnother={handleScanAnother}
            onSwitchScanner={(target) => navigateTo(target)}
            onInspectExtractedUrl={handleInspectUrl}
          />
        )}

        {activeScreen === 'results' && !latestResult && (
          <LandingPage onNavigate={navigateTo} />
        )}

        {activeScreen === 'awareness' && (
          <AwarenessSection
            onNavigate={navigateTo}
            onInspectExampleUrl={handleInspectUrl}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

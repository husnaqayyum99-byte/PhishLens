import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from './BrandMark';

export type AppScreen = 'landing' | 'message-scanner' | 'url-scanner' | 'results' | 'awareness';

interface TopNavProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const NAV_ITEMS: Array<{ id: AppScreen; label: string }> = [
  { id: 'landing', label: 'Overview' },
  { id: 'message-scanner', label: 'Message Scanner' },
  { id: 'url-scanner', label: 'URL Scanner' },
  { id: 'awareness', label: 'Safety Guide' },
];

export function TopNav({ activeScreen, onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (screen: AppScreen) => {
    setMobileOpen(false);
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0">
            PhishLens PK
          </span>
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeScreen === item.id ||
              (activeScreen === 'results' && item.id === 'landing');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-sm font-medium py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xs ${
                  isActive
                    ? 'text-navy-900 border-teal-600'
                    : 'text-slate-600 border-transparent hover:text-navy-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleSelect(activeScreen === 'message-scanner' ? 'url-scanner' : 'message-scanner')
            }
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
          >
            {activeScreen === 'message-scanner' ? 'Scan a URL' : 'Scan a Message'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-teal-50 text-teal-900 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handleSelect('message-scanner')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              Scan a Message
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

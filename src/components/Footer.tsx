import { BrandMark } from './BrandMark';
import type { AppScreen } from './TopNav';

interface FooterProps {
  onNavigate: (screen: AppScreen) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-navy-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-lg font-bold text-white tracking-tight">
                PhishLens PK
              </span>
            </div>
            <p className="text-sm font-medium text-teal-300">Think Before You Click.</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              An AI-assisted phishing awareness and inspection tool built to help students, job
              seekers, and everyday internet users recognize suspicious messages and deceptive links
              before acting on them.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Inspection Tools</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('message-scanner')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Message Scanner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('url-scanner')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  URL Scanner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Safety &amp; Scam Guide
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Responsible Use &amp; Privacy</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Submitted text and URLs are inspected only to generate your current report and are not
              stored in user accounts. PhishLens PK never opens submitted links and provides
              assistive risk assessments—not a guarantee of safety.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>PhishLens PK · Educational &amp; Preventive Cybersecurity Platform</p>
          <p>Never share OTPs, ATM PINs, mobile wallet MPINs, or passwords with anyone.</p>
        </div>
      </div>
    </footer>
  );
}

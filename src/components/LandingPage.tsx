import { ArrowRight, Link2, Lock, MessageSquareWarning, SearchCheck } from 'lucide-react';
import { useState } from 'react';
import type { AppScreen } from './TopNav';

interface LandingPageProps {
  onNavigate: (screen: AppScreen) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_inspection_visual_1797100234144.jpg';

const HOW_IT_WORKS_STEPS = [
  {
    number: '01.',
    title: 'Paste the suspicious message or link',
    description:
      'Copy any SMS, WhatsApp forward, email, or web address into the dedicated scanner without opening links or replying to the sender.',
  },
  {
    number: '02.',
    title: 'Inspect language and link structure',
    description:
      'Messages are checked for social-engineering pressure and impersonation cues, while URLs are parsed locally for lookalike domains, shorteners, and hidden redirects.',
  },
  {
    number: '03.',
    title: 'Review plain-English findings',
    description:
      'Get a clear Low, Medium, or High risk assessment separating concrete observed evidence from explanation, plus practical next steps.',
  },
];

const WARNING_SIGNS = [
  {
    title: 'Artificial urgency or account suspension threats',
    detail:
      'Claims that your bank account, SIM, or scholarship slot will be blocked within hours unless you act immediately.',
  },
  {
    title: 'Requests for OTPs, MPINs, or upfront fees',
    detail:
      'Banks, JazzCash, Easypaisa, and genuine employers never ask for your verification code or a processing deposit to send money or job offers.',
  },
  {
    title: 'Lookalike domains and disguised subdomains',
    detail:
      'Links such as hbl.com.kyc-verify.xyz place a trusted brand on the left while the true destination sits on the far right.',
  },
  {
    title: 'Unverified rewards, grants, and no-interview offers',
    detail:
      'Unexpected cash prizes, merit laptop registrations on .top or .xyz domains, or high-salary remote roles skipping interviews.',
  },
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-teal-700 tracking-wide mb-3">
                PhishLens PK · Think Before You Click.
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-navy-900 leading-[1.15] [text-wrap:balance] max-w-2xl">
                Check suspicious messages and links before you tap or share personal details.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                PhishLens PK is an AI-assisted inspection platform designed for students, job
                seekers, and mobile banking users. Examine unclear texts and web addresses in seconds
                with plain-language explanations—no account required.
              </p>

              {/* Two Prominent Scanner Options */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('message-scanner')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                >
                  <MessageSquareWarning className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Scan a Message</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('url-scanner')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-700 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy-700"
                >
                  <Link2 className="w-5 h-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <span>Scan a URL</span>
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500">
                <span>SMS, WhatsApp, Email &amp; Social Media</span>
                <span aria-hidden="true">·</span>
                <span>URLs are inspected as text only and never opened</span>
                <span aria-hidden="true">·</span>
                <span>No registration required</span>
              </div>
            </div>

            {/* Hero Visual Container */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-navy-900 flex flex-col justify-between">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Optical inspection lens examining a digital message card and link structure"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-64 sm:h-72 lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-64 sm:h-72 lg:h-full min-h-[260px] bg-gradient-to-br from-navy-900 via-navy-800 to-teal-950 p-8 flex flex-col items-center justify-center text-center text-white">
                    <SearchCheck className="w-12 h-12 text-teal-300 mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">PhishLens PK Inspection</p>
                    <p className="text-sm text-slate-300 mt-1 max-w-xs">
                      Examine suspicious message wording and URL structure safely before taking action.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide">Workflow</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mt-1">
              How PhishLens PK works
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Two separate, purpose-built workflows keep message content interpretation distinct from
            deterministic URL structure checks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-teal-700 tabular-nums">
                  {step.number}
                </p>
                <h3 className="font-display text-lg font-semibold text-navy-900 mt-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2.5">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Warning Signs & Context Research */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left: Common Warning Signs */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-teal-700 tracking-wide">
                Everyday Red Flags
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mt-1">
                Common phishing warning signs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
                Most phishing attempts rely on psychological pressure rather than technical
                sophistication. Watch for these recurring patterns across SMS, WhatsApp, email, and
                social media.
              </p>

              <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                {WARNING_SIGNS.map((sign) => (
                  <div key={sign.title} className="py-5">
                    <h3 className="font-display text-base font-semibold text-navy-900">
                      {sign.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{sign.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  <span>Explore real Pakistani &amp; global scam examples in the Safety Guide</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Regional Context & Problem Landscape */}
            <div className="lg:col-span-5">
              <div className="bg-navy-900 text-slate-100 rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-teal-300 tracking-wide">
                    Regional Problem Context
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mt-1.5 [text-wrap:balance]">
                    Why checking messages and links matters in Pakistan
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    Reports from Pakistani agencies and academic research show that everyday financial and messaging channels are heavily targeted.
                  </p>

                  <dl className="mt-6 space-y-5 border-t border-navy-700 pt-5">
                    <div>
                      <dt className="font-mono text-2xl font-semibold text-teal-300 tabular-nums">
                        ~47%
                      </dt>
                      <dd className="text-sm text-slate-300 mt-1 leading-relaxed">
                        Share of reported cybercrime complaints that are financial fraud, according to an NCCIA briefing reported in September 2026.
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-2xl font-semibold text-teal-300 tabular-nums">
                        &gt;60%
                      </dt>
                      <dd className="text-sm text-slate-300 mt-1 leading-relaxed">
                        Combined share of financial fraud, loan-app blackmail, and social-media or WhatsApp extortion in complaints reported by NCCIA and FIA, as reported by the Express Tribune in November 2026.
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-sm font-semibold text-white">
                        Messaging reach &amp; impersonation URL gaps
                      </dt>
                      <dd className="text-sm text-slate-300 mt-1 leading-relaxed">
                        PTA reports that Pakistan has around 100 million WhatsApp accounts, sending 12 billion messages daily (November 2026). This gives scammers a huge audience. Research also shows that new phishing links can bypass security blocklists. A 2024 study found that existing protection detected only about 10% of login-based phishing sites within the first hour. This makes checking messages and links before clicking essential.
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-6 pt-4 border-t border-navy-700 text-xs text-slate-400 leading-relaxed">
                  Context note: These figures come from external complaint reports, official statements and academic research, and their quality varies. They describe the wider problem and are not PhishLens PK detection results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Responsible Use Statement */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
              <Lock className="w-5 h-5 text-teal-700" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Privacy &amp; responsible-use commitment
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                PhishLens PK does not store your submitted messages or URLs in user histories, and
                never opens, visits, or executes submitted web links. Results are assistive risk
                assessments to help you pause and verify—never a guarantee that a message or website
                is safe.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('message-scanner')}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Message Scanner
            </button>
            <button
              type="button"
              onClick={() => onNavigate('url-scanner')}
              className="px-4 py-2.5 text-sm font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open URL Scanner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

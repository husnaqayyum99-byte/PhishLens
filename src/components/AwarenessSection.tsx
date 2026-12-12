import { ArrowRight, CheckCircle2, Link2, MessageSquareWarning, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { AWARENESS_EXAMPLES } from '../data/samplesAndAwareness';
import type { AppScreen } from './TopNav';

interface AwarenessSectionProps {
  onNavigate: (screen: AppScreen) => void;
  onInspectExampleUrl?: (url: string) => void;
}

const AWARENESS_IMAGE_PATH = '/src/assets/images/awareness_digital_safety_1797100235469.jpg';

const CORE_TECHNIQUES = [
  {
    number: '01.',
    title: 'Urgency & Account Panic',
    description:
      'Messages claim an account, SIM, or scholarship will be suspended in 2 hours to rush you past normal verification.',
  },
  {
    number: '02.',
    title: 'Authority Impersonation',
    description:
      'Attackers mimic banks, mobile wallets, NADRA, HEC, FBR, or company HR teams using recognizable names and formal phrasing.',
  },
  {
    number: '03.',
    title: 'Credential & OTP Harvesting',
    description:
      'Fake forms or callers request your 4/6-digit OTP, MPIN, ATM PIN, or CNIC photo under the pretext of "KYC" or "reward confirmation."',
  },
  {
    number: '04.',
    title: 'Bait & Advance Fees',
    description:
      'Fake cash bonuses, merit laptops, or high-paying remote jobs ask for a small "refundable" processing fee via mobile wallet.',
  },
];

const RESPONSE_CHECKLIST = [
  'Stop and do not click links, download attachments, or reply with codes.',
  'Verify independently by opening the official bank/wallet app or calling the helpline on the back of your card.',
  'If you already shared an OTP, PIN, or card details, call your bank immediately to block the account and change passwords.',
  'Report suspected cyber fraud or impersonation to your bank, PTA (for spam SMS), or FIA Cyber Crime Wing (NR3C helpline 1991).',
  'Enable two-factor authentication (2FA) using an authenticator app or official banking app rather than SMS alone where supported.',
];

export function AwarenessSection({ onNavigate, onInspectExampleUrl }: AwarenessSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Intro Split */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-teal-700 tracking-wide">
                Awareness &amp; Safety Guide
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight mt-1.5 [text-wrap:balance]">
                How to spot phishing messages and deceptive links before clicking
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3 max-w-2xl">
                Scammers adapt their stories to match everyday life—bank KYC updates, Easypaisa or
                JazzCash bonuses, university scholarships, and job offers. Learning a few quick
                checks makes most traps easy to spot.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('message-scanner')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                >
                  <MessageSquareWarning className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Test a Message</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('url-scanner')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <Link2 className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <span>Inspect a URL</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                {!imgFailed ? (
                  <img
                    src={AWARENESS_IMAGE_PATH}
                    alt="University student carefully checking a phone notification before clicking"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                ) : (
                  <div className="w-full h-56 sm:h-64 bg-gradient-to-br from-slate-100 to-teal-50 p-6 flex flex-col items-center justify-center text-center">
                    <ShieldAlert className="w-10 h-10 text-teal-700 mb-2" aria-hidden="true" />
                    <p className="font-display text-base font-semibold text-navy-900">
                      Pause &amp; Verify First
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Common Phishing Techniques */}
        <section>
          <h2 className="font-display text-2xl font-bold text-navy-900 tracking-tight mb-6">
            Four common phishing techniques
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_TECHNIQUES.map((tech) => (
              <div
                key={tech.number}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums">
                  {tech.number}
                </span>
                <h3 className="font-display text-base font-semibold text-navy-900 mt-1.5">
                  {tech.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Scam Examples (Pakistani & General Context) */}
        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-navy-900 tracking-tight">
              Recognizing suspicious messages in practice
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
              Review real-world scam patterns commonly seen across mobile banking, wallets,
              universities, and job boards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AWARENESS_EXAMPLES.map((example) => (
              <article
                key={example.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-teal-800">{example.targetGroup}</span>
                    <span aria-hidden="true">·</span>
                    <span>{example.channel}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900 mt-1">
                    {example.category}
                  </h3>

                  <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-sm text-slate-800 font-mono leading-relaxed">
                    {example.sampleSnippet}
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold text-red-700">Warning signs to spot</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                      {example.redFlags.map((flag) => (
                        <li key={flag}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-teal-800">Safe habit</p>
                  <p className="text-sm text-slate-600 mt-1">{example.safeHabit}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How to Read a URL */}
        <section className="bg-navy-900 text-white rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-teal-300 tracking-wide">URL Literacy</p>
              <h2 className="font-display text-2xl font-bold mt-1">
                How to read a suspicious web address
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mt-2.5 max-w-2xl">
                Always look just to the left of the first single slash (<code className="font-mono text-teal-300">/</code>).
                Attackers put familiar bank or government names in the subdomain on the left so you
                miss the real domain name on the right.
              </p>

              <div className="mt-5 bg-navy-950 border border-navy-700 rounded-xl p-4 overflow-x-auto">
                <div className="font-mono text-sm sm:text-base whitespace-nowrap flex items-center gap-0.5">
                  <span className="text-amber-300">http://</span>
                  <span className="text-slate-400 underline decoration-amber-400/70 underline-offset-4">
                    meezanbank.com.
                  </span>
                  <span className="text-red-300 font-semibold bg-red-950/80 px-1.5 py-0.5 rounded">
                    verify-kyc-portal.xyz
                  </span>
                  <span className="text-slate-400">/otp-check</span>
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                  <div>
                    <span className="font-semibold text-amber-300">http://</span> — Unencrypted
                    protocol (no padlock/HTTPS)
                  </div>
                  <div>
                    <span className="font-semibold text-slate-200">meezanbank.com.</span> — Decoy
                    subdomain text
                  </div>
                  <div>
                    <span className="font-semibold text-red-300">verify-kyc-portal.xyz</span> — The
                    actual website owner
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-navy-800/70 border border-navy-700 rounded-xl p-5 space-y-3">
              <h3 className="font-display text-base font-semibold text-white">
                Try inspecting this example link safely
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Send this sample lookalike address to the URL Scanner to see how PhishLens PK
                separates subdomains from the true domain without visiting the site.
              </p>
              <button
                type="button"
                onClick={() => {
                  const sample = 'http://meezanbank.com.verify-kyc-portal.xyz/otp-check';
                  if (onInspectExampleUrl) {
                    onInspectExampleUrl(sample);
                  } else {
                    onNavigate('url-scanner');
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy-950 bg-teal-300 hover:bg-teal-200 rounded-lg transition-colors cursor-pointer"
              >
                <span>Inspect Example in URL Scanner</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* What to Do When You Encounter a Scam */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy-900 tracking-tight">
            What to do if you receive or clicked a suspected scam
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            Follow these practical steps right away to protect your money and accounts.
          </p>

          <ul className="mt-6 space-y-3.5">
            {RESPONSE_CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                <CheckCircle2
                  className="w-5 h-5 text-teal-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

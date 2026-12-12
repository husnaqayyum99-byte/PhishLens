import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Info,
  Link2,
  Lock,
  MessageSquareWarning,
  ShieldAlert,
} from 'lucide-react';
import type { AnyAnalysisResult, IndicatorSeverity, RiskLevel } from '../types/analysis';

interface AnalysisResultsProps {
  result: AnyAnalysisResult;
  onScanAnother: () => void;
  onSwitchScanner: (target: 'message-scanner' | 'url-scanner') => void;
  onInspectExtractedUrl: (url: string) => void;
}

function getRiskTheme(level: RiskLevel) {
  switch (level) {
    case 'High':
      return {
        label: 'High Risk Indicators Detected',
        container: 'bg-red-50 border-red-200',
        heading: 'text-red-950',
        subtext: 'text-red-900',
        bar: 'bg-red-600',
        scoreText: 'text-red-700',
        Icon: AlertOctagon,
      };
    case 'Medium':
      return {
        label: 'Medium Risk Indicators Detected',
        container: 'bg-amber-50 border-amber-200',
        heading: 'text-amber-950',
        subtext: 'text-amber-900',
        bar: 'bg-amber-500',
        scoreText: 'text-amber-800',
        Icon: AlertTriangle,
      };
    case 'Low':
      return {
        label: 'Low Risk Indicators Detected',
        container: 'bg-emerald-50 border-emerald-200',
        heading: 'text-emerald-950',
        subtext: 'text-emerald-900',
        bar: 'bg-teal-600',
        scoreText: 'text-emerald-800',
        Icon: CheckCircle2,
      };
  }
}

function getSeverityMeta(severity: IndicatorSeverity) {
  switch (severity) {
    case 'high':
      return { label: 'High signal', color: 'text-red-700' };
    case 'medium':
      return { label: 'Medium signal', color: 'text-amber-700' };
    case 'low':
      return { label: 'Notice', color: 'text-teal-700' };
  }
}

export function AnalysisResults({
  result,
  onScanAnother,
  onSwitchScanner,
  onInspectExtractedUrl,
}: AnalysisResultsProps) {
  const theme = getRiskTheme(result.riskLevel);
  const RiskIcon = theme.Icon;
  const isMessage = result.kind === 'message';

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onScanAnother}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-teal-700 transition-colors cursor-pointer self-start"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isMessage ? 'Scan Another Message' : 'Scan Another URL'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSwitchScanner(isMessage ? 'url-scanner' : 'message-scanner')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isMessage ? (
                <>
                  <Link2 className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>Open URL Scanner</span>
                </>
              ) : (
                <>
                  <MessageSquareWarning
                    className="w-4 h-4 text-teal-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Open Message Scanner</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onScanAnother}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isMessage ? 'Scan Another Message' : 'Scan Another URL'}</span>
            </button>
          </div>
        </div>

        {/* Prominent Risk Summary Card */}
        <section className={`rounded-2xl border p-6 sm:p-8 ${theme.container}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span>{isMessage ? 'Message Assessment' : 'URL Structure Assessment'}</span>
                {isMessage && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Channel: {result.channel.toUpperCase()}</span>
                  </>
                )}
                {isMessage && result.impersonationTarget && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Referenced Entity: {result.impersonationTarget}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3">
                <RiskIcon className={`w-7 h-7 shrink-0 ${theme.scoreText}`} aria-hidden="true" />
                <h1 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${theme.heading}`}>
                  {theme.label}
                </h1>
              </div>

              <p className={`text-sm sm:text-base leading-relaxed ${theme.subtext}`}>
                {result.summary}
              </p>
            </div>

            {/* Numeric Risk Score Meter */}
            <div className="lg:col-span-4 bg-white/90 border border-slate-200/80 rounded-xl p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600">Risk Score</span>
                <span className={`font-mono text-2xl font-bold tabular-nums ${theme.scoreText}`}>
                  {result.riskScore}
                  <span className="text-sm font-normal text-slate-500"> / 100</span>
                </span>
              </div>
              <div
                className="mt-3 h-2.5 w-full bg-slate-200 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={result.riskScore}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Risk score out of 100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
                  style={{ width: `${Math.max(4, result.riskScore)}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-600">
                {result.riskLevel === 'Low'
                  ? 'Low indicator count—still verify the sender independently before acting.'
                  : result.riskLevel === 'Medium'
                    ? 'Exercise caution and confirm through an official channel.'
                    : 'Strong phishing or scam patterns—avoid clicking or sharing data.'}
              </p>
            </div>
          </div>
        </section>

        {/* Extracted URLs from Message (Never rendered as external clickable hyperlinks!) */}
        {isMessage && result.extractedUrls.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-navy-900">
              Links found inside this message
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Links are shown as plain text so you do not open them by mistake. Inspect any link
              structurally in the URL Scanner.
            </p>
            <div className="mt-4 divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {result.extractedUrls.map((url) => (
                <div
                  key={url}
                  className="p-3.5 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <code className="font-mono text-xs sm:text-sm text-navy-900 break-all">
                    {url}
                  </code>
                  <button
                    type="button"
                    onClick={() => onInspectExtractedUrl(url)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Inspect Link Safely</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* URL Anatomy Breakdown (URL Scanner Only) */}
        {!isMessage && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                URL structure breakdown (observed evidence)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Notice the difference between any subdomains on the left and the actual registrable
                domain that controls the destination.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Protocol</p>
                <p className="font-mono text-sm font-semibold text-navy-900 mt-1 break-all">
                  {result.parsedStructure.protocol}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Subdomain(s)</p>
                <p className="font-mono text-sm font-semibold text-navy-900 mt-1 break-all">
                  {result.parsedStructure.subdomains || '(none)'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200">
                <p className="text-xs font-semibold text-teal-800">Actual Registrable Domain</p>
                <p className="font-mono text-sm font-bold text-navy-900 mt-1 break-all">
                  {result.parsedStructure.registrableDomain}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Path &amp; Parameters</p>
                <p className="font-mono text-sm text-navy-900 mt-1 break-all">
                  {result.parsedStructure.path}
                  {result.parsedStructure.queryParamCount > 0
                    ? ` (${result.parsedStructure.queryParamCount} query param${result.parsedStructure.queryParamCount > 1 ? 's' : ''})`
                    : ''}
                </p>
              </div>
            </div>

            {/* Scope Transparency: Checked vs Not Checked */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 text-sm">
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">Structural checks performed</h3>
                <ul className="space-y-1.5 text-slate-600 list-disc pl-5">
                  {result.checksPerformed.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">Scope &amp; limitations</h3>
                <ul className="space-y-1.5 text-slate-600 list-disc pl-5">
                  {result.checksNotPerformed.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Detected Indicators: Explicit Evidence vs Interpretation */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">
                Detected warning indicators
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Observed evidence from your submission is separated from the plain-English
                interpretation.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {result.detectedIndicators.length} indicator
              {result.detectedIndicators.length === 1 ? '' : 's'} noted
            </span>
          </div>

          {result.detectedIndicators.length === 0 ? (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
              No structural warning indicators matched our rule checks for this link. Remember that
              a newly registered or clean-looking web address can still host a fraudulent page—only
              enter credentials on official websites you opened yourself.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {result.detectedIndicators.map((indicator) => {
                const sev = getSeverityMeta(indicator.severity);
                const sourceLabel =
                  indicator.source === 'ai-interpretation'
                    ? 'AI-Assisted Interpretation'
                    : 'Deterministic Structural Check';
                return (
                  <div key={indicator.id} className="py-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-navy-900">
                        {indicator.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`font-semibold ${sev.color}`}>{sev.label}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="text-slate-500">{sourceLabel}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                        <p className="text-xs font-semibold text-slate-500">Observed Evidence</p>
                        <p className="font-mono text-xs sm:text-sm text-navy-900 mt-1 break-words">
                          {indicator.evidence}
                        </p>
                      </div>
                      <div className="md:col-span-7 flex flex-col justify-center">
                        <p className="text-xs font-semibold text-slate-500">
                          {indicator.source === 'ai-interpretation'
                            ? 'AI Interpretation'
                            : 'Why This Matters'}
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed mt-1">
                          {indicator.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recommended Safety Actions & Sensitive Info Warning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-navy-900">
              Recommended next steps
            </h2>
            <ul className="mt-4 space-y-3">
              {result.recommendedActions.map((action) => (
                <li key={action} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-5 bg-navy-900 text-slate-100 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-amber-300">
                <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Protect sensitive codes
                </h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Never share your OTP, ATM PIN, mobile wallet MPIN, banking passwords, or CNIC photos
                via SMS, WhatsApp, email, or phone calls—even if someone claims to be bank staff, a
                university coordinator, or a government agent.
              </p>
            </div>

            <div className="pt-4 border-t border-navy-700 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <Info className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Assessment Notice</p>
                <p className="mt-0.5">{result.assessmentNote}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Privacy & Re-Scan Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>Result generated transiently in your browser session and not saved to any database.</span>
          </div>
          <button
            type="button"
            onClick={onScanAnother}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
          >
            {isMessage ? 'Scan Another Message' : 'Scan Another URL'}
          </button>
        </div>
      </div>
    </div>
  );
}

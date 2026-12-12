import { AlertCircle, Link2, Loader2, RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SAMPLE_URLS } from '../data/samplesAndAwareness';
import type { UrlAnalysisResult } from '../types/analysis';

interface UrlScannerProps {
  initialUrl?: string;
  onResult: (result: UrlAnalysisResult) => void;
  onSwitchToMessage: () => void;
}

const MAX_URL_LENGTH = 2048;

export function UrlScanner({ initialUrl = '', onResult, onSwitchToMessage }: UrlScannerProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (initialUrl) {
      setUrlInput(initialUrl);
      setValidationError(null);
      setApiError(null);
    }
  }, [initialUrl]);

  const validateClientUrl = (raw: string): string | null => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return 'Please paste or type a URL to inspect.';
    }
    if (trimmed.length > MAX_URL_LENGTH) {
      return `URL exceeds the ${MAX_URL_LENGTH.toLocaleString()}-character limit.`;
    }
    if (/\s/.test(trimmed)) {
      return 'A web address cannot contain spaces. If you copied a full sentence, use the Message Scanner instead.';
    }
    const lower = trimmed.toLowerCase();
    const isSpecialScheme =
      lower.startsWith('javascript:') ||
      lower.startsWith('data:') ||
      lower.startsWith('vbscript:') ||
      lower.startsWith('file:');
    if (isSpecialScheme) {
      return null; // Allow server analyzer to explicitly flag dangerous schemes
    }

    const withProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)
      ? trimmed
      : `http://${trimmed}`;

    try {
      const parsed = new URL(withProtocol);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return `Unsupported protocol "${parsed.protocol}". Please submit an http:// or https:// web link.`;
      }
      if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
        return 'Please enter a complete domain name (for example, https://example.com).';
      }
    } catch {
      return 'That does not look like a valid URL. Example format: https://easypaisa-reward.xyz/claim';
    }

    return null;
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setApiError(null);

    const clientError = validateClientUrl(urlInput);
    if (clientError) {
      setValidationError(clientError);
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput.trim() }),
      });
      const payload = (await response.json()) as UrlAnalysisResult & { error?: string };
      if (!response.ok) {
        setApiError(payload.error || 'Unable to inspect this URL. Please check the link format.');
        return;
      }
      onResult(payload);
    } catch {
      setApiError('Could not connect to the URL inspection service. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setValidationError(null);
    setApiError(null);
  };

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              Structural Link Inspection
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mt-1">
              URL Scanner
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
              Paste a web address before clicking it. PhishLens PK examines the link text for HTTPS
              status, domain lookalikes, misleading subdomains, shorteners, IP hosts, and suspicious
              parameters.
            </p>
          </div>
          <button
            type="button"
            onClick={onSwitchToMessage}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            Inspect full text? Switch to Message Scanner
          </button>
        </div>

        {/* Non-execution safety notice */}
        <div className="mb-6 bg-navy-900 text-slate-100 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <p className="font-semibold text-white">
              Submitting a URL never opens or visits the website
            </p>
            <p className="text-slate-300 mt-0.5">
              PhishLens PK only parses the characters and structure of the link you paste. It does
              not connect to the site, execute scripts, or query external live DNS/threat feeds.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleAnalyze}
          noValidate
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          {/* Sample URL Presets */}
          <div>
            <span className="block text-xs font-semibold text-slate-500 mb-2">
              Try a sample link structure:
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_URLS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setUrlInput(preset.url);
                    setValidationError(null);
                    setApiError(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    urlInput.trim() === preset.url
                      ? 'bg-teal-50 border-teal-300 text-teal-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* URL Field */}
          <div>
            <label htmlFor="url-input" className="block text-sm font-semibold text-navy-900 mb-2">
              Suspicious URL
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 pl-3.5 flex items-center">
                <Link2 className="w-5 h-5 text-slate-400" aria-hidden="true" />
              </div>
              <input
                id="url-input"
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (validationError) setValidationError(null);
                  if (apiError) setApiError(null);
                }}
                placeholder="https://hbl.com.kyc-verify-portal.xyz/login?otp=required"
                className={`w-full rounded-xl border pl-11 pr-4 py-3.5 font-mono text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors ${
                  validationError
                    ? 'border-red-400 focus:ring-red-500/30 focus:border-red-500'
                    : 'border-slate-300 focus:ring-teal-600/25 focus:border-teal-600'
                }`}
                aria-invalid={Boolean(validationError)}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Long-press or right-click a link to copy its address without opening it, then paste it
              above.
            </p>
          </div>

          {/* Validation or API Error */}
          {(validationError || apiError) && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{validationError || apiError}</span>
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isAnalyzing}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-65 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    <span>Inspecting URL...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Analyze URL</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={isAnalyzing || urlInput.length === 0}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {urlInput.trim().length.toLocaleString()} / {MAX_URL_LENGTH.toLocaleString()} chars
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

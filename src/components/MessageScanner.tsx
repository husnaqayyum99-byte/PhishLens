import { AlertCircle, Loader2, MessageSquareWarning, RotateCcw, Search } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_MESSAGES } from '../data/samplesAndAwareness';
import type { MessageAnalysisResult, MessageChannel } from '../types/analysis';

interface MessageScannerProps {
  onResult: (result: MessageAnalysisResult) => void;
  onSwitchToUrl: () => void;
}

const MAX_CHARS = 5000;
const MIN_CHARS = 10;

const CHANNELS: Array<{ id: MessageChannel; label: string }> = [
  { id: 'sms', label: 'SMS' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'email', label: 'Email' },
  { id: 'social', label: 'Social Media' },
  { id: 'other', label: 'Other' },
];

export function MessageScanner({ onResult, onSwitchToUrl }: MessageScannerProps) {
  const [channel, setChannel] = useState<MessageChannel>('whatsapp');
  const [message, setMessage] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const trimmedLength = message.trim().length;

  const handleLoadSample = (presetId: string) => {
    const preset = SAMPLE_MESSAGES.find((item) => item.id === presetId);
    if (!preset) return;
    setMessage(preset.text);
    setChannel(preset.channel);
    setActivePresetId(preset.id);
    setValidationError(null);
    setApiError(null);
  };

  const handleClear = () => {
    setMessage('');
    setActivePresetId(null);
    setValidationError(null);
    setApiError(null);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setApiError(null);

    const trimmed = message.trim();
    if (!trimmed) {
      setValidationError('Please paste or type a message to inspect.');
      return;
    }
    if (trimmed.length < MIN_CHARS) {
      setValidationError(
        `Please enter at least ${MIN_CHARS} characters so there is enough context to inspect.`
      );
      return;
    }
    if (trimmed.length > MAX_CHARS) {
      setValidationError(`Message cannot exceed ${MAX_CHARS.toLocaleString()} characters.`);
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, channel }),
      });
      const payload = (await response.json()) as MessageAnalysisResult & { error?: string };
      if (!response.ok) {
        setApiError(
          payload.error || 'Unable to complete message inspection right now. Please try again.'
        );
        return;
      }
      onResult(payload);
    } catch {
      setApiError(
        'Could not connect to the analysis server. Please check your connection and try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const matchedPreset = activePresetId
    ? SAMPLE_MESSAGES.find((item) => item.id === activePresetId && item.text.trim() === message.trim())
    : undefined;

  const handleShowOfflineDemo = () => {
    if (!matchedPreset) return;
    onResult({
      ...matchedPreset.demoFallback,
      characterCount: message.trim().length,
      analyzedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              Message Inspection Workflow
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mt-1">
              Message Scanner
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
              Paste a suspicious SMS, WhatsApp forward, email, or social-media message below.
              PhishLens PK checks for urgency pressure, OTP or fee requests, and impersonation
              cues.
            </p>
          </div>
          <button
            type="button"
            onClick={onSwitchToUrl}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            Have only a link? Switch to URL Scanner
          </button>
        </div>

        <form
          onSubmit={handleAnalyze}
          noValidate
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          {/* Channel Selection */}
          <div>
            <span className="block text-sm font-semibold text-navy-900 mb-2.5">
              Where did you receive this message?
            </span>
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
              role="group"
              aria-label="Message channel"
            >
              {CHANNELS.map((item) => {
                const selected = channel === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setChannel(item.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-white text-navy-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sample Presets */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-slate-500">
                Try a realistic example:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MESSAGES.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadSample(preset.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePresetId === preset.id
                      ? 'bg-teal-50 border-teal-300 text-teal-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea Input */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label htmlFor="message-input" className="text-sm font-semibold text-navy-900">
                Message text
              </label>
              <span
                className={`font-mono text-xs tabular-nums ${
                  message.length > MAX_CHARS ? 'text-red-600 font-semibold' : 'text-slate-500'
                }`}
              >
                {message.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
              </span>
            </div>

            <textarea
              id="message-input"
              rows={7}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (validationError) setValidationError(null);
                if (apiError) setApiError(null);
              }}
              placeholder="Example: URGENT HBL ALERT: Your biometric verification expires in 2 hours. Update at http://hbl.com.pk-kyc-update.xyz/verify or reply with your 6-digit OTP to avoid card blocking."
              className={`w-full rounded-xl border px-4 py-3.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-colors resize-y ${
                validationError
                  ? 'border-red-400 focus:ring-red-500/30 focus:border-red-500'
                  : 'border-slate-300 focus:ring-teal-600/25 focus:border-teal-600'
              }`}
              aria-invalid={Boolean(validationError)}
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Tip: Include the full text and any embedded link, but remove your own private account
                numbers if present.
              </span>
              {trimmedLength > 0 && (
                <span className="font-mono tabular-nums text-slate-500">
                  {trimmedLength.toLocaleString()} trimmed chars
                </span>
              )}
            </div>
          </div>

          {/* Validation Error */}
          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {/* API Error */}
          {apiError && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Live AI inspection could not run</p>
                  <p className="mt-1 text-amber-900">{apiError}</p>
                </div>
              </div>
              {matchedPreset && (
                <div className="flex flex-wrap items-center gap-3 pl-7">
                  <button
                    type="button"
                    onClick={handleShowOfflineDemo}
                    className="px-3.5 py-2 text-xs font-semibold bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
                  >
                    View Labeled Offline Demo Result
                  </button>
                  <span className="text-xs text-amber-800">
                    For this preset sample only (clearly marked as demonstration output).
                  </span>
                </div>
              )}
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
                    <span>Analyzing Message...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Analyze Message</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={isAnalyzing || message.length === 0}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MessageSquareWarning className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span>Submitted text is not stored</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

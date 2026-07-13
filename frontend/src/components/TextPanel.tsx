import { useCallback, useState } from 'react';
import { MAX_CHARACTERS } from '../types/translation';

interface TextPanelProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  readOnly?: boolean;
  placeholder?: string;
  characterCount: number;
  maxCharacters?: number;
  isLoading?: boolean;
  footerExtra?: React.ReactNode;
}

export function TextPanel({
  label,
  value,
  onChange,
  onClear,
  readOnly = false,
  placeholder,
  characterCount,
  maxCharacters = MAX_CHARACTERS,
  isLoading = false,
  footerExtra,
}: TextPanelProps) {
  const [copied, setCopied] = useState(false);
  const isOverLimit = characterCount > maxCharacters;
  const usagePercent = Math.min((characterCount / maxCharacters) * 100, 100);

  const handleCopy = useCallback(async () => {
    if (!value.trim()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [value]);

  const handleClear = useCallback(() => {
    if (onClear) {
      onClear();
      return;
    }
    onChange?.('');
  }, [onChange, onClear]);

  const showClear = Boolean(onClear || onChange);

  return (
    <section className="flex min-h-[320px] flex-1 flex-col rounded-2xl border border-slate-200 bg-white shadow-panel">
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">{label}</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!value.trim()}
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            aria-label={`Copy ${label.toLowerCase()} text`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
          {showClear && (
            <button
              type="button"
              onClick={handleClear}
              disabled={!value}
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
              aria-label={`Clear ${label.toLowerCase()} text`}
            >
              Clear
            </button>
          )}
        </div>
      </header>

      <div className="relative flex-1">
        <textarea
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          readOnly={readOnly}
          placeholder={placeholder}
          className={`h-full min-h-[220px] w-full resize-none bg-transparent px-4 py-4 text-base leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none ${
            readOnly ? 'cursor-default' : ''
          }`}
          aria-label={label}
        />
        {isLoading && readOnly && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[1px]">
            <div className="h-full w-full animate-pulse bg-gradient-to-r from-transparent via-slate-100 to-transparent" />
          </div>
        )}
      </div>

      <footer className="border-t border-slate-100 px-4 py-3">
        <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isOverLimit ? 'bg-red-500' : usagePercent > 85 ? 'bg-amber-500' : 'bg-brand-500'
            }`}
            style={{ width: `${usagePercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className={`text-xs ${isOverLimit ? 'text-red-600 font-medium' : 'text-slate-500'}`}>
            {characterCount.toLocaleString()} / {maxCharacters.toLocaleString()} characters
            {isOverLimit && ' — limit exceeded'}
          </p>
          {footerExtra}
        </div>
      </footer>
    </section>
  );
}

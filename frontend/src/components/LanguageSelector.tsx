import { useEffect, useState } from 'react';
import type { LanguageCode } from '../types/translation';
import { LANGUAGE_LABELS } from '../types/translation';

interface LanguageSelectorProps {
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  exclude?: LanguageCode;
  id: string;
  disabled?: boolean;
}

export function LanguageSelector({ value, onChange, exclude, id, disabled = false }: LanguageSelectorProps) {
  const options: LanguageCode[] = exclude === 'en' ? ['es'] : exclude === 'es' ? ['en'] : ['en', 'es'];

  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value as LanguageCode)}
      disabled={disabled}
      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
      aria-label="Select language"
    >
      {options.map((code) => (
        <option key={code} value={code}>
          {LANGUAGE_LABELS[code]}
        </option>
      ))}
    </select>
  );
}

interface LanguageBadgeProps {
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
}

export function LanguageBadge({ sourceLang, targetLang }: LanguageBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
      <span>{LANGUAGE_LABELS[sourceLang]}</span>
      <span aria-hidden="true">→</span>
      <span>{LANGUAGE_LABELS[targetLang]}</span>
    </div>
  );
}

interface BackendStatusProps {
  online: boolean | null;
}

export function BackendStatus({ online }: BackendStatusProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (online !== false) {
      return;
    }
    const timer = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(timer);
  }, [online]);

  if (online !== false || !visible) {
    return null;
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
      Backend offline — start the Spring Boot server on port 8080 to enable translation.
    </div>
  );
}

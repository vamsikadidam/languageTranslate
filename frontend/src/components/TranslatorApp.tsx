import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { checkHealth } from '../services/translationApi';
import { MAX_CHARACTERS, type LanguageCode } from '../types/translation';
import { detectLanguage } from '../utils/detectLanguage';
import { BackendStatus, LanguageBadge, LanguageSelector } from './LanguageSelector';
import { Spinner } from './Spinner';
import { SwapLanguagesButton } from './SwapLanguagesButton';
import { TextPanel } from './TextPanel';

export function TranslatorApp() {
  const [sourceLang, setSourceLang] = useState<LanguageCode>('en');
  const [targetLang, setTargetLang] = useState<LanguageCode>('es');
  const [inputText, setInputText] = useState('');
  const [autoDetect, setAutoDetect] = useState(true);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);

  const { outputText, isLoading, error, engine, translate, clearError, clearOutput } = useTranslation();

  const characterCount = inputText.length;
  const isOverLimit = characterCount > MAX_CHARACTERS;
  const canTranslate = inputText.trim().length > 0 && !isOverLimit;

  useEffect(() => {
    void checkHealth().then(setBackendOnline);
  }, []);

  useEffect(() => {
    if (!autoDetect || !inputText.trim()) {
      return;
    }

    const detected = detectLanguage(inputText);
    if (!detected) {
      return;
    }

    const nextTarget = detected === 'en' ? 'es' : 'en';
    setSourceLang((current) => (current === detected ? current : detected));
    setTargetLang((current) => (current === nextTarget ? current : nextTarget));
  }, [inputText, autoDetect]);

  useEffect(() => {
    if (!canTranslate) {
      if (!inputText.trim()) {
        translate('', sourceLang, targetLang);
      }
      return;
    }
    translate(inputText, sourceLang, targetLang);
  }, [inputText, sourceLang, targetLang, canTranslate, translate]);

  const handleSwapLanguages = useCallback(() => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText((currentInput) => {
      const nextInput = outputText || currentInput;
      return nextInput;
    });
    clearError();
  }, [targetLang, sourceLang, outputText, clearError]);

  const handleSourceLangChange = useCallback(
    (lang: LanguageCode) => {
      setSourceLang(lang);
      setTargetLang(lang === 'en' ? 'es' : 'en');
      clearError();
    },
    [clearError]
  );

  const handleTargetLangChange = useCallback(
    (lang: LanguageCode) => {
      setTargetLang(lang);
      setSourceLang(lang === 'en' ? 'es' : 'en');
      clearError();
    },
    [clearError]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-lg shadow-brand-600/20">
            T
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Language Translator
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Fast, clean English ↔ Spanish translation powered by Spring Boot and React
          </p>
          <div className="mt-4 flex justify-center">
            <LanguageBadge sourceLang={sourceLang} targetLang={targetLang} />
          </div>
        </header>

        <BackendStatus online={backendOnline} />

        {error && (
          <div
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            <div className="flex items-start justify-between gap-3">
              <span>{error}</span>
              <button
                type="button"
                onClick={clearError}
                className="shrink-0 text-red-500 hover:text-red-700"
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          </div>
        )}

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="source-lang" className="text-sm font-medium text-slate-600">
              From
            </label>
            <LanguageSelector
              id="source-lang"
              value={sourceLang}
              onChange={handleSourceLangChange}
              exclude={targetLang}
              disabled={autoDetect}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm">
              <input
                type="checkbox"
                checked={autoDetect}
                onChange={(event) => setAutoDetect(event.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              Auto-detect
            </label>
          </div>

          <div className="hidden sm:flex sm:justify-center">
            <SwapLanguagesButton onSwap={handleSwapLanguages} disabled={isLoading} />
          </div>

          <div className="flex items-center gap-3 sm:justify-end">
            <label htmlFor="target-lang" className="text-sm font-medium text-slate-600">
              To
            </label>
            <LanguageSelector
              id="target-lang"
              value={targetLang}
              onChange={handleTargetLangChange}
              exclude={sourceLang}
            />
          </div>
        </div>

        <div className="mb-4 flex justify-center sm:hidden">
          <SwapLanguagesButton onSwap={handleSwapLanguages} disabled={isLoading} />
        </div>

        <main className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          <TextPanel
            label={sourceLang === 'en' ? 'English' : 'Spanish'}
            value={inputText}
            onChange={setInputText}
            placeholder={`Enter text in ${sourceLang === 'en' ? 'English' : 'Spanish'}...`}
            characterCount={characterCount}
          />

          <TextPanel
            label={targetLang === 'en' ? 'English' : 'Spanish'}
            value={isLoading && !outputText ? '' : outputText}
            readOnly
            onClear={clearOutput}
            placeholder={
              isLoading
                ? 'Translating...'
                : `Translation will appear in ${targetLang === 'en' ? 'English' : 'Spanish'}`
            }
            characterCount={outputText.length}
            isLoading={isLoading}
            footerExtra={
              isLoading ? (
                <Spinner size="sm" />
              ) : engine ? (
                <span className="text-xs text-slate-400">via {engine}</span>
              ) : null
            }
          />
        </main>

        <footer className="mt-8 text-center text-xs text-slate-400">
          Supports up to {MAX_CHARACTERS.toLocaleString()} characters per translation
        </footer>
      </div>
    </div>
  );
}

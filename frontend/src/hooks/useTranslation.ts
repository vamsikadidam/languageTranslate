import { useCallback, useEffect, useRef, useState } from 'react';
import { getErrorMessage, translateText } from '../services/translationApi';
import type { LanguageCode } from '../types/translation';

interface UseTranslationOptions {
  debounceMs?: number;
}

interface UseTranslationResult {
  outputText: string;
  isLoading: boolean;
  error: string | null;
  engine: string | null;
  translate: (text: string, sourceLang: LanguageCode, targetLang: LanguageCode) => void;
  clearError: () => void;
  clearOutput: () => void;
}

export function useTranslation(options: UseTranslationOptions = {}): UseTranslationResult {
  const { debounceMs = 600 } = options;
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [engine, setEngine] = useState<string | null>(null);
  const requestIdRef = useRef(0);
  const debounceRef = useRef<number | null>(null);

  const runTranslation = useCallback(
    async (text: string, sourceLang: LanguageCode, targetLang: LanguageCode) => {
      const trimmed = text.trim();
      if (!trimmed) {
        setOutputText('');
        setError(null);
        setEngine(null);
        setIsLoading(false);
        return;
      }

      const requestId = ++requestIdRef.current;
      setIsLoading(true);
      setError(null);

      try {
        const response = await translateText({
          text: trimmed,
          sourceLang,
          targetLang,
        });

        if (requestId !== requestIdRef.current) {
          return;
        }

        setOutputText(response.translatedText);
        setEngine(response.engine);
      } catch (err) {
        if (requestId !== requestIdRef.current) {
          return;
        }
        setOutputText('');
        setEngine(null);
        setError(getErrorMessage(err));
      } finally {
        if (requestId === requestIdRef.current) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  const translate = useCallback(
    (text: string, sourceLang: LanguageCode, targetLang: LanguageCode) => {
      if (debounceRef.current !== null) {
        window.clearTimeout(debounceRef.current);
      }

      debounceRef.current = window.setTimeout(() => {
        void runTranslation(text, sourceLang, targetLang);
      }, debounceMs);
    },
    [debounceMs, runTranslation]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const clearOutput = useCallback(() => {
    requestIdRef.current += 1;
    setOutputText('');
    setEngine(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return {
    outputText,
    isLoading,
    error,
    engine,
    translate,
    clearError,
    clearOutput,
  };
}

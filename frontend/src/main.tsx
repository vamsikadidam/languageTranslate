import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TranslatorApp } from './components/TranslatorApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <TranslatorApp />
    </ErrorBoundary>
  </StrictMode>
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AppRouter } from './app/router';
import { ThemeProvider } from './app/providers/ThemeProvider';
import { i18nReady } from './app/i18n';

import './index.css';

async function bootstrap() {
  await i18nReady;

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </StrictMode>,
  );
}

void bootstrap();

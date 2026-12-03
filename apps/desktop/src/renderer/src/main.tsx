// First: some modules parse with Zod as they load.
import './zod-config.ts';
import '@fontsource/inter/400.css';
import '@fontsource/inter/400-italic.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/400-italic.css';
import './styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { adoptCspNonce } from './csp-nonce.ts';
import { startI18n } from './i18n.tsx';
import { applyTheme, watchColorScheme } from './theme.ts';

adoptCspNonce();
watchColorScheme(applyTheme);
startI18n(await window.hasbihal.system.language());

const root = document.getElementById('root');
if (!root) throw new Error('missing #root');

const info = await window.hasbihal.getAppInfo();

createRoot(root).render(
  <StrictMode>
    <App info={info} />
  </StrictMode>,
);

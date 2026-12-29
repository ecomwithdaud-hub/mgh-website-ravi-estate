import React from 'react';
import { createRoot } from 'react-dom/client';
import { LANG, setWords } from './i18n/index.js';
import { SITE } from './site.js';
import './style.css';

const WORDS = { ur: () => import('./i18n/ur.js'), ar: () => import('./i18n/ar.js') };

async function start() {
  if (WORDS[LANG]) setWords(LANG, (await WORDS[LANG]()).default);
  const [{ default: App }, { RouterProvider }] = await Promise.all([import('./App.jsx'), import('./router.jsx')]);
  createRoot(document.getElementById('root')).render(
    <RouterProvider>
      <App />
    </RouterProvider>
  );
}
start();

// Visitor counts. They show in Vercel once Analytics is switched on for the project there.
if (window.location.origin === SITE) {
  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.append(script);
}

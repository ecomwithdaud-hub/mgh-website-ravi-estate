import React from 'react';
import { createRoot } from 'react-dom/client';
import { LANG, setWords } from './i18n/index.js';
import { DB_URL, SITE } from './site.js';
import './style.css';

const WORDS = { ur: () => import('./i18n/ur.js'), ar: () => import('./i18n/ar.js') };

async function start() {
  if (WORDS[LANG]) setWords(LANG, (await WORDS[LANG]()).default);
  const root = createRoot(document.getElementById('root'));
  if (/^\/admin\/?$/.test(window.location.pathname)) {
    const { default: Admin } = await import('./pages/Admin.jsx');
    document.title = 'Ravi Estate admin';
    return root.render(<Admin />);
  }
  const app = Promise.all([import('./App.jsx'), import('./router.jsx')]);
  if (DB_URL) await import('./live.js').then((live) => live.loadLive());
  const [{ default: App }, { RouterProvider }] = await app;
  root.render(
    <RouterProvider>
      <App />
    </RouterProvider>
  );
}
// If the site was updated while this page was open, its old files are gone: load the new ones, once
start().then(
  () => sessionStorage.removeItem('mgh-reload'),
  (error) => {
    if (sessionStorage.getItem('mgh-reload')) throw error;
    sessionStorage.setItem('mgh-reload', '1');
    window.location.reload();
  }
);

// Visitor counts. They show in Vercel once Analytics is switched on for the project there.
if (window.location.origin === SITE) {
  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.append(script);
}

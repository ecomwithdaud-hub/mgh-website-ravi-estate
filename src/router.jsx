import React from 'react';
import { flushSync } from 'react-dom';

const PathContext = React.createContext('/');
const clean = (p) => p.replace(/\/+$/, '') || '/';

export function navigate(to) {
  const url = new URL(to, window.location.href);
  const samePage = clean(url.pathname) === clean(window.location.pathname);
  if (url.href !== window.location.href) window.history.pushState(null, '', url);
  window.dispatchEvent(new CustomEvent('navigate', { detail: { samePage } }));
}

const scrollToHash = () => {
  const el = window.location.hash && document.getElementById(window.location.hash.slice(1));
  if (el) el.scrollIntoView();
  return Boolean(el);
};

export function RouterProvider({ children }) {
  const [path, setPath] = React.useState(() => clean(window.location.pathname));

  React.useEffect(() => {
    const apply = () => flushSync(() => setPath(clean(window.location.pathname)));
    const onNavigate = (e) => {
      if (e.detail.samePage) {
        if (!scrollToHash()) window.scrollTo({ top: 0 });
        return;
      }
      const update = () => {
        apply();
        window.scrollTo({ top: 0, behavior: 'instant' });
        scrollToHash();
        document.getElementById('main')?.focus({ preventScroll: true });
      };
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !still) document.startViewTransition(update);
      else update();
    };
    window.addEventListener('navigate', onNavigate);
    window.addEventListener('popstate', apply);
    scrollToHash();
    return () => {
      window.removeEventListener('navigate', onNavigate);
      window.removeEventListener('popstate', apply);
    };
  }, []);

  return <PathContext.Provider value={path}>{children}</PathContext.Provider>;
}

export const usePath = () => React.useContext(PathContext);

export function Link({ to, onClick, children, ...rest }) {
  const path = usePath();
  return (
    <a
      href={to}
      aria-current={path === to ? 'page' : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

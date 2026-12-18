import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { reducedMotion } from './flip';
import { pages } from './routes';

// A deliberately tiny History-API router. Page changes swap content and
// scroll to the top; index.css fades the new page in.

const EVENT = 'app:navigate';

export function usePath(): string {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  return path;
}

// Links from the one-page era (`/#work`) now live at `/work`. Rewritten
// before the first render, so the app boots straight onto the right page.
{
  const legacy = window.location.hash.slice(1);
  if ((window.location.pathname === '/' || window.location.pathname === '') && legacy) {
    const page = pages.find((p) => p.path === `/${legacy}`);
    if (page) window.history.replaceState(window.history.state, '', page.path);
  }
}

window.addEventListener('popstate', () => window.dispatchEvent(new Event(EVENT)));

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/**
 * Changes the page. Where the browser supports View Transitions (and motion
 * is allowed) the swap runs inside one, so the screenshot that was clicked
 * (`img[data-shot]` inside `from`, or one on screen whose data-shot is the target path) can grow into the next page's lead image,
 * which carries `view-transition-name: shot`. Elsewhere the page just swaps.
 */
export function navigate(
  to: string,
  { replace = false, from }: { replace?: boolean; from?: HTMLElement | null } = {},
) {
  if (to === window.location.pathname + window.location.search + window.location.hash) return;
  const target = new URL(to, window.location.origin);

  const swap = () => {
    if (replace) window.history.replaceState(window.history.state, '', to);
    else window.history.pushState(window.history.state, '', to);
    flushSync(() => window.dispatchEvent(new Event(EVENT)));
    if (!target.hash) window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const doc = document as ViewTransitionDocument;
  if (!doc.startViewTransition || reducedMotion()) {
    swap();
    return;
  }

  // The clicked link's screenshot, else any on-screen screenshot of the target.
  const inView = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  };
  const shot =
    from?.querySelector<HTMLElement>('img[data-shot]') ??
    [...document.querySelectorAll<HTMLElement>('img[data-shot]')].find(
      (el) => el.dataset.shot === target.pathname && inView(el),
    ) ??
    null;
  if (shot) shot.style.setProperty('view-transition-name', 'shot');
  const root = document.documentElement;
  root.classList.add('vt');
  doc
    .startViewTransition(swap)
    .finished.catch(() => undefined)
    .finally(() => {
      root.classList.remove('vt');
      shot?.style.removeProperty('view-transition-name');
    });
}

export function isHome(path = window.location.pathname): boolean {
  return path === '/' || path === '';
}


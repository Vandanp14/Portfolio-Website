import { flushSync } from 'react-dom';

// FLIP: measure, change, then animate each element from where it was to where
// it is now with transform and opacity only, so nothing re-lays out per frame.
// Elements are matched across the change by their data-flip key, so React may
// remount them. Elements with no earlier match fade in.

export const EASE_STANDARD = 'cubic-bezier(0.4, 0, 0.2, 1)';
export const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function flip(
  container: HTMLElement | null,
  change: () => void,
  { duration = 400, scale = false }: { duration?: number; scale?: boolean } = {},
) {
  if (!container || reducedMotion()) {
    change();
    return;
  }

  const before = new Map<string, DOMRect>();
  container.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => {
    before.set(el.dataset.flip!, el.getBoundingClientRect());
  });

  flushSync(change);

  container.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => {
    const was = before.get(el.dataset.flip!);
    if (!was) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE_OUT });
      return;
    }
    const now = el.getBoundingClientRect();
    const dx = was.left - now.left;
    const dy = was.top - now.top;
    const s = scale && now.width ? was.width / now.width : 1;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(s - 1) < 0.01) return;
    el.animate(
      [
        { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${s})` },
        { transformOrigin: '0 0', transform: 'none' },
      ],
      { duration, easing: EASE_STANDARD },
    );
  });
}

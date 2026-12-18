// Shared motion helpers: the two easings and the reduced-motion check.

export const EASE_STANDARD = 'cubic-bezier(0.4, 0, 0.2, 1)';
export const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

import { useEffect, useRef, useState } from 'react';
import { profile, RESUME_URL } from '../content/portfolio';
import { Link } from './Link';

/**
 * Phone-only pill with Résumé and Email. It shows once the opening actions have
 * scrolled out of view, or after 200px on pages that have none. Hidden on /resume.
 */
export function PhoneBar({ path }: { path: string }) {
  const [shown, setShown] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const onResume = path.replace(/\/+$/, '') === RESUME_URL;

  useEffect(() => {
    setShown(false);
    if (onResume) return;
    const actions = document.getElementById('opening-actions');
    if (actions) {
      const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0));
      io.observe(actions);
      return () => io.disconnect();
    }
    const onScroll = () => setShown(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path, onResume]);

  // Hidden buttons must not be reachable by keyboard.
  useEffect(() => {
    if (bar.current) bar.current.inert = !shown;
  }, [shown, onResume]);

  // The page only needs room under its content while the bar can show.
  useEffect(() => {
    if (onResume) return;
    document.documentElement.classList.add('has-pbar');
    return () => document.documentElement.classList.remove('has-pbar');
  }, [onResume]);

  if (onResume) return null;

  return (
    <nav ref={bar} className="pbar" aria-label="Quick contact" data-shown={shown}>
      <Link to={RESUME_URL}>Résumé</Link>
      <a href={`mailto:${profile.email}`}>Email</a>
    </nav>
  );
}

import { useEffect, useRef } from 'react';
import { featuredProjects } from '../../content/portfolio';
import { Picture, SectionTitle, Shell } from '../primitives';

const phoneShots = featuredProjects.flatMap((project) =>
  project.shots.filter((shot) => shot.kind === 'phone').map((shot) => ({ project, shot })),
);

/** Every phone screenshot in a native scroll-snap strip. On wide screens it also drifts with the page scroll. */
export function PhoneStrip() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const wide = window.matchMedia('(min-width: 1024px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const sync = () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty('--p', '0');
      if (wide.matches && !calm.matches) {
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      }
    };
    sync();
    wide.addEventListener('change', sync);
    calm.addEventListener('change', sync);
    return () => {
      window.removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', sync);
      calm.removeEventListener('change', sync);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (phoneShots.length === 0) return null;

  return (
    <section ref={section} className="pstrip" aria-labelledby="phones-title">
      <Shell>
        <SectionTitle id="phones-title">Phone screens</SectionTitle>
      </Shell>
      <div className="pstrip-scroll" tabIndex={0} role="region" aria-labelledby="phones-title">
        <ul className="pstrip-track">
          {phoneShots.map(({ project, shot }, i) => (
            <li key={`${project.id}-${i}`}>
              <Picture
                image={shot.src}
                sizes="(min-width: 821px) 300px, 72vw"
                alt={shot.alt}
                className="shot shot-phone"
              />
              <p>
                {project.title} · {shot.caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

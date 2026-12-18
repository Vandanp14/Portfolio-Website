import { useEffect, useRef, useState } from 'react';
import { experience, fanaticsNumbers } from '../../content/portfolio';
import { reducedMotion } from '../../lib/flip';
import { Picture, SectionTitle } from '../primitives';

const role = experience[0];
const stack = role.stack.join(' · ');

const decimalsOf = (n: number) => (String(n).split('.')[1] ?? '').length;

/** Counts a figure up from 0 over 1.1s once 40% of it is visible. The final value is in the markup. */
function CountNumber({ value, countTo, suffix = '' }: { value: string; countTo?: number; suffix?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || countTo === undefined || reducedMotion()) return;
    const decimals = decimalsOf(countTo);
    const show = (n: number) => {
      el.textContent = n.toFixed(decimals) + suffix;
    };
    show(0);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1100, 1);
          show(countTo * (1 - Math.pow(1 - t, 3)));
          if (t < 1) frame = requestAnimationFrame(tick);
          else el.textContent = value;
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, countTo, suffix]);

  return (
    <p ref={ref} className="fn-num">
      {value}
    </p>
  );
}

/** Dark band: the pinned number swaps as each step scrolls past (desktop), a 2x2 count-up grid on phones. */
export function FanaticsNumbers() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="band fn" aria-labelledby="fn-title">
      <div className="fn-in">
        <div className="fn-title">
          <SectionTitle id="fn-title">What I shipped at Fanatics</SectionTitle>
        </div>

        <div className="fn-pin">
          <div className="fn-left">
            {role.photo && (
              <Picture image={role.photo.src} sizes="(min-width: 1024px) 40vw, 100vw" alt="" className="fn-photo" />
            )}
            <div className="fn-slot" aria-hidden="true">
              <p key={active} className="fn-num">
                {fanaticsNumbers[active].value}
              </p>
            </div>
          </div>
          <div className="fn-right">
            {fanaticsNumbers.map((item, i) => (
              <article
                key={item.value}
                data-step={i}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                className={i === active ? 'fn-step on' : 'fn-step'}
              >
                <h3>
                  <span className="sr-only">{item.value}. </span>
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </article>
            ))}
            <p className="fn-stack">{stack}</p>
          </div>
        </div>

        <ul className="fn-grid">
          {fanaticsNumbers.map((item) => (
            <li key={item.value}>
              <CountNumber value={item.value} countTo={item.countTo} suffix={item.suffix} />
              <p>{item.title}</p>
            </li>
          ))}
        </ul>
        <p className="fn-stack">{stack}</p>
      </div>
    </section>
  );
}

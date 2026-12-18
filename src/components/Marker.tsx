import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Yellow underlay that draws behind a key fact once it is 85% in view, then stays. */
export function Marker({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(reduced);

  useEffect(() => {
    const el = ref.current;
    if (on || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.85 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);

  return (
    <span ref={ref} className={on ? "mk on" : "mk"}>
      {children}
    </span>
  );
}

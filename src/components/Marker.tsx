import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { markedParts } from "../lib/markers";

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

/** Wraps each number, percentage and "ms" figure in a Marker. Digits inside words or versions (S3, v2.1) stay plain. */
// eslint-disable-next-line react-refresh/only-export-components
export function withMarkers(text: string) {
  return markedParts(text).map((part, i) =>
    part.marked ? <Marker key={i}>{part.text}</Marker> : <Fragment key={i}>{part.text}</Fragment>,
  );
}

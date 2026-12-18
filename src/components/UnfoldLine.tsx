import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Picture } from './primitives';

/**
 * A résumé line that unfolds in place. The row is a button inside a heading; the
 * body opens with a grid-rows transition. Esc folds it from anywhere inside.
 */
export function UnfoldLine({
  title,
  detail,
  aside,
  thumb,
  defaultOpen = false,
  level = 3,
  children,
}: {
  title: string;
  detail: string;
  aside: string;
  thumb?: ImagePicture;
  defaultOpen?: boolean;
  /** Heading level of the row: 2 when the page has no section h2 above it. */
  level?: 2 | 3;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  const Heading = level === 2 ? 'h2' : 'h3';
  const button = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);

  // Folded content must not be reachable by keyboard or screen reader.
  useEffect(() => {
    if (body.current) body.current.inert = !open;
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return;
    event.stopPropagation();
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div className="ul" data-open={open} onKeyDown={onKeyDown}>
      <Heading className="ul-head">
        <button
          ref={button}
          type="button"
          className="ul-row"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="ul-title">{title}</span>
          <span className="ul-detail">{detail}</span>
          <span className="ul-aside">{aside}</span>
          {thumb ? (
            <Picture image={thumb} sizes="96px" alt="" className="ul-thumb" />
          ) : (
            <span className="ul-plus" aria-hidden="true">
              +
            </span>
          )}
        </button>
      </Heading>
      <div id={bodyId} ref={body} className="ul-body" role="region" aria-label={title}>
        <div className="ul-inner">{children}</div>
      </div>
    </div>
  );
}

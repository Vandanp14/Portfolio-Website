import type { ImgHTMLAttributes, ReactNode } from "react";
import { Link } from "./Link";

/** The reading column: 760px of text inside a 20px gutter. */
export function Shell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[var(--content)] px-[var(--gutter)] ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Breaks out of the reading column up to 1320px, centred. Never wider than the
 * viewport minus the gutters, so it is safe at 320px.
 */
export function Wide({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative left-1/2 w-[min(var(--wide),calc(100vw-2*var(--gutter)))] -translate-x-1/2 ${className}`}
    >
      {children}
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="t-page text-[var(--text)]">{children}</h1>;
}

export function SectionTitle({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <h2 id={id} className="t-section text-[var(--text)]">
      {children}
    </h2>
  );
}

export function Meta({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`t-meta ${className}`}>{children}</p>;
}

/** Inline link. `to` navigates inside the app; `href` is external and opens a new tab. */
export function TextLink({
  to,
  href,
  children,
  className = "",
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  if (to) {
    return (
      <Link to={to} className={`text-link ${className}`}>
        {children}
      </Link>
    );
  }
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      className={`text-link ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

const MIME: Record<string, string> = {
  avif: "image/avif",
  webp: "image/webp",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
};

/**
 * Responsive image from a vite-imagetools `&as=picture` import: AVIF, then
 * WebP, then the JPEG fallback, each with a width-based srcset. Width/height
 * come from the source so the box is reserved before load (no layout shift).
 * Lazy by default; pass `eager` for anything above the fold.
 */
export function Picture({
  image,
  sizes,
  eager = false,
  ...img
}: {
  image: ImagePicture;
  sizes: string;
  eager?: boolean;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes">) {
  const formats = Object.keys(image.sources);
  const fallback = formats[formats.length - 1];
  return (
    <picture>
      {Object.entries(image.sources)
        .filter(([format]) => format !== fallback)
        .map(([format, srcSet]) => (
          <source
            key={format}
            type={MIME[format]}
            srcSet={srcSet}
            sizes={sizes}
          />
        ))}
      <img
        src={image.img.src}
        srcSet={fallback ? image.sources[fallback] : undefined}
        sizes={sizes}
        width={image.img.w}
        height={image.img.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...img}
      />
    </picture>
  );
}

const pill =
  "inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full border px-6 text-[17px] font-[600] leading-none transition-[background-color,color,border-color,opacity] duration-150 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary:
    "border-[var(--text)] bg-[var(--text)] text-[var(--bg)] hover:opacity-85",
  secondary:
    "border-[var(--line)] bg-transparent text-[var(--text)] hover:border-[var(--text)]",
  // Marker-yellow, for the dark band.
  mark: "border-[var(--mark-solid)] bg-[var(--mark-solid)] text-[var(--band)] hover:opacity-90",
};

type Variant = keyof typeof variants;

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

function Button({
  variant,
  children,
  onClick,
  type = "button",
  disabled,
  className = "",
}: ButtonProps & { variant: Variant }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${pill} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

/** Solid ink pill. */
export function ButtonPrimary(props: ButtonProps) {
  return <Button variant="primary" {...props} />;
}

/** Outlined pill. */
export function ButtonSecondary(props: ButtonProps) {
  return <Button variant="secondary" {...props} />;
}

/** Pill that is an `<a>`. `to` navigates inside the app; `href` is external or mailto. */
export function ButtonLink({
  to,
  href,
  variant,
  children,
  className = "",
}: {
  to?: string;
  href?: string;
  variant: Variant;
  children: ReactNode;
  className?: string;
}) {
  const cls = `${pill} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

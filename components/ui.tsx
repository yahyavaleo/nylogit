/** The width every section shares. */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 md:px-8 ${className}`}>{children}</div>;
}

/** A section's small label above its title, in mono capitals, underlined in the accent. */
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="self-start font-mono text-[12px] tracking-[0.14em] text-muted uppercase underline decoration-accent decoration-2 underline-offset-[7px]">
      {children}
    </p>
  );
}

/** The arrow on links that go somewhere: out of the site, or down the page. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Buttons as links: the main one light on dark, the other outlined. */
export const button = {
  primary:
    "inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-canvas transition-colors hover:bg-ink/85",
  secondary:
    "inline-flex h-11 items-center gap-2 rounded-full border border-edge px-5 text-[15px] font-medium text-ink transition-colors hover:border-muted/60 hover:bg-raised",
};

/** The NY Logit wordmark: the red NY icon, then the name. */
export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]">
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export has no image optimiser */}
      <img src="/logo.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
      NY Logit
    </span>
  );
}

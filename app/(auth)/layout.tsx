import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="flex h-14 items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-fg-soft transition-colors hover:text-fg"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          All patterns
        </Link>

        <div className="font-mono text-sm font-semibold text-fg">
          auth<span className="text-accent">.</span>patterns
        </div>
      </header>

      {/* ── Centered card ───────────────────────────────────────────────── */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div
          className="w-full rounded-2xl border border-border bg-surface/80 p-8 shadow-2xl backdrop-blur-xl"
          style={{ maxWidth: "440px" }}
        >
          {children}
        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="flex h-12 items-center justify-center">
        <p className="text-xs text-fg-muted">
          © {new Date().getFullYear()} auth.patterns
        </p>
      </footer>
    </div>
  );
}

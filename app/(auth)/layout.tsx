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
          © {new Date().getFullYear()} · Built with{" "}
          <svg className="inline h-3 w-3 text-accent" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>{" "}
          by{" "}
          <a
            href="https://dzulfan.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-soft transition-colors hover:text-accent"
          >
            dzulfan.dev
          </a>
        </p>
      </footer>
    </div>
  );
}

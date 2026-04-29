import Link from "next/link";

const patterns = [
  {
    number: "01",
    slug: "email-password",
    name: "Email & Password",
    description: "Classic credential auth with Zod validation and Server Actions. Secure, familiar, and fully accessible.",
    tags: ["Server Actions", "Zod", "Supabase"],
  },
  {
    number: "02",
    slug: "otp",
    name: "Email OTP",
    description: "Two-step flow: enter email, receive a one-time code. No password required.",
    tags: ["OTP", "Two-step", "Supabase"],
  },
  {
    number: "03",
    slug: "2fa",
    name: "Two-Factor Auth",
    description: "TOTP via Supabase MFA. QR code enrolment with authenticator app verification.",
    tags: ["TOTP", "MFA", "QR Code"],
  },
  {
    number: "04",
    slug: "magic-link",
    name: "Magic Link",
    description: "Passwordless sign-in via email link. Send once, click to authenticate.",
    tags: ["Passwordless", "Email", "Supabase"],
  },
  {
    number: "05",
    slug: "passkey",
    name: "Passkey",
    description: "WebAuthn-based biometric auth. Register and authenticate with device credentials.",
    tags: ["WebAuthn", "Biometric", "FIDO2"],
  },
  {
    number: "06",
    slug: "social",
    name: "Social OAuth",
    description: "One-click sign-in with Google or GitHub via Supabase OAuth provider.",
    tags: ["OAuth", "Google", "GitHub"],
  },
  {
    number: "07",
    slug: "passcode",
    name: "Passcode PIN",
    description: "Client-side 6-digit numeric PIN with a custom keypad. Demo only, no backend.",
    tags: ["Client-only", "PIN", "Demo"],
  },
];

const stack = [
  { name: "Next.js 15", desc: "App Router + Server Actions", icon: "▲" },
  { name: "Supabase", desc: "Auth, MFA, OAuth, SSR", icon: "⚡" },
  { name: "TypeScript", desc: "Strict mode throughout", icon: "TS" },
  { name: "Tailwind v4", desc: "CSS-first design tokens", icon: "✦" },
  { name: "Zod", desc: "Schema validation", icon: "Z" },
  { name: "SimpleWebAuthn", desc: "Passkey / FIDO2 ceremony", icon: "🔑" },
];

export default function HomePage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-fg">
            auth<span className="text-accent">.</span>patterns
          </div>
          <nav className="flex items-center gap-6 text-sm text-fg-soft">
            <a href="#patterns" className="hover:text-fg transition-colors">Patterns</a>
            <a href="#stack" className="hover:text-fg transition-colors">Stack</a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 hover:border-border-hi hover:text-fg transition-colors"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 text-center">
          {/* Pill badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-fg-soft">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
              aria-hidden="true"
            />
            Reference implementation · 7 auth patterns
          </div>

          <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight text-fg sm:text-6xl">
            Every auth pattern
            <br />
            you&apos;ll ever need
            <span className="text-accent">.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-soft">
            A single Next.js 15 project housing 7 production-ready authentication
            flows — from email/password to passkeys. Copy what you need.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#patterns"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-hi hover:shadow-[0_0_24px_rgba(59,130,246,0.5)]"
            >
              Browse patterns
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-fg-soft transition-all hover:border-border-hi hover:text-fg"
            >
              View source
            </a>
          </div>
        </section>

        {/* ── Patterns grid ─────────────────────────────────────────────── */}
        <section id="patterns" className="mx-auto max-w-6xl px-6 pb-24">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-widest uppercase text-accent">Patterns</p>
            <h2 className="mt-2 text-2xl font-semibold text-fg">
              7 authentication flows
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {patterns.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-border-hi"
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(300px circle at 50% 0%, rgba(59,130,246,0.08), transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-fg-muted">{p.number}</span>
                    <svg
                      className="h-4 w-4 text-fg-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>

                  <h3 className="text-base font-semibold text-fg">{p.name}</h3>

                  <p className="text-sm leading-relaxed text-fg-soft">{p.description}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-hi"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Stack ─────────────────────────────────────────────────────── */}
        <section id="stack" className="border-t border-border bg-bg-soft">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10">
              <p className="font-mono text-xs tracking-widest uppercase text-accent">Stack</p>
              <h2 className="mt-2 text-2xl font-semibold text-fg">Built with</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {stack.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-hi"
                >
                  <span className="font-mono text-lg text-accent" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-fg">{item.name}</p>
                    <p className="mt-0.5 text-xs text-fg-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="font-mono text-sm text-fg-muted">
            auth<span className="text-accent">.</span>patterns
          </div>

          <p className="text-xs text-fg-muted">
            © {new Date().getFullYear()} · Reference implementation
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-border-hi hover:text-fg"
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-border-hi hover:text-fg"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

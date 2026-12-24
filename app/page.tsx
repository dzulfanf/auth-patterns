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
    description: "A look at the browser WebAuthn ceremony. Nothing is stored and it does not sign you in.",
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
  { name: "Next.js 16", desc: "App Router + Server Actions", icon: "▲" },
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
          <nav className="flex items-center gap-4 text-sm text-fg-soft sm:gap-6">
            <a href="#patterns" className="hidden hover:text-fg transition-colors sm:inline">Patterns</a>
            <a href="#stack" className="hidden hover:text-fg transition-colors sm:inline">Stack</a>
            <Link href="/documentation" className="hover:text-fg transition-colors">Docs</Link>
            <a
              href="https://github.com/dzulfanf/auth-patterns"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 hover:border-border-hi hover:text-fg transition-colors"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span className="hidden sm:inline">GitHub</span>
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
            A single Next.js 16 project housing 7 reference authentication
            flows — from email/password to passkeys. Read the limits before you copy.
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
            © {new Date().getFullYear()} · Built with{" "}
            <svg className="inline h-3 w-3 text-accent" viewBox="0 0 24 24" fill="currentColor" aria-label="love" aria-hidden="true">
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

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/dzulfanf/auth-patterns"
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
              href="https://dzulfan.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-border-hi hover:text-fg"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253M3 12a8.959 8.959 0 01.284-2.253" />
              </svg>
            </a>
            <a
              href="https://instagram.com/dzulfandev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-border-hi hover:text-fg"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

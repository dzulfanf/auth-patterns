# auth-patterns

Reference collection of 7 authentication flows built with Next.js 15 App Router, TypeScript (strict), Supabase, and Tailwind v4.

## What this project is

A single Next.js project housing 7 separate auth UX patterns, each as its own route under `app/(auth)/`. The landing page (`app/page.tsx`) is a showcase grid linking to all patterns.

**Patterns:**
- `email-password` — credential auth with Zod validation + Server Actions
- `otp` — Supabase email OTP, two-step UI (email → code entry)
- `2fa` — TOTP via Supabase MFA (`supabase.auth.mfa.*`), QR enrolment + code verify
- `magic-link` — Supabase `signInWithOtp` with `emailRedirectTo`, waiting state UI
- `passkey` — WebAuthn via `@simplewebauthn/browser` + `@simplewebauthn/server`, challenge stored in httpOnly cookie
- `social` — OAuth with Google + GitHub via `supabase.auth.signInWithOAuth`
- `passcode` — client-side 6-digit PIN with numeric keypad (no Supabase, demo only)

## Stack

- **Next.js 15** App Router, Server Actions (`"use server"`)
- **TypeScript** strict mode
- **Supabase SSR** (`@supabase/ssr`) — server client via `lib/supabase/server.ts`, browser client via `lib/supabase/client.ts`
- **Tailwind v4** CSS-first config (no `tailwind.config.ts`, tokens live in `app/globals.css` under `@theme {}`)
- **Zod** for form validation in `lib/schemas.ts`
- **SimpleWebAuthn** v11 for passkey registration + authentication ceremony
- **Geist** font (sans + mono) via `next/font/google`

## Design system

All design tokens are in `app/globals.css` under `@theme {}`. Do NOT use hardcoded hex values in components — use the CSS custom properties:

```
--color-bg          deep navy-black canvas (#060912)
--color-bg-soft     slightly lifted surface
--color-surface     card surfaces (#0d1322)
--color-surface-hi  hover state
--color-border      rgba(255,255,255,0.08)
--color-border-hi   blue-tinted hover rgba(96,165,250,0.25)
--color-fg          primary text (#e8edf5)
--color-fg-soft     secondary text
--color-fg-muted    tertiary / hints
--color-accent      sky blue (#3b82f6) — main accent, used for CTAs, dots, period glyphs
--color-accent-hi   lighter hover (#60a5fa)
--color-accent-soft rgba(59,130,246,0.12)
--color-success     #34d399
--color-danger      #f87171
```

Background ambient effect is on `body::before` (dual radial blue glow) and `body::after` (56px grid with radial mask). These are in `globals.css` — do not replicate in components.

## Project structure

```
app/
  globals.css           ← Tailwind v4 @theme tokens + body ambient effects
  layout.tsx            ← Root: Geist font vars, <body>
  page.tsx              ← Landing showcase grid
  (auth)/
    layout.tsx          ← Centered card shell (← back nav + logo header)
    email-password/
      page.tsx          ← "use client", useActionState
      actions.ts        ← "use server", signIn()
    otp/
      page.tsx          ← Two-step: email → code
      actions.ts        ← requestOtp(), verifyOtp()
    2fa/
      page.tsx          ← QR display + OTP verify
      actions.ts        ← enrollTotp(), activateTotp(), verifyLogin(), removeTotp()
      verify/           ← second step of sign-in
    magic-link/
      page.tsx          ← Email form → envelope waiting state
      actions.ts        ← sendMagicLink()
    passkey/
      page.tsx          ← Fingerprint UI, register + authenticate
      actions.ts        ← getRegistrationOptions(), verifyRegistration(), getAuthenticationOptions()
    social/
      page.tsx          ← Google + GitHub buttons
      actions.ts        ← signInWithProvider(provider)
    passcode/
      page.tsx          ← Numeric keypad, client-only demo
  auth/
    callback/route.ts   ← GET handler for OAuth + magic link code exchange

components/
  auth/
    auth-header.tsx     ← <AuthHeader step title subtitle> — used top of every auth page
  ui/
    button.tsx          ← <Button variant="primary|ghost|outline" loading>
    input.tsx           ← <Input label hint error> — bottom-border style, dark theme
    otp-input.tsx       ← <OtpInput variant="boxes|underline" mask> — paste support, auto-advance

lib/
  utils.ts              ← cn() (clsx + twMerge)
  schemas.ts            ← Zod: emailPasswordSchema, emailOnlySchema, codeSchema
  supabase/
    server.ts           ← createClient() for Server Components + Actions
    client.ts           ← createClient() for "use client" components

middleware.ts           ← Session refresh on every request (Supabase SSR requirement)
```

## Environment variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# WebAuthn
NEXT_PUBLIC_RP_ID=localhost
NEXT_PUBLIC_RP_NAME="Auth Patterns"
NEXT_PUBLIC_ORIGIN=http://localhost:3000
```

Copy `.env.local.example` → `.env.local` and fill in Supabase project values.

## Key implementation notes

**Supabase client pattern** — always use `lib/supabase/server.ts` inside Server Actions and Route Handlers (`await createClient()`). Use `lib/supabase/client.ts` only in `"use client"` components that need direct Supabase access (currently only passkey page for WebAuthn flow).

**Server Actions pattern** — each auth route has a co-located `actions.ts` with `"use server"` at top. Actions return `{ ok, error, ... }` objects (never throw). Pages use `useActionState` or manual `useTransition` depending on complexity.

**2FA note** — Supabase MFA requires an existing authenticated session before enrolling TOTP. Sign-in asks for the code at `/2fa/verify`; protected pages call `getAuthStatus()` from `lib/supabase/mfa.ts`.

**Passkey note** — `app/(auth)/passkey/actions.ts` has a `TODO` comment for DB persistence. You need a `passkeys` table in Supabase to store credentials. Schema is in the file comment.

**Tailwind v4** — no `tailwind.config.ts`. All custom tokens are in `@theme {}` block in `globals.css`. Custom utilities use `@utility` directive. No `@layer components`.

## Commands

```bash
pnpm install
pnpm dev          # turbopack
pnpm build
pnpm typecheck    # tsc --noEmit
pnpm lint
```

## What still needs to be built

- [ ] Passkey DB persistence (Supabase `passkeys` table + CRUD in actions.ts)
- [ ] Sign up flows (currently all patterns are sign-in only)
- [ ] Session-protected dashboard page (`/dashboard`) to land on after auth
- [ ] Rate limiting on OTP + email-password routes
- [ ] Error boundary / loading.tsx for each route
- [ ] Tests — unit (Zod schemas, OtpInput), integration (Playwright auth flows)

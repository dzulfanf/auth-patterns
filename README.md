# auth.patterns

<img width="1313" height="922" alt="auth.patterns" src="https://github.com/user-attachments/assets/63300759-ff89-4981-97cb-60ac00a17698" />

A reference collection of 7 authentication flows built with Next.js 16, Supabase, and Tailwind v4.

## Patterns

| # | Pattern | Description |
|---|---------|-------------|
| 01 | **Email & Password** | Credential auth with Zod validation, Server Actions, sign up + email confirmation |
| 02 | **Email OTP** | Two-step flow — enter email, receive an 8-digit code |
| 03 | **Two-Factor Auth** | TOTP via Supabase MFA (`supabase.auth.mfa.*`), QR enrolment, code at sign-in, AAL2-gated `/dashboard` |
| 04 | **Magic Link** | Supabase `signInWithOtp` with `emailRedirectTo`, waiting state UI |
| 05 | **Passkey** | Browser WebAuthn ceremony demo (no storage, does not sign you in) |
| 06 | **Social OAuth** | One-click sign-in with Google + GitHub via `signInWithOAuth` |
| 07 | **Passcode PIN** | Client-side 6-digit keypad demo — no backend, accepts `123456` |

## Stack

- **Next.js 16** — App Router, Server Actions, Turbopack
- **Supabase** — Auth, MFA, OAuth, SSR (`@supabase/ssr`)
- **TypeScript** — strict mode
- **Tailwind v4** — CSS-first design tokens (`@theme {}` in `globals.css`)
- **Zod** — schema validation
- **SimpleWebAuthn v13** — passkey / FIDO2 registration + authentication ceremony

## Getting started

```bash
pnpm install
cp .env.local.example .env.local
# fill in your Supabase + WebAuthn values
pnpm dev
```

## Environment variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# WebAuthn (passkey)
NEXT_PUBLIC_RP_ID=localhost
NEXT_PUBLIC_RP_NAME="Auth Patterns"
NEXT_PUBLIC_ORIGIN=http://localhost:3000
```

## Commands

```bash
pnpm dev        # start dev server (turbopack)
pnpm build      # production build
pnpm typecheck  # tsc --noEmit
pnpm lint       # eslint
```

## Project structure

```
app/
  (auth)/               ← centered card layout (auth shell)
    email-password/
    otp/
    2fa/
    magic-link/
    passkey/
    social/
    passcode/
    error/              ← auth error fallback page
  auth/callback/        ← GET handler: OAuth + magic link code exchange
  documentation/        ← technical walkthrough of all 7 patterns
  page.tsx              ← landing showcase grid
components/
  auth/auth-header.tsx
  ui/button.tsx
  ui/input.tsx
  ui/otp-input.tsx
  ui/success-toast.tsx
lib/
  supabase/server.ts    ← server client (Server Actions + Route Handlers)
  supabase/client.ts    ← browser client ("use client" components)
  schemas.ts            ← Zod schemas
  utils.ts              ← cn() helper
```

## Notes

- **Passkey** — requires a `passkeys` table in Supabase for persistence. Schema in `app/(auth)/passkey/actions.ts`.
- **2FA** — sign in with email and password, then enrol at `/2fa`. `/dashboard` requires `aal2` once a factor exists. Other sign-in methods are stopped at `/dashboard` too.
- **2FA limits** — the check lives in the app. Data reached through the Supabase API also needs a restrictive RLS policy on `auth.jwt()->>'aal'`. This demo has no backup factor or recovery codes (Supabase's recovery codes are still experimental), so there is no self-service path after losing the authenticator.
- **Passcode** — client-only demo, no Supabase dependency.


## License

MIT


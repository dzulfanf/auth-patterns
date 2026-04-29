# auth-patterns

Reference collection of 7 authentication flows built with Next.js 15 App Router, TypeScript (strict), Supabase, and Tailwind v4.

## Patterns

| # | Pattern | Description |
|---|---------|-------------|
| 01 | **Email + Password** | Credential auth with Zod validation, Server Actions, sign up with email confirmation |
| 02 | **OTP** | Supabase email OTP, two-step UI (email → 8-digit code entry) |
| 03 | **2FA** | TOTP via Supabase MFA (`supabase.auth.mfa.*`), QR enrolment + code verify |
| 04 | **Magic Link** | Supabase `signInWithOtp` with `emailRedirectTo`, waiting state UI |
| 05 | **Passkey** | WebAuthn via `@simplewebauthn/browser` + `@simplewebauthn/server` |
| 06 | **Social** | OAuth with Google + GitHub via `supabase.auth.signInWithOAuth` |
| 07 | **Passcode** | Client-side 6-digit PIN with numeric keypad (no Supabase, demo only) |

## Stack

- **Next.js 15** App Router, Server Actions
- **TypeScript** strict mode
- **Supabase SSR** (`@supabase/ssr`)
- **Tailwind v4** CSS-first config
- **Zod** for form validation
- **SimpleWebAuthn** v11 for passkey flows

## Getting Started

```bash
cp .env.local.example .env.local
# fill in your Supabase project values

pnpm install
pnpm dev
```

## Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# WebAuthn (passkey pattern)
NEXT_PUBLIC_RP_ID=localhost
NEXT_PUBLIC_RP_NAME="Auth Patterns"
NEXT_PUBLIC_ORIGIN=http://localhost:3000
```

## Commands

```bash
pnpm dev        # development (turbopack)
pnpm build      # production build
pnpm typecheck  # tsc --noEmit
pnpm lint
```

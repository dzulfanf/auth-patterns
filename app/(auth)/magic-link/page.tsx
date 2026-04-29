"use client";

import { useActionState } from "react";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sendMagicLink } from "./actions";

export default function MagicLinkPage() {
  const [state, action, isPending] = useActionState(sendMagicLink, null);

  if (state && "ok" in state) {
    return (
      <div className="flex flex-col gap-8">
        <AuthHeader
          step="Pattern 04"
          title="Check your inbox"
          subtitle={`We sent a sign-in link to ${state.email}`}
        />

        {/* Envelope illustration */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-24 w-24 rounded-full bg-[var(--color-accent-soft)] blur-xl" />
            <div className="relative rounded-2xl border border-[var(--color-border-hi)] bg-[var(--color-surface)] p-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="h-12 w-12"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="4"
                  y="10"
                  width="40"
                  height="28"
                  rx="3"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  fill="var(--color-accent-soft)"
                />
                <path
                  d="M4 13l20 14L44 13"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {/* Pulsing dot */}
            <span className="absolute -right-1 -top-1 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-[var(--color-accent)]" />
            </span>
          </div>
        </div>

        {/* Steps */}
        <ol className="flex flex-col gap-3">
          {[
            "Open the email from us",
            'Click the "Sign in" link',
            "You'll be signed in automatically",
          ].map((step, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-hi)] text-xs font-mono text-[var(--color-accent)]">
                {i + 1}
              </span>
              <span className="text-sm text-[var(--color-fg-soft)]">{step}</span>
            </li>
          ))}
        </ol>

        <p className="text-center text-xs text-[var(--color-fg-muted)]">
          Link expires in 60 minutes. Check your spam folder if it doesn&apos;t arrive.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          &larr; Use a different email
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 04"
        title="Sign in"
        subtitle="We'll send a magic link straight to your inbox."
      />

      {state && "error" in state && (
        <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">{state.error}</p>
        </div>
      )}

      <form action={action} className="flex flex-col gap-4">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Button type="submit" variant="primary" loading={isPending} className="mt-1">
          Send magic link
        </Button>
      </form>
    </div>
  );
}

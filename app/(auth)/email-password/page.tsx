"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn, type ActionState } from "./actions";

export default function EmailPasswordPage() {
  const [state, action, isPending] = useActionState<ActionState, FormData>(
    signIn,
    null
  );
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const confirmed = searchParams.get("confirmed") === "true";
  const confirmError = searchParams.get("error") === "confirmation-failed";

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 01"
        title="Welcome back"
        subtitle="Sign in to your account to continue."
      />

      {/* Confirmation success banner */}
      {confirmed && (
        <div className="rounded-lg border-l-4 border-success bg-success/10 px-4 py-3">
          <p className="text-sm text-success">
            Email confirmed! You can now sign in.
          </p>
        </div>
      )}

      {/* Confirmation error banner */}
      {confirmError && (
        <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">
            Confirmation link is invalid or has expired. Please sign up again.
          </p>
        </div>
      )}

      {/* Action error banner */}
      {state?.error && (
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
          defaultValue={state?.fields?.email ?? ""}
          required
        />

        {/* Password with show/hide */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="password"
            className="text-sm font-medium text-fg-soft"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-border bg-bg-soft px-3.5 py-2.5 pr-10 text-sm text-fg placeholder:text-fg-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-fg-muted transition-colors hover:text-fg"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-fg-soft select-none">
            <input
              type="checkbox"
              name="remember"
              className="h-4 w-4 rounded border-border bg-bg-soft accent-accent"
            />
            Remember me
          </label>
          <Link
            href="/forgot-password"
            className="text-sm text-fg-muted transition-colors hover:text-accent"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="primary" loading={isPending} className="mt-1">
          Sign in
        </Button>
      </form>

      {/* Sign up link */}
      <p className="text-center text-sm text-fg-muted">
        Don&apos;t have an account?{" "}
        <Link
          href="/email-password/sign-up"
          className="font-medium text-accent transition-colors hover:text-accent-hi"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}

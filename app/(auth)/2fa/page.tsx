"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { AuthHeader } from "@/components/auth/auth-header";
import { OtpInput } from "@/components/ui/otp-input";
import { enrollTotp, activateTotp, loginWithTotp } from "./actions";

export default function TwoFactorPage() {
  const [step, setStep] = useState<"enroll" | "login">("enroll");

  // Enroll step state
  const [factorId, setFactorId] = useState("");
  const [qr, setQr] = useState("");
  const [secret, setSecret] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [enrollError, setEnrollError] = useState<string | null>(null);
  const [enrollCode, setEnrollCode] = useState("");

  // Login step state
  const [loginCode, setLoginCode] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Auto-enroll on mount
  useEffect(() => {
    startTransition(async () => {
      const result = await enrollTotp();
      if ("error" in result) {
        setEnrollError(result.error);
      } else {
        setFactorId(result.factorId);
        setQr(result.qr.trim());
        setSecret(result.secret);
      }
    });
  }, []);

  function handleActivate(value: string) {
    setError(null);
    startTransition(async () => {
      const result = await activateTotp(factorId, value);
      if (!result || "error" in result) {
        setError(result?.error ?? "Something went wrong.");
        setEnrollCode("");
      } else {
        setStep("login");
      }
    });
  }

  function handleLogin(value: string) {
    setError(null);
    startTransition(async () => {
      const result = await loginWithTotp(factorId, value);
      if (result && "error" in result) {
        setError(result.error);
        setLoginCode("");
      }
      // redirect happens server-side on success
    });
  }

  // ── Enroll error (no session, etc.) ─────────────────────────────────────
  if (enrollError) {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader step="Pattern 03" title="Two-Factor Auth" />
        <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">{enrollError}</p>
        </div>
      </div>
    );
  }

  // ── Step: login ──────────────────────────────────────────────────────────
  if (step === "login") {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader
          step="Pattern 03"
          title="Sign in with 2FA"
          subtitle="Enter the current code from your authenticator app."
        />

        {/* Success badge */}
        <div className="flex items-center gap-2.5 rounded-lg border border-success/30 bg-success/10 px-4 py-3">
          <svg
            className="h-4 w-4 shrink-0 text-success"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-xs text-success">
            2FA activated — your authenticator app is linked.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
            <p className="text-sm text-danger">{error}</p>
          </div>
        )}

        <OtpInput
          value={loginCode}
          onChange={setLoginCode}
          onComplete={handleLogin}
          disabled={isPending}
          error={!!error}
          variant="boxes"
        />

        <button
          type="button"
          onClick={() => {
            setStep("enroll");
            setError(null);
            setLoginCode("");
          }}
          className="text-center text-sm text-fg-muted transition-colors hover:text-accent"
        >
          Re-enroll authenticator
        </button>
      </div>
    );
  }

  // ── Step: enroll ─────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 03"
        title="Set up 2FA"
        subtitle="Scan the QR code with your authenticator app, then enter the code to activate."
      />

      {/* QR Card */}
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-bg-soft p-6">
        {qr ? (
          <div className="rounded-lg bg-white p-2">
            <Image
              src={qr}
              alt="TOTP QR Code"
              width={160}
              height={160}
              unoptimized
            />
          </div>
        ) : (
          <div
            className="rounded-lg bg-surface"
            style={{ width: 176, height: 176 }}
          >
            <div className="h-full w-full animate-pulse rounded-lg bg-surface-hi" />
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowSecret((v) => !v)}
          className="text-xs text-fg-muted transition-colors hover:text-accent"
        >
          {showSecret ? "Hide" : "Can't scan?"} — enter setup key manually
        </button>

        {showSecret && secret && (
          <p className="w-full break-all rounded-lg border border-border bg-surface px-3 py-2.5 text-center font-mono text-xs tracking-widest text-fg select-all">
            {secret}
          </p>
        )}
      </div>

      {/* Recovery codes note */}
      <div className="flex items-start gap-2.5 rounded-lg border border-border bg-bg-soft px-4 py-3">
        <svg
          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
          />
        </svg>
        <p className="text-xs leading-relaxed text-fg-muted">
          Save your recovery codes somewhere safe. You&apos;ll need them if you
          lose access to your authenticator app.
        </p>
      </div>

      {/* Code entry to activate */}
      <div className="flex flex-col gap-3">
        <p className="text-center text-sm text-fg-soft">
          Enter the 6-digit code to activate
        </p>

        {error && (
          <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
            <p className="text-sm text-danger">{error}</p>
          </div>
        )}

        <OtpInput
          value={enrollCode}
          onChange={setEnrollCode}
          onComplete={handleActivate}
          disabled={isPending || !factorId}
          error={!!error}
          variant="boxes"
        />
      </div>
    </div>
  );
}

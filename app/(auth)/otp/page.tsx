"use client";

import { useState, useTransition } from "react";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OtpInput } from "@/components/ui/otp-input";
import { requestOtp, verifyOtp } from "./actions";

export default function OtpPage() {
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await requestOtp(null, fd);
      if (!result || "error" in result) {
        setError(result?.error ?? "Something went wrong.");
      } else {
        setEmail(result.email);
        setStep("code");
      }
    });
  }

  function handleCodeComplete(value: string) {
    setError(null);
    const fd = new FormData();
    fd.set("email", email);
    fd.set("code", value);
    startTransition(async () => {
      const result = await verifyOtp(null, fd);
      if (result?.error) {
        setError(result.error);
        setCode("");
      }
      // redirect happens server-side on success
    });
  }

  function handleResend() {
    setError(null);
    setResent(false);
    const fd = new FormData();
    fd.set("email", email);
    startTransition(async () => {
      const result = await requestOtp(null, fd);
      if (!result || "error" in result) {
        setError(result?.error ?? "Failed to resend.");
      } else {
        setResent(true);
        setCode("");
      }
    });
  }

  if (step === "code") {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader
          step="Pattern 02"
          title="Check your email"
          subtitle={`We sent an 8-digit code to ${email}. It submits after the eighth digit.`}
        />

        {error && (
          <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
            <p className="text-sm text-danger">{error}</p>
          </div>
        )}

        {resent && !error && (
          <div className="rounded-lg border-l-4 border-success bg-success/10 px-4 py-3">
            <p className="text-sm text-success">Code resent — check your inbox.</p>
          </div>
        )}

        <OtpInput
          length={8}
          value={code}
          onChange={(v) => {
            setCode(v);
            if (resent) setResent(false);
          }}
          onComplete={handleCodeComplete}
          disabled={isPending}
          error={!!error}
          variant="boxes"
        />

        <div className="flex flex-col items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={handleResend}
            loading={isPending}
            className="w-full"
          >
            Resend code
          </Button>
          <button
            type="button"
            onClick={() => {
              setStep("email");
              setCode("");
              setError(null);
              setResent(false);
            }}
            className="text-sm text-fg-muted transition-colors hover:text-accent"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 02"
        title="Sign in"
        subtitle="We'll send a one-time code to your email."
      />

      {error && (
        <div className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">{error}</p>
        </div>
      )}

      <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          defaultValue={email}
          required
        />
        <Button type="submit" variant="primary" loading={isPending} className="mt-1">
          Send code
        </Button>
      </form>
    </div>
  );
}

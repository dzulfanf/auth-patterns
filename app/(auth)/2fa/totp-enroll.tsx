"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";
import { activateTotp, enrollTotp, type EnrollState } from "./actions";

type Enrollment = Extract<EnrollState, { ok: true }>;

export function TotpEnroll() {
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleStart() {
    setError(null);
    startTransition(async () => {
      const result = await enrollTotp();
      if ("error" in result) setError(result.error);
      else setEnrollment(result);
    });
  }

  function handleActivate(value: string) {
    if (!enrollment) return;
    setError(null);
    startTransition(async () => {
      // On success the action redirects, so a result here is always an error.
      const result = await activateTotp(enrollment.factorId, value);
      if (result) {
        setError(result.error);
        setCode("");
      }
    });
  }

  const errorBox = error && (
    <div role="alert" className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
      <p className="text-sm text-danger">{error}</p>
    </div>
  );

  if (!enrollment) {
    return (
      <>
        {errorBox}
        <Button type="button" onClick={handleStart} loading={isPending}>
          Set up authenticator app
        </Button>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-bg-soft p-6">
        <div className="rounded-lg bg-white p-2">
          <Image src={enrollment.qr.trim()} alt="QR code for your authenticator app" width={160} height={160} unoptimized />
        </div>
        <details className="w-full text-center">
          <summary className="cursor-pointer text-xs text-fg-muted hover:text-accent">
            Can&apos;t scan? Show the setup key
          </summary>
          <p className="mt-3 w-full select-all break-all rounded-lg border border-border bg-surface px-3 py-2.5 font-mono text-xs tracking-widest text-fg">
            {enrollment.secret}
          </p>
        </details>
      </div>

      <p className="text-center text-sm text-fg-soft">Enter the 6-digit code to activate</p>
      {errorBox}
      <OtpInput
        value={code}
        onChange={setCode}
        onComplete={handleActivate}
        disabled={isPending}
        error={!!error}
        variant="boxes"
      />
    </div>
  );
}

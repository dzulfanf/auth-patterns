"use client";

import { useState, useTransition } from "react";
import { OtpInput } from "@/components/ui/otp-input";
import { verifyLogin } from "../actions";

export function VerifyForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleVerify(value: string) {
    setError(null);
    startTransition(async () => {
      // On success the action redirects, so a result here is always an error.
      const result = await verifyLogin(value);
      if (result) {
        setError(result.error);
        setCode("");
      }
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <div role="alert" className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">{error}</p>
        </div>
      )}
      <OtpInput
        value={code}
        onChange={setCode}
        onComplete={handleVerify}
        disabled={isPending}
        error={!!error}
        variant="boxes"
      />
    </div>
  );
}

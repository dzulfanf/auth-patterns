"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthHeader } from "@/components/auth/auth-header";
import { OtpInput } from "@/components/ui/otp-input";

const CORRECT = "123456";

const KEYS = [
  "1", "2", "3",
  "4", "5", "6",
  "7", "8", "9",
  "",  "0", "⌫",
] as const;

export default function PasscodePage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const router = useRouter();

  function verify(value: string) {
    setVerifying(true);
    setError(false);
    setTimeout(() => {
      if (value === CORRECT) {
        router.push("/?success=1");
      } else {
        setError(true);
        setVerifying(false);
        setCode("");
      }
    }, 600);
  }

  function onKey(key: typeof KEYS[number]) {
    if (verifying) return;
    if (key === "⌫") {
      setError(false);
      setCode((prev) => prev.slice(0, -1));
      return;
    }
    if (key === "") return;
    if (code.length >= 6) return;

    const next = code + key;
    setCode(next);
    setError(false);
    if (next.length === 6) verify(next);
  }

  return (
    <div className="flex flex-col gap-8">
      <AuthHeader
        step="Pattern 07"
        title="Enter passcode"
        subtitle="Demo only — try 1 2 3 4 5 6"
      />

      {/* OTP display */}
      <OtpInput
        value={code}
        onChange={(v) => {
          setCode(v);
          setError(false);
          if (v.length === 6) verify(v);
        }}
        disabled={verifying}
        error={error}
        mask
        variant="underline"
      />

      {/* Numeric keypad */}
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {KEYS.map((key, i) => {
            const isEmpty = key === "";
            const isBackspace = key === "⌫";

            return (
              <button
                key={i}
                type="button"
                onClick={() => onKey(key)}
                disabled={verifying || isEmpty}
                aria-label={isBackspace ? "Backspace" : isEmpty ? undefined : key}
                className={[
                  "flex h-14 items-center justify-center rounded-lg border text-lg font-medium",
                  "transition-all duration-100",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
                  isEmpty
                    ? "invisible"
                    : [
                        "border-[var(--color-border)] bg-[var(--color-bg-soft)]",
                        "text-[var(--color-fg-soft)]",
                        "hover:border-[var(--color-border-hi)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-fg)]",
                        "active:scale-95",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                      ].join(" "),
                ].join(" ")}
              >
                {isBackspace ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12H9m0 0l4-4m-4 4l4 4" />
                    <path d="M3 12l4-7h14v14H7l-4-7z" />
                  </svg>
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>

        {/* Error text */}
        {error && (
          <p className="text-center text-sm text-[var(--color-danger)]">
            Incorrect passcode. Try again.
          </p>
        )}
      </div>
    </div>
  );
}

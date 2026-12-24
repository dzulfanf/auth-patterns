"use client";

import { useState, useTransition } from "react";
import { startRegistration, startAuthentication } from "@simplewebauthn/browser";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getRegistrationOptions, verifyRegistration, getAuthenticationOptions } from "./actions";

type Status = "idle" | "prompting" | "ok" | "error";

export default function PasskeyPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [okMsg, setOkMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isPrompting = status === "prompting" || isPending;

  function reset() {
    setStatus("idle");
    setErrorMsg(null);
  }

  function handleRegister() {
    if (!email) return;
    setErrorMsg(null);
    setStatus("prompting");
    startTransition(async () => {
      try {
        const options = await getRegistrationOptions(email);
        const regResponse = await startRegistration({ optionsJSON: options });
        const result = await verifyRegistration(regResponse);
        if ("error" in result) {
          setErrorMsg(result.error);
          setStatus("error");
        } else {
          setOkMsg("Registration response verified. The credential is not stored in this demo.");
          setStatus("ok");
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Registration cancelled.";
        setErrorMsg(msg);
        setStatus("error");
      }
    });
  }

  function handleSignIn() {
    setErrorMsg(null);
    setStatus("prompting");
    startTransition(async () => {
      try {
        const options = await getAuthenticationOptions();
        await startAuthentication({ optionsJSON: options });
        // TODO: call verifyAuthentication() once passkeys table is set up
        setOkMsg("Device prompt completed. Nothing was verified on the server, so you are not signed in.");
        setStatus("ok");
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Authentication cancelled.";
        setErrorMsg(msg);
        setStatus("error");
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 05"
        title="Passkey"
        subtitle="Demo of the browser WebAuthn ceremony. It does not sign you in."
      />

      {/* Fingerprint frame */}
      <div className="flex justify-center py-2">
        <div
          className={[
            "relative flex items-center justify-center rounded-xl border-2 p-5 transition-all duration-300",
            isPrompting
              ? "border-[var(--color-accent)] shadow-[0_0_24px_rgba(59,130,246,0.35)]"
              : "border-[var(--color-border)]",
          ].join(" ")}
        >
          {/* Ambient glow when prompting */}
          {isPrompting && (
            <span className="absolute inset-0 animate-pulse rounded-xl bg-[var(--color-accent-soft)]" />
          )}
          <FingerprintIcon
            className={[
              "relative h-14 w-14 transition-colors duration-300",
              isPrompting
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-fg-muted)]",
            ].join(" ")}
          />
        </div>
      </div>

      {/* Status messages */}
      {/* Always mounted so screen readers announce changes. */}
      <div role="status" className="empty:hidden">
        {status === "ok" && (
          <p className="rounded-lg border-l-4 border-success bg-success/10 px-4 py-3 text-sm text-success">
            {okMsg}
          </p>
        )}
        {isPrompting && (
          <p className="text-center text-sm text-[var(--color-fg-soft)]">
            Follow your device prompt to continue…
          </p>
        )}
      </div>
      {status === "error" && errorMsg && (
        <div role="alert" className="rounded-lg border-l-4 border-danger bg-danger/10 px-4 py-3">
          <p className="text-sm text-danger">{errorMsg}</p>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email webauthn"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") reset();
          }}
          disabled={isPrompting}
        />

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleSignIn}
            disabled={isPrompting}
            loading={isPrompting && status === "prompting"}
            className="flex-1"
          >
            Sign in
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleRegister}
            disabled={isPrompting || !email}
            loading={isPrompting && status === "prompting"}
            className="flex-1"
          >
            Create passkey
          </Button>
        </div>
      </div>
    </div>
  );
}

function FingerprintIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Outer arc */}
      <path d="M4.5 10.5A7.5 7.5 0 0 1 19.5 10.5" />
      {/* Mid arc */}
      <path d="M7 13a5 5 0 0 1 10 0" />
      {/* Inner arc */}
      <path d="M9.5 15.5a2.5 2.5 0 0 1 5 0" />
      {/* Bottom lines radiating outward */}
      <path d="M4 14c0 4 1.5 6 3 7" />
      <path d="M20 14c0 4-1.5 6-3 7" />
      <path d="M7.5 21c1 1 2.5 2 4.5 2s3.5-1 4.5-2" />
      {/* Top loops */}
      <path d="M12 3a9 9 0 0 0-6.5 2.8" />
      <path d="M12 3a9 9 0 0 1 6.5 2.8" />
    </svg>
  );
}

import Link from "next/link";
import { AuthHeader } from "@/components/auth/auth-header";

export default function AuthErrorPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeader
        title="Couldn't sign you in"
        subtitle="The link may have expired or already been used."
      />

      {/* Error icon */}
      <div className="flex justify-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-20 w-20 rounded-full bg-[var(--color-danger)]/10 blur-xl" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 text-[var(--color-danger)]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="flex w-full items-center justify-center rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-[var(--color-accent-hi)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
        >
          Back to home
        </Link>
        <p className="text-center text-xs text-[var(--color-fg-muted)]">
          Try signing in again from the pattern you were using.
        </p>
      </div>
    </div>
  );
}

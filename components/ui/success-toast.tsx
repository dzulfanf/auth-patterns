"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export function SuccessToast() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (searchParams.get("success") === "1") {
      setVisible(true);
      // Strip the query param from the URL without navigation
      const params = new URLSearchParams(searchParams.toString());
      params.delete("success");
      const newUrl = params.size > 0 ? `${pathname}?${params}` : pathname;
      router.replace(newUrl, { scroll: false });

      const t = setTimeout(() => setVisible(false), 4000);
      return () => clearTimeout(t);
    }
  }, [searchParams, pathname, router]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 top-4 z-50 flex items-center gap-3 rounded-xl border border-[var(--color-success)]/30 bg-[var(--color-surface)] px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
      style={{ animation: "rise 0.25s ease both" }}
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-success)]/15">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[var(--color-success)]"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </span>

      <p className="text-sm font-medium text-[var(--color-fg)]">
        Signed in successfully
      </p>

      <button
        type="button"
        onClick={() => setVisible(false)}
        className="ml-1 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
        aria-label="Dismiss"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
          <path strokeLinecap="round" d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </div>
  );
}

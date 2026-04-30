"use client";

import { useState } from "react";

export function CollapsibleCode({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-xs text-fg-muted transition-colors hover:text-accent-hi"
      >
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 4l-3 4 3 4M11 4l3 4-3 4M9 2l-2 12" />
        </svg>
        <span>{open ? "Hide code" : "Show code"}</span>
        <svg
          viewBox="0 0 16 16"
          className={`h-3 w-3 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <pre className="mt-2 w-full overflow-x-auto rounded-lg border border-border bg-bg px-4 py-3 font-mono text-xs leading-relaxed text-fg-soft">
          {code}
        </pre>
      )}
    </div>
  );
}

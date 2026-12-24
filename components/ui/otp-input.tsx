"use client";

import { useRef, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";

type Variant = "boxes" | "underline";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  mask?: boolean;
  variant?: Variant;
  className?: string;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled = false,
  error = false,
  mask = false,
  variant = "boxes",
  className,
}: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const focusAt = useCallback((index: number) => {
    inputsRef.current[Math.max(0, Math.min(index, length - 1))]?.focus();
  }, [length]);

  // After a rejected code is cleared, put the cursor back on the first box.
  useEffect(() => {
    if (error && value === "" && !disabled) focusAt(0);
  }, [error, value, disabled, focusAt]);

  const handleChange = useCallback(
    (index: number, char: string) => {
      if (disabled) return;
      const digit = char.replace(/\D/g, "").slice(-1);
      const next = value.split("");
      next[index] = digit;
      // Trim to length and replace gaps with ""
      const filled = Array.from({ length }, (_, i) => next[i] ?? "");
      const newValue = filled.join("");
      onChange(newValue);

      if (digit && index < length - 1) {
        focusAt(index + 1);
      }

      if (digit && index === length - 1) {
        const complete = filled.join("");
        // Gaps join as "", so a short string means a box is still empty.
        if (complete.length === length) {
          onComplete?.(complete);
        }
      }
    },
    [value, length, disabled, onChange, onComplete, focusAt]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled && e.key === "Backspace") return;
      if (e.key === "Backspace") {
        e.preventDefault();
        const chars = value.split("");
        if (chars[index]) {
          chars[index] = "";
          onChange(chars.join(""));
        } else if (index > 0) {
          const prev = index - 1;
          chars[prev] = "";
          onChange(chars.join(""));
          focusAt(prev);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        focusAt(index - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        focusAt(index + 1);
      }
    },
    [value, disabled, onChange, focusAt]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      if (disabled) return;
      const pasted = e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, length);
      if (!pasted) return;

      const filled = Array.from({ length }, (_, i) => pasted[i] ?? "");
      const newValue = filled.join("");
      onChange(newValue);

      const nextFocus = Math.min(pasted.length, length - 1);
      focusAt(nextFocus);

      if (pasted.length === length) {
        onComplete?.(newValue);
      }
    },
    [length, disabled, onChange, onComplete, focusAt]
  );

  const boxBase =
    "flex items-center justify-center text-center text-lg font-mono caret-transparent select-none outline-none transition-all duration-150 read-only:cursor-not-allowed read-only:opacity-50";

  const boxVariant =
    variant === "boxes"
      ? cn(
          "w-11 h-13 rounded-lg border",
          error
            ? "border-[var(--color-danger)] bg-[var(--color-danger)]/5 focus:ring-2 focus:ring-[var(--color-danger)]"
            : "border-[var(--color-fg-muted)] bg-[var(--color-surface)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/25"
        )
      : cn(
          "w-10 h-12 border-b-2 bg-transparent rounded-none",
          error
            ? "border-[var(--color-danger)] focus:ring-2 focus:ring-[var(--color-danger)]"
            : "border-[var(--color-border)] focus:border-[var(--color-accent)]"
        );

  return (
    <div
      className={cn("flex items-center justify-center gap-2", className)}
      role="group"
      aria-label="One-time password input"
    >
      {Array.from({ length }, (_, i) => {
        const digit = value[i] ?? "";
        const displayValue = mask && digit ? "•" : digit;

        return (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={displayValue}
            readOnly={disabled}
            aria-disabled={disabled}
            aria-label={`Digit ${i + 1}`}
            className={cn(boxBase, boxVariant, "text-[var(--color-fg)]")}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            autoComplete={i === 0 ? "one-time-code" : "off"}
          />
        );
      })}
    </div>
  );
}

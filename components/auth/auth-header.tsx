interface AuthHeaderProps {
  step?: string;
  title: string;
  subtitle?: string;
}

export function AuthHeader({ step, title, subtitle }: AuthHeaderProps) {
  return (
    <div className="flex flex-col gap-2 text-center">
      {step && (
        <p className="font-mono text-xs tracking-widest uppercase text-[var(--color-accent)]">
          {step}
        </p>
      )}
      <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-[var(--color-fg)]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm text-[var(--color-fg-soft)]">{subtitle}</p>
      )}
    </div>
  );
}

import { clsx } from "clsx";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={clsx(
            "font-[family-name:var(--font-inter)] font-semibold",
            "text-body-lg leading-5 tracking-[0.15px] text-foreground"
          )}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          "w-full px-4 py-[18px]",
          "bg-muted border rounded-sm",
          "font-[family-name:var(--font-inter)] text-body-lg leading-5 tracking-[0.15px]",
          "text-foreground placeholder:text-foreground/40",
          "focus:outline-none focus:border-primary",
          "disabled:opacity-40",
          error ? "border-red-500" : "border-primary",
          className
        )}
        {...props}
      />
      {error && (
        <p className="font-[family-name:var(--font-inter)] text-caption text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

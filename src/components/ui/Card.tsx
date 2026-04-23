import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  elevated?: boolean;
};

export function Card({ elevated = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-background rounded-xl overflow-hidden",
        elevated ? "shadow-elevated" : "shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

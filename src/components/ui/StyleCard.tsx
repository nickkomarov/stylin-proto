import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import { Button } from "./Button";

type StyleCardProps = HTMLAttributes<HTMLDivElement> & {
  image?: string;
  title: string;
  description: string;
  onUnlikely?: () => void;
  onWouldWear?: () => void;
};

export function StyleCard({
  image,
  title,
  description,
  onUnlikely,
  onWouldWear,
  className,
  ...props
}: StyleCardProps) {
  return (
    <div
      className={clsx(
        "relative flex flex-col overflow-hidden",
        "rounded-xl shadow-card",
        "w-full",
        className
      )}
      {...props}
    >
      {/* Hero image */}
      <div className="relative h-[556px] bg-muted rounded-xl overflow-hidden">
        {image && (
          <img
            src={image}
            alt={title}
            className="absolute inset-0 size-full object-cover"
          />
        )}

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)",
          }}
        />

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 px-4 pb-6">
          {/* Title + description */}
          <div className="flex flex-col gap-1">
            <h2
              className={clsx(
                "font-[family-name:var(--font-montserrat)] font-bold",
                "text-display leading-8 tracking-[-0.28px] text-white"
              )}
            >
              {title}
            </h2>
            <p
              className={clsx(
                "font-[family-name:var(--font-inter)] font-bold",
                "text-caption leading-[14px] tracking-[0.15px] text-white/90"
              )}
            >
              {description}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button
              variant="outlined-inverse"
              size="lg"
              fullWidth={true}
              onClick={onUnlikely}
            >
              Unlikely
            </Button>
            <Button
              variant="filled-inverse"
              size="lg"
              fullWidth={true}
              onClick={onWouldWear}
            >
              Would wear!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

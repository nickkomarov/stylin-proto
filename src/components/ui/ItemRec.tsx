import { clsx } from "clsx";
import { Icon } from "./Icon";

// Product thumbnail used in LookCard's shop row.
// Two variants:
//   - "your-item": piece from user's own wardrobe (just a black "Your Item" badge)
//   - "rec":       new/recommended shoppable item (brand, name, price + swap button)

type CommonProps = {
  image?: string;
  name: string;
  /** Width override — defaults to 110px (standalone). LookCard uses 90px. */
  width?: number;
  /** Background color for the placeholder when no image */
  bgColor?: string;
  className?: string;
};

type YourItemProps = CommonProps & {
  variant: "your-item";
};

type RecProps = CommonProps & {
  variant: "rec";
  brand: string;
  price: string;
  onSwap?: () => void;
};

type ItemRecProps = YourItemProps | RecProps;

export function ItemRec(props: ItemRecProps) {
  const { variant, image, name, width = 110, bgColor = "#f1f3f4", className } = props;

  return (
    <div
      // gap-2 (8px) between thumbnail and the text stack
      className={clsx("flex flex-col gap-2 shrink-0", className)}
      style={{ width }}
    >
      {/* Thumbnail (square, rounded-lg, 110×110 default) */}
      <div className="relative">
        <div
          className="aspect-square rounded-lg overflow-hidden"
          style={{ background: bgColor }}
        >
          {image && (
            <img
              src={image}
              alt={name}
              className="size-full object-cover"
            />
          )}
        </div>

        {/* Swap button — only on `rec` variant, bottom-right of thumbnail */}
        {variant === "rec" && props.onSwap && (
          <button
            type="button"
            onClick={props.onSwap}
            aria-label={`Swap ${name}`}
            className={clsx(
              "absolute bottom-2 right-2 size-6 rounded-full",
              "bg-primary text-white flex items-center justify-center",
              "shadow-[0_2px_11.9px_rgba(0,0,0,0.1)]",
              "hover:opacity-80 transition-opacity"
            )}
          >
            <Icon variant="refresh" size={12} />
          </button>
        )}
      </div>

      {/* Text stack — gap-0.5 (2px) for tight line spacing */}
      <div className="flex flex-col gap-0.5">
        {variant === "your-item" ? (
          <>
            <span
              className={clsx(
                "self-start inline-flex items-center px-1 py-0.5 rounded-sm",
                "bg-[#0c0c0d] text-white",
                "font-[family-name:var(--font-inter)] font-medium text-[10px] leading-tight"
              )}
            >
              Your Item
            </span>
            <p
              className={clsx(
                "font-[family-name:var(--font-inter)] font-semibold",
                "text-[12px] leading-tight tracking-[-0.5px] text-[#333] truncate"
              )}
            >
              {name}
            </p>
          </>
        ) : (
          <>
            <p
              className={clsx(
                "font-[family-name:var(--font-inter)] font-normal",
                "text-[11px] leading-tight text-[#333]"
              )}
            >
              {props.brand}
            </p>
            <p
              className={clsx(
                "font-[family-name:var(--font-inter)] font-semibold",
                "text-[12px] leading-tight tracking-[-0.5px] text-[#333] truncate"
              )}
            >
              {name}
            </p>
            <div className="flex items-center gap-1">
              <Icon variant="shop" size={10} className="text-[#646464]" />
              <span
                className={clsx(
                  "font-[family-name:var(--font-inter)] font-normal",
                  "text-[11px] leading-tight tracking-[0.15px] text-[#646464]"
                )}
              >
                {props.price}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";
import { Icon } from "./Icon";

// Action-icon set — used in interactive contexts (cards, toolbars).
// 16×16 stroke-based icons. Reuses `delete` from the utility Icon set.

export const ICON_BUTTON_VARIANTS = [
  "heart",
  "bookmark",
  "delete",
  "shop",
  "search",
] as const;

export type IconButtonVariant = (typeof ICON_BUTTON_VARIANTS)[number];

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: IconButtonVariant;
  /** Wrap in a frosted-glass container (used over imagery, e.g. the LookCard heart) */
  frosted?: boolean;
  /** Active/selected state — fills the icon */
  active?: boolean;
  size?: number;
  label?: string;
};

export function IconButton({
  variant,
  frosted = false,
  active = false,
  size = 16,
  label,
  className,
  ...props
}: IconButtonProps) {
  const ariaLabel = label ?? variant;

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={active}
      className={clsx(
        "inline-flex items-center justify-center cursor-pointer transition-opacity",
        "hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed",
        frosted && [
          "p-2 rounded-[35px]",
          "bg-[rgba(81,81,81,0.5)] backdrop-blur-[5.15px]",
          // Inside frosted glass, default to white text so icons render white
          "text-white",
        ],
        className
      )}
      {...props}
    >
      <ActionIcon variant={variant} active={active} size={size} />
    </button>
  );
}

// ── Inline SVGs for action icons (heart, bookmark, shop, search-action) ──────
// Delete reuses the utility Icon set.

type ActionIconProps = {
  variant: IconButtonVariant;
  active: boolean;
  size: number;
};

function ActionIcon({ variant, active, size }: ActionIconProps) {
  if (variant === "delete") {
    return <Icon variant="delete" size={size} />;
  }

  const meta = ACTION_ICONS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox={meta.viewBox}
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="inline-block shrink-0"
    >
      {meta.paths}
    </svg>
  );
}

const ACTION_ICONS: Record<
  Exclude<IconButtonVariant, "delete">,
  { viewBox: string; paths: React.ReactNode }
> = {
  heart: {
    viewBox: "0 0 16.0625 13.9004",
    paths: (
      // Source path is upside-down — flip vertically so lobes sit at top, point at bottom.
      <g transform="matrix(1 0 0 -1 0 13.9004)">
        <path d="M11.6841 13.4004C9.99626 13.4004 8.56429 12.2168 8.03126 10.5675C7.49829 12.2168 6.06626 13.4004 4.37845 13.4004C2.23648 13.4004 0.514916 11.4977 0.500073 9.15066C0.47301 4.86328 8.03126 0.5 8.03126 0.5C8.03126 0.5 15.5353 4.86328 15.5624 9.15066C15.5773 11.4977 13.826 13.4004 11.6841 13.4004Z" />
      </g>
    ),
  },
  bookmark: {
    viewBox: "0 0 14.0036 16.0606",
    paths: (
      <g>
        <path d="M10.9974 3.88672H0.5V15.5606H10.9974V3.88672Z" />
        <path d="M10.9976 15.5606H13.5036V3.88672H10.9976" />
        <path d="M6.21145 3.88765V2.89296C6.21145 1.57136 7.28281 0.5 8.60442 0.5C9.92602 0.5 10.9974 1.57136 10.9974 2.89296V3.88765" />
        <path d="M3.30236 6.02605V2.89296C3.30236 1.57136 4.37372 0.5 5.69532 0.5C7.01693 0.5 8.08829 1.57136 8.08829 2.89296V6.02605" />
      </g>
    ),
  },
  shop: {
    // Shopping bag — actual Figma paths from /public/assets/icons/shop.svg
    viewBox: "0 0 14.0036 16.0606",
    paths: (
      <g>
        <path d="M10.9974 3.88672H0.5V15.5606H10.9974V3.88672Z" />
        <path d="M10.9976 15.5606H13.5036V3.88672H10.9976" />
        <path d="M6.21145 3.88765V2.89296C6.21145 1.57136 7.28281 0.5 8.60442 0.5C9.92602 0.5 10.9974 1.57136 10.9974 2.89296V3.88765" />
        <path d="M3.30236 6.02605V2.89296C3.30236 1.57136 4.37372 0.5 5.69532 0.5C7.01693 0.5 8.08829 1.57136 8.08829 2.89296V6.02605" />
      </g>
    ),
  },
  search: {
    viewBox: "0 0 15.1211 15.1203",
    paths: (
      <g>
        <path d="M8.97266 11.7969C12.0922 11.7969 14.6211 9.26798 14.6211 6.14844C14.6211 3.02889 12.0922 0.5 8.97266 0.5C5.85311 0.5 3.32422 3.02889 3.32422 6.14844C3.32422 9.26798 5.85311 11.7969 8.97266 11.7969Z" />
        <path d="M0.5 14.6203L4.97876 10.1411" />
      </g>
    ),
  },
};

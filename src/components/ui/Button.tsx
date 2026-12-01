import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";

type Variant = "primary" | "silver" | "outline-light" | "outline-dark" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white shadow-[0_10px_30px_-12px_rgb(10_24_51/0.6)] hover:bg-navy-800",
  silver:
    "bg-gradient-to-b from-white to-silver-200 text-navy-900 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255)] hover:to-silver-100",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "outline-dark":
    "border border-navy-900/20 text-navy-900 hover:border-navy-900/60 hover:bg-navy-900/[0.03]",
  ghost: "text-navy-900 hover:text-navy-600",
};

type Props = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: Props) {
  return (
    <Link
      {...props}
      className={clsx(
        "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 ease-luxe active:scale-[0.98]",
        size === "md" ? "h-11 px-6 text-sm" : "h-13 px-8 text-[0.95rem]",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 ease-luxe group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

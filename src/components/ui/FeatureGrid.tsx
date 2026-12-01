import clsx from "clsx";
import type { Feature } from "@/lib/audiences";
import { RevealGroup, RevealItem } from "./Reveal";

/** Icon cards in a responsive grid. `tone="dark"` for navy sections. */
export function FeatureGrid({
  items,
  tone = "light",
  className,
}: {
  items: Feature[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <RevealGroup className={clsx("grid gap-5 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map(({ icon: Icon, title, text }) => (
        <RevealItem
          key={title}
          className={clsx(
            "group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 ease-luxe hover:-translate-y-1",
            dark
              ? "border border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
              : "border border-silver-200 bg-white hover:border-navy-900/15 hover:shadow-[0_30px_60px_-35px_rgb(10_24_51/0.45)]",
          )}
        >
          <span
            className={clsx(
              "grid size-12 place-items-center rounded-2xl transition-colors duration-500",
              dark
                ? "border border-white/15 bg-white/[0.06]"
                : "border border-silver-200 bg-silver-50 group-hover:border-navy-900 group-hover:bg-navy-900",
            )}
          >
            <Icon
              className={clsx(
                "size-5 transition-colors duration-500",
                dark ? "text-silver-200" : "text-navy-800 group-hover:text-white",
              )}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </span>
          <h3 className={clsx("mt-8 font-display text-2xl leading-tight", dark ? "text-white" : "text-navy-950")}>
            {title}
          </h3>
          <p className={clsx("mt-3 text-sm leading-relaxed", dark ? "text-silver-400" : "text-muted")}>{text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

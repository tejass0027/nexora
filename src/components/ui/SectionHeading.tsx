import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em]",
        tone === "light"
          ? "border border-white/10 bg-white/[0.05] text-azure-200 backdrop-blur"
          : "border border-navy-900/10 bg-navy-50 text-navy-700",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          "size-1.5 rounded-full",
          tone === "light"
            ? "bg-azure-400 shadow-[0_0_10px_2px_rgb(91_155_240/0.8)]"
            : "bg-azure-500",
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={clsx(
          "mt-5 font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]",
          tone === "light" ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={clsx(
            "mt-6 text-base leading-relaxed text-pretty sm:text-lg",
            align === "center" && "mx-auto max-w-2xl",
            tone === "light" ? "text-silver-300" : "text-muted",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

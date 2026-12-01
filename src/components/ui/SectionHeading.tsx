import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.32em]",
        tone === "light" ? "text-silver-300" : "text-navy-500",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          "h-px w-8",
          tone === "light"
            ? "bg-gradient-to-r from-transparent to-silver-300"
            : "bg-gradient-to-r from-transparent to-navy-500",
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
  tone = "dark",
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

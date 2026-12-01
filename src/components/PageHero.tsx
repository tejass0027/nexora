import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_0%,black,transparent)]" />
        <div className="absolute -right-32 -top-48 size-[38rem] rounded-full bg-[radial-gradient(circle,rgb(54_83_140/0.5),transparent_65%)] blur-2xl" />
      </div>
      <div className="container-luxe relative pb-20 pt-36 sm:pb-24 lg:pt-44">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs text-silver-400">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-silver-200" aria-current="page">
              {crumb}
            </span>
          </nav>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">
              {intro}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

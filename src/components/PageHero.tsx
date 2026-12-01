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
    <section className="grain relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_0%,black,transparent)]" />
        <div className="absolute -right-1/4 -top-1/3 h-[60vh] w-[60vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(52_120_224/0.35),transparent)] blur-3xl" />
        <div className="absolute -left-1/4 bottom-[-40%] h-[50vh] w-[50vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(47_108_184/0.25),transparent)] blur-3xl [animation-delay:-8s]" />
        {/* Orbit rings with travelling satellites — echoes the logo's swoosh */}
        <div className="absolute right-[-12rem] top-1/2 hidden size-[38rem] -translate-y-1/2 lg:block">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-white/[0.07]">
            <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-300 shadow-[0_0_16px_4px_rgb(91_155_240/0.8)]" />
          </div>
          <div className="absolute inset-16 animate-spin-slow rounded-full border border-azure-400/15 [animation-direction:reverse] [animation-duration:28s]">
            <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_3px_rgb(255_255_255/0.6)]" />
          </div>
          <div className="absolute inset-32 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(91_155_240/0.35),rgb(3_8_20/0)_70%)]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-azure-400/40 to-transparent" />
      </div>
      <div className="container-luxe relative pb-20 pt-36 sm:pb-24 lg:pt-44">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-silver-400">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-silver-200" aria-current="page">
              {crumb}
            </span>
          </nav>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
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

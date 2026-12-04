import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { PageSceneLoader, type SceneVariant } from "@/components/three/PageSceneLoader";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  scene,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumb: string;
  /** Interactive 3D scene shown beside the heading. */
  scene?: SceneVariant;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_0%,black,transparent)]" />
        <div className="absolute -right-1/4 -top-1/3 h-[60vh] w-[60vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(52_120_224/0.35),transparent)] blur-3xl" />
        <div className="absolute -left-1/4 bottom-[-40%] h-[50vh] w-[50vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(47_108_184/0.25),transparent)] blur-3xl [animation-delay:-8s]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-azure-400/40 to-transparent" />
      </div>

      {scene && (
        <>
          {/* Glow plate behind the scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-5%] top-1/2 -z-10 hidden size-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(52_120_224/0.28),transparent)] lg:block"
          />
          <PageSceneLoader
            variant={scene}
            className="absolute inset-x-0 top-16 h-[26rem] opacity-35 [mask-image:linear-gradient(to_bottom,black_40%,transparent)] lg:inset-x-auto lg:-right-[4%] lg:top-1/2 lg:h-[min(40rem,90%)] lg:w-[50%] lg:-translate-y-1/2 lg:opacity-100 lg:[mask-image:none]"
          />
        </>
      )}

      <div className="container-luxe pointer-events-none relative pb-20 pt-36 sm:pb-24 lg:min-h-[38rem] lg:pt-44">
        <Reveal className="pointer-events-auto lg:max-w-[52%]">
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
          <h1 className="mt-6 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.2rem]">
            {title}
          </h1>
          {intro && (
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">{intro}</p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

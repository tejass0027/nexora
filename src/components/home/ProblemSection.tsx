import { Check, X } from "lucide-react";
import { problemPoints, promisePoints } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/effects";

export function ProblemSection() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss py-28 text-white sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-1/4 size-[36rem] rounded-full bg-azure-600/20 blur-[120px]" />
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            tone="light"
            className="lg:col-span-7"
            eyebrow="The Internship Gap"
            title={
              <>
                Too many students settle for a <span className="text-silver">certificate</span>, not an
                experience.
              </>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-silver-300 sm:text-lg">
              Engineering students struggle to find genuine internships. Many end up with fake providers or
              programmes that hand out certificates without any meaningful practical exposure.{" "}
              <span className="font-semibold text-white">NEXORA exists to change that.</span>
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 grid gap-6 lg:grid-cols-2">
          {/* VS badge */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-abyss font-display text-sm font-bold text-silver-300 shadow-[0_0_0_8px_var(--color-abyss)] lg:grid"
          >
            VS
          </div>

          <Reveal>
            <TiltCard max={5}>
              <div className="h-full rounded-3xl border border-white/[0.07] bg-white/[0.025] p-8 sm:p-10">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-silver-500">
                  What students often face
                </p>
                <ul className="mt-8 space-y-5">
                  {problemPoints.map((p) => (
                    <li key={p} className="flex gap-4 text-[0.95rem] text-silver-400">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                        <X className="size-3.5 text-silver-500" aria-hidden="true" />
                      </span>
                      <span className="line-through decoration-silver-600 decoration-1">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.12}>
            <TiltCard max={5}>
              {/* Gradient border */}
              <div className="h-full rounded-3xl bg-gradient-to-br from-azure-400/70 via-azure-600/30 to-white/10 p-px shadow-[0_40px_100px_-40px_rgb(52_120_224/0.8)]">
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-navy-800 to-abyss p-8 sm:p-10">
                  <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-azure-500/30 blur-3xl" />
                  <p className="relative text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-azure-200">
                    The NEXORA standard
                  </p>
                  <ul className="relative mt-8 space-y-5">
                    {promisePoints.map((p) => (
                      <li key={p} className="flex gap-4 text-[0.95rem] text-white">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-azure-300 to-azure-600 shadow-[0_0_14px_rgb(91_155_240/0.7)]">
                          <Check className="size-3.5 text-white" aria-hidden="true" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import clsx from "clsx";
import { processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ScrollBeam, SpotlightCard } from "@/components/ui/effects";

export function ProcessTimeline() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss py-28 text-white sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
        <div className="absolute left-1/2 top-1/2 size-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-700/15 blur-[140px]" />
      </div>

      <div className="container-luxe">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="How It Works"
          title={
            <>
              From registration to <span className="text-silver">real-world readiness.</span>
            </>
          }
          intro="A clear, guided path — so every student knows exactly what happens next, and every partner knows who they're getting."
        />

        <div className="relative mx-auto mt-20 max-w-5xl">
          {/* Glowing beam that fills as you scroll */}
          <ScrollBeam className="absolute bottom-0 left-6 top-0 md:left-1/2 md:-translate-x-1/2" />

          <ol className="space-y-10 md:space-y-4">
            {processSteps.map(({ icon: Icon, title, detail }, i) => {
              const right = i % 2 === 1;
              return (
                <li key={title} className="relative grid md:grid-cols-2 md:gap-16">
                  {/* Node on the beam */}
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-8 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-azure-300/40 bg-abyss font-display text-sm font-semibold text-azure-200 shadow-[0_0_0_6px_var(--color-abyss),0_0_24px_rgb(91_155_240/0.6)] md:left-1/2"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <Reveal
                    className={clsx("pl-16 md:pl-0", right ? "md:col-start-2" : "md:col-start-1 md:text-right")}
                    y={20}
                  >
                    <SpotlightCard className="p-6 sm:p-7">
                      <div className={clsx("flex items-center gap-4", !right && "md:flex-row-reverse")}>
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-azure-300/20 bg-azure-500/15">
                          <Icon className="size-5 text-azure-200" strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{title}</h3>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-silver-400">{detail}</p>
                    </SpotlightCard>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-16 flex justify-center">
          <Button href="/how-it-works" variant="outline-light" arrow>
            See the full process
          </Button>
        </div>
      </div>
    </section>
  );
}

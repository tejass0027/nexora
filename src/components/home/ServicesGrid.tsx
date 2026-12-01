import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/effects";

/** Bento layout: two feature tiles, four standard tiles. */
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "",
  "",
  "",
  "",
  "lg:col-span-4",
];

export function ServicesGrid() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss py-28 text-white sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-15%] top-1/3 size-[40rem] rounded-full bg-azure-700/25 blur-[140px]" />
      </div>
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="light"
            eyebrow="Our Services"
            title={
              <>
                Everything a student needs to become <span className="text-silver">industry-ready.</span>
              </>
            }
          />
          <Button href="/services" variant="outline-light" arrow className="shrink-0 self-start lg:self-auto">
            Explore services
          </Button>
        </div>

        <RevealGroup className="mt-16 grid auto-rows-[minmax(15rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, summary, includes }, i) => {
            const feature = i === 0;
            return (
              <RevealItem key={title} className={clsx(spans[i])}>
                <SpotlightCard className="h-full p-7 sm:p-8">
                  {feature && (
                    <div aria-hidden="true" className="pointer-events-none absolute right-[-4rem] top-[-2rem] hidden size-80 sm:block">
                      <div className="absolute inset-0 animate-spin-slow rounded-full border border-white/[0.07]">
                        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-300 shadow-[0_0_16px_4px_rgb(91_155_240/0.8)]" />
                      </div>
                      <div className="absolute inset-10 animate-spin-slow rounded-full border border-azure-400/20 [animation-direction:reverse] [animation-duration:26s]">
                        <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgb(255_255_255/0.6)]" />
                      </div>
                      <div className="absolute inset-20 grid place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,rgb(91_155_240/0.4),rgb(3_8_20/0)_70%)]">
                        <Icon className="size-14 text-azure-200/80" strokeWidth={1.1} />
                      </div>
                    </div>
                  )}
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <span
                        className={clsx(
                          "grid place-items-center rounded-2xl border border-azure-300/20 bg-gradient-to-br from-azure-500/25 to-azure-700/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_10px_30px_-12px_rgb(52_120_224/0.8)]",
                          feature ? "size-16" : "size-12",
                        )}
                      >
                        <Icon
                          className={clsx("text-azure-200", feature ? "size-7" : "size-5")}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-display text-sm font-medium text-silver-600">0{i + 1}</span>
                    </div>

                    <h3
                      className={clsx(
                        "mt-auto pt-10 font-display font-semibold leading-tight text-white",
                        feature ? "text-3xl sm:text-4xl" : "text-xl",
                      )}
                    >
                      {title}
                    </h3>
                    <p className={clsx("mt-3 leading-relaxed text-silver-400", feature ? "max-w-md text-base" : "text-sm")}>
                      {summary}
                    </p>

                    {feature && (
                      <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                        {includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-3 text-sm text-silver-200">
                            <span className="size-1.5 rounded-full bg-azure-400 shadow-[0_0_8px_rgb(91_155_240/0.9)]" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                    )}

                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-azure-300 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      Learn more <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

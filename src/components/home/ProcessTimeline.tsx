"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <section className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-luxe relative">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="How It Works"
          title={
            <>
              From registration to{" "}
              <span className="text-silver italic">real-world readiness.</span>
            </>
          }
          intro="A clear, guided path — so every student knows exactly what happens next, and every partner knows who they're getting."
        />

        <div ref={ref} className="relative mt-20">
          {/* Connector line (desktop) */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-white/10 lg:block">
            <motion.div
              style={{ scaleX }}
              className="h-full origin-left bg-gradient-to-r from-silver-400 via-white to-silver-300"
            />
          </div>

          <RevealGroup stagger={0.12} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {processSteps.map(({ icon: Icon, title, summary }, i) => (
              <RevealItem key={title} className="relative flex gap-5 lg:block">
                <div className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-white/15 bg-navy-900 shadow-[0_0_0_8px_var(--color-navy-950)]">
                  <Icon className="size-5 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-gradient-to-b from-white to-silver-300 text-[0.6rem] font-extrabold text-navy-900">
                    {i + 1}
                  </span>
                </div>
                <div className="lg:mt-7">
                  <h3 className="font-display text-2xl leading-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-400">{summary}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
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

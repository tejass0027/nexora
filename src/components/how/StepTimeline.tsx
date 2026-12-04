"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** Vertical six-step journey with a line that fills as you scroll. */
export function StepTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative">
      <div aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-white/10 sm:left-9">
        <motion.div
          style={{ scaleY: reduce ? 1 : progress }}
          className="h-full w-full origin-top bg-gradient-to-b from-azure-300 via-azure-500 to-transparent shadow-[0_0_14px_1px_rgb(91_155_240/0.8)]"
        />
      </div>

      {processSteps.map(({ icon: Icon, title, detail, you, us }, i) => (
        <li key={title} className="relative pb-16 pl-20 last:pb-0 sm:pl-28">
          <div className="absolute left-0 top-0 grid size-14 place-items-center rounded-full border border-azure-300/30 bg-abyss shadow-[0_0_0_8px_var(--color-abyss),0_0_24px_rgb(91_155_240/0.45)] sm:size-[4.5rem]">
            <Icon className="size-5 text-azure-200 sm:size-6" strokeWidth={1.6} aria-hidden="true" />
            <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-azure-500 text-[0.65rem] font-extrabold text-white">
              {i + 1}
            </span>
          </div>

          <Reveal className="pt-2 sm:pt-4">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-azure-300">
              Step {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">{title}</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver-400">{detail}</p>

            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-silver-400">You</p>
                <p className="mt-2 text-sm leading-relaxed text-white">{you}</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-azure-400 to-azure-700 shadow-[0_10px_30px_-10px_rgb(52_120_224/0.8)] p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-white/80">NEXORA</p>
                <p className="mt-2 text-sm leading-relaxed text-white">{us}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

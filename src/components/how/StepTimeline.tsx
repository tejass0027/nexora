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
      <div aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-silver-200 sm:left-9">
        <motion.div
          style={{ scaleY: reduce ? 1 : progress }}
          className="h-full w-full origin-top bg-gradient-to-b from-navy-900 via-navy-600 to-silver-400"
        />
      </div>

      {processSteps.map(({ icon: Icon, title, detail, you, us }, i) => (
        <li key={title} className="relative pb-16 pl-20 last:pb-0 sm:pl-28">
          <div className="absolute left-0 top-0 grid size-14 place-items-center rounded-full border border-silver-200 bg-white shadow-[0_0_0_8px_white] sm:size-[4.5rem]">
            <Icon className="size-5 text-navy-800 sm:size-6" strokeWidth={1.6} aria-hidden="true" />
            <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-navy-900 text-[0.65rem] font-extrabold text-white">
              {i + 1}
            </span>
          </div>

          <Reveal className="pt-2 sm:pt-4">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">
              Step {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">{title}</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{detail}</p>

            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-silver-200 bg-silver-50 p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-silver-600">You</p>
                <p className="mt-2 text-sm leading-relaxed text-navy-900">{you}</p>
              </div>
              <div className="rounded-2xl bg-navy-950 p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-silver-400">NEXORA</p>
                <p className="mt-2 text-sm leading-relaxed text-silver-100">{us}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

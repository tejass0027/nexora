"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Factory,
  MessageSquareQuote,
  ShieldCheck,
  Compass,
  LineChart,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ctaLinks } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const pillars = [
  { icon: ShieldCheck, label: "Genuine industry partners" },
  { icon: Compass, label: "Mentorship before day one" },
  { icon: LineChart, label: "Progress monitored to completion" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section
      ref={ref}
      className="grain relative overflow-hidden bg-navy-950 text-white"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -right-40 -top-40 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgb(54_83_140/0.55),transparent_65%)] blur-2xl"
        />
        <div className="absolute -bottom-60 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(170_180_195/0.12),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950" />
      </div>

      <div className="container-luxe relative grid min-h-[100svh] items-center gap-16 pb-20 pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-36">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div {...fade(0.1)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-xs font-semibold tracking-wide text-silver-200 backdrop-blur">
              <span className="rounded-full bg-gradient-to-b from-white to-silver-300 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-navy-900">
                New
              </span>
              Internship &amp; Skill Development Platform
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.2)}
            className="mt-8 font-display text-[3.4rem] leading-[0.98] tracking-tight text-balance sm:text-7xl lg:text-[5.4rem] xl:text-[6rem]"
          >
            Bridging Students
            <br />
            <span className="text-silver italic">with Industry.</span>
          </motion.h1>

          <motion.p
            {...fade(0.35)}
            className="mt-8 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg"
          >
            NEXORA Skilltech connects engineering and diploma students with{" "}
            <span className="text-white">genuine, industry-oriented internships</span>{" "}
            — guided before they begin and monitored until they finish. Real
            exposure. Real skills. Industry-ready graduates.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={ctaLinks.register.href} variant="silver" size="lg" arrow>
              {ctaLinks.register.label}
            </Button>
            <Button href={ctaLinks.partner.href} variant="outline-light" size="lg">
              {ctaLinks.partner.label}
            </Button>
          </motion.div>

          <motion.ul
            {...fade(0.65)}
            className="mt-14 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3"
          >
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-silver-300">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04]">
                  <Icon className="size-4 text-silver-200" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual */}
        <motion.div
          style={{ y: visualY }}
          className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none"
        >
          <HeroVisual reduce={!!reduce} />
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual({ reduce }: { reduce: boolean }) {
  const card = (delay: number, x = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 40, x },
    animate: { opacity: 1, y: 0, x: 0 },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <div className="relative aspect-[5/8.4] w-full sm:aspect-[5/5.6] lg:aspect-[5/6.6] xl:aspect-[5/5]" aria-hidden="true">
      {/* Bridge arc connecting student → industry */}
      <svg viewBox="0 0 500 460" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <linearGradient id="arc" x1="0" x2="1">
            <stop offset="0" stopColor="#aab4c3" stopOpacity="0" />
            <stop offset="0.5" stopColor="#e2e6ed" stopOpacity="0.9" />
            <stop offset="1" stopColor="#aab4c3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M40 330 C 140 90, 360 90, 460 330"
          stroke="url(#arc)"
          strokeWidth="1.2"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.6, ease }}
        />
        <motion.path
          d="M80 370 C 170 170, 330 170, 420 370"
          stroke="url(#arc)"
          strokeWidth="0.8"
          strokeDasharray="3 6"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.9, ease }}
        />
        {[40, 460].map((cx) => (
          <circle key={cx} cx={cx} cy="330" r="3.5" fill="#e2e6ed" />
        ))}
      </svg>

      {/* Card: student profile */}
      <motion.div
        {...card(0.5, -30)}
        className="absolute left-0 top-0 w-[70%] sm:w-[54%]"
      >
        <div className="animate-float rounded-2xl border border-white/12 bg-white/[0.06] p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-silver-200 to-silver-500 text-sm font-extrabold text-navy-900">
              AK
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">Student Profile</p>
              <p className="text-xs text-silver-400">Mechanical Engg. · Year 3</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["AutoCAD", "SolidWorks", "Quality"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.68rem] text-silver-200"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-[0.72rem] font-semibold text-silver-200">
            <BadgeCheck className="size-3.5" /> Profile reviewed
          </p>
        </div>
      </motion.div>

      {/* Card: internship match — centre piece */}
      <motion.div
        {...card(0.75)}
        className="absolute right-0 top-[22%] z-10 w-[80%] sm:w-[62%]"
      >
        <div className="rounded-2xl bg-gradient-to-b from-white to-silver-100 p-[1px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
          <div className="rounded-[15px] bg-white p-5 text-navy-900">
            <div className="flex items-center justify-between">
              <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-navy-500">
                Internship Matched
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-2 py-0.5 text-[0.65rem] font-bold text-navy-700">
                <ShieldCheck className="size-3" /> Verified
              </span>
            </div>
            <p className="mt-3 font-display text-2xl leading-tight">
              Production Engineering Intern
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[0.72rem] text-muted">
              <span className="flex items-center gap-1.5">
                <Factory className="size-3.5 text-navy-600" /> Manufacturing
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5 text-navy-600" /> 8 weeks · On-site
              </span>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-navy-950 px-4 py-3 text-white">
              <span className="text-xs text-silver-300">Mentor assigned</span>
              <span className="flex -space-x-2">
                {["RS", "MN"].map((i) => (
                  <span
                    key={i}
                    className="grid size-7 place-items-center rounded-full border-2 border-navy-950 bg-gradient-to-br from-silver-200 to-silver-400 text-[0.6rem] font-extrabold text-navy-900"
                  >
                    {i}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Card: progress */}
      <motion.div
        {...card(1, 30)}
        className="absolute bottom-0 left-0 z-20 w-[72%] sm:w-[56%]"
      >
        <div className="animate-float rounded-2xl border border-white/12 bg-navy-900/80 p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl [animation-delay:-3.5s]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white">Progress</span>
            <span className="text-silver-400">Week 5 of 8</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-silver-400 via-white to-silver-300"
              initial={reduce ? false : { width: "0%" }}
              animate={{ width: "62%" }}
              transition={{ duration: 1.6, delay: 1.4, ease }}
            />
          </div>
          <div className="mt-4 flex gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-silver-400" />
            <p className="text-[0.72rem] leading-snug text-silver-200">
              “Strong grasp of inspection standards. Ready for line trials.”
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

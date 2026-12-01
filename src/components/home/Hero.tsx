"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, ChevronDown, Compass, LineChart, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroGlobe } from "@/components/three/HeroGlobe";
import { ctaLinks } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const pillars = [
  { icon: ShieldCheck, label: "Genuine industry partners" },
  { icon: Compass, label: "Mentorship before day one" },
  { icon: LineChart, label: "Progress monitored throughout" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  // Parallax only on wide screens; on phones the globe sits in the flow.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const reduce = prefersReduced || !wide;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const globeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.85]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const rise = (delay: number) => ({
    initial: prefersReduced ? false : { opacity: 0, y: 30, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden bg-abyss text-white">
      {/* Backdrop: aurora + grid + horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-1/4 top-[-20%] h-[70vh] w-[70vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(52_120_224/0.35),transparent)] blur-3xl" />
        <div className="absolute -right-1/4 bottom-[-30%] h-[80vh] w-[70vw] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(47_108_184/0.3),transparent)] blur-3xl [animation-delay:-9s]" />
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-abyss" />
      </div>

      <div className="container-luxe relative grid min-h-[100svh] items-center gap-6 pb-16 pt-28 lg:grid-cols-12 lg:gap-0 lg:pb-20 lg:pt-24">
        {/* Copy */}
        <motion.div style={{ y: copyY, opacity: fadeOut }} className="relative z-10 lg:col-span-6">
          <motion.div {...rise(0.1)}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium text-silver-200">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-azure-500 to-azure-600 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white">
                <Sparkles className="size-3" aria-hidden="true" /> New
              </span>
              Internship &amp; Skill Development Platform
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.22)}
            className="mt-8 font-display text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-7xl lg:text-[4.6rem] xl:text-[5.4rem]"
          >
            Bridging Students{" "}
            <span className="relative inline-block">
              <span className="text-silver">with Industry.</span>
              <motion.span
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 1, ease }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-azure-400 via-white/80 to-transparent"
              />
            </span>
          </motion.h1>

          <motion.p {...rise(0.38)} className="mt-7 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg">
            NEXORA Skilltech connects engineering and diploma students with{" "}
            <span className="font-semibold text-white">genuine, industry-oriented internships</span> — guided
            before they begin, monitored until they finish.
          </motion.p>

          <motion.div {...rise(0.52)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={ctaLinks.register.href} variant="glow" size="lg" arrow>
              {ctaLinks.register.label}
            </Button>
            <Button href={ctaLinks.partner.href} variant="outline-light" size="lg">
              {ctaLinks.partner.label}
            </Button>
          </motion.div>

          <motion.ul {...rise(0.66)} className="mt-12 flex flex-wrap gap-2.5">
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.8rem] text-silver-200">
                <Icon className="size-3.5 text-azure-300" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* 3D globe */}
        <motion.div
          style={{ y: globeY, scale: globeScale }}
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
          className="relative -mx-5 h-[420px] sm:h-[520px] lg:absolute lg:-right-[6%] lg:top-[8%] lg:mx-0 lg:h-[min(860px,92vh)] lg:w-[58%]"
        >
          <HeroGlobe className="h-full w-full" />

          {/* Floating glass cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.4, ease }}
            className="pointer-events-none absolute right-[8%] top-[16%] hidden lg:block"
          >
            <div className="glass animate-float rounded-2xl px-4 py-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)]">
              <p className="flex items-center gap-2 text-xs font-semibold text-white">
                <BadgeCheck className="size-4 text-azure-300" aria-hidden="true" /> Internship matched
              </p>
              <p className="mt-1 text-[0.7rem] text-silver-400">Production Engineering · 8 weeks</p>
            </div>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.7, ease }}
            className="pointer-events-none absolute bottom-[18%] left-[10%] hidden lg:block"
          >
            <div className="glass animate-float rounded-2xl px-4 py-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] [animation-delay:-3.5s]">
              <div className="flex items-center justify-between gap-6 text-xs">
                <span className="font-semibold text-white">Progress</span>
                <span className="text-silver-400">Week 5 / 8</span>
              </div>
              <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-azure-500 to-azure-200"
                  initial={reduce ? false : { width: "0%" }}
                  animate={{ width: "62%" }}
                  transition={{ duration: 1.6, delay: 2.1, ease }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-silver-500 lg:flex"
        aria-hidden="true"
      >
        Scroll
        <ChevronDown className="size-4 animate-bounce text-azure-300" />
      </motion.div>
    </section>
  );
}

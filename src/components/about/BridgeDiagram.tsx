"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, Factory, GraduationCap } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const nodes = [
  { icon: GraduationCap, label: "Students", sub: "Engineering & diploma", x: "8%", y: "50%" },
  { icon: Building2, label: "Colleges", sub: "Educational institutions", x: "50%", y: "10%" },
  { icon: Factory, label: "Industry", sub: "Manufacturing & technology", x: "92%", y: "50%" },
];

/** Students, colleges and industry connected through NEXORA at the centre. */
export function BridgeDiagram() {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 1.4, delay, ease },
  });

  return (
    <div
      role="img"
      aria-label="NEXORA connects students, colleges and industry"
      className="relative mx-auto aspect-[16/10] w-full max-w-3xl"
    >
      <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <defs>
          {/* userSpaceOnUse: straight lines have a zero-height bounding box */}
          <linearGradient id="bridge-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="800" y2="0">
            <stop offset="0" stopColor="#aab4c3" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#aab4c3" />
          </linearGradient>
        </defs>
        {/* Students → NEXORA → Industry */}
        <motion.path d="M64 250 C 200 250, 260 250, 400 250" stroke="url(#bridge-line)" strokeWidth="1.5" {...draw(0.2)} />
        <motion.path d="M400 250 C 540 250, 600 250, 736 250" stroke="url(#bridge-line)" strokeWidth="1.5" {...draw(0.5)} />
        {/* Colleges → NEXORA */}
        <motion.path d="M400 150 L 400 250" stroke="url(#bridge-line)" strokeWidth="1.5" strokeDasharray="4 6" {...draw(0.8)} />
        {/* Outer arc */}
        <motion.path d="M64 250 C 120 40, 680 40, 736 250" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" {...draw(1)} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="400" cy="250" r={70 + i * 34} stroke="#ffffff" strokeOpacity={0.08 - i * 0.02} />
        ))}
      </svg>

      {/* Centre: NEXORA */}
      <motion.div
        initial={reduce ? false : { scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease }}
        className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-b from-white to-silver-200 shadow-[0_0_0_10px_rgb(255_255_255/0.05),0_30px_60px_-20px_rgb(0_0_0/0.8)] sm:size-36"
      >
        <div className="text-center">
          <p className="text-[0.7rem] font-extrabold tracking-[0.3em] text-navy-900 sm:text-sm">NEXORA</p>
          <p className="mt-1 text-[0.5rem] font-bold uppercase tracking-[0.3em] text-silver-600 sm:text-[0.6rem]">
            Skilltech
          </p>
        </div>
      </motion.div>

      {nodes.map(({ icon: Icon, label, sub, x, y }, i) => (
        <motion.div
          key={label}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 + i * 0.2, ease }}
          style={{ left: x, top: y }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex flex-col items-center text-center">
            <span className="grid size-14 place-items-center rounded-2xl border border-white/15 bg-navy-900 shadow-[0_0_0_6px_var(--color-navy-950)] sm:size-16">
              <Icon className="size-6 text-silver-200" strokeWidth={1.6} />
            </span>
            <span className="mt-3 font-display text-lg text-white sm:text-2xl">{label}</span>
            <span className="mt-0.5 hidden text-xs text-silver-400 sm:block">{sub}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

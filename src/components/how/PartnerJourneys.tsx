"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import clsx from "clsx";
import { Building2, Factory } from "lucide-react";
import { partnerJourneys } from "@/lib/content";
import { Button } from "@/components/ui/Button";

const tabs = [
  { key: "colleges", icon: Building2, cta: { label: "Contact us", href: "/contact" } },
  { key: "industry", icon: Factory, cta: { label: "Send an industry enquiry", href: "/partner-enquiry" } },
] as const;

export function PartnerJourneys() {
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("colleges");
  const baseId = useId();
  const journey = partnerJourneys[active];
  const cta = tabs.find((t) => t.key === active)!.cta;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Partner type"
        className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1.5"
      >
        {tabs.map(({ key, icon: Icon }) => {
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              id={`${baseId}-tab-${key}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => setActive(key)}
              className={clsx(
                "relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
                selected ? "text-navy-900" : "text-silver-300 hover:text-white",
              )}
            >
              {selected && (
                <motion.span
                  layoutId={`${baseId}-pill`}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-white to-silver-200"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <Icon className="relative size-4" aria-hidden="true" />
              <span className="relative">{partnerJourneys[key].title}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="mt-12"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-silver-300">{journey.summary}</p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {journey.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
                >
                  <span className="font-display text-4xl text-silver-500">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-400">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <Button href={cta.href} variant="silver" arrow>
                {cta.label}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

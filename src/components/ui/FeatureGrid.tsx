import clsx from "clsx";
import type { Feature } from "@/lib/audiences";
import { RevealGroup, RevealItem } from "./Reveal";
import { SpotlightCard, TiltCard } from "./effects";

/** Glass icon cards with a mouse-following spotlight and 3D tilt. */
export function FeatureGrid({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <RevealGroup className={clsx("grid gap-5 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map(({ icon: Icon, title, text }, i) => (
        <RevealItem key={title}>
          <TiltCard max={6}>
            <SpotlightCard className="h-full p-8">
              <div className="flex h-full flex-col [transform:translateZ(24px)]">
                <div className="flex items-start justify-between">
                  <span className="grid size-13 place-items-center rounded-2xl border border-azure-300/20 bg-gradient-to-br from-azure-500/30 to-azure-700/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_12px_30px_-12px_rgb(52_120_224/0.8)] transition-transform duration-500 ease-luxe group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-6 text-azure-200" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-medium text-silver-600">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold leading-tight text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-400">{text}</p>
              </div>
            </SpotlightCard>
          </TiltCard>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

import { Eyebrow } from "@/components/ui/SectionHeading";
import { ScrollRevealText } from "@/components/ui/effects";

export function VisionStatement() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss py-32 text-white sm:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Concentric orbit rings */}
        {[52, 38, 24].map((s) => (
          <div
            key={s}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]"
            style={{ width: `${s}rem`, height: `${s}rem` }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-azure-600/15 blur-[100px]" />
      </div>

      <div className="container-luxe text-center">
        <Eyebrow tone="light">Our Vision</Eyebrow>
        <ScrollRevealText
          className="mx-auto mt-10 max-w-5xl justify-center font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          text="To bridge the gap between academic education and real-world industry — so every student graduates ready for the work ahead."
          highlight={["academic", "education", "real-world", "industry"]}
        />
        <div className="mx-auto mt-12 flex max-w-xs items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-azure-400" />
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-silver-400">NEXORA Skilltech</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-azure-400" />
        </div>
      </div>
    </section>
  );
}

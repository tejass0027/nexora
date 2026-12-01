import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

export function VisionStatement() {
  return (
    <section className="relative overflow-hidden bg-silver-50 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-silver-200"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-silver-200"
      />
      <div className="container-luxe relative text-center">
        <Reveal>
          <Eyebrow className="justify-center">Our Vision</Eyebrow>
          <blockquote className="mx-auto mt-10 max-w-5xl font-display text-[2.1rem] leading-[1.15] tracking-tight text-navy-950 text-balance sm:text-5xl lg:text-6xl">
            “To bridge the gap between{" "}
            <span className="italic text-navy-gradient">academic education</span> and{" "}
            <span className="italic text-navy-gradient">real-world industry</span> —
            so every student graduates ready for the work ahead.”
          </blockquote>
          <div className="mx-auto mt-10 flex max-w-xs items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-silver-400" />
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-600">
              NEXORA Skilltech
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-silver-400" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

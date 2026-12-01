import { Check, X } from "lucide-react";
import { problemPoints, promisePoints } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="bg-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <div className="container-luxe relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="The Internship Gap"
            title={
              <>
                Too many students settle for a{" "}
                <span className="italic text-navy-gradient">certificate</span>, not an
                experience.
              </>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Engineering students struggle to find genuine internships. Many end up
              with fake providers or programmes that hand out certificates without
              any meaningful practical exposure. NEXORA exists to change that.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-silver-200 bg-silver-50 p-8 sm:p-10">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-silver-600">
              What students often face
            </p>
            <ul className="mt-8 space-y-5">
              {problemPoints.map((p) => (
                <li key={p} className="flex gap-4 text-[0.95rem] text-muted">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-silver-300 bg-white">
                    <X className="size-3.5 text-silver-500" aria-hidden="true" />
                  </span>
                  <span className="line-through decoration-silver-300 decoration-1">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.12}
            className="grain relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white shadow-[0_40px_80px_-40px_rgb(10_24_51/0.7)] sm:p-10"
          >
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-navy-500/30 blur-3xl" />
            <p className="relative text-[0.7rem] font-bold uppercase tracking-[0.28em] text-silver-300">
              The NEXORA standard
            </p>
            <ul className="relative mt-8 space-y-5">
              {promisePoints.map((p) => (
                <li key={p} className="flex gap-4 text-[0.95rem] text-silver-100">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-b from-white to-silver-300">
                    <Check className="size-3.5 text-navy-900" aria-hidden="true" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

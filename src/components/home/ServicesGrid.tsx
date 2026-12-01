import { services } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesGrid() {
  return (
    <section className="bg-silver-50 py-24 sm:py-32">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Everything a student needs to become{" "}
                <span className="italic text-navy-gradient">industry-ready.</span>
              </>
            }
          />
          <Button href="/services" variant="outline-dark" arrow className="shrink-0 self-start lg:self-auto">
            Explore services
          </Button>
        </div>

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-silver-200 bg-silver-200 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, summary }, i) => (
            <RevealItem
              key={title}
              className="group relative bg-white p-8 transition-colors duration-500 hover:bg-navy-950 sm:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl border border-silver-200 bg-silver-50 transition-all duration-500 group-hover:border-white/15 group-hover:bg-white/[0.06]">
                  <Icon
                    className="size-6 text-navy-800 transition-colors duration-500 group-hover:text-silver-200"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display text-lg text-silver-400 transition-colors duration-500 group-hover:text-silver-500">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-10 font-display text-[1.75rem] leading-tight text-navy-950 transition-colors duration-500 group-hover:text-white">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-silver-300">
                {summary}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-10 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-silver-300 via-white to-transparent transition-transform duration-700 ease-luxe group-hover:scale-x-100"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ctaLinks, type NavLink } from "@/lib/site";

export function CtaBand({
  title = (
    <>
      Ready to become <span className="text-silver">industry-ready?</span>
    </>
  ),
  intro = "Register today and let NEXORA connect you with a genuine internship that builds real skills — or partner with us to meet the next generation of engineers.",
  primary = ctaLinks.register,
  secondary = ctaLinks.partner,
}: {
  title?: React.ReactNode;
  intro?: string;
  primary?: NavLink;
  secondary?: NavLink | null;
}) {
  return (
    <section className="bg-abyss px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="mx-auto max-w-7xl">
        {/* Gradient border */}
        <div className="rounded-[2.25rem] bg-gradient-to-br from-azure-400/60 via-white/10 to-azure-600/40 p-px shadow-[0_50px_120px_-50px_rgb(52_120_224/0.8)]">
          <div className="grain relative isolate overflow-hidden rounded-[calc(2.25rem-1px)] bg-gradient-to-b from-navy-900 to-abyss px-6 py-20 text-center text-white sm:px-12 sm:py-28">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
              {/* Rising orb */}
              <div className="absolute -bottom-[60%] left-1/2 aspect-square w-[min(60rem,140%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(52_120_224/0.55),rgb(47_108_184/0.15)_60%,transparent)]" />
              <div className="absolute -bottom-[62%] left-1/2 aspect-square w-[min(56rem,130%)] -translate-x-1/2 rounded-full border border-azure-300/30" />
            </div>
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-6xl">
              {title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">{intro}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={primary.href} variant="glow" size="lg" arrow>
                {primary.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="outline-light" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

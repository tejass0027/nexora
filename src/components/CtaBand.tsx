import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ctaLinks, type NavLink } from "@/lib/site";

export function CtaBand({
  title = (
    <>
      Ready to become <span className="text-silver italic">industry-ready?</span>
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
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <Reveal className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 text-center text-white sm:px-12 sm:py-24">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
        <div aria-hidden="true" className="absolute -left-24 -top-24 size-96 rounded-full bg-navy-500/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-24 size-96 rounded-full bg-silver-400/10 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">
            {intro}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primary.href} variant="silver" size="lg" arrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="outline-light" size="lg">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

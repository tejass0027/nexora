import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { StepTimeline } from "@/components/how/StepTimeline";
import { PartnerJourneys } from "@/components/how/PartnerJourneys";
import { faqs, processSteps } from "@/lib/content";
import { ctaLinks, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Register, share your details, get matched with a genuine industry partner, complete a monitored internship. Here's how NEXORA Skilltech works.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumb="How It Works"
        eyebrow="How It Works"
        title={
          <>
            A clear path from registration to{" "}
            <span className="text-silver italic">readiness.</span>
          </>
        }
        intro="Six guided steps take every student from sign-up to a monitored, meaningful internship — with NEXORA alongside them the whole way."
      >
        <ol className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-silver-300">
          {processSteps.map((s, i) => (
            <li key={s.title} className="flex items-center gap-3">
              <span>{s.title}</span>
              {i < processSteps.length - 1 && (
                <span aria-hidden="true" className="text-silver-600">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </PageHero>

      {/* Student journey */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="The Student Journey"
                title={
                  <>
                    Six steps. <span className="italic text-navy-gradient">Fully guided.</span>
                  </>
                }
                intro="At every stage you know what to do — and what we're doing for you."
              />
              <Reveal delay={0.15} className="mt-10">
                <Button href={ctaLinks.register.href} arrow>
                  Start with step one
                </Button>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <StepTimeline />
          </div>
        </div>
      </section>

      {/* Colleges & industry */}
      <section className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_0%_0%,black,transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-40 size-[36rem] rounded-full bg-navy-600/25 blur-3xl" />
        <div className="container-luxe relative">
          <SectionHeading
            tone="light"
            eyebrow="For Our Partners"
            title={
              <>
                How colleges and industries{" "}
                <span className="text-silver italic">work with us.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-12">
            <PartnerJourneys />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="italic text-navy-gradient">answered.</span>
                </>
              }
              intro={
                <>
                  Can&apos;t find what you&apos;re looking for? Write to us at{" "}
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-semibold text-navy-800 underline decoration-silver-300 underline-offset-4 hover:decoration-navy-800"
                  >
                    {site.contact.email}
                  </a>
                  .
                </>
              }
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

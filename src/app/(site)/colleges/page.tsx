import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { StepsRow } from "@/components/ui/StepsRow";
import { branches, collegeBenefits, collegeExchange } from "@/lib/audiences";
import { partnerJourneys } from "@/lib/content";
import { ctaLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Colleges",
  description:
    "Partner with NEXORA Skilltech to give your engineering and diploma students structured, monitored internships with genuine industry partners.",
};

export default function CollegesPage() {
  return (
    <>
      <PageHero
        crumb="For Colleges"
        eyebrow="For Colleges & Institutions"
        title={
          <>
            A trusted industry pathway for <span className="text-silver italic">your students.</span>
          </>
        }
        intro="Collaborate with NEXORA to give your students genuine, structured and monitored internship opportunities — and strengthen your institution's connection with industry."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={ctaLinks.contact.href} variant="silver" size="lg" arrow>
            Collaborate with us
          </Button>
          <Button href="/how-it-works" variant="outline-light" size="lg">
            How it works
          </Button>
        </div>
      </PageHero>

      {/* Benefits */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why Institutions Partner With Us"
            title={
              <>
                Bridge the gap between <span className="italic text-navy-gradient">curriculum</span> and{" "}
                <span className="italic text-navy-gradient">career.</span>
              </>
            }
            intro="Classroom learning is the foundation. NEXORA helps your students build on it with real industrial experience."
          />
          <FeatureGrid items={collegeBenefits} className="mt-16" />
        </div>
      </section>

      {/* Collaboration exchange */}
      <section className="bg-silver-50 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            align="center"
            eyebrow="A Shared Responsibility"
            title={
              <>
                How a collaboration <span className="italic text-navy-gradient">works.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-silver-200 bg-white p-8 sm:p-12">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">Your institution</p>
              <h3 className="mt-4 font-display text-3xl text-navy-950">What we ask of you</h3>
              <ul className="mt-8 space-y-5">
                {collegeExchange.you.map((t) => (
                  <li key={t} className="flex gap-4 text-[0.95rem] leading-relaxed text-muted">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full border border-navy-900">
                      <Check className="size-3 text-navy-900" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="grain relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-12">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-navy-500/30 blur-3xl" />
              <p className="relative text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-400">NEXORA</p>
              <h3 className="relative mt-4 font-display text-3xl">What we take care of</h3>
              <ul className="relative mt-8 space-y-5">
                {collegeExchange.us.map((t) => (
                  <li key={t} className="flex gap-4 text-[0.95rem] leading-relaxed text-silver-200">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-b from-white to-silver-300">
                      <Check className="size-3 text-navy-900" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Getting Started"
            title={
              <>
                From first conversation to <span className="italic text-navy-gradient">first internship.</span>
              </>
            }
          />
          <div className="mt-16">
            <StepsRow steps={partnerJourneys.colleges.steps} />
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="border-t border-silver-200 bg-white py-20">
        <div className="container-luxe">
          <Reveal className="flex flex-col items-center gap-8 text-center">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-600">
              Departments we support
            </p>
            <ul className="flex flex-wrap justify-center gap-3">
              {[...branches, "Diploma Programmes"].map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-silver-200 bg-silver-50 px-5 py-2.5 font-display text-xl text-navy-900"
                >
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let&apos;s build your students&apos; <span className="text-silver italic">industry pathway.</span>
          </>
        }
        intro="Tell us about your institution and we'll set up a conversation about how NEXORA can support your students."
        primary={{ label: "Contact us", href: ctaLinks.contact.href }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}

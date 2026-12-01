import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { StepsRow } from "@/components/ui/StepsRow";
import { industryBenefits, sectors } from "@/lib/audiences";
import { partnerJourneys } from "@/lib/content";
import { ctaLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industry Partners",
  description:
    "Partner with NEXORA Skilltech to host pre-mentored engineering and diploma interns matched to your requirements, with progress monitoring throughout.",
};

export default function IndustryPartnersPage() {
  return (
    <>
      <PageHero
        crumb="Industry Partners"
        eyebrow="For Industry"
        title={
          <>
            Meet prepared, <span className="text-silver italic">motivated interns.</span>
          </>
        }
        intro="Manufacturing industries and technology companies partner with NEXORA to host interns who arrive oriented, matched to the role and supported throughout."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={ctaLinks.partner.href} variant="silver" size="lg" arrow>
            Send an industry enquiry
          </Button>
          <Button href={ctaLinks.contact.href} variant="outline-light" size="lg">
            Talk to our team
          </Button>
        </div>
      </PageHero>

      {/* Benefits */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why Partner With NEXORA"
            title={
              <>
                Interns who are <span className="italic text-navy-gradient">ready to contribute.</span>
              </>
            }
            intro="We do the groundwork — guiding, matching and monitoring — so your team can focus on giving students meaningful work."
          />
          <FeatureGrid items={industryBenefits} className="mt-16" />
        </div>
      </section>

      {/* Sectors */}
      <section className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="container-luxe relative">
          <SectionHeading
            tone="light"
            eyebrow="Industries We Work With"
            title={
              <>
                From the shop floor to the <span className="text-silver italic">server room.</span>
              </>
            }
          />
          <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-2">
            {sectors.map(({ icon: Icon, title, areas }) => (
              <RevealItem
                key={title}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-12"
              >
                <Icon aria-hidden="true" strokeWidth={0.6} className="absolute -bottom-8 -right-8 size-48 text-white/[0.05]" />
                <span className="relative grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.06]">
                  <Icon className="size-6 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="relative mt-8 font-display text-4xl">{title}</h3>
                <ul className="relative mt-8 flex flex-wrap gap-2">
                  {areas.map((a) => (
                    <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-silver-200">
                      {a}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Partnership Process"
            title={
              <>
                Simple to start. <span className="italic text-navy-gradient">Supported throughout.</span>
              </>
            }
          />
          <div className="mt-16">
            <StepsRow steps={partnerJourneys.industry.steps} />
          </div>
        </div>
      </section>

      {/* Founding partners */}
      <section className="bg-silver-50 py-24 sm:py-28">
        <div className="container-luxe">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-silver-200 bg-white p-8 sm:p-14 lg:p-20">
            <div aria-hidden="true" className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,black,transparent)]" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-navy-700">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Founding Partners
                </span>
                <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-navy-950 sm:text-5xl">
                  Be among the first to <span className="italic text-navy-gradient">shape NEXORA.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  We&apos;re building our network of industry partners now. Early partners help define how
                  NEXORA prepares students — and get first access to motivated interns.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Button href={ctaLinks.partner.href} size="lg" arrow>
                  Become a partner
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let&apos;s shape the next generation of <span className="text-silver italic">engineers.</span>
          </>
        }
        intro="Share your requirements and our team will get back to you to discuss a collaboration."
        primary={{ label: "Send an industry enquiry", href: ctaLinks.partner.href }}
        secondary={{ label: "Contact us", href: ctaLinks.contact.href }}
      />
    </>
  );
}

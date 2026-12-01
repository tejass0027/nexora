import type { Metadata } from "next";
import { AlertTriangle, Check, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { StepsRow } from "@/components/ui/StepsRow";
import { eligibility, redFlags, studentBenefits, studentTakeaways } from "@/lib/audiences";
import { ctaLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Students",
  description:
    "Engineering and diploma students: find genuine, industry-oriented internships with mentorship before you start and progress monitoring throughout.",
};

const studentSteps = [
  { title: "Register", text: "Fill in the student registration form with your details." },
  { title: "Get guided", text: "We understand your goals and prepare you for the role." },
  { title: "Get matched", text: "We connect you with a suitable industry partner." },
  { title: "Learn & grow", text: "Complete a monitored internship with real work." },
];

export default function StudentsPage() {
  return (
    <>
      <PageHero
        crumb="For Students"
        eyebrow="For Students"
        title={
          <>
            Your first step into <span className="text-silver italic">real industry.</span>
          </>
        }
        intro="Skip the fake providers and certificate-only programmes. NEXORA connects you with genuine internships, prepares you before you start and stays with you until you finish."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={ctaLinks.register.href} variant="silver" size="lg" arrow>
            {ctaLinks.register.label}
          </Button>
          <Button href="/internships" variant="outline-light" size="lg">
            Explore internship areas
          </Button>
        </div>
      </PageHero>

      {/* Benefits */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why Students Choose NEXORA"
            title={
              <>
                An internship that&apos;s <span className="italic text-navy-gradient">worth your time.</span>
              </>
            }
            intro="Everything is designed around one goal: helping you gain practical knowledge, industrial exposure and become industry-ready."
          />
          <FeatureGrid items={studentBenefits} className="mt-16" />
        </div>
      </section>

      {/* Who can apply */}
      <section className="bg-silver-50 py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who Can Apply"
              title={
                <>
                  Built for <span className="italic text-navy-gradient">engineering</span> and{" "}
                  <span className="italic text-navy-gradient">diploma</span> students.
                </>
              }
              intro="If you're studying engineering or a diploma programme and want real-world experience, NEXORA is for you."
            />
          </div>
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {eligibility.map(({ icon: Icon, title, text }, i) => (
              <RevealItem
                key={title}
                className={
                  i === 0
                    ? "grain relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-10"
                    : "rounded-3xl border border-silver-200 bg-white p-8 sm:p-10"
                }
              >
                <Icon
                  className={i === 0 ? "size-8 text-silver-200" : "size-8 text-navy-800"}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h3 className={i === 0 ? "mt-10 font-display text-3xl text-white" : "mt-10 font-display text-3xl text-navy-950"}>
                  {title}
                </h3>
                <p className={i === 0 ? "mt-3 text-sm leading-relaxed text-silver-300" : "mt-3 text-sm leading-relaxed text-muted"}>
                  {text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Spot a fake internship */}
      <section className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_100%_50%,black,transparent)]" />
        <div className="container-luxe relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="light"
              eyebrow="Stay Safe"
              title={
                <>
                  How to spot a <span className="text-silver italic">fake internship.</span>
                </>
              }
              intro="Many students lose time and money to providers that offer nothing but a certificate. Watch for these warning signs."
            />
            <Reveal delay={0.15} className="mt-10 flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.05] p-6">
              <ShieldCheck className="mt-0.5 size-6 shrink-0 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
              <p className="text-sm leading-relaxed text-silver-200">
                At NEXORA, every opportunity comes from a genuine industry partner, involves real work and
                is monitored from start to finish.
              </p>
            </Reveal>
          </div>
          <RevealGroup className="space-y-3 lg:col-span-6 lg:col-start-7">
            {redFlags.map((f, i) => (
              <RevealItem
                key={f.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06]">
                  <AlertTriangle className="size-4 text-silver-300" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-silver-500">
                    Red flag {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-white">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-silver-400">{f.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Your Journey"
              title={
                <>
                  Four steps to your <span className="italic text-navy-gradient">internship.</span>
                </>
              }
            />
            <Button href="/how-it-works" variant="outline-dark" arrow className="shrink-0 self-start lg:self-auto">
              See the full process
            </Button>
          </div>
          <div className="mt-16">
            <StepsRow steps={studentSteps} />
          </div>
        </div>
      </section>

      {/* Takeaways */}
      <section className="bg-silver-50 py-24 sm:py-28">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="What You Walk Away With"
              title={
                <>
                  More than a certificate — <span className="italic text-navy-gradient">real readiness.</span>
                </>
              }
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <ul className="divide-y divide-silver-200 rounded-3xl border border-silver-200 bg-white px-8">
              {studentTakeaways.map((t) => (
                <li key={t} className="flex items-center gap-4 py-5 text-base text-navy-900">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy-900">
                    <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Start your <span className="text-silver italic">internship journey.</span>
          </>
        }
        intro="Register in a few minutes. Our team will review your details and identify opportunities that genuinely fit you."
        secondary={{ label: "Explore internship areas", href: "/internships" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services, type Audience } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Genuine internships, industry-oriented learning, pre-internship mentorship, progress monitoring and completion certificates — NEXORA Skilltech's services.",
};

const audienceLabels: Record<Audience, string> = {
  students: "Students",
  colleges: "Colleges",
  industry: "Industry",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        scene="crystals"
        crumb="Our Services"
        eyebrow="Our Services"
        title={
          <>
            Industry readiness, <span className="text-silver">end to end.</span>
          </>
        }
        intro="From finding a genuine opportunity to completing it with confidence — six services that work together to make students industry-ready."
      >
        <ul className="mt-12 flex flex-wrap gap-2">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-silver-200 transition-colors hover:border-white/40 hover:text-white"
              >
                <span className="text-silver-500">0{i + 1}</span>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Detailed services */}
      <section className="bg-abyss py-12 sm:py-20">
        <div className="container-luxe divide-y divide-white/10">
          {services.map((s, i) => {
            const Icon = s.icon;
            const flip = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-28 gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal className={clsx("lg:col-span-7", flip && "lg:order-2")}>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-2xl text-silver-400">0{i + 1}</span>
                    <span className="h-px w-12 bg-white/20" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl">
                    {s.title}
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver-400 sm:text-lg">
                    {s.detail}
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-1">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.95rem] text-white">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-azure-500">
                          <Check className="size-3 text-white" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.1} className={clsx("lg:col-span-5", flip && "lg:order-1")}>
                  <div className="grain relative h-full min-h-72 overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-10">
                    <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_80%_80%_at_100%_0%,black,transparent)]" />
                    <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-navy-500/30 blur-3xl" />
                    <Icon
                      aria-hidden="true"
                      strokeWidth={0.6}
                      className="absolute -bottom-10 -right-6 size-56 text-white/[0.05]"
                    />
                    <div className="relative flex h-full flex-col">
                      <span className="grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.06]">
                        <Icon className="size-6 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <p className="mt-auto pt-12 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-400">
                        The outcome
                      </p>
                      <p className="mt-3 font-display text-2xl font-semibold leading-snug">{s.outcome}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.benefits.map((b) => (
                          <li
                            key={b}
                            className="rounded-full border border-white/15 px-3 py-1 text-[0.7rem] font-semibold text-silver-300"
                          >
                            {audienceLabels[b]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Who benefits matrix */}
      <section className="bg-navy-950 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="At a Glance"
            title={
              <>
                Who each service <span className="text-silver">serves.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-14 overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.035]">
            <table className="w-full min-w-[36rem] text-left">
              <caption className="sr-only">Which audiences benefit from each NEXORA service</caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className="px-6 py-5 text-[0.7rem] font-bold uppercase tracking-[0.24em] text-silver-400 sm:px-8">
                    Service
                  </th>
                  {(Object.keys(audienceLabels) as Audience[]).map((a) => (
                    <th
                      key={a}
                      scope="col"
                      className="px-4 py-5 text-center text-[0.7rem] font-bold uppercase tracking-[0.24em] text-silver-400"
                    >
                      {audienceLabels[a]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug} className="border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.03]">
                    <th scope="row" className="px-6 py-5 font-display text-xl font-normal text-white sm:px-8">
                      {s.title}
                    </th>
                    {(Object.keys(audienceLabels) as Audience[]).map((a) => (
                      <td key={a} className="px-4 py-5 text-center">
                        {s.benefits.includes(a) ? (
                          <span className="mx-auto grid size-7 place-items-center rounded-full bg-azure-500">
                            <Check className="size-3.5 text-white" strokeWidth={3} aria-label="Yes" />
                          </span>
                        ) : (
                          <Minus className="mx-auto size-4 text-silver-300" aria-label="No" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

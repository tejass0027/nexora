import Link from "next/link";
import { ArrowUpRight, Building2, Factory, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SpotlightCard, TiltCard } from "@/components/ui/effects";

const panels = [
  {
    icon: GraduationCap,
    label: "For Students",
    href: "/students",
    title: "Gain experience that actually counts.",
    points: ["Genuine internship roles", "Mentorship before you start", "Feedback on your progress"],
    cta: "Register as a student",
  },
  {
    icon: Building2,
    label: "For Colleges",
    href: "/colleges",
    title: "Give your students a trusted industry pathway.",
    points: ["Structured internship programmes", "Visibility into student progress", "Stronger industry relationships"],
    cta: "Collaborate with us",
  },
  {
    icon: Factory,
    label: "For Industry",
    href: "/industry-partners",
    title: "Meet prepared, motivated interns.",
    points: ["Pre-mentored candidates", "Matched to your requirements", "Progress tracked for you"],
    cta: "Become a partner",
  },
];

export function AudienceSplit() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss py-28 text-white sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-0 size-[36rem] rounded-full bg-azure-600/20 blur-[130px]" />
      </div>
      <div className="container-luxe">
        <SectionHeading
          tone="light"
          eyebrow="Who We Serve"
          title={
            <>
              One platform. <span className="text-silver">Three partners</span> in every success.
            </>
          }
          intro="NEXORA brings students, educational institutions and industries together — so learning in the classroom leads to real work on the ground."
        />

        <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-3">
          {panels.map(({ icon: Icon, label, href, title, points, cta }) => (
            <RevealItem key={href}>
              <TiltCard>
                <Link href={href} className="block h-full">
                  <SpotlightCard className="h-full p-8 sm:p-9">
                    <div className="flex h-full flex-col [transform:translateZ(30px)]">
                      <div className="flex items-center justify-between">
                        <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-azure-400 to-azure-700 shadow-[0_14px_40px_-10px_rgb(52_120_224/0.9),inset_0_1px_0_rgb(255_255_255/0.3)]">
                          <Icon className="size-6 text-white" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="grid size-10 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-azure-300 group-hover:bg-azure-500">
                          <ArrowUpRight className="size-4 text-white" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-10 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-azure-300">
                        {label}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white">{title}</h3>
                      <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                        {points.map((p) => (
                          <li key={p} className="flex items-center gap-3 text-sm text-silver-300">
                            <span className="size-1.5 rounded-full bg-azure-400 shadow-[0_0_8px_rgb(91_155_240/0.9)]" aria-hidden="true" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto pt-10 text-sm font-semibold text-white">
                        {cta}
                        <span className="ml-2 inline-block text-azure-300 transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

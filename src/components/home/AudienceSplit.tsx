import Link from "next/link";
import { ArrowUpRight, Building2, Factory, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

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
    <section className="bg-white py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Who We Serve"
          title={
            <>
              One platform.{" "}
              <span className="italic text-navy-gradient">Three partners</span> in
              every success.
            </>
          }
          intro="NEXORA brings students, educational institutions and industries together — so learning in the classroom leads to real work on the ground."
        />

        <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-3">
          {panels.map(({ icon: Icon, label, href, title, points, cta }) => (
            <RevealItem key={href}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-silver-200 bg-white p-8 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:border-navy-900/20 hover:shadow-[0_40px_80px_-40px_rgb(10_24_51/0.45)] sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-navy-900 via-navy-500 to-silver-300 transition-transform duration-700 ease-luxe group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2.5 text-[0.7rem] font-bold uppercase tracking-[0.26em] text-navy-500">
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-silver-200 transition-all duration-500 group-hover:border-navy-900 group-hover:bg-navy-900">
                    <ArrowUpRight className="size-4 text-navy-900 transition-colors duration-500 group-hover:text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-3xl leading-tight text-navy-950">{title}</h3>
                <ul className="mt-8 space-y-3 border-t border-silver-200 pt-6">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-muted">
                      <span className="size-1.5 rotate-45 bg-navy-500" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-10 text-sm font-bold text-navy-900">
                  {cta}
                  <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

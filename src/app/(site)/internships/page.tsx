import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { InternshipExplorer } from "@/components/internships/InternshipExplorer";
import { branches, internshipAreas } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Internship Opportunities",
  description:
    "Explore internship areas across manufacturing and technology — production, quality, design, electrical, embedded systems, software and more.",
};

export default function InternshipsPage() {
  const sectors = new Set(internshipAreas.map((a) => a.sector)).size;
  return (
    <>
      <PageHero
        scene="constellation"
        crumb="Internship Opportunities"
        eyebrow="Internship Opportunities"
        title={
          <>
            Genuine roles. <span className="text-silver">Real exposure.</span>
          </>
        }
        intro="Explore the internship areas we match students for across manufacturing and technology. Filter by sector and branch to find what fits you."
      >
        <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
          <div>
            <dt className="text-xs uppercase tracking-[0.24em] text-silver-500">Internship areas</dt>
            <dd className="mt-1 font-display text-4xl text-white">{internshipAreas.length}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.24em] text-silver-500">Sectors</dt>
            <dd className="mt-1 font-display text-4xl text-white">{sectors}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.24em] text-silver-500">Branches covered</dt>
            <dd className="mt-1 font-display text-4xl text-white">{branches.length}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="bg-navy-950 py-16 sm:py-24">
        <div className="container-luxe">
          <Reveal className="mb-10 flex items-start gap-4 rounded-2xl border border-azure-400/20 bg-azure-500/10 p-5 sm:p-6">
            <Info className="mt-0.5 size-5 shrink-0 text-azure-200" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-silver-200">
              These are the areas we place students in. Specific openings depend on our industry
              partners&apos; requirements at the time — register your interest and our team will
              reach out when a suitable opportunity is available.
            </p>
          </Reveal>
          <InternshipExplorer />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Don&apos;t see your exact role? <span className="text-silver">Register anyway.</span>
          </>
        }
        intro="Tell us about your branch, skills and interests. We'll keep your profile in mind as new opportunities and partners come in."
        secondary={{ label: "Hiring interns? Partner with us", href: "/partner-enquiry" }}
      />
    </>
  );
}

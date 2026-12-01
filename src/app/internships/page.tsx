import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Internship Opportunities" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Internship Opportunities"
        eyebrow="Internship Opportunities"
        title="Genuine roles. Real industry exposure."
        intro="Explore internship opportunities across manufacturing and technology with verified industry partners."
      />
      <CtaBand />
    </>
  );
}

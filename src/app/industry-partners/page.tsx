import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Industry Partners" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Industry Partners"
        eyebrow="Industry Partners"
        title="Meet prepared, motivated interns."
        intro="Collaborate with NEXORA to access pre-mentored engineering and diploma students matched to your needs."
      />
      <CtaBand />
    </>
  );
}

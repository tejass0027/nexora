import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Industry Enquiry" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Industry Enquiry"
        eyebrow="Industry Collaboration"
        title="Partner with NEXORA."
        intro="Tell us about your organisation and the interns you're looking for — we'll take it from there."
      />
      <CtaBand />
    </>
  );
}

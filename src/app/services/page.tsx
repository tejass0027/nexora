import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Our Services" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Our Services"
        eyebrow="Our Services"
        title="Industry readiness, end to end."
        intro="Genuine internships, practical learning, mentorship and progress monitoring — all in one place."
      />
      <CtaBand />
    </>
  );
}

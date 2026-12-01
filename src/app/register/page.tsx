import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Student Registration" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Student Registration"
        eyebrow="Student Registration"
        title="Begin your internship journey."
        intro="Share your details and our team will identify opportunities that genuinely fit you."
      />
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "How It Works" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="How It Works"
        eyebrow="How It Works"
        title="A clear path from registration to readiness."
        intro="Six guided steps take every student from sign-up to a monitored, meaningful internship."
      />
      <CtaBand />
    </>
  );
}

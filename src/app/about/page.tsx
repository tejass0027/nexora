import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "About Us" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About NEXORA"
        title="Built to bridge education and industry."
        intro="NEXORA Skilltech is an internship and skill development platform connecting students and educational institutions with industries."
      />
      <CtaBand />
    </>
  );
}

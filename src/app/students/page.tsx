import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "For Students" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="For Students"
        eyebrow="For Students"
        title="Your first step into real industry."
        intro="Find genuine internships, get mentored before you begin and graduate with experience that counts."
      />
      <CtaBand />
    </>
  );
}

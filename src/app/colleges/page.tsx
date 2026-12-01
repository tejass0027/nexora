import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "For Colleges" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="For Colleges"
        eyebrow="For Colleges"
        title="A trusted industry pathway for your students."
        intro="Partner with NEXORA to give your students structured, monitored internship opportunities."
      />
      <CtaBand />
    </>
  );
}

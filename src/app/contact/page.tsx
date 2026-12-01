import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Contact Us" };

// Placeholder: full page content arrives in a later build phase.
export default function Page() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Let's start a conversation."
        intro="Questions about internships, college collaborations or industry partnerships — we're here to help."
      />
      <CtaBand />
    </>
  );
}

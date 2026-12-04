import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FormPageLayout } from "@/components/forms/FormPageLayout";
import { IndustryEnquiryForm } from "@/components/forms/IndustryEnquiryForm";

export const metadata: Metadata = {
  title: "Industry Collaboration Enquiry",
  description:
    "Partner with NEXORA Skilltech to host pre-mentored engineering and diploma interns. Tell us about your organisation and internship requirements.",
};

export default function PartnerEnquiryPage() {
  return (
    <>
      <PageHero
        scene="gears"
        crumb="Industry Enquiry"
        eyebrow="Industry Collaboration"
        title={
          <>
            Partner with <span className="text-silver">NEXORA.</span>
          </>
        }
        intro="Tell us about your organisation and the interns you're looking for — we'll take it from there."
      />
      <FormPageLayout
        asideTitle="How it works"
        steps={[
          { title: "Share your requirements", text: "Roles, branches, duration and work mode." },
          { title: "We shortlist candidates", text: "Pre-mentored students matched to your needs." },
          { title: "We stay involved", text: "Progress monitoring and feedback throughout." },
        ]}
        note={
          <>
            <strong className="font-semibold">Not ready for a full enquiry?</strong> A short message through
            our contact page works too — we&apos;re happy to start with a conversation.
          </>
        }
      >
        <IndustryEnquiryForm />
      </FormPageLayout>
    </>
  );
}

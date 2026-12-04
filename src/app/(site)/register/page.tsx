import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FormPageLayout } from "@/components/forms/FormPageLayout";
import { StudentRegistrationForm } from "@/components/forms/StudentRegistrationForm";

export const metadata: Metadata = {
  title: "Student Registration",
  description:
    "Register with NEXORA Skilltech. Share your details and our team will identify genuine, industry-oriented internship opportunities that fit you.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        scene="wave"
        crumb="Student Registration"
        eyebrow="Student Registration"
        title={
          <>
            Begin your <span className="text-silver">internship journey.</span>
          </>
        }
        intro="Share your details and our team will identify opportunities that genuinely fit you. It takes about three minutes."
      />
      <FormPageLayout
        asideTitle="What happens next"
        steps={[
          { title: "We review your details", text: "Our team reads every registration personally." },
          { title: "We find a fit", text: "We look for a suitable opportunity with our industry partners." },
          { title: "We guide you", text: "You get mentorship before your internship begins." },
        ]}
        note={
          <>
            <strong className="font-semibold">NEXORA will never ask you to pay for a certificate.</strong>{" "}
            Every opportunity we share involves real work with a genuine organisation.
          </>
        }
      >
        <StudentRegistrationForm />
      </FormPageLayout>
    </>
  );
}

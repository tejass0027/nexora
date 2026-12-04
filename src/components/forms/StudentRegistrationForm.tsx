"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { submitStudentRegistration } from "@/app/actions/forms";
import { studentRegistrationSchema } from "@/lib/forms/schemas";
import {
  areaOptions,
  areaSlugs,
  branchOptions,
  courseOptions,
  durationOptions,
  modeOptions,
  yearOptions,
} from "@/lib/forms/options";
import { ChoiceChips, ConsentField, FormSection, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./FormShell";

/**
 * Reads ?area=<slug> (from the Internships page) and pre-selects that area —
 * without remounting the form, so nothing the visitor has typed is lost.
 */
function AreaPrefill() {
  const area = useSearchParams().get("area") ?? "";
  useEffect(() => {
    const select = document.getElementById("areaOfInterest") as HTMLSelectElement | null;
    if (select && !select.value && areaSlugs.includes(area)) select.value = area;
  }, [area]);
  return null;
}

export function StudentRegistrationForm() {
  return (
    <FormShell
      action={submitStudentRegistration}
      schema={studentRegistrationSchema}
      submitLabel="Submit registration"
      success={{
        title: (name) => (name ? `Thank you, ${name}.` : "Thank you."),
        body: "Your registration has been received. Our team will review your details and reach out when we identify a suitable opportunity.",
        next: [
          { label: "Back to home", href: "/" },
          { label: "Explore internship areas", href: "/internships" },
        ],
      }}
    >
      {({ err, val }) => (
        <>
          <Suspense fallback={null}>
            <AreaPrefill />
          </Suspense>
          <FormSection index="01" title="Personal details" description="So we know who you are and how to reach you.">
            <TextField name="fullName" label="Full name" autoComplete="name" placeholder="e.g. Aarav Kumar" defaultValue={val("fullName")} error={err("fullName")} wide />
            <TextField name="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={val("email")} error={err("email")} />
            <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" defaultValue={val("phone")} error={err("phone")} />
            <TextField name="city" label="City" autoComplete="address-level2" placeholder="e.g. Bengaluru" defaultValue={val("city")} error={err("city")} wide />
          </FormSection>

          <FormSection index="02" title="Academic details" description="Helps us match you with the right kind of role.">
            <TextField name="college" label="College / institution" autoComplete="organization" placeholder="Name of your college" defaultValue={val("college")} error={err("college")} wide />
            <SelectField name="course" label="Course" options={courseOptions} defaultValue={val("course")} error={err("course")} />
            <SelectField name="branch" label="Branch" options={branchOptions} defaultValue={val("branch")} error={err("branch")} />
            <SelectField name="yearOfStudy" label="Year of study" options={yearOptions} defaultValue={val("yearOfStudy")} error={err("yearOfStudy")} wide />
          </FormSection>

          <FormSection index="03" title="Internship preferences" description="Tell us what you're looking for.">
            <SelectField
              name="areaOfInterest"
              label="Area of interest"
              options={areaOptions}
              placeholder="Open to suggestions"
              defaultValue={val("areaOfInterest")}
              error={err("areaOfInterest")}
              optional
              wide
            />
            <ChoiceChips name="preferredMode" label="Preferred mode" options={modeOptions} defaultValue={val("preferredMode")} error={err("preferredMode")} />
            <ChoiceChips name="preferredDuration" label="Preferred duration" options={durationOptions} defaultValue={val("preferredDuration")} error={err("preferredDuration")} />
            <TextAreaField
              name="skills"
              label="Skills & tools"
              rows={3}
              placeholder="e.g. AutoCAD, Python, PLC basics, MS Excel"
              defaultValue={val("skills")}
              error={err("skills")}
              optional
            />
            <TextAreaField
              name="goals"
              label="What do you hope to gain?"
              placeholder="A few lines about your goals for the internship"
              defaultValue={val("goals")}
              error={err("goals")}
              optional
            />
          </FormSection>

          <FormSection index="04" title="Confirmation">
            <ConsentField error={err("consent")} defaultChecked={val("consent") === "on"}>
              I confirm these details are accurate and agree to be contacted by NEXORA Skilltech about
              internship opportunities. Read{" "}
              <Link href="/how-it-works" className="font-semibold text-silver-200 underline underline-offset-2">
                how it works
              </Link>
              .
            </ConsentField>
          </FormSection>
        </>
      )}
    </FormShell>
  );
}

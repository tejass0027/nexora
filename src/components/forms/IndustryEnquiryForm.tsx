"use client";

import { submitIndustryEnquiry } from "@/app/actions/forms";
import { industryEnquirySchema } from "@/lib/forms/schemas";
import {
  companySizeOptions,
  durationOptions,
  enquiryBranchOptions,
  industryTypeOptions,
  internCountOptions,
  modeOptions,
} from "@/lib/forms/options";
import { ChoiceChips, ConsentField, FormSection, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./FormShell";

export function IndustryEnquiryForm() {
  return (
    <FormShell
      action={submitIndustryEnquiry}
      schema={industryEnquirySchema}
      submitLabel="Send enquiry"
      success={{
        title: (name) => (name ? `Thank you, ${name}.` : "Thank you."),
        body: "Your collaboration enquiry has been received. Our team will review your requirements and get in touch to discuss next steps.",
        next: [
          { label: "Back to home", href: "/" },
          { label: "How partnerships work", href: "/industry-partners" },
        ],
      }}
    >
      {({ err, val, vals }) => (
        <>
          <FormSection index="01" title="Organisation" description="Tell us about your company.">
            <TextField name="organisation" label="Organisation name" autoComplete="organization" placeholder="Company name" defaultValue={val("organisation")} error={err("organisation")} wide />
            <SelectField name="industryType" label="Industry type" options={industryTypeOptions} defaultValue={val("industryType")} error={err("industryType")} />
            <SelectField name="companySize" label="Company size" options={companySizeOptions} placeholder="Number of employees" defaultValue={val("companySize")} error={err("companySize")} />
            <TextField name="location" label="Location" autoComplete="address-level2" placeholder="City / industrial area" defaultValue={val("location")} error={err("location")} wide />
          </FormSection>

          <FormSection index="02" title="Contact person" description="Who should we speak with?">
            <TextField name="contactName" label="Full name" autoComplete="name" defaultValue={val("contactName")} error={err("contactName")} />
            <TextField name="designation" label="Designation" autoComplete="organization-title" placeholder="e.g. HR Manager" defaultValue={val("designation")} error={err("designation")} />
            <TextField name="email" label="Work email" type="email" autoComplete="email" placeholder="name@company.com" defaultValue={val("email")} error={err("email")} />
            <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" defaultValue={val("phone")} error={err("phone")} />
          </FormSection>

          <FormSection index="03" title="Internship requirements" description="What kind of interns are you looking for?">
            <SelectField name="internCount" label="Number of interns" options={internCountOptions} defaultValue={val("internCount")} error={err("internCount")} />
            <SelectField name="duration" label="Internship duration" options={durationOptions} defaultValue={val("duration")} error={err("duration")} />
            <ChoiceChips
              name="branches"
              type="checkbox"
              label="Preferred branches"
              hint="Select all that apply."
              options={enquiryBranchOptions}
              defaultValue={vals("branches")}
              error={err("branches")}
            />
            <ChoiceChips name="mode" label="Work mode" options={modeOptions} defaultValue={val("mode")} error={err("mode")} />
            <TextAreaField
              name="roles"
              label="Roles / domains"
              placeholder="e.g. Quality inspection on our assembly line, CAD drafting support, embedded firmware testing"
              defaultValue={val("roles")}
              error={err("roles")}
            />
            <TextAreaField
              name="message"
              label="Anything else we should know?"
              rows={3}
              placeholder="Timelines, stipend details, eligibility criteria…"
              defaultValue={val("message")}
              error={err("message")}
              optional
            />
          </FormSection>

          <FormSection index="04" title="Confirmation">
            <ConsentField error={err("consent")} defaultChecked={val("consent") === "on"}>
              I confirm I&apos;m authorised to make this enquiry on behalf of my organisation and agree to
              be contacted by NEXORA Skilltech about a collaboration.
            </ConsentField>
          </FormSection>
        </>
      )}
    </FormShell>
  );
}

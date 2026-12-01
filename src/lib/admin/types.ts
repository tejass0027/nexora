import type { SubmissionStatus } from "@/db/schema";

/** Admin sections — shared by server and client code (no database imports). */
export const submissionTypes = ["students", "industry", "messages"] as const;
export type SubmissionType = (typeof submissionTypes)[number];

export const isSubmissionType = (v: string): v is SubmissionType =>
  (submissionTypes as readonly string[]).includes(v);

export type FieldFormat = "text" | "multiline" | "email" | "phone" | "list" | "area" | "datetime";
export type FieldDef = { key: string; label: string; format?: FieldFormat };

export type TypeMeta = {
  label: string;
  singular: string;
  description: string;
  /** Row key used as the headline in lists and on the detail page. */
  titleKey: string;
  /** Row key shown under the headline in lists. */
  subtitleKey: string;
  /** Extra columns shown in the list table. */
  listColumns: FieldDef[];
  /** Every field, in the order shown on the detail page and in CSV exports. */
  fields: FieldDef[];
};

export const typeMeta: Record<SubmissionType, TypeMeta> = {
  students: {
    label: "Student registrations",
    singular: "Student registration",
    description: "Students who registered for internships.",
    titleKey: "fullName",
    subtitleKey: "college",
    listColumns: [
      { key: "branch", label: "Branch" },
      { key: "yearOfStudy", label: "Year" },
      { key: "areaOfInterest", label: "Interest", format: "area" },
    ],
    fields: [
      { key: "fullName", label: "Full name" },
      { key: "email", label: "Email", format: "email" },
      { key: "phone", label: "Mobile", format: "phone" },
      { key: "city", label: "City" },
      { key: "college", label: "College / institution" },
      { key: "course", label: "Course" },
      { key: "branch", label: "Branch" },
      { key: "yearOfStudy", label: "Year of study" },
      { key: "areaOfInterest", label: "Area of interest", format: "area" },
      { key: "preferredMode", label: "Preferred mode" },
      { key: "preferredDuration", label: "Preferred duration" },
      { key: "skills", label: "Skills & tools", format: "multiline" },
      { key: "goals", label: "Goals", format: "multiline" },
      { key: "consentAt", label: "Consent given", format: "datetime" },
    ],
  },
  industry: {
    label: "Industry enquiries",
    singular: "Industry enquiry",
    description: "Companies interested in hosting interns.",
    titleKey: "organisation",
    subtitleKey: "contactName",
    listColumns: [
      { key: "industryType", label: "Industry" },
      { key: "internCount", label: "Interns" },
      { key: "location", label: "Location" },
    ],
    fields: [
      { key: "organisation", label: "Organisation" },
      { key: "industryType", label: "Industry type" },
      { key: "companySize", label: "Company size" },
      { key: "location", label: "Location" },
      { key: "contactName", label: "Contact person" },
      { key: "designation", label: "Designation" },
      { key: "email", label: "Email", format: "email" },
      { key: "phone", label: "Mobile", format: "phone" },
      { key: "internCount", label: "Number of interns" },
      { key: "duration", label: "Duration" },
      { key: "mode", label: "Work mode" },
      { key: "branches", label: "Preferred branches", format: "list" },
      { key: "roles", label: "Roles / domains", format: "multiline" },
      { key: "message", label: "Additional notes", format: "multiline" },
      { key: "consentAt", label: "Consent given", format: "datetime" },
    ],
  },
  messages: {
    label: "Contact messages",
    singular: "Contact message",
    description: "Messages sent through the contact page.",
    titleKey: "name",
    subtitleKey: "subject",
    listColumns: [{ key: "role", label: "From a" }],
    fields: [
      { key: "name", label: "Name" },
      { key: "role", label: "Who they are" },
      { key: "email", label: "Email", format: "email" },
      { key: "phone", label: "Mobile", format: "phone" },
      { key: "subject", label: "Subject" },
      { key: "message", label: "Message", format: "multiline" },
    ],
  },
};

export const statusMeta: Record<SubmissionStatus, { label: string; className: string }> = {
  new: { label: "New", className: "bg-navy-900 text-white" },
  reviewing: { label: "Reviewing", className: "bg-navy-100 text-navy-800" },
  contacted: { label: "Contacted", className: "bg-silver-200 text-navy-900" },
  closed: { label: "Closed", className: "border border-silver-300 bg-white text-silver-600" },
};

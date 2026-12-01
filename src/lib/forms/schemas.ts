import { z } from "zod";
import {
  areaSlugs,
  branchOptions,
  companySizeOptions,
  contactRoleOptions,
  courseOptions,
  durationOptions,
  enquiryBranchOptions,
  industryTypeOptions,
  internCountOptions,
  modeOptions,
  yearOptions,
} from "./options";

/* ───────────── Field helpers ───────────── */

const required = (label: string, max = 120) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters`)
    .optional()
    .transform((v) => v || undefined);

const email = z
  .string({ error: "Email is required" })
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Enter a valid email address"))
  .transform((v) => v.toLowerCase());

/** Indian mobile numbers: 10 digits starting 6–9, optional +91 / 91 / 0 prefix. */
const phonePattern = /^(?:\+?91|0)?[6-9]\d{9}$/;
const normalisePhone = (v: string) => v.replace(/[\s()-]/g, "");
const phone = z
  .string({ error: "Phone number is required" })
  .trim()
  .min(1, "Phone number is required")
  .transform(normalisePhone)
  .refine((v) => phonePattern.test(v), "Enter a valid 10-digit mobile number")
  .transform((v) => v.slice(-10));

const optionalPhone = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? normalisePhone(v) : undefined))
  .refine((v) => !v || phonePattern.test(v), "Enter a valid 10-digit mobile number")
  .transform((v) => v?.slice(-10));

const choice = <T extends readonly [string, ...string[]]>(values: T, label: string) =>
  z.enum(values, { error: `Please select ${label}` });

const consent = z.literal("on", {
  error: "Please confirm so we can contact you about your submission",
});

/* ───────────── Schemas ───────────── */

export const studentRegistrationSchema = z.object({
  fullName: required("Full name", 100).min(2, "Please enter your full name"),
  email,
  phone,
  city: required("City", 80),
  college: required("College / institution", 150),
  course: choice(courseOptions, "your course"),
  branch: choice(branchOptions, "your branch"),
  yearOfStudy: choice(yearOptions, "your year of study"),
  areaOfInterest: z
    .union([z.enum(areaSlugs), z.literal("")])
    .optional()
    .transform((v) => v || undefined),
  preferredMode: choice(modeOptions, "a preferred mode"),
  preferredDuration: choice(durationOptions, "a preferred duration"),
  skills: optionalText(500),
  goals: optionalText(1000),
  consent,
});

export const industryEnquirySchema = z.object({
  organisation: required("Organisation name", 150),
  contactName: required("Contact person", 100),
  designation: required("Designation", 100),
  email,
  phone,
  industryType: choice(industryTypeOptions, "an industry type"),
  companySize: choice(companySizeOptions, "a company size"),
  location: required("Location", 120),
  internCount: choice(internCountOptions, "how many interns you need"),
  branches: z
    .array(z.enum(enquiryBranchOptions))
    .min(1, "Select at least one branch"),
  roles: required("Roles / domains", 1000).min(10, "Please describe the roles in a little more detail"),
  duration: choice(durationOptions, "a duration"),
  mode: choice(modeOptions, "a work mode"),
  message: optionalText(1500),
  consent,
});

export const contactSchema = z.object({
  name: required("Name", 100),
  email,
  phone: optionalPhone,
  role: choice(contactRoleOptions, "who you are"),
  subject: required("Subject", 150),
  message: required("Message", 2000).min(10, "Please write a little more so we can help"),
});

export type StudentRegistration = z.infer<typeof studentRegistrationSchema>;
export type IndustryEnquiry = z.infer<typeof industryEnquirySchema>;
export type ContactMessage = z.infer<typeof contactSchema>;

/** Fields that can hold several values (checkbox groups). */
export const multiValueFields = new Set(["branches"]);

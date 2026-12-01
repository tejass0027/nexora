"use server";

import type { z } from "zod";
import { save, type SubmissionKind } from "@/lib/submissions";
import {
  contactSchema,
  industryEnquirySchema,
  studentRegistrationSchema,
} from "@/lib/forms/schemas";
import {
  HONEYPOT,
  formDataToValues,
  toFieldErrors,
  type FormState,
} from "@/lib/forms/form-data";

/**
 * Validates on the server (never trust the browser), stores the submission
 * and returns a reference number. These are public forms, so no auth check —
 * but every field is validated and length-limited by the schema.
 */
async function handle<S extends z.ZodType>(
  kind: SubmissionKind,
  schema: S,
  formData: FormData,
  nameOf: (data: z.infer<S>) => string,
): Promise<FormState> {
  // Bots fill every field, including the hidden one. Pretend it worked.
  if (String(formData.get(HONEYPOT) ?? "").length > 0) {
    return { status: "success", reference: "NX-RECEIVED", name: "" };
  }

  const values = formDataToValues(formData);
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: toFieldErrors(parsed.error),
      values,
    };
  }

  try {
    // Each kind is paired with its own schema above, so the cast is safe.
    const { reference } = await save(kind, parsed.data as never);
    return { status: "success", reference, name: nameOf(parsed.data) };
  } catch (error) {
    console.error(`[forms] failed to save ${kind} submission`, error);
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again in a moment.",
      fieldErrors: {},
      values,
    };
  }
}

const firstName = (full: string) => full.trim().split(/\s+/)[0];

export async function submitStudentRegistration(_prev: FormState, formData: FormData) {
  return handle("student", studentRegistrationSchema, formData, (d) => firstName(d.fullName));
}

export async function submitIndustryEnquiry(_prev: FormState, formData: FormData) {
  return handle("industry", industryEnquirySchema, formData, (d) => firstName(d.contactName));
}

export async function submitContactMessage(_prev: FormState, formData: FormData) {
  return handle("contact", contactSchema, formData, (d) => firstName(d.name));
}

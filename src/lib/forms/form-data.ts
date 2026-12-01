import { z } from "zod";
import { multiValueFields } from "./schemas";

export type FormValues = Record<string, string | string[]>;
export type FieldErrors = Record<string, string | undefined>;

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: FieldErrors; values: FormValues }
  | { status: "success"; reference: string; name: string };

export const initialFormState: FormState = { status: "idle" };

/** Name of the hidden honeypot field. Real visitors never fill it in. */
export const HONEYPOT = "company_website";

/** Turns FormData into a plain object, keeping checkbox groups as arrays. */
export function formDataToValues(formData: FormData): FormValues {
  const values: FormValues = {};
  for (const key of new Set(formData.keys())) {
    if (key.startsWith("$ACTION") || key === HONEYPOT) continue;
    if (multiValueFields.has(key)) {
      values[key] = formData.getAll(key).map(String);
    } else {
      values[key] = String(formData.get(key) ?? "");
    }
  }
  for (const key of multiValueFields) values[key] ??= [];
  return values;
}

/** First error message per field, ready to show under inputs. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const flat = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  return Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0]]));
}

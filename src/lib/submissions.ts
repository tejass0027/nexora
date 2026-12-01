import "server-only";
import { randomBytes } from "node:crypto";
import { getDb, schema } from "@/db";
import type { ContactMessage, IndustryEnquiry, StudentRegistration } from "@/lib/forms/schemas";

/** Saves validated form submissions to the database. */

type SubmissionMap = {
  student: StudentRegistration;
  industry: IndustryEnquiry;
  contact: ContactMessage;
};
export type SubmissionKind = keyof SubmissionMap;

const prefixes: Record<SubmissionKind, string> = {
  student: "STU",
  industry: "IND",
  contact: "MSG",
};

/** Short, human-friendly reference such as NX-STU-7K3Q9P (no 0/O/1/I). */
function createReference(kind: SubmissionKind) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const code = Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join("");
  return `NX-${prefixes[kind]}-${code}`;
}

function withoutConsent<T extends { consent: unknown }>(data: T): Omit<T, "consent"> {
  const copy: Partial<T> = { ...data };
  delete copy.consent;
  return copy as Omit<T, "consent">;
}

export async function save<K extends SubmissionKind>(kind: K, data: SubmissionMap[K]) {
  const db = await getDb();
  const reference = createReference(kind);
  const now = new Date();

  // The schema only accepts submissions where consent was given, so we
  // record when it was given rather than the checkbox value itself.
  if (kind === "student") {
    const rest = withoutConsent(data as StudentRegistration);
    await db.insert(schema.studentRegistrations).values({ ...rest, reference, consentAt: now });
  } else if (kind === "industry") {
    const rest = withoutConsent(data as IndustryEnquiry);
    await db.insert(schema.industryEnquiries).values({ ...rest, reference, consentAt: now });
  } else {
    await db.insert(schema.contactMessages).values({ ...(data as ContactMessage), reference });
  }

  return { reference };
}

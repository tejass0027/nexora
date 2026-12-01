import "server-only";
import { randomBytes } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { ContactMessage, IndustryEnquiry, StudentRegistration } from "@/lib/forms/schemas";

/**
 * Temporary storage for form submissions.
 *
 * Phase 4 writes each submission as one JSON line in `.data/<kind>.jsonl`
 * (git-ignored) so the forms work end to end locally. Phase 5 replaces the
 * body of `save()` with a real database insert — the forms and actions don't
 * need to change.
 */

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

/** Short, human-friendly reference such as NX-STU-7K3Q9P. */
function createReference(kind: SubmissionKind) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
  const code = Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join("");
  return `NX-${prefixes[kind]}-${code}`;
}

export async function save<K extends SubmissionKind>(kind: K, data: SubmissionMap[K]) {
  const reference = createReference(kind);
  const record = { reference, kind, createdAt: new Date().toISOString(), ...data };

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, `${kind}.jsonl`), JSON.stringify(record) + "\n", "utf8");

  return { reference };
}

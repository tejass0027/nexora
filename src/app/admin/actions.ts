"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { statusValues } from "@/db/schema";
import {
  clearFailures,
  isRateLimited,
  passwordMatches,
  recordFailure,
  requireAdmin,
} from "@/lib/admin/auth";
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken } from "@/lib/admin/session";
import { updateSubmission } from "@/lib/admin/queries";
import { isSubmissionType } from "@/lib/admin/types";

export type LoginState = { error?: string };

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

/** Only allow redirects back into the admin area. */
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = await clientIp();
  if (isRateLimited(ip)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }

  const password = String(formData.get("password") ?? "");
  if (!password || !passwordMatches(password)) {
    recordFailure(ip);
    return { error: "That password isn't right." };
  }

  clearFailures(ip);
  const store = await cookies();
  store.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

const updateSchema = z.object({
  type: z.string().refine(isSubmissionType),
  id: z.coerce.number().int().positive(),
  status: z.enum(statusValues),
  adminNotes: z
    .string()
    .trim()
    .max(4000)
    .transform((v) => v || null),
});

export type UpdateState = { ok?: boolean; error?: string; savedAt?: number };

export async function saveSubmission(_prev: UpdateState, formData: FormData): Promise<UpdateState> {
  await requireAdmin();
  const parsed = updateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Couldn't save — please check the values and try again." };

  const { type, id, status, adminNotes } = parsed.data;
  if (!isSubmissionType(type)) return { error: "Unknown submission type." };
  await updateSubmission(type, id, { status, adminNotes });
  revalidatePath("/admin", "layout");
  return { ok: true, savedAt: Date.now() };
}

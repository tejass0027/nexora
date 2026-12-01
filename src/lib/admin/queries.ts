import "server-only";
import { and, count, desc, eq, gte, ilike, or, type SQL } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { statusValues, type SubmissionStatus } from "@/db/schema";
import type { SubmissionType } from "./types";

export type Row = Record<string, unknown> & {
  id: number;
  reference: string;
  status: SubmissionStatus;
  adminNotes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

const tables = {
  students: schema.studentRegistrations,
  industry: schema.industryEnquiries,
  messages: schema.contactMessages,
};

/**
 * The three tables share the base columns (id, reference, status, …), so for
 * shared operations we treat them through one table type.
 */
type AnyTable = typeof schema.contactMessages;
const tableFor = (type: SubmissionType) => tables[type] as unknown as AnyTable;

function searchColumns(type: SubmissionType) {
  const t = tables[type];
  switch (type) {
    case "students": {
      const s = t as typeof schema.studentRegistrations;
      return [s.fullName, s.email, s.phone, s.college, s.city, s.reference, s.branch];
    }
    case "industry": {
      const s = t as typeof schema.industryEnquiries;
      return [s.organisation, s.contactName, s.email, s.phone, s.location, s.reference];
    }
    case "messages": {
      const s = t as typeof schema.contactMessages;
      return [s.name, s.email, s.phone, s.subject, s.reference];
    }
  }
}

export const PAGE_SIZE = 20;

export type ListOptions = { q?: string; status?: string; page?: number };

export function normaliseListOptions(raw: Record<string, string | string[] | undefined>): Required<ListOptions> {
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const status = first(raw.status);
  const page = Number.parseInt(first(raw.page), 10);
  return {
    q: first(raw.q).trim().slice(0, 100),
    status: (statusValues as readonly string[]).includes(status) ? status : "",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

function whereFor(type: SubmissionType, { q, status }: ListOptions) {
  const t = tableFor(type);
  const filters: SQL[] = [];
  if (status) filters.push(eq(t.status, status as SubmissionStatus));
  if (q) {
    // Escape LIKE wildcards so a search for "50%" means the literal text.
    const pattern = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    const match = or(...searchColumns(type).map((c) => ilike(c, pattern)));
    if (match) filters.push(match);
  }
  return filters.length ? and(...filters) : undefined;
}

export async function listSubmissions(type: SubmissionType, opts: Required<ListOptions>) {
  const db = await getDb();
  const t = tableFor(type);
  const where = whereFor(type, opts);

  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(t)
      .where(where)
      .orderBy(desc(t.createdAt), desc(t.id))
      .limit(PAGE_SIZE)
      .offset((opts.page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(t).where(where),
  ]);

  return { rows: rows as unknown as Row[], total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getSubmission(type: SubmissionType, id: number) {
  const db = await getDb();
  const t = tableFor(type);
  const [row] = await db.select().from(t).where(eq(t.id, id)).limit(1);
  return (row as unknown as Row | undefined) ?? null;
}

export async function updateSubmission(
  type: SubmissionType,
  id: number,
  data: { status: SubmissionStatus; adminNotes: string | null },
) {
  const db = await getDb();
  const t = tableFor(type);
  await db
    .update(t)
    .set({ status: data.status, adminNotes: data.adminNotes, updatedAt: new Date() })
    .where(eq(t.id, id));
}

/** Totals, new items and last-7-days counts for the dashboard. */
export async function getStats() {
  const db = await getDb();
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const types = Object.keys(tables) as SubmissionType[];

  const results = await Promise.all(
    types.map(async (type) => {
      const t = tableFor(type);
      const [[all], [fresh], [week], recent] = await Promise.all([
        db.select({ n: count() }).from(t),
        db.select({ n: count() }).from(t).where(eq(t.status, "new")),
        db.select({ n: count() }).from(t).where(gte(t.createdAt, weekAgo)),
        db.select().from(t).orderBy(desc(t.createdAt)).limit(5),
      ]);
      return [type, { total: all.n, new: fresh.n, week: week.n, recent: recent as unknown as Row[] }] as const;
    }),
  );
  return Object.fromEntries(results) as Record<
    SubmissionType,
    { total: number; new: number; week: number; recent: Row[] }
  >;
}

/** Every row, newest first, for CSV export. */
export async function exportSubmissions(type: SubmissionType, opts: ListOptions) {
  const db = await getDb();
  const t = tableFor(type);
  const rows = await db.select().from(t).where(whereFor(type, opts)).orderBy(desc(t.createdAt));
  return rows as unknown as Row[];
}

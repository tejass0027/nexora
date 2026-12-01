import { isAdmin } from "@/lib/admin/auth";
import { exportSubmissions, normaliseListOptions } from "@/lib/admin/queries";
import { isSubmissionType, statusMeta, typeMeta } from "@/lib/admin/types";
import { formatDateTime, formatValue } from "@/lib/admin/format";

/** Escapes a CSV cell and neutralises spreadsheet formulas (CSV injection). */
function cell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export async function GET(request: Request, { params }: RouteContext<"/admin/export/[type]">) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });

  const { type } = await params;
  if (!isSubmissionType(type)) return new Response("Not found", { status: 404 });

  const search = Object.fromEntries(new URL(request.url).searchParams);
  const rows = await exportSubmissions(type, normaliseListOptions(search));
  const meta = typeMeta[type];

  const header = ["Reference", "Received", "Status", ...meta.fields.map((f) => f.label), "Internal notes"];
  const lines = rows.map((row) =>
    [
      row.reference,
      formatDateTime(row.createdAt),
      statusMeta[row.status].label,
      // Phones as plain 10 digits: "+91 …" would look like a formula to Excel.
      ...meta.fields.map((f) => (f.format === "phone" ? String(row[f.key] ?? "") : formatValue(row[f.key], f.format))),
      row.adminNotes ?? "",
    ]
      .map(cell)
      .join(","),
  );

  // BOM so Excel opens UTF-8 (₹, –, names) correctly.
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="nexora-${type}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

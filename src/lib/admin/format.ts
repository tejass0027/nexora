import { internshipAreas } from "@/lib/audiences";
import type { FieldFormat } from "./types";

const areaTitles = new Map(internshipAreas.map((a) => [a.slug, a.title]));

const dateTime = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});
const dateOnly = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export const formatDateTime = (d: Date | string) => dateTime.format(new Date(d));
export const formatDate = (d: Date | string) => dateOnly.format(new Date(d));

export function formatPhone(v: string) {
  return v.length === 10 ? `+91 ${v.slice(0, 5)} ${v.slice(5)}` : v;
}

/** Plain-text value for display and CSV. Empty values become "". */
export function formatValue(value: unknown, format: FieldFormat = "text"): string {
  if (value === null || value === undefined || value === "") return "";
  switch (format) {
    case "list":
      return Array.isArray(value) ? value.join(", ") : String(value);
    case "area":
      return areaTitles.get(String(value)) ?? String(value);
    case "phone":
      return formatPhone(String(value));
    case "datetime":
      return formatDateTime(value as Date);
    default:
      return String(value);
  }
}

/** Relative time such as "3 hours ago". */
export function timeAgo(d: Date | string) {
  const seconds = Math.round((Date.now() - new Date(d).getTime()) / 1000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const steps: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
  ];
  let value = seconds;
  for (const [size, unit] of steps) {
    if (Math.abs(value) < size) return rtf.format(-Math.round(value), unit);
    value /= size;
  }
  return rtf.format(-Math.round(value), "year");
}

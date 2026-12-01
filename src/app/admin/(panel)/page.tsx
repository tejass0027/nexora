import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Building2, GraduationCap, Inbox, Mail, type LucideIcon } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { getStats, type Row } from "@/lib/admin/queries";
import { typeMeta, type SubmissionType } from "@/lib/admin/types";
import { timeAgo } from "@/lib/admin/format";
import { Card, PageHeader, Skeleton, StatusBadge } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Dashboard" };

const icons: Record<SubmissionType, LucideIcon> = {
  students: GraduationCap,
  industry: Building2,
  messages: Mail,
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Overview" title="Dashboard" description="Every registration, enquiry and message in one place." />
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

async function Dashboard() {
  await requireAdmin();
  const stats = await getStats();
  const types = Object.keys(stats) as SubmissionType[];

  const recent = types
    .flatMap((type) => stats[type].recent.map((row) => ({ type, row })))
    .sort((a, b) => new Date(b.row.createdAt).getTime() - new Date(a.row.createdAt).getTime())
    .slice(0, 8);

  return (
    <>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {types.map((type, i) => {
          const Icon = icons[type];
          const s = stats[type];
          const dark = i === 0;
          return (
            <Link
              key={type}
              href={`/admin/${type}`}
              className={
                dark
                  ? "grain group relative overflow-hidden rounded-3xl bg-navy-950 p-7 text-white"
                  : "group rounded-3xl border border-silver-200 bg-white p-7 transition-colors hover:border-navy-900/20"
              }
            >
              <div className="flex items-center justify-between">
                <span className={dark ? "grid size-11 place-items-center rounded-2xl bg-white/10" : "grid size-11 place-items-center rounded-2xl bg-navy-950"}>
                  <Icon className="size-5 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className={dark ? "size-5 text-silver-500 transition-colors group-hover:text-white" : "size-5 text-silver-400 transition-colors group-hover:text-navy-900"}
                  aria-hidden="true"
                />
              </div>
              <p className={dark ? "mt-8 text-sm font-semibold text-silver-300" : "mt-8 text-sm font-semibold text-muted"}>
                {typeMeta[type].label}
              </p>
              <p className={dark ? "mt-1 font-display text-6xl leading-none" : "mt-1 font-display text-6xl leading-none text-navy-950"}>
                {s.total}
              </p>
              <div className={dark ? "mt-6 flex gap-5 border-t border-white/10 pt-4 text-sm text-silver-300" : "mt-6 flex gap-5 border-t border-silver-200 pt-4 text-sm text-muted"}>
                <span>
                  <strong className={dark ? "text-white" : "text-navy-900"}>{s.new}</strong> new
                </span>
                <span>
                  <strong className={dark ? "text-white" : "text-navy-900"}>{s.week}</strong> this week
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <Card className="mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-silver-200 px-6 py-5 sm:px-8">
          <h2 className="font-display text-2xl text-navy-950">Latest activity</h2>
        </div>
        {recent.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <Inbox className="size-8 text-silver-400" strokeWidth={1.4} aria-hidden="true" />
            <p className="mt-4 font-display text-2xl text-navy-950">No submissions yet</p>
            <p className="mt-1 text-sm text-muted">New registrations, enquiries and messages will appear here.</p>
          </div>
        ) : (
          <ul className="divide-y divide-silver-100">
            {recent.map(({ type, row }) => (
              <RecentItem key={`${type}-${row.id}`} type={type} row={row} />
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

function RecentItem({ type, row }: { type: SubmissionType; row: Row }) {
  const meta = typeMeta[type];
  const Icon = icons[type];
  return (
    <li>
      <Link
        href={`/admin/${type}/${row.id}`}
        className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-silver-50 sm:px-8"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-silver-100">
          <Icon className="size-4 text-navy-800" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-navy-950">{String(row[meta.titleKey])}</p>
          <p className="truncate text-sm text-muted">
            {meta.singular} · {String(row[meta.subtitleKey] ?? "")}
          </p>
        </div>
        <div className="hidden shrink-0 text-right sm:block">
          <StatusBadge status={row.status} />
          <p className="mt-1 text-xs text-silver-600">{timeAgo(row.createdAt)}</p>
        </div>
      </Link>
    </li>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-56 rounded-3xl" />
        ))}
      </div>
      <Skeleton className="mt-8 h-96 rounded-3xl" />
    </div>
  );
}

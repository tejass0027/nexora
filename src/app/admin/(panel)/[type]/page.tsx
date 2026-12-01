import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Download, Inbox, Search, X } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { listSubmissions, normaliseListOptions, PAGE_SIZE } from "@/lib/admin/queries";
import { isSubmissionType, statusMeta, submissionTypes, typeMeta } from "@/lib/admin/types";
import { formatDate, formatValue, timeAgo } from "@/lib/admin/format";
import { statusValues } from "@/db/schema";
import { Card, ListSkeleton, PageHeader, Skeleton, StatusBadge } from "@/components/admin/ui";

export function generateStaticParams() {
  return submissionTypes.map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/admin/[type]">): Promise<Metadata> {
  const { type } = await params;
  return { title: isSubmissionType(type) ? typeMeta[type].label : "Not found" };
}

export default function SubmissionListPage({ params, searchParams }: PageProps<"/admin/[type]">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense
        fallback={
          <>
            <PageHeader eyebrow="Submissions" title={<Skeleton className="h-12 w-72" />} />
            <div className="mt-10">
              <ListSkeleton />
            </div>
          </>
        }
      >
        <SubmissionList params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function SubmissionList({ params, searchParams }: PageProps<"/admin/[type]">) {
  await requireAdmin();
  const { type } = await params;
  if (!isSubmissionType(type)) notFound();
  const meta = typeMeta[type];
  const opts = normaliseListOptions(await searchParams);
  const { rows, total, pages } = await listSubmissions(type, opts);

  const href = (patch: Partial<typeof opts>): `?${string}` => {
    const next = { ...opts, ...patch };
    const qs = new URLSearchParams();
    if (next.q) qs.set("q", next.q);
    if (next.status) qs.set("status", next.status);
    if (next.page > 1) qs.set("page", String(next.page));
    const s = qs.toString();
    return s ? `?${s}` : "?";
  };
  const exportQs = new URLSearchParams({ ...(opts.q && { q: opts.q }), ...(opts.status && { status: opts.status }) });
  const filtered = Boolean(opts.q || opts.status);
  const from = total === 0 ? 0 : (opts.page - 1) * PAGE_SIZE + 1;
  const to = Math.min(opts.page * PAGE_SIZE, total);

  return (
    <>
      <PageHeader
        eyebrow="Submissions"
        title={meta.label}
        description={meta.description}
        actions={
          <a
            href={`/admin/export/${type}${exportQs.size ? `?${exportQs}` : ""}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-navy-900/20 bg-white px-5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/60"
          >
            <Download className="size-4" aria-hidden="true" />
            Export CSV
          </a>
        }
      />

      {/* Filters */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter by status" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {[{ value: "", label: "All" }, ...statusValues.map((s) => ({ value: s, label: statusMeta[s].label }))].map(
            (s) => {
              const active = opts.status === s.value;
              return (
                <Link
                  key={s.value || "all"}
                  href={href({ status: s.value, page: 1 })}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    active ? "bg-navy-900 text-white" : "bg-white text-navy-800 ring-1 ring-silver-200 hover:ring-silver-400",
                  )}
                >
                  {s.label}
                </Link>
              );
            },
          )}
        </nav>

        <form role="search" className="relative w-full lg:w-80">
          {opts.status && <input type="hidden" name="status" value={opts.status} />}
          <label htmlFor="q" className="sr-only">
            Search {meta.label.toLowerCase()}
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-silver-500" aria-hidden="true" />
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={opts.q}
            placeholder="Search name, email, phone, reference…"
            className="h-11 w-full rounded-full border border-silver-300 bg-white pl-11 pr-4 text-sm text-navy-950 placeholder:text-silver-500 focus:border-navy-700 focus:outline-none focus:ring-4 focus:ring-navy-600/10"
          />
        </form>
      </div>

      {filtered && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          {total} {total === 1 ? "result" : "results"}
          {opts.q && (
            <>
              {" "}for <strong className="text-navy-900">“{opts.q}”</strong>
            </>
          )}
          <Link href="?" className="ml-1 inline-flex items-center gap-1 font-semibold text-navy-800 hover:text-navy-950">
            <X className="size-3.5" aria-hidden="true" /> Clear
          </Link>
        </p>
      )}

      <Card className="mt-6 overflow-hidden">
        {rows.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-20 text-center">
            <Inbox className="size-8 text-silver-400" strokeWidth={1.4} aria-hidden="true" />
            <p className="mt-4 font-display text-2xl text-navy-950">
              {filtered ? "Nothing matches these filters" : `No ${meta.label.toLowerCase()} yet`}
            </p>
            <p className="mt-1 text-sm text-muted">
              {filtered ? "Try a different search or status." : "New submissions will appear here as they arrive."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="border-b border-silver-200 bg-silver-50/60">
                <tr>
                  <th scope="col" className="px-6 py-3.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-silver-600 sm:px-8">
                    {meta.singular.split(" ")[0]}
                  </th>
                  {meta.listColumns.map((c) => (
                    <th key={c.key} scope="col" className="px-4 py-3.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-silver-600">
                      {c.label}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-silver-600">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-right text-[0.65rem] font-bold uppercase tracking-[0.2em] text-silver-600 sm:px-8">
                    Received
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-silver-100">
                {rows.map((row) => (
                  <tr key={row.id} className="relative transition-colors hover:bg-silver-50">
                    <td className="px-6 py-4 sm:px-8">
                      <Link
                        href={`/admin/${type}/${row.id}`}
                        className="font-semibold text-navy-950 after:absolute after:inset-0 after:content-['']"
                      >
                        {String(row[meta.titleKey])}
                      </Link>
                      <p className="mt-0.5 max-w-xs truncate text-muted">{String(row[meta.subtitleKey] ?? "")}</p>
                    </td>
                    {meta.listColumns.map((c) => (
                      <td key={c.key} className="px-4 py-4 text-navy-900">
                        {formatValue(row[c.key], c.format) || <span className="text-silver-400">—</span>}
                      </td>
                    ))}
                    <td className="px-4 py-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right sm:px-8">
                      <span className="text-navy-900">{formatDate(row.createdAt)}</span>
                      <p className="text-xs text-silver-600">{timeAgo(row.createdAt)}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {total > 0 && (
          <div className="flex items-center justify-between border-t border-silver-200 px-6 py-4 text-sm text-muted sm:px-8">
            <span>
              Showing <strong className="text-navy-900">{from}–{to}</strong> of {total}
            </span>
            {pages > 1 && (
              <div className="flex items-center gap-2">
                <PageLink href={href({ page: opts.page - 1 })} disabled={opts.page <= 1} label="Previous page">
                  <ChevronLeft className="size-4" />
                </PageLink>
                <span className="px-2 text-navy-900">
                  {opts.page} / {pages}
                </span>
                <PageLink href={href({ page: opts.page + 1 })} disabled={opts.page >= pages} label="Next page">
                  <ChevronRight className="size-4" />
                </PageLink>
              </div>
            )}
          </div>
        )}
      </Card>
    </>
  );
}

function PageLink({
  href,
  disabled,
  label,
  children,
}: {
  href: string;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  const cls = "grid size-9 place-items-center rounded-full border border-silver-300";
  if (disabled)
    return (
      <span aria-disabled="true" aria-label={label} className={clsx(cls, "opacity-40")}>
        {children}
      </span>
    );
  return (
    <Link href={href} aria-label={label} className={clsx(cls, "text-navy-900 hover:border-navy-900")}>
      {children}
    </Link>
  );
}

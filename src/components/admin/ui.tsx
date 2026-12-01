import clsx from "clsx";
import type { ReactNode } from "react";
import type { SubmissionStatus } from "@/db/schema";
import { statusMeta } from "@/lib/admin/types";

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em]",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div>
        {eyebrow && (
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">{eyebrow}</p>
        )}
        <h1 className="mt-2 font-display text-4xl leading-tight text-navy-950 sm:text-5xl">{title}</h1>
        {description && <p className="mt-2 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("rounded-3xl border border-silver-200 bg-white", className)}>{children}</div>;
}

/** Shimmering placeholder shown while data streams in. */
export function Skeleton({ className }: { className?: string }) {
  // A <span> so it can sit inside headings and paragraphs too.
  return <span className={clsx("block animate-pulse rounded-xl bg-silver-200/70", className)} aria-hidden="true" />;
}

export function ListSkeleton() {
  return (
    <div aria-busy="true" className="rounded-3xl border border-silver-200 bg-white p-6">
      <span className="sr-only">Loading…</span>
      <Skeleton className="h-11 w-full" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    </div>
  );
}

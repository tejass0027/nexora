import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { getSubmission } from "@/lib/admin/queries";
import { isSubmissionType, typeMeta, type SubmissionType } from "@/lib/admin/types";
import { formatDateTime, formatValue } from "@/lib/admin/format";
import { Card, Skeleton, StatusBadge } from "@/components/admin/ui";
import { SubmissionEditor } from "@/components/admin/SubmissionEditor";

export const metadata: Metadata = { title: "Submission" };

export default function SubmissionDetailPage({ params }: PageProps<"/admin/[type]/[id]">) {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<DetailSkeleton />}>
        <SubmissionDetail params={params} />
      </Suspense>
    </div>
  );
}

async function SubmissionDetail({ params }: { params: PageProps<"/admin/[type]/[id]">["params"] }) {
  await requireAdmin();
  const { type, id } = await params;
  const numericId = Number(id);
  if (!isSubmissionType(type) || !Number.isInteger(numericId) || numericId <= 0) notFound();

  const row = await getSubmission(type, numericId);
  if (!row) notFound();

  const meta = typeMeta[type];
  const email = typeof row.email === "string" ? row.email : null;
  const phone = typeof row.phone === "string" && row.phone ? row.phone : null;

  return (
    <>
      <Link
        href={`/admin/${type}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-950"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {meta.label}
      </Link>

      <header className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm font-bold tracking-wider text-navy-500">{row.reference}</span>
            <StatusBadge status={row.status} />
          </div>
          <h1 className="mt-3 font-display text-4xl leading-tight text-navy-950 sm:text-5xl">
            {String(row[meta.titleKey])}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {meta.singular} · received {formatDateTime(row.createdAt)}
          </p>
        </div>
        <QuickActions type={type} email={email} phone={phone} />
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <Card className="p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl text-navy-950">Details</h2>
          <dl className="mt-6 divide-y divide-silver-100">
            {meta.fields.map((f) => {
              const value = formatValue(row[f.key], f.format);
              return (
                <div key={f.key} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-silver-600">{f.label}</dt>
                  <dd className="text-sm text-navy-950 sm:col-span-2">
                    {!value ? (
                      <span className="text-silver-400">—</span>
                    ) : f.format === "email" ? (
                      <a href={`mailto:${value}`} className="font-medium text-navy-800 underline decoration-silver-300 underline-offset-4 hover:decoration-navy-800">
                        {value}
                      </a>
                    ) : f.format === "phone" ? (
                      <a href={`tel:+91${String(row[f.key])}`} className="font-medium text-navy-800 underline decoration-silver-300 underline-offset-4 hover:decoration-navy-800">
                        {value}
                      </a>
                    ) : f.format === "multiline" ? (
                      <p className="whitespace-pre-line leading-relaxed">{value}</p>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Card>

        <div className="lg:col-span-5">
          <div className="space-y-6 lg:sticky lg:top-8">
            <Card className="p-6 sm:p-8">
              <h2 className="font-display text-2xl text-navy-950">Follow-up</h2>
              <p className="mt-1 text-sm text-muted">Track where this submission is in your process.</p>
              <div className="mt-6">
                <SubmissionEditor type={type} id={row.id} status={row.status} notes={row.adminNotes} />
              </div>
            </Card>
            <p className="px-2 text-xs text-silver-600">Last updated {formatDateTime(row.updatedAt)}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function QuickActions({ type, email, phone }: { type: SubmissionType; email: string | null; phone: string | null }) {
  const btn =
    "inline-flex h-11 items-center gap-2 rounded-full border border-navy-900/20 bg-white px-4 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/60";
  return (
    <div className="flex flex-wrap gap-2">
      {email && (
        <a href={`mailto:${email}?subject=${encodeURIComponent(subjectFor(type))}`} className={btn}>
          <Mail className="size-4" aria-hidden="true" /> Email
        </a>
      )}
      {phone && (
        <>
          <a href={`tel:+91${phone}`} className={btn}>
            <Phone className="size-4" aria-hidden="true" /> Call
          </a>
          <a href={`https://wa.me/91${phone}`} target="_blank" rel="noopener noreferrer" className={btn}>
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          </a>
        </>
      )}
    </div>
  );
}

function subjectFor(type: SubmissionType) {
  if (type === "students") return "Your NEXORA Skilltech registration";
  if (type === "industry") return "Your collaboration enquiry with NEXORA Skilltech";
  return "Re: your message to NEXORA Skilltech";
}

function DetailSkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>
      <Skeleton className="h-5 w-40" />
      <Skeleton className="mt-6 h-12 w-80" />
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <Skeleton className="h-[32rem] rounded-3xl lg:col-span-7" />
        <Skeleton className="h-80 rounded-3xl lg:col-span-5" />
      </div>
    </div>
  );
}

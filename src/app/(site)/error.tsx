"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { site } from "@/lib/site";

/** Shown if a page fails to render. Keeps the navbar and footer around it. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-silver-50 pb-24 pt-40">
      <div className="container-luxe max-w-2xl text-center">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl text-navy-950 sm:text-5xl">We couldn&apos;t load this page.</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Please try again. If the problem continues, write to us at{" "}
          <a href={`mailto:${site.contact.email}`} className="font-semibold text-navy-800 underline underline-offset-4">
            {site.contact.email}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy-900 px-6 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border border-navy-900/20 px-6 text-sm font-semibold text-navy-900 hover:border-navy-900/60"
          >
            Back to home
          </Link>
        </div>
        {error.digest && <p className="mt-8 font-mono text-xs text-silver-500">Error ID: {error.digest}</p>}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, SearchX } from "lucide-react";
import { branches, internshipAreas, type Branch, type Sector } from "@/lib/audiences";

const sectorOptions: ("All" | Sector)[] = ["All", "Manufacturing", "Technology"];
const branchOptions: ("All" | Branch)[] = ["All", ...branches];

export function InternshipExplorer() {
  const [sector, setSector] = useState<(typeof sectorOptions)[number]>("All");
  const [branch, setBranch] = useState<(typeof branchOptions)[number]>("All");

  const results = useMemo(
    () =>
      internshipAreas.filter(
        (a) =>
          (sector === "All" || a.sector === sector) &&
          (branch === "All" || a.branches.includes(branch)),
      ),
    [sector, branch],
  );

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_20px_50px_-35px_rgb(10_24_51/0.4)] sm:p-6 lg:flex-row lg:items-start lg:gap-12">
        <FilterGroup label="Sector" options={sectorOptions} value={sector} onChange={setSector} className="lg:shrink-0" />
        <FilterGroup label="Branch" options={branchOptions} value={branch} onChange={setBranch} />
      </div>

      <p className="mt-8 text-sm text-silver-400" aria-live="polite">
        Showing <span className="font-bold text-white">{results.length}</span>{" "}
        {results.length === 1 ? "internship area" : "internship areas"}
      </p>

      <motion.ul layout className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map(({ slug, icon: Icon, title, sector: s, branches: b, summary, learn }) => (
            <motion.li
              key={slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition-[border-color,box-shadow] duration-500 hover:border-white/20 hover:shadow-[0_30px_60px_-35px_rgb(10_24_51/0.5)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-azure-400 to-azure-700 shadow-[0_10px_30px_-10px_rgb(52_120_224/0.8)]">
                  <Icon className="size-5 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-azure-200">
                  {s}
                </span>
              </div>
              <h3 className="mt-7 font-display text-xl font-semibold leading-tight text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver-400">{summary}</p>

              <p className="mt-6 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-silver-400">
                You&apos;ll learn
              </p>
              <ul className="mt-3 space-y-2">
                {learn.map((l) => (
                  <li key={l} className="flex items-center gap-2.5 text-sm text-white">
                    <span className="size-1.5 rotate-45 bg-navy-500" aria-hidden="true" />
                    {l}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-5">
                {b.map((x) => (
                  <span key={x} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[0.7rem] font-semibold text-silver-200">
                    {x}
                  </span>
                ))}
              </div>

              <Link
                href={`/register?area=${slug}`}
                className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-white"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                  Register interest
                </span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {results.length === 0 && (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-white/15 bg-white/[0.035] px-6 py-16 text-center">
          <SearchX className="size-8 text-silver-500" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-4 font-display text-2xl text-white">No areas match these filters yet.</p>
          <p className="mt-2 max-w-md text-sm text-silver-400">
            Register anyway — we&apos;ll keep your profile in mind as new partners join.
          </p>
          <button
            type="button"
            onClick={() => {
              setSector("All");
              setBranch("All");
            }}
            className="mt-6 text-sm font-bold text-silver-200 underline decoration-white/30 underline-offset-4 hover:decoration-azure-300"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <fieldset className={clsx("min-w-0", className)}>
      <legend className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-silver-400">{label}</legend>
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
        {options.map((o) => {
          const active = o === value;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o)}
              className={clsx(
                "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                active
                  ? "bg-azure-500 text-white shadow-[0_8px_20px_-10px_rgb(10_24_51/0.7)]"
                  : "bg-white/[0.06] text-silver-200 hover:bg-white/10",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

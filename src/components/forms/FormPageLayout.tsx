import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

/** Two-column layout: sticky "what happens next" panel beside a form card. */
export function FormPageLayout({
  asideTitle,
  steps,
  note,
  children,
}: {
  asideTitle: string;
  steps: { title: string; text: string }[];
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative bg-silver-50 pb-24 sm:pb-32">
      {/* Navy band the form card overlaps */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-navy-950" />
      <div className="container-luxe relative grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="order-1 rounded-[2rem] border border-silver-200 bg-white p-6 shadow-[0_40px_80px_-50px_rgb(10_24_51/0.5)] sm:p-10 lg:order-2 lg:col-span-8 lg:p-12">
          {children}
        </Reveal>

        <aside className="order-2 lg:order-1 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-28 lg:pt-32">
            <Reveal delay={0.1} className="rounded-3xl border border-silver-200 bg-white p-7">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">{asideTitle}</p>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-900 font-display text-sm text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-navy-950">{s.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {note && (
              <Reveal delay={0.15} className="rounded-3xl border border-navy-100 bg-navy-50/60 p-6 text-sm leading-relaxed text-navy-800">
                {note}
              </Reveal>
            )}

            <Reveal delay={0.2} className="grain relative overflow-hidden rounded-3xl bg-navy-950 p-7 text-white">
              <p className="relative text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-400">Need help?</p>
              <p className="relative mt-3 font-display text-2xl">We&apos;re happy to talk.</p>
              <div className="relative mt-5 space-y-3 text-sm">
                <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 break-all text-silver-200 transition-colors hover:text-white">
                  <Mail className="size-4 shrink-0 text-silver-500" aria-hidden="true" />
                  {site.contact.email}
                </a>
                <a href={`tel:+91${site.contact.phone}`} className="flex items-center gap-3 text-silver-200 transition-colors hover:text-white">
                  <Phone className="size-4 shrink-0 text-silver-500" aria-hidden="true" />
                  {site.contact.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </aside>
      </div>
    </section>
  );
}

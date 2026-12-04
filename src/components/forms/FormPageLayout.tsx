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
    <section className="relative isolate overflow-hidden bg-abyss pb-24 pt-4 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-10%] top-1/3 -z-10 size-[40rem] rounded-full bg-azure-700/20 blur-[140px]" />
      <div className="container-luxe relative grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="order-1 glass rounded-[2rem] p-6 shadow-[0_40px_100px_-50px_rgb(52_120_224/0.6)] sm:p-10 lg:order-2 lg:col-span-8 lg:p-12">
          {children}
        </Reveal>

        <aside className="order-2 lg:order-1 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-28 lg:pt-32">
            <Reveal delay={0.1} className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-azure-300">{asideTitle}</p>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-azure-400 to-azure-700 font-display text-sm font-semibold text-white shadow-[0_0_14px_rgb(91_155_240/0.6)]">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{s.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-silver-400">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {note && (
              <Reveal delay={0.15} className="rounded-3xl border border-azure-400/20 bg-azure-500/10 p-6 text-sm leading-relaxed text-silver-200">
                {note}
              </Reveal>
            )}

            <Reveal delay={0.2} className="grain relative overflow-hidden rounded-3xl border border-azure-400/25 bg-gradient-to-br from-navy-800 to-abyss p-7 text-white">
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

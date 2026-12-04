import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, AtSign, Factory, GraduationCap, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { ctaLinks, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with NEXORA Skilltech about internships, college collaborations or industry partnerships.",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    note: "Best for detailed questions",
  },
  {
    icon: Phone,
    label: "Phone",
    value: site.contact.phoneDisplay,
    href: `tel:+91${site.contact.phone}`,
    note: "Call or message us",
  },
  {
    icon: AtSign,
    label: "Instagram",
    value: `@${site.contact.instagram}`,
    href: site.contact.instagramUrl,
    note: "Follow our updates",
    external: true,
  },
];

const shortcuts = [
  { icon: GraduationCap, label: "Looking for an internship?", cta: ctaLinks.register.label, href: ctaLinks.register.href },
  { icon: Factory, label: "Want to host interns?", cta: "Send an industry enquiry", href: ctaLinks.partner.href },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        scene="wave"
        crumb="Contact Us"
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s start a <span className="text-silver">conversation.</span>
          </>
        }
        intro="Questions about internships, college collaborations or industry partnerships — we're here to help."
      />

      <section className="relative isolate overflow-hidden bg-abyss pb-24 pt-4 sm:pb-32">
        <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-1/4 -z-10 size-[40rem] rounded-full bg-azure-700/20 blur-[140px]" />
        <div className="container-luxe relative">
          {/* Channels */}
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {channels.map(({ icon: Icon, label, value, href, note, external }) => (
              <RevealItem key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-[0_30px_60px_-45px_rgb(10_24_51/0.5)] transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-azure-400 to-azure-700 shadow-[0_10px_30px_-10px_rgb(52_120_224/0.8)]">
                      <Icon className="size-5 text-silver-200" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-silver-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-8 text-[0.7rem] font-bold uppercase tracking-[0.28em] text-silver-400">{label}</p>
                  <p className="mt-2 break-all font-display text-2xl leading-tight text-white">{value}</p>
                  <p className="mt-1 text-sm text-silver-400">{note}</p>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Form */}
            <Reveal className="glass rounded-[2rem] p-6 shadow-[0_40px_100px_-50px_rgb(52_120_224/0.6)] sm:p-10 lg:col-span-8 lg:p-12">
              <h2 className="font-display text-4xl leading-tight text-white">Send us a message</h2>
              <p className="mt-2 text-sm text-silver-400">We read every message and reply as soon as we can.</p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </Reveal>

            {/* Shortcuts */}
            <aside className="space-y-4 lg:col-span-4">
              {shortcuts.map(({ icon: Icon, label, cta, href }, i) => (
                <Reveal key={href} delay={0.1 + i * 0.08}>
                  <Link
                    href={href}
                    className={
                      i === 0
                        ? "grain group relative flex flex-col overflow-hidden rounded-3xl border border-azure-400/25 bg-gradient-to-br from-navy-800 to-abyss p-8 text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgb(52_120_224/0.7)]"
                        : "group flex flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-8"
                    }
                  >
                    <Icon
                      className={i === 0 ? "size-7 text-silver-200" : "size-7 text-silver-200"}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <p className={i === 0 ? "mt-8 font-display text-2xl" : "mt-8 font-display text-2xl text-white"}>
                      {label}
                    </p>
                    <span
                      className={
                        i === 0
                          ? "mt-4 inline-flex items-center gap-2 text-sm font-semibold text-silver-200 group-hover:text-white"
                          : "mt-4 inline-flex items-center gap-2 text-sm font-semibold text-silver-200 group-hover:text-white"
                      }
                    >
                      {cta}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={0.3} className="rounded-3xl border border-white/10 bg-white/[0.035] p-8">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-silver-400">Common questions</p>
                <p className="mt-3 text-sm leading-relaxed text-silver-400">
                  Eligibility, certificates and how matching works are covered on our{" "}
                  <Link href="/how-it-works" className="font-semibold text-silver-200 underline underline-offset-4">
                    How It Works
                  </Link>{" "}
                  page.
                </p>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

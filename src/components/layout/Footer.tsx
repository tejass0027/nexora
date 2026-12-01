import Link from "next/link";
import { ArrowUpRight, AtSign, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { audienceLinks, ctaLinks, primaryNav, site } from "@/lib/site";

const columns = [
  {
    title: "Platform",
    links: [{ label: "Home", href: "/" }, ...primaryNav],
  },
  {
    title: "Who We Serve",
    links: audienceLinks,
  },
  {
    title: "Get Started",
    links: [ctaLinks.register, { label: "Industry Enquiry", href: ctaLinks.partner.href }, ctaLinks.contact],
  },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.06] bg-abyss text-silver-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-azure-600/20 blur-3xl"
      />
      <div className="container-luxe relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-snug tracking-tight text-white">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-400">
              Genuine, industry-oriented internships for engineering and diploma
              students — guided, monitored and built for real-world readiness.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-azure-300">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-silver-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-azure-300">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="group flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-silver-500 group-hover:text-white" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+91${site.contact.phone}`}
                  className="group flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-silver-500 group-hover:text-white" aria-hidden="true" />
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 transition-colors hover:text-white"
                >
                  <AtSign className="size-4 shrink-0 text-silver-500 group-hover:text-white" aria-hidden="true" />
                  {site.contact.instagram}
                  <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-20 select-none text-center font-display text-[18vw] leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgb(91_155_240/0.22)] lg:text-[13rem]"
        >
          NEXORA
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-silver-500 sm:flex-row sm:items-center">
          <p>© {site.year} {site.name}. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">Students · Colleges · Industry</p>
        </div>
      </div>
    </footer>
  );
}

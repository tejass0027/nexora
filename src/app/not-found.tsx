import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ctaLinks } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { label: "Home", href: "/" },
  { label: "Internship opportunities", href: "/internships" },
  { label: ctaLinks.register.label, href: ctaLinks.register.href },
  { label: "Contact us", href: ctaLinks.contact.href },
];

export default function NotFound() {
  return (
    <main id="main" className="grain relative flex flex-1 flex-col overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div aria-hidden="true" className="absolute -top-48 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-navy-600/30 blur-3xl" />

      <div className="container-luxe relative py-8">
        <Logo tone="light" />
      </div>

      <div className="container-luxe relative flex flex-1 flex-col items-center justify-center py-16 text-center">
        <p
          aria-hidden="true"
          className="font-display text-[9rem] leading-none text-transparent [-webkit-text-stroke:1px_rgb(203_210_220/0.5)] sm:text-[13rem]"
        >
          404
        </p>
        <h1 className="mt-4 font-display text-4xl sm:text-6xl">
          This page took a <span className="text-silver italic">different route.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-silver-300">
          The page you&apos;re looking for doesn&apos;t exist or has moved. These might help instead:
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={
                  i === 0
                    ? "inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-b from-white to-silver-200 px-6 text-sm font-semibold text-navy-900"
                    : "inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/50"
                }
              >
                {l.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

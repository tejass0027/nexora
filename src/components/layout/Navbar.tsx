"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { audienceLinks, ctaLinks, primaryNav, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audienceOpen, setAudienceOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setAudienceOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled && !mobileOpen;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const audienceActive = audienceLinks.some((l) => isActive(l.href));

  const openAudience = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAudienceOpen(true);
  };
  const scheduleCloseAudience = () => {
    closeTimer.current = setTimeout(() => setAudienceOpen(false), 140);
  };

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe",
        solid
          ? "border-b border-silver-200/80 bg-white/95 shadow-[0_8px_30px_-18px_rgb(10_24_51/0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className={clsx(
          "container-luxe relative z-50 flex items-center justify-between transition-all duration-500 ease-luxe",
          solid ? "h-[4.25rem]" : "h-20 lg:h-24",
        )}
      >
        <Logo tone={solid ? "dark" : "light"} />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 xl:flex">
          {primaryNav.map((link) => (
            <li key={link.href}>
              <NavItem href={link.href} active={isActive(link.href)} solid={solid}>
                {link.label}
              </NavItem>
            </li>
          ))}
          <li
            className="relative"
            onMouseEnter={openAudience}
            onMouseLeave={scheduleCloseAudience}
          >
            <button
              type="button"
              aria-expanded={audienceOpen}
              aria-haspopup="true"
              onClick={() => setAudienceOpen((v) => !v)}
              className={clsx(
                "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
                linkColor(solid, audienceActive),
              )}
            >
              Who We Serve
              <ChevronDown
                className={clsx(
                  "size-4 transition-transform duration-300",
                  audienceOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {audienceOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-silver-200 bg-white p-2 shadow-[0_30px_60px_-20px_rgb(10_24_51/0.35)]">
                    {audienceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group flex items-start justify-between gap-4 rounded-xl p-4 transition-colors hover:bg-silver-50"
                      >
                        <span>
                          <span className="block text-sm font-bold text-navy-900">
                            {link.label}
                          </span>
                          <span className="mt-1 block text-[0.8rem] leading-snug text-muted">
                            {link.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="mt-0.5 size-4 shrink-0 text-silver-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy-700"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
          <li>
            <NavItem href="/contact" active={isActive("/contact")} solid={solid}>
              Contact
            </NavItem>
          </li>
        </ul>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href={ctaLinks.partner.href}
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
              solid ? "text-navy-800 hover:text-navy-500" : "text-silver-200 hover:text-white",
            )}
          >
            For Industry
          </Link>
          <Link
            href={ctaLinks.register.href}
            className={clsx(
              "group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300 ease-luxe",
              solid
                ? "bg-navy-900 text-white hover:bg-navy-800"
                : "bg-white text-navy-900 hover:bg-silver-100",
            )}
          >
            Register Now
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={clsx(
            "relative z-50 grid size-11 place-items-center rounded-full border transition-colors xl:hidden",
            solid ? "border-silver-300 text-navy-900" : "border-white/20 text-white",
          )}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
    </header>

      {/* Mobile menu — kept outside <header> so its backdrop-filter can't clip it */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy-950 xl:hidden"
          >
            <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="container-luxe relative flex min-h-full flex-col pb-10 pt-28"
            >
              <ul className="space-y-1">
                {[{ label: "Home", href: "/" }, ...primaryNav, ...audienceLinks, { label: "Contact", href: "/contact" }].map(
                  (link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.04, duration: 0.4 }}
                    >
                      <Link
                        href={link.href}
                        className={clsx(
                          "flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl transition-colors",
                          isActive(link.href) ? "text-white" : "text-silver-300 hover:text-white",
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-5 text-silver-500" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <Link
                  href={ctaLinks.register.href}
                  className="inline-flex h-13 items-center justify-center rounded-full bg-white font-semibold text-navy-900"
                >
                  {ctaLinks.register.label}
                </Link>
                <Link
                  href={ctaLinks.partner.href}
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 font-semibold text-white"
                >
                  {ctaLinks.partner.label}
                </Link>
              </div>
              <div className="mt-auto pt-12 text-sm text-silver-400">
                <a href={`mailto:${site.contact.email}`} className="block hover:text-white">
                  {site.contact.email}
                </a>
                <a href={`tel:+91${site.contact.phone}`} className="mt-2 block hover:text-white">
                  {site.contact.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function linkColor(solid: boolean, active: boolean) {
  if (solid) return active ? "text-navy-900" : "text-navy-700/80 hover:text-navy-900";
  return active ? "text-white" : "text-silver-300 hover:text-white";
}

function NavItem({
  href,
  active,
  solid,
  children,
}: {
  href: string;
  active: boolean;
  solid: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "relative inline-flex whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
        linkColor(solid, active),
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={clsx(
          "absolute inset-x-4 -bottom-0.5 h-px origin-left transition-transform duration-500 ease-luxe",
          solid ? "bg-navy-900" : "bg-silver-300",
          active ? "scale-x-100" : "scale-x-0",
        )}
      />
    </Link>
  );
}

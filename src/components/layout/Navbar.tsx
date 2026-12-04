"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { audienceLinks, ctaLinks, primaryNav, site } from "@/lib/site";

/** Floating glass navigation bar. Stays dark so it reads over any section. */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audienceOpen, setAudienceOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const audienceActive = audienceLinks.some((l) => isActive(l.href));

  const openAudience = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAudienceOpen(true);
  };
  const scheduleCloseAudience = () => {
    closeTimer.current = setTimeout(() => setAudienceOpen(false), 140);
  };

  const links = [...primaryNav, { label: "Contact", href: "/contact" }];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Main"
          className={clsx(
            "relative z-50 mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pl-3 pr-2 transition-all duration-500 ease-luxe sm:pl-4",
            scrolled || mobileOpen
              ? "border border-white/10 bg-abyss/75 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-2xl"
              : "border border-white/[0.06] bg-white/[0.03] backdrop-blur-md",
          )}
        >
          <Logo tone="light" />

          {/* Desktop links */}
          <ul className="hidden items-center xl:flex" onMouseLeave={() => setHovered(null)}>
            {[{ label: "Home", href: "/" }, ...links.slice(0, 4)].map((link) => (
              <li key={link.href}>
                <NavItem
                  href={link.href}
                  active={isActive(link.href)}
                  hovered={hovered === link.href}
                  onHover={() => setHovered(link.href)}
                >
                  {link.label}
                </NavItem>
              </li>
            ))}
            <li className="relative" onMouseEnter={openAudience} onMouseLeave={scheduleCloseAudience}>
              <button
                type="button"
                aria-expanded={audienceOpen}
                aria-haspopup="true"
                onClick={() => setAudienceOpen((v) => !v)}
                onMouseEnter={() => setHovered("audience")}
                className={clsx(
                  "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  audienceActive ? "text-white" : "text-silver-300 hover:text-white",
                )}
              >
                {hovered === "audience" && <HoverPill />}
                <span className="relative">Who We Serve</span>
                <ChevronDown
                  className={clsx("relative size-4 transition-transform duration-300", audienceOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {audienceOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-4"
                  >
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-abyss/90 p-2 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.9)] backdrop-blur-2xl">
                      {audienceLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="group flex items-start justify-between gap-4 rounded-2xl p-4 transition-colors hover:bg-white/[0.06]"
                        >
                          <span>
                            <span className="block text-sm font-semibold text-white">{link.label}</span>
                            <span className="mt-1 block text-[0.8rem] leading-snug text-silver-400">
                              {link.description}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="mt-0.5 size-4 shrink-0 text-silver-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-azure-300"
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
              <NavItem
                href="/contact"
                active={isActive("/contact")}
                hovered={hovered === "/contact"}
                onHover={() => setHovered("/contact")}
              >
                Contact
              </NavItem>
            </li>
          </ul>

          <div className="hidden items-center gap-2 xl:flex">
            <Link
              href={ctaLinks.partner.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-silver-300 transition-colors hover:text-white"
            >
              For Industry
            </Link>
            <Link
              href={ctaLinks.register.href}
              className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-azure-500 to-azure-600 px-5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(52_120_224/0.9)] transition-all duration-300 hover:shadow-[0_12px_36px_-8px_rgb(52_120_224/1)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative">Register Now</span>
              <ArrowUpRight
                className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10 xl:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu — outside <header> so its backdrop-filter can't clip it */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-abyss xl:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-azure-600/30 blur-3xl" />
              <div className="bg-grid-dark absolute inset-0 opacity-50" />
            </div>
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
                          "flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl transition-colors",
                          isActive(link.href) ? "text-white" : "text-silver-300 hover:text-white",
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-5 text-azure-400" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <Link
                  href={ctaLinks.register.href}
                  className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-to-r from-azure-500 to-azure-600 font-semibold text-white"
                >
                  {ctaLinks.register.label}
                </Link>
                <Link
                  href={ctaLinks.partner.href}
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 font-semibold text-white"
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

function HoverPill() {
  return (
    <motion.span
      layoutId="nav-hover"
      aria-hidden="true"
      className="absolute inset-0 rounded-full bg-white/[0.08]"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

function NavItem({
  href,
  active,
  hovered,
  onHover,
  children,
}: {
  href: string;
  active: boolean;
  hovered: boolean;
  onHover: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onMouseEnter={onHover}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "relative inline-flex whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
        active ? "text-white" : "text-silver-300 hover:text-white",
      )}
    >
      {hovered && <HoverPill />}
      <span className="relative">{children}</span>
      {active && (
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-azure-400 shadow-[0_0_10px_2px_rgb(91_155_240/0.8)]"
        />
      )}
    </Link>
  );
}

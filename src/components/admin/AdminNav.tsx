"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Building2, GraduationCap, LayoutDashboard, Mail, type LucideIcon } from "lucide-react";

export const adminLinks: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/students", label: "Students", icon: GraduationCap },
  { href: "/admin/industry", label: "Industry", icon: Building2 },
  { href: "/admin/messages", label: "Messages", icon: Mail },
];

export function AdminNav({ orientation = "vertical" }: { orientation?: "vertical" | "horizontal" }) {
  const pathname = usePathname();
  return <AdminNavLinks pathname={pathname} orientation={orientation} />;
}

/** Static version used as the Suspense fallback (nothing highlighted). */
export function AdminNavLinks({
  pathname = "",
  orientation = "vertical",
}: {
  pathname?: string;
  orientation?: "vertical" | "horizontal";
}) {
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  return (
    <ul className={clsx(orientation === "vertical" ? "space-y-1" : "flex gap-1 overflow-x-auto")}>
      {adminLinks.map(({ href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                active ? "bg-white/10 text-white" : "text-silver-400 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

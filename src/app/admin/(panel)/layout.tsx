import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";
import { AdminNav, AdminNavLinks } from "@/components/admin/AdminNav";
import { logout } from "../actions";

export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  const signOut = (
    <form action={logout}>
      <button
        type="submit"
        className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-silver-400 transition-colors hover:bg-white/5 hover:text-white"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Sign out
      </button>
    </form>
  );

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      {/* Sidebar (desktop) / top bar (mobile) */}
      <aside className="grain relative bg-navy-950 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between px-5 py-5 lg:px-6 lg:py-7">
          <Logo tone="light" />
          <div className="lg:hidden">{signOut}</div>
        </div>
        <nav aria-label="Admin" className="px-3 pb-3 lg:flex-1 lg:px-4 lg:pb-0">
          <p className="mb-3 hidden px-3.5 text-[0.65rem] font-bold uppercase tracking-[0.28em] text-silver-600 lg:block">
            Submissions
          </p>
          <div className="hidden lg:block">
            <Suspense fallback={<AdminNavLinks />}>
              <AdminNav />
            </Suspense>
          </div>
          <div className="lg:hidden">
            <Suspense fallback={<AdminNavLinks orientation="horizontal" />}>
              <AdminNav orientation="horizontal" />
            </Suspense>
          </div>
        </nav>
        <div className="hidden space-y-1 border-t border-white/10 p-4 lg:block">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-silver-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            View website
          </Link>
          {signOut}
        </div>
      </aside>

      <main id="main" className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        {children}
      </main>
    </div>
  );
}

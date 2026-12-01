import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main id="main" className="grain relative flex flex-1 items-center justify-center overflow-hidden bg-navy-950 px-5 py-16">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-navy-600/30 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-10 flex justify-center">
          <Logo tone="light" />
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] sm:p-10">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-navy-500">Admin</p>
          <h1 className="mt-3 font-display text-4xl text-navy-950">Welcome back.</h1>
          <p className="mt-2 text-sm text-muted">Sign in to view registrations and enquiries.</p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-silver-400">
          <Link href="/" className="transition-colors hover:text-white">
            ← Back to the website
          </Link>
        </p>
      </div>
    </main>
  );
}

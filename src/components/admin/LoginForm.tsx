"use client";

import { Suspense, useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { login, type LoginState } from "@/app/admin/actions";

/** Where to return after signing in (?next=…). Isolated so the form never remounts. */
function NextField() {
  return <input type="hidden" name="next" value={useSearchParams().get("next") ?? ""} />;
}

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [visible, setVisible] = useState(false);

  return (
    <form action={action} className="space-y-5">
      <Suspense fallback={<input type="hidden" name="next" value="" />}>
        <NextField />
      </Suspense>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-navy-900">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={!!state.error}
            aria-describedby={state.error ? "password-error" : undefined}
            className={clsx(
              "block h-13 w-full rounded-xl border bg-white px-4 pr-12 text-[0.95rem] text-navy-950 transition-[border-color,box-shadow] focus:outline-none focus:ring-4",
              state.error
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                : "border-silver-300 focus:border-navy-700 focus:ring-navy-600/10",
            )}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-silver-600 hover:bg-silver-100 hover:text-navy-900"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {state.error && (
          <p id="password-error" role="alert" className="mt-2 flex items-center gap-1.5 text-[0.8rem] font-medium text-red-600">
            <AlertCircle className="size-3.5" aria-hidden="true" />
            {state.error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-navy-900 font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-wait disabled:opacity-80"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}

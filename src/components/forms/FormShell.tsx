"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { z } from "zod";
import { AlertCircle, ArrowRight, Check, Loader2, LockKeyhole } from "lucide-react";
import {
  formDataToValues,
  initialFormState,
  toFieldErrors,
  type FieldErrors,
  type FormState,
  type FormValues,
} from "@/lib/forms/form-data";
import { Honeypot } from "./fields";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

export type FieldProps = {
  /** First error for a field, from client or server validation. */
  err: (name: string) => string | undefined;
  /** Previously submitted value, so nothing is lost after a server error. */
  val: (name: string) => string | undefined;
  vals: (name: string) => string[] | undefined;
};

/**
 * Wraps a form with: instant client-side validation, a server action,
 * preserved values on error, a pending state and an animated success panel.
 */
export function FormShell({
  action,
  schema,
  submitLabel,
  success,
  children,
}: {
  action: Action;
  schema: z.ZodType;
  submitLabel: string;
  success: { title: (name: string) => string; body: string; next: { label: string; href: string }[] };
  children: (fields: FieldProps) => ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [lastState, setLastState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);

  // A fresh server response replaces any client-side errors.
  if (state !== lastState) {
    setLastState(state);
    setClientErrors(state.status === "error" ? state.fieldErrors : {});
  }

  const values: FormValues = state.status === "error" ? state.values : {};
  const fields: FieldProps = {
    err: (n) => clientErrors[n],
    val: (n) => (typeof values[n] === "string" ? (values[n] as string) : undefined),
    vals: (n) => (Array.isArray(values[n]) ? (values[n] as string[]) : undefined),
  };

  const focusFirstError = (errors: FieldErrors) => {
    const first = Object.keys(errors).find((k) => errors[k]);
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.closest("div")?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus({ preventScroll: true });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const parsed = schema.safeParse(formDataToValues(new FormData(e.currentTarget)));
    if (!parsed.success) {
      e.preventDefault();
      const errors = toFieldErrors(parsed.error);
      setClientErrors(errors);
      focusFirstError(errors);
    }
  };

  // Clear a field's error as soon as the visitor edits it.
  const onChange = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && clientErrors[name]) setClientErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const errorCount = Object.values(clientErrors).filter(Boolean).length;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "success" ? (
        <SuccessPanel key="success" reference={state.reference} name={state.name} {...success} />
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          action={formAction}
          onSubmit={onSubmit}
          onChange={onChange}
          noValidate
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="relative space-y-10"
        >
          <Honeypot />
          {children(fields)}

          <div className="border-t border-white/10 pt-8">
            <AnimatePresence>
              {(errorCount > 0 || state.status === "error") && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <p className="mb-6 flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-300">
                    <AlertCircle className="mt-px size-4 shrink-0" aria-hidden="true" />
                    {state.status === "error" && errorCount === 0
                      ? state.message
                      : `Please fix ${errorCount} ${errorCount === 1 ? "field" : "fields"} highlighted above.`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
              <p className="flex items-center gap-2 text-xs text-silver-400">
                <LockKeyhole className="size-3.5" aria-hidden="true" />
                Your details are only used to respond to this submission.
              </p>
              <button
                type="submit"
                disabled={pending}
                className="group inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-azure-500 px-8 text-[0.95rem] font-semibold text-white shadow-[0_14px_30px_-14px_rgb(10_24_51/0.8)] transition-all duration-300 ease-luxe hover:bg-azure-400 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 sm:w-auto"
              >
                {pending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  <>
                    {submitLabel}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function SuccessPanel({
  reference,
  name,
  title,
  body,
  next,
}: {
  reference: string;
  name: string;
  title: (name: string) => string;
  body: string;
  next: { label: string; href: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      role="status"
      tabIndex={-1}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onAnimationStart={() => ref.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
      className="py-6 text-center outline-none sm:py-10"
    >
      <motion.span
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
        className="mx-auto grid size-20 place-items-center rounded-full bg-azure-500 shadow-[0_0_0_10px_var(--color-navy-50),0_20px_40px_-15px_rgb(10_24_51/0.7)]"
      >
        <Check className="size-9 text-white" strokeWidth={2.5} aria-hidden="true" />
      </motion.span>
      <h2 className="mt-10 font-display text-4xl leading-tight text-white sm:text-5xl">{title(name)}</h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-silver-400">{body}</p>

      <div className="mx-auto mt-8 inline-flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-silver-400">
          Your reference
        </span>
        <span className="mt-1 font-mono text-lg font-bold tracking-wider text-white">{reference}</span>
      </div>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        {next.map((n, i) => (
          <Link
            key={n.href}
            href={n.href}
            className={
              i === 0
                ? "inline-flex h-12 items-center justify-center rounded-full bg-azure-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-azure-400"
                : "inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60"
            }
          >
            {n.label}
          </Link>
        ))}
      </div>
    </motion.div>
  );
}

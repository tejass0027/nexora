"use client";

import clsx from "clsx";
import { AlertCircle, Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { HONEYPOT } from "@/lib/forms/form-data";

const control =
  "block w-full rounded-xl border bg-white/[0.04] px-4 text-[0.95rem] text-white placeholder:text-silver-500 [color-scheme:dark] transition-[border-color,box-shadow,background-color] duration-300 focus:bg-white/[0.07] focus:outline-none focus:ring-4";
const controlState = (invalid: boolean) =>
  invalid
    ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/20"
    : "border-white/15 hover:border-white/25 focus:border-azure-400 focus:ring-azure-500/20";

/* ───────────── Layout ───────────── */

export function FormSection({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t border-white/10 pt-10 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4" aria-hidden="true">
        <span className="font-display text-2xl text-silver-400">{index}</span>
        <div>
          <p className="font-display text-[1.7rem] leading-tight text-white">{title}</p>
          {description && <p className="mt-1 text-sm text-silver-400">{description}</p>}
        </div>
      </div>
      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Label({
  htmlFor,
  label,
  optional,
  as: As = "label",
  id,
}: {
  htmlFor?: string;
  label: string;
  optional?: boolean;
  as?: "label" | "span";
  id?: string;
}) {
  return (
    <As
      {...(As === "label" ? { htmlFor } : {})}
      id={id}
      className="mb-2 flex items-center justify-between text-sm font-semibold text-white"
    >
      {label}
      {optional && <span className="text-xs font-medium text-silver-500">Optional</span>}
    </As>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.8rem] font-medium text-red-400">
      <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
      {error}
    </p>
  );
}

type Common = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  wide?: boolean;
};

const describedBy = (name: string, error?: string, hint?: string) =>
  [error ? `${name}-error` : null, hint ? `${name}-hint` : null].filter(Boolean).join(" ") || undefined;

/* ───────────── Inputs ───────────── */

export function TextField({
  name,
  label,
  error,
  optional,
  hint,
  wide,
  defaultValue,
  ...props
}: Common & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "defaultValue"> & {
  defaultValue?: string;
}) {
  return (
    <div className={clsx(wide && "sm:col-span-2")}>
      <Label htmlFor={name} label={label} optional={optional} />
      <input
        id={name}
        name={name}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={clsx(control, controlState(!!error), "h-13")}
        {...props}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-2 text-xs text-silver-400">
          {hint}
        </p>
      )}
      <ErrorText id={`${name}-error`} error={error} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  error,
  optional,
  hint,
  defaultValue,
  rows = 4,
  ...props
}: Common & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "defaultValue"> & {
  defaultValue?: string;
}) {
  return (
    <div className="sm:col-span-2">
      <Label htmlFor={name} label={label} optional={optional} />
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={clsx(control, controlState(!!error), "resize-y py-3.5 leading-relaxed")}
        {...props}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-2 text-xs text-silver-400">
          {hint}
        </p>
      )}
      <ErrorText id={`${name}-error`} error={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  error,
  optional,
  hint,
  wide,
  options,
  placeholder = "Select an option",
  defaultValue = "",
}: Common & {
  options: readonly (string | { value: string; label: string })[];
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className={clsx(wide && "sm:col-span-2")}>
      <Label htmlFor={name} label={label} optional={optional} />
      <div className="relative">
        <select
          id={name}
          name={name}
          defaultValue={defaultValue}
          aria-invalid={!!error}
          aria-describedby={describedBy(name, error, hint)}
          className={clsx(
            control,
            controlState(!!error),
            "h-13 cursor-pointer appearance-none pr-11 invalid:text-silver-500",
          )}
          required={!optional}
        >
          <option value="" className="bg-navy-950 text-silver-400">{placeholder}</option>
          {options.map((o) => {
            const value = typeof o === "string" ? o : o.value;
            const text = typeof o === "string" ? o : o.label;
            return (
              <option key={value} value={value} className="bg-navy-950 text-white">
                {text}
              </option>
            );
          })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-silver-400"
          aria-hidden="true"
        />
      </div>
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-2 text-xs text-silver-400">
          {hint}
        </p>
      )}
      <ErrorText id={`${name}-error`} error={error} />
    </div>
  );
}

/** Pill-style radio buttons or checkboxes. */
export function ChoiceChips({
  name,
  label,
  error,
  optional,
  hint,
  options,
  type = "radio",
  defaultValue,
}: Common & {
  options: readonly string[];
  type?: "radio" | "checkbox";
  defaultValue?: string | string[];
}) {
  const selected = new Set(Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : []);
  const labelId = `${name}-label`;
  return (
    <div
      role={type === "radio" ? "radiogroup" : "group"}
      aria-labelledby={labelId}
      aria-describedby={describedBy(name, error, hint)}
      aria-invalid={!!error || undefined}
      className="sm:col-span-2"
    >
      <Label as="span" id={labelId} label={label} optional={optional} />
      {hint && !error && (
        <p id={`${name}-hint`} className="-mt-1 mb-3 text-xs text-silver-400">
          {hint}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="group relative cursor-pointer">
            <input
              type={type}
              name={name}
              value={o}
              defaultChecked={selected.has(o)}
              className="peer sr-only"
            />
            <span
              className={clsx(
                "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-300",
                "peer-checked:border-azure-400 peer-checked:bg-azure-500 peer-checked:text-white peer-checked:shadow-[0_8px_24px_-8px_rgb(52_120_224/0.9)]",
                "peer-focus-visible:ring-4 peer-focus-visible:ring-azure-500/25",
                error
                  ? "border-red-400/50 bg-white/[0.035] text-silver-200"
                  : "border-white/15 bg-white/[0.035] text-silver-200 hover:border-white/40",
              )}
            >
              {type === "checkbox" && (
                <span className="grid size-4 place-items-center rounded border border-current opacity-60 group-has-[:checked]:border-white group-has-[:checked]:bg-white group-has-[:checked]:opacity-100">
                  <Check
                    className="size-3 text-azure-600 opacity-0 group-has-[:checked]:opacity-100"
                    strokeWidth={3.5}
                    aria-hidden="true"
                  />
                </span>
              )}
              {o}
            </span>
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`} error={error} />
    </div>
  );
}

export function ConsentField({
  error,
  defaultChecked,
  children,
}: {
  error?: string;
  defaultChecked?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="sm:col-span-2">
      <label className="flex cursor-pointer items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/15">
        <input
          type="checkbox"
          name="consent"
          defaultChecked={defaultChecked}
          aria-invalid={!!error}
          aria-describedby={error ? "consent-error" : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={clsx(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border bg-white/[0.035] transition-all duration-300",
            "peer-checked:border-azure-400 peer-checked:bg-azure-500 peer-focus-visible:ring-4 peer-focus-visible:ring-azure-500/25",
            "[&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
            error ? "border-red-400" : "border-white/25",
          )}
        >
          <Check className="size-3.5 text-white" strokeWidth={3.5} />
        </span>
        <span className="text-sm leading-relaxed text-silver-400">{children}</span>
      </label>
      <ErrorText id="consent-error" error={error} />
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import clsx from "clsx";
import { Check, Loader2 } from "lucide-react";
import { saveSubmission, type UpdateState } from "@/app/admin/actions";
import type { SubmissionStatus } from "@/db/schema";
import { statusMeta, type SubmissionType } from "@/lib/admin/types";

export function SubmissionEditor({
  type,
  id,
  status,
  notes,
}: {
  type: SubmissionType;
  id: number;
  status: SubmissionStatus;
  notes: string | null;
}) {
  const [state, action, pending] = useActionState<UpdateState, FormData>(saveSubmission, {});

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="id" value={id} />

      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-navy-900">Status</legend>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(statusMeta) as SubmissionStatus[]).map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="status" value={s} defaultChecked={s === status} className="peer sr-only" />
              <span
                className={clsx(
                  "flex h-11 items-center justify-center rounded-xl border text-sm font-semibold transition-all",
                  "border-silver-300 text-navy-800 hover:border-navy-900/40",
                  "peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white",
                  "peer-focus-visible:ring-4 peer-focus-visible:ring-navy-600/20",
                )}
              >
                {statusMeta[s].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="adminNotes" className="mb-2 flex justify-between text-sm font-semibold text-navy-900">
          Internal notes
          <span className="text-xs font-medium text-silver-500">Only visible to admins</span>
        </label>
        <textarea
          id="adminNotes"
          name="adminNotes"
          rows={6}
          maxLength={4000}
          defaultValue={notes ?? ""}
          placeholder="Calls made, follow-ups, matched partner…"
          className="block w-full resize-y rounded-xl border border-silver-300 px-4 py-3 text-sm leading-relaxed text-navy-950 placeholder:text-silver-500 focus:border-navy-700 focus:outline-none focus:ring-4 focus:ring-navy-600/10"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-wait disabled:opacity-80"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {pending ? "Saving…" : "Save changes"}
        </button>
        <p aria-live="polite" className="text-sm">
          {state.ok && !pending && (
            <span key={state.savedAt} className="inline-flex items-center gap-1.5 font-medium text-navy-700">
              <Check className="size-4" aria-hidden="true" /> Saved
            </span>
          )}
          {state.error && <span className="font-medium text-red-600">{state.error}</span>}
        </p>
      </div>
    </form>
  );
}

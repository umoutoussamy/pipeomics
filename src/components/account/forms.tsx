"use client";

import { useActionState, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { correctToolAction, deleteAccountAction, reportAction, saveProfileAction } from "@/lib/actions";
import type { Correction, CorrectionField } from "@/lib/corrections";

const input = "min-h-11 px-3 rounded-xl border border-bd bg-sf w-full";

export function SubmitButton({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="self-start min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer disabled:opacity-50">
      {children}
    </button>
  );
}

export function ProfileForm({ name, organisation }: { name: string; organisation: string }) {
  const [state, action] = useActionState(saveProfileAction, null);
  return (
    <form action={action} className="flex flex-col gap-3 max-w-md">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Name
        <input name="name" defaultValue={name} maxLength={100} autoComplete="name" className={`${input} font-normal`} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Organisation (optional)
        <input name="organisation" defaultValue={organisation} maxLength={200} autoComplete="organization" placeholder="University, institute or company" className={`${input} font-normal`} />
      </label>
      <div className="flex items-center gap-3">
        <SubmitButton>Save changes</SubmitButton>
        <span role="status" className="text-sm text-ac">{state?.saved && "Saved."}</span>
      </div>
    </form>
  );
}

export function DeleteAccount() {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" onClick={() => setAsking(true)} className="min-h-11 px-4 rounded-xl border border-bd font-medium cursor-pointer hover:bg-rds hover:text-rd">
        Delete my account
      </button>
    );
  }
  return (
    <form action={deleteAccountAction} className="basis-full rounded-xl bg-rds p-4 flex flex-col gap-3">
      <p className="m-0" role="alert">
        <strong>Delete your account for good?</strong> Your profile and your pipelines are erased. This cannot be undone.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="min-h-11 px-4 rounded-xl bg-rd text-sf font-semibold cursor-pointer">Delete everything</button>
        <button type="button" onClick={() => setAsking(false)} className="min-h-11 px-4 rounded-xl border border-bd bg-sf font-medium cursor-pointer">Keep my account</button>
      </div>
    </form>
  );
}

export function ReportForm({ toolId, toolName, kinds }: { toolId: string; toolName: string; kinds: Record<string, string> }) {
  const [state, action] = useActionState(reportAction, null);
  if (state?.sent) {
    return (
      <p role="status" className="m-0">
        Thank you. A moderator will check the {toolName} page. <a className="link" href={`/tools/${encodeURIComponent(toolId)}`}>Back to {toolName}</a>
      </p>
    );
  }
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="tool" value={toolId} />
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        What is the problem?
        <select name="kind" className={`${input} font-normal`}>
          {Object.entries(kinds).map(([id, label]) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        What should change?
        <textarea name="message" required maxLength={2000} rows={5} placeholder="Tell us the right information, with a link to a source if you have one." className={`${input} py-2 font-normal`} />
      </label>
      {state?.error && <p role="alert" className="m-0 text-sm text-rd">{state.error}</p>}
      <SubmitButton>Send the report</SubmitButton>
    </form>
  );
}

const LABELS: Record<CorrectionField, string> = {
  description: "Description",
  homepage: "Official website",
  license: "License",
  conda: "Bioconda package",
  inputs: "Reads (formats, separated by commas)",
  outputs: "Writes (formats, separated by commas)",
};

const show = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(", ") : (v ?? ""));

export function CorrectionForm({ toolId, allowed, original, current }: { toolId: string; allowed: CorrectionField[]; original: Correction; current: Correction }) {
  const [state, action, pending] = useActionState(correctToolAction, null);
  // Controlled fields: React empties the others after each submission.
  const [values, setValues] = useState(() => Object.fromEntries(allowed.map((f) => [f, show(current[f] ?? original[f])])) as Record<CorrectionField, string>);
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="tool" value={toolId} />
      {allowed.map((f) => {
        const base = show(original[f]);
        const props = {
          id: `field-${f}`,
          name: f,
          value: values[f],
          onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [f]: e.target.value })),
          className: input,
          "aria-describedby": `help-${f}`,
          "aria-invalid": !!state?.errors?.[f],
        };
        return (
          <div key={f} className="flex flex-col gap-1.5">
            <label htmlFor={`field-${f}`} className="text-sm font-medium">{LABELS[f]}</label>
            {f === "description" ? <textarea rows={6} {...props} className={`${input} py-2`} /> : <input {...props} />}
            <span id={`help-${f}`} className="text-xs text-mu">
              {state?.errors?.[f] && <span role="alert" className="block text-rd text-sm">{state.errors[f]}</span>}
              {values[f].trim() !== base.trim() && (
                <>
                  Changed from the catalog{base ? "" : ", where it is empty"}.{" "}
                  <button type="button" onClick={() => setValues((v) => ({ ...v, [f]: base }))} className="text-ac underline cursor-pointer">
                    Put the catalog value back
                  </button>
                </>
              )}
            </span>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer disabled:opacity-50">
          Publish the correction
        </button>
        <span role="status" className="text-sm text-ac">
          {state?.saved && !pending && <>Published. <a className="link" href={`/tools/${encodeURIComponent(toolId)}`}>See the page</a>. Reload it if it still shows the old text.</>}
        </span>
      </div>
    </form>
  );
}

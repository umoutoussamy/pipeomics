"use client";

import { useId, useState } from "react";
import { isChanged, settingLabel, settingProblem, type SettingValues } from "@/lib/settings";
import type { Setting } from "@/lib/types";

/** One setting: its name, its value, and a sentence that says how to choose. */
export function SettingField({ setting, values, onChange }: { setting: Setting; values?: SettingValues; onChange: (value: string) => void }) {
  const id = useId();
  const value = values?.[setting.id] ?? setting.default;
  const problem = settingProblem(setting, value);
  const field = {
    id,
    value,
    "aria-describedby": `${id}-help`,
    "aria-invalid": problem ? true : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange(e.target.value.trim()),
    className: `h-10 px-2 rounded-lg border bg-sf text-tx max-w-full ${problem ? "border-rd" : "border-bd"}`,
  };
  return (
    <div className="flex flex-col items-start gap-1 text-sm">
      <label htmlFor={id} className="font-medium">{setting.label}</label>
      {setting.kind === "choice" || setting.kind === "control" ? (
        <select {...field}>
          {setting.kind === "choice" ? (
            setting.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)
          ) : (
            <>
              <option value="">No control</option>
              <option value="yes">Yes, I have a control</option>
            </>
          )}
        </select>
      ) : (
        <input
          {...field}
          inputMode={setting.kind !== "number" ? "text" : setting.decimals ? "decimal" : "numeric"}
          placeholder={setting.kind === "size" ? "for example 4.6m" : setting.kind === "text" ? setting.format.replace(/^.*such as /, "for example ") : undefined}
          autoComplete="off"
          size={setting.kind === "text" ? 32 : 16}
        />
      )}
      {problem && <span role="alert" className="text-rd">{problem}</span>}
      <span id={`${id}-help`} className="text-xs text-mu">
        {setting.help}
        {isChanged(setting, values) && setting.default && (
          <>
            {" "}
            <button type="button" onClick={() => onChange(setting.default)} className="underline cursor-pointer">
              Back to the default: {settingLabel(setting, undefined)}
            </button>
          </>
        )}
      </span>
    </div>
  );
}

/** The settings of a step, closed until asked for. A mark says that some were changed. */
export function StepSettings({
  settings,
  values,
  toolName,
  onChange,
}: {
  settings: Setting[];
  values?: SettingValues;
  toolName: string;
  onChange: (id: string, value: string) => void;
}) {
  const id = useId();
  const problem = settings.some((s) => settingProblem(s, values?.[s.id]));
  const [open, setOpen] = useState(false);
  const changed = settings.filter((s) => isChanged(s, values)).length;
  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Settings of ${toolName}`}
        onClick={() => setOpen(!open)}
        className="min-h-9 px-3 rounded-lg border border-bd text-sm font-medium cursor-pointer hover:bg-sf2 inline-flex items-center gap-2"
      >
        Settings
        {problem ? (
          <span className="text-rd text-xs">needs a value</span>
        ) : (
          changed > 0 && <span className="rounded-full bg-acs text-ac text-xs px-2 py-0.5">{changed} changed</span>
        )}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={open ? "rotate-180" : ""}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div id={id} className="flex flex-col gap-4 rounded-xl bg-sf2 p-3 self-stretch">
          {settings.map((s) => (
            <SettingField key={s.id} setting={s} values={values} onChange={(v) => onChange(s.id, v)} />
          ))}
        </div>
      )}
    </div>
  );
}

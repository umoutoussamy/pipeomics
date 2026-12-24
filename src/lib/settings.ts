import type { Setting, Tool, ToolSetting } from "./types";

/** Values chosen by the user, by setting id. A missing or impossible value counts as the default. */
export type SettingValues = Record<string, string>;

/** Why a value cannot be used, or null when it can. */
export function settingProblem(setting: Setting, value: string | undefined): string | null {
  const v = value ?? setting.default;
  switch (setting.kind) {
    case "choice":
      return setting.options.some((o) => o.value === v) ? null : "Choose one of the values of the list.";
    case "number":
      return (setting.decimals ? /^\d{1,9}(\.\d{1,12})?$/ : /^\d{1,9}$/).test(v) && +v >= setting.min && +v <= setting.max
        ? null
        : `Give a ${setting.decimals ? "" : "whole "}number from ${setting.min} to ${setting.max}.`;
    case "text":
      if (v === "") return setting.required ? "This tool needs it to start." : null;
      return new RegExp(`^(?:${setting.pattern})$`).test(v) ? null : `Give ${setting.format}.`;
    case "size":
      if (v === "") return setting.required ? "This tool needs it to start." : null;
      return /^\d{1,12}(\.\d{1,6})?[kmg]?$/i.test(v) && parseFloat(v) > 0 ? null : "Give a number of bases, such as 4600000, 4.6m or 3.1g.";
    case "control":
      return v === "" || v === "yes" ? null : "Choose one of the values.";
  }
}

export function isChanged(setting: Setting, values: SettingValues | undefined): boolean {
  const v = values?.[setting.id];
  return v !== undefined && v !== setting.default;
}

/** What a setting becomes in the command. Only values that pass the check above are ever written in a script. */
export function settingText({ setting, text }: ToolSetting, values: SettingValues | undefined): string {
  const v = usedValue(setting, values);
  if (typeof text !== "string") return text[v] ?? "";
  return v === "" ? "" : text.replaceAll("{value}", v).replaceAll("{fraction}", String(+(+v / 100).toFixed(6)));
}

/** The value in use: the default when nothing was chosen, or when the choice is impossible. */
function usedValue(setting: Setting, values: SettingValues | undefined): string {
  const value = values?.[setting.id];
  return value !== undefined && !settingProblem(setting, value) ? value : setting.default;
}

/** The value in use, as a person reads it. */
export function settingLabel(setting: Setting, values: SettingValues | undefined): string {
  const v = usedValue(setting, values);
  if (setting.kind === "choice") return setting.options.find((o) => o.value === v)?.label ?? v;
  if (setting.kind === "control") return v ? "yes" : "no";
  return v || "not given";
}

/** The command as an example: with the defaults, and a made-up value where the user has to give one. */
export function exampleCommand(tool: Tool, command: string): string {
  return (tool.settings ?? []).reduce((c, s) => {
    const { id, kind } = s.setting;
    const example = kind === "size" ? "4.6m" : kind === "text" ? s.setting.format.replace(/^.*such as /, "") : "";
    const values = "required" in s.setting && s.setting.required && !s.setting.default ? { [id]: example } : undefined;
    return c.replaceAll(`{set.${id}}`, () => settingText(s, values));
  }, command);
}

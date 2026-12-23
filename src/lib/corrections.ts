import { formats } from "./catalog";

/** Fields of a tool page that a moderator can correct. An absent field keeps the value of the catalog. */
export interface Correction {
  description?: string;
  homepage?: string;
  license?: string;
  conda?: string;
  inputs?: string[];
  outputs?: string[];
}

export type CorrectionField = keyof Correction;

/** The formats of hand-checked tools also drive the builder, so they are only changed in data/tools.ts. */
export const HAND_CHECKED_FIELDS: CorrectionField[] = ["description", "homepage", "license"];
export const IMPORTED_FIELDS: CorrectionField[] = [...HAND_CHECKED_FIELDS, "conda", "inputs", "outputs"];

/** "FASTQ, bam" becomes format ids when we have a page for the format, and stays as typed otherwise. */
export function parseFormats(text: string): string[] {
  const names = text.split(",").map((s) => s.trim()).filter(Boolean);
  return [...new Set(names.map((n) => formats.find((f) => f.id === n.toLowerCase() || f.name.toLowerCase() === n.toLowerCase())?.id ?? n))];
}

export type CorrectionErrors = Partial<Record<CorrectionField, string>>;

/** Reads the correction form. Only the values that differ from the catalog are kept. */
export function parseCorrection(
  read: (field: CorrectionField) => string,
  original: Correction,
  allowed: CorrectionField[],
): { fields: Correction; errors: CorrectionErrors } {
  const fields: Correction = {};
  const errors: CorrectionErrors = {};
  for (const field of allowed) {
    const value = read(field).trim();
    if (field === "inputs" || field === "outputs") {
      // Compared as text first: a few source names contain a comma.
      if (value === (original[field] ?? []).join(", ")) continue;
      const list = parseFormats(value);
      if (list.length > 40 || list.some((f) => f.length > 80)) errors[field] = "Too many formats, or a name is too long.";
      else if (list.length && list.join() !== (original[field] ?? []).join()) fields[field] = list;
      continue;
    }
    if (!value || value === (original[field] ?? "").trim()) continue;
    if (value.length > (field === "description" ? 5000 : 500)) errors[field] = "Too long.";
    else if (field === "homepage" && !isWebAddress(value)) errors[field] = "Enter a full address that starts with https:// or http://.";
    else if (field === "conda" && !/^[a-z0-9][a-z0-9._-]*$/.test(value)) errors[field] = "Enter only the package name, for example samtools.";
    else fields[field] = value;
  }
  return { fields, errors };
}

function isWebAddress(value: string): boolean {
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

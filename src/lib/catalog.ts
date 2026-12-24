import { formats } from "./data/formats";
import { tools } from "./data/tools";
import { converters, impossible } from "./data/converters";
import { templates } from "./data/templates";
import type { Format, Tool, Converter, PipelineTemplate } from "./types";

export { formats, tools, converters, templates };

const formatById = new Map(formats.map((f) => [f.id, f]));
const toolById = new Map(tools.map((t) => [t.id, t]));
const converterById = new Map(converters.map((c) => [c.id, c]));
const templateById = new Map(templates.map((t) => [t.id, t]));

export function getFormat(id: string): Format | undefined {
  return formatById.get(id);
}
export function getTool(id: string): Tool | undefined {
  return toolById.get(id);
}
export function getConverter(id: string): Converter | undefined {
  return converterById.get(id);
}
export function getTemplate(id: string): PipelineTemplate | undefined {
  return templateById.get(id);
}

export function formatName(id: string): string {
  return formatById.get(id)?.name ?? id.toUpperCase();
}

export function toolsReading(formatId: string): Tool[] {
  return tools.filter((t) => t.inputs.includes(formatId) || t.extraInputs?.some((x) => x.formats.includes(formatId)));
}
export function toolsWriting(formatId: string): Tool[] {
  return tools.filter((t) => t.outputs.includes(formatId));
}

/** What the next step can receive: the outputs, plus the untouched input after a report-only tool. */
function passesOn(tool: Tool): string[] {
  return tool.reportOnly ? [...tool.outputs, ...tool.inputs] : tool.outputs;
}

/** Tools that can directly consume what this tool passes on. */
export function toolsAfter(tool: Tool): Tool[] {
  const formats = passesOn(tool);
  return tools.filter((t) => t.id !== tool.id && t.inputs.some((f) => formats.includes(f)));
}
/** Tools that pass on something this tool can directly consume. */
export function toolsBefore(tool: Tool): Tool[] {
  return tools.filter((t) => t.id !== tool.id && passesOn(t).some((f) => tool.inputs.includes(f)));
}

export function impossibleReason(from: string, to: string): string | undefined {
  return impossible.find((i) => i.from === from && (i.to === to || i.to === "*"))?.reason;
}

/** Guess a format from a file name, using the longest matching extension. */
export function detectFormat(fileName: string): Format | undefined {
  const lower = fileName.toLowerCase();
  let best: { f: Format; len: number } | undefined;
  for (const f of formats) {
    for (const ext of f.extensions) {
      if (lower.endsWith(ext.toLowerCase()) && (!best || ext.length > best.len)) best = { f, len: ext.length };
    }
  }
  return best?.f;
}

"use client";

import { useState } from "react";

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }
  return (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-xs font-semibold text-mu uppercase tracking-wider">{label}</span>}
      <div className="flex items-start gap-2 bg-sf2 border border-bd rounded-xl p-3">
        <pre className="m-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-pre-wrap break-all">{code}</pre>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 min-h-9 px-3 rounded-lg border border-bd bg-sf text-sm cursor-pointer hover:bg-bg"
          aria-label={label ? `Copy ${label}` : "Copy"}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

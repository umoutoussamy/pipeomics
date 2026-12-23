"use client";

import { useEffect, useRef } from "react";
import { formatName } from "@/lib/catalog";
import type { Converter } from "@/lib/types";

export interface LossRequest {
  converters: Converter[];
  onConfirm: () => void;
}

/**
 * Warns before a conversion that loses information.
 * The user decides: cancel, or continue knowingly.
 */
export function LossDialog({ request, onClose }: { request: LossRequest; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const lossy = request.converters.filter((c) => c.loss);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="loss-title"
      aria-describedby="loss-desc"
      className="m-auto max-w-lg w-[calc(100%-2rem)] rounded-2xl border border-or bg-sf text-tx p-6 backdrop:bg-black/50"
    >
      <div className="flex items-start gap-3 mb-3">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--or)" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0">
          <path d="M12 3l10 18H2z" />
          <path d="M12 10v5M12 18h.01" />
        </svg>
        <h2 id="loss-title" className="font-display text-xl font-semibold m-0">
          This conversion loses information
        </h2>
      </div>
      <div id="loss-desc" className="flex flex-col gap-3 mb-4">
        {lossy.map((c) => (
          <div key={c.id} className="bg-ors text-or rounded-xl p-3 text-sm">
            <span className="font-semibold">
              {formatName(c.from)} → {formatName(c.to)} ({c.tool}):{" "}
            </span>
            {c.loss}
          </div>
        ))}
        <p className="m-0 text-sm text-mu">
          You can continue if this information is not needed for the rest of your analysis. The converter will stay marked in the pipeline.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 justify-end">
        <button type="button" onClick={() => ref.current?.close()} className="min-h-11 px-4 rounded-xl border border-bd cursor-pointer hover:bg-sf2" autoFocus>
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            request.onConfirm();
            ref.current?.close();
          }}
          className="min-h-11 px-4 rounded-xl bg-or text-sf font-semibold cursor-pointer"
        >
          Continue anyway
        </button>
      </div>
    </dialog>
  );
}

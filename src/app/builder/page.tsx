import type { Metadata } from "next";
import { Suspense } from "react";
import { Builder } from "@/components/builder/Builder";

export const metadata: Metadata = { title: "Pipeline builder" };

export default function BuilderPage() {
  return (
    <>
      <div className="bg-ors text-or text-sm">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 py-2">
          Preview: the builder is a Pro feature, open to everyone while PipeOmics is in development.
        </div>
      </div>
      <Suspense fallback={<p className="mx-auto max-w-7xl px-4 sm:px-8 py-8 text-mu">Loading the builder…</p>}>
        <Builder />
      </Suspense>
    </>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-bd mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-7 flex flex-wrap gap-x-8 gap-y-3 justify-between text-mu text-sm">
        <span>
          <span className="font-display font-bold text-tx">PipeOmics</span> · The open atlas of bioinformatics tools
        </span>
        <span className="flex gap-5 flex-wrap">
          <Link className="link" href="/tools">Tool catalog</Link>
          <Link className="link" href="/formats">Formats</Link>
          <Link className="link" href="/pipelines">Ready-made pipelines</Link>
          <Link className="link" href="/pricing">Pricing</Link>
        </span>
      </div>
    </footer>
  );
}

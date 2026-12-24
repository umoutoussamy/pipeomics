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
          <Link className="link" href="/how-we-test">How we test tools</Link>
          <Link className="link" href="/pricing">Pricing</Link>
          <Link className="link" href="/terms">Terms</Link>
          <Link className="link" href="/privacy">Privacy</Link>
        </span>
        <span className="basis-full font-medium">For research use only. Not for diagnostic use.</span>
        <span className="basis-full text-xs">
          Tool data adapted from <a className="link" href="https://bio.tools" target="_blank" rel="noopener noreferrer">bio.tools</a> (<a className="link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>), <a className="link" href="https://bioconda.github.io" target="_blank" rel="noopener noreferrer">Bioconda</a> and Europe PMC.
        </span>
      </div>
    </footer>
  );
}

# PipeOmics

The open atlas of bioinformatics tools: one page per tool (install, input and output formats, example command, compatible tools), one page per file format, ready-made pipelines, and a pipeline builder that checks format compatibility between steps.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Search engines

Until the official launch, every page is sent with `noindex, nofollow` (meta tag and `X-Robots-Tag` header), so Google does not list the site. On launch day, add the environment variable `ALLOW_INDEXING=true` in Vercel (Settings > Environment Variables, Production) and redeploy. `robots.txt` stays open on purpose: blocking crawlers there would stop them from seeing the noindex.

## Where things are

- `src/lib/data/` holds the catalog: `tools.ts`, `formats.ts`, `converters.ts` (format converters, with what each one loses) and `templates.ts` (ready-made pipelines). Adding a tool means adding an entry to `tools.ts`.
- `data/catalog/` holds the full catalog (more than 45,000 records from bio.tools, Bioconda and publications), as compressed files read on the server by `src/lib/full-catalog.ts`. Do not edit them by hand: `scripts/build-catalog.py` regenerates them from the tool database. A tool of `tools.ts` always replaces the imported record.
- `src/lib/data/pipeline-ready.ts` lists the tools with the "Pipeline-ready" badge. Add a tool only after a real, successful run.
- `src/lib/pipeline.ts` is the builder engine: it checks each link of a pipeline, finds the cheapest chain of converters when formats do not match (lossless conversions are preferred), and exports a pipeline as a shell script.
- `src/components/builder/` is the builder UI. Any conversion that loses information opens a warning, and the user decides whether to continue.

## Not done yet

- Running analyses on a server (the Run button explains this and offers the shell script instead).
- Accounts and payments: the workspace stores pipelines in the browser, and prices are placeholders.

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
- `src/lib/data/pipeline-topics.ts` sorts the ready-made pipelines by research topic and by result. Add an entry there for each new template.
- `data/catalog/` holds the full catalog (more than 45,000 records from bio.tools, Bioconda and publications), as compressed files read on the server by `src/lib/full-catalog.ts`. Do not edit them by hand: `scripts/build-catalog.py` regenerates them from the tool database. A tool of `tools.ts` always replaces the imported record.
- `data/official-facts.json` holds facts read in the official documentation of imported tools (each with its source and the sentence that supports it) and corrections of wrong imported values. `scripts/build-catalog.py` applies it last. To complete a record, add it there and run the script again.
- `src/lib/data/pipeline-ready.ts` lists the tools with the "Pipeline-ready" badge. Add a tool only after a real, successful run.
- `src/lib/pipeline.ts` is the builder engine: it checks each link of a pipeline, finds the cheapest chain of converters when formats do not match (lossless conversions are preferred), and exports a pipeline as a shell script.
- A pipeline can end in branches, and a branch can split once more (`Line` in `src/lib/pipeline.ts`, `branches` in `templates.ts`). In the script, the shared steps run once, then each branch runs in its own folder. A command of `tools.ts` that reads the reports of earlier steps uses `{logs}`. `src/lib/pipeline-edits.ts` holds the changes the builder can make.
- `src/lib/assistant.ts` answers "What do you want to learn from your data?" in the builder, in the browser and without AI: rules for the usual questions, then a search in the words of the ready-made pipelines. A new pipeline is found by that search; add a rule when it should be the first answer to a question.
- `src/components/builder/` is the builder UI. Any conversion that loses information opens a warning, and the user decides whether to continue.

## Accounts

Accounts need a Postgres database (Neon) and the variables listed in `.env.example`. Without them the site still works: the builder is open and pipelines are saved in the browser. Each way to sign in (Google, link by email) appears once its own variables are set.

```bash
cp .env.example .env.local   # fill it in
npm run db:migrate           # creates or updates the tables
```

- `db/migrations/` holds the tables. Add a new numbered file for each change, never edit one that was applied.
- `src/lib/server/auth.ts` configures [Better Auth](https://better-auth.com), which handles sign-in and sessions.
- `src/lib/server/accounts.ts` says who is signed in and what their role is. Every page and every action of `src/lib/actions.ts` checks it on the server.
- Roles: `user`, `moderator` (reports, corrections of tool pages, list of people) and `admin` (also roles and activity log). The first admin is set in the database: `update users set role = 'admin' where email = '...'`.
- Corrections made by moderators are stored in `tool_corrections` and shown over the catalog on the tool page. The search list keeps the catalog text.

## Not done yet

- Running analyses on a server (the Run button explains this and offers the shell script instead).
- Payments, teams, and sign-in with ORCID.

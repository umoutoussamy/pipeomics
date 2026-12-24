import type { Metadata } from "next";
import Link from "next/link";
import { CompleteBadge, ReadyBadge } from "@/components/badges";
import { Card, Container, PageHeader } from "@/components/ui";
import { tools } from "@/lib/catalog";
import { isPipelineReady } from "@/lib/data/pipeline-ready";
import { NOT_READY } from "@/lib/data/tool-tests";

export const metadata: Metadata = {
  title: "How we test tools",
  description: "What the Pipeline-ready badge means, what we check before giving it, and what it does not promise.",
};

const CRITERIA = [
  ["It installs", "We install the tool on a Linux machine and note the exact version."],
  ["It connects", "The builder knows the formats it reads and writes, so it can be linked to other tools."],
  ["It runs", "We run it with the command our builder writes, alone or inside a pipeline, until it finishes."],
  ["It gives a sensible result", "We check what comes out, against a known answer whenever there is one: a published genome, mutations we planted ourselves, or simulated data."],
];

const LIMITS = [
  ["A perfect result on your data", "Each tool was tried on a few datasets, often small ones: bacteria, yeast, one human chromosome or simulated data. Your organism, your sequencing machine or your sample size may behave differently."],
  ["The best tool for your question", "The badge says that the tool works here. It does not rank it against the others."],
  ["Every option", "We test the commands and settings of the builder, not every option the tool offers."],
  ["Later versions", "The test holds for the version written on the tool page. A newer one may behave differently."],
  ["A run on our servers", "Today the builder gives you a script to run on your own machine."],
];

export default function HowWeTestPage() {
  const ready = tools.filter((t) => isPipelineReady(t.id)).length;
  const without = tools.filter((t) => !isPipelineReady(t.id));
  return (
    <>
      <PageHeader title="How we test tools">
        <p className="m-0 text-lg text-mu max-w-3xl">
          Pipeline-ready means that we ran the tool ourselves and checked what came out. {ready.toLocaleString("en")} of the {tools.length.toLocaleString("en")} tools in the builder have the badge today.
        </p>
        <p className="m-0">
          <Link className="link" href="/tools?badge=ready">See the Pipeline-ready tools</Link>
        </p>
      </PageHeader>
      <Container className="py-10">
        <div className="max-w-3xl flex flex-col gap-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:m-0 [&_p]:m-0">
          <section className="flex flex-col gap-4">
            <h2>What a tool must do to get the badge</h2>
            <ol className="list-none m-0 p-0 flex flex-col gap-4">
              {CRITERIA.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden="true" className="font-mono w-8 h-8 shrink-0 rounded-lg grid place-items-center bg-acs text-ac font-medium">{i + 1}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-semibold">{title}</span>
                    <span className="text-mu">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p>
              Each tool page shows its own test: the version, the date, the data and the result, weak points included. <Link className="link" href="/tools/bowtie2#test">See the test of Bowtie2</Link>
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2>What the badge does not promise</h2>
            <dl className="m-0 flex flex-col gap-4">
              {LIMITS.map(([title, text]) => (
                <div key={title} className="flex flex-col gap-0.5">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="m-0 text-mu">{text}</dd>
                </div>
              ))}
            </dl>
            <p>Before you rely on a result, run the pipeline on a sample whose answer you know.</p>
          </section>

          <section id="complete" className="flex flex-col gap-4 scroll-mt-20">
            <h2>Pipeline-ready or Complete?</h2>
            <p>The two badges are independent. A tool can have both, one or none.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="flex flex-col items-start gap-2">
                <ReadyBadge />
                <span className="font-semibold">About the tool</span>
                <span className="text-mu">We ran it and checked its result.</span>
              </Card>
              <Card className="flex flex-col items-start gap-2">
                <CompleteBadge />
                <span className="font-semibold">About the page</span>
                <span className="text-mu">The install, the license, the formats and an article are all documented. We may never have run the tool.</span>
              </Card>
            </div>
          </section>

          {without.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2>In the builder, without the badge</h2>
              <p>You can use these tools in a pipeline, but we have not confirmed that they work well there.</p>
              <ul className="list-none m-0 p-0 flex flex-col gap-3">
                {without.map((t) => (
                  <li key={t.id}>
                    <Link className="link font-semibold" href={`/tools/${t.id}`}>{t.name}</Link>
                    <span className="text-mu"> {NOT_READY[t.id] ?? "Not tested yet."}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Container>
    </>
  );
}

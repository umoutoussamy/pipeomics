import Link from "next/link";
import { getConverter, getTool } from "@/lib/catalog";
import { ConversionLabel, ConverterMark, LossTag } from "../converter";
import { Arrow, Card, Container, FormatChip } from "../ui";

/** A real pipeline of the catalog, shown read-only. */
const EXAMPLE = { input: "bam", converter: "bam-fastq", tools: ["fastp", "kraken2"] };

/** What visitors see instead of the builder: why they need an account, and what they will get. */
export function BuilderGate({ next }: { next: string }) {
  const converter = getConverter(EXAMPLE.converter);
  const steps = EXAMPLE.tools.map((id) => getTool(id)!);
  return (
    <Container className="py-10 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-bold m-0">Pipeline builder</h1>
        <p className="m-0 text-lg text-mu max-w-2xl">Pick your tools, and PipeOmics checks that each one can read what the previous one writes.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] items-start">
        <Card className="p-6 sm:p-8 flex flex-col gap-4">
          <h2 className="font-display text-2xl font-semibold m-0">Sign in to start building</h2>
          <p className="m-0 text-mu">The builder is free. It needs an account so your pipelines are saved.</p>
          <Link href={`/sign-in?next=${encodeURIComponent(next)}`} className="inline-flex items-center justify-center min-h-12 px-4 rounded-xl bg-ac text-sf font-semibold hover:opacity-90">
            Sign in or create an account
          </Link>
          <p className="m-0 text-sm text-mu">You come straight back to the builder afterwards.</p>
        </Card>
        <section aria-labelledby="example" className="flex flex-col gap-3 min-w-0">
          <h2 id="example" className="font-display text-xl font-semibold m-0">Example: contamination check</h2>
          <span className="flex items-center gap-2 text-sm text-mu">Starts from <FormatChip id={EXAMPLE.input} /></span>
          {converter && (
            <div className="self-start max-w-full rounded-3xl bg-cvs py-1.5 pl-1.5 pr-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <ConverterMark />
              <ConversionLabel c={converter} />
              <span className="text-xs text-mu">Converter, added for you</span>
              {converter.loss && <LossTag />}
            </div>
          )}
          {steps.map((t, i) => (
            <Card key={t.id} className="flex items-center gap-3">
              <span className="font-mono w-7 h-7 shrink-0 rounded-lg grid place-items-center bg-acs text-ac text-sm">{i + 1}</span>
              <span className="flex flex-col">
                <span className="font-semibold">{t.name}</span>
                <span className="text-sm text-mu">{t.summary}</span>
              </span>
            </Card>
          ))}
          <span className="flex items-center gap-2 text-sm text-mu">
            <Arrow /> Gives you <FormatChip id={steps[steps.length - 1].outputs[0]} on />
          </span>
          <Link className="link" href="/pipelines">See the ready-made pipelines</Link>
        </section>
      </div>
    </Container>
  );
}

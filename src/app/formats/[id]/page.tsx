import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { converters, formats, getFormat, toolsReading, toolsWriting } from "@/lib/catalog";
import { countByFormat } from "@/lib/full-catalog";
import { impossible } from "@/lib/data/converters";
import { ConversionLabel, ConverterMark } from "@/components/converter";
import { Card, Container } from "@/components/ui";
import type { Tool } from "@/lib/types";

export function generateStaticParams() {
  return formats.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/formats/[id]">): Promise<Metadata> {
  const { id } = await params;
  const f = getFormat(id);
  return f ? { title: `${f.name} format`, description: f.summary } : {};
}

export default async function FormatPage({ params }: PageProps<"/formats/[id]">) {
  const { id } = await params;
  const format = getFormat(id);
  if (!format) notFound();
  const readers = toolsReading(id);
  const writers = toolsWriting(id);
  const { reads, writes } = countByFormat(id);
  const convs = converters.filter((c) => c.from === id || c.to === id);
  const cannot = impossible.filter((i) => i.from === id || i.to === id);

  return (
    <>
      <section className="border-b border-bd bg-sf">
        <Container className="py-10 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-mu">
            <Link className="link" href="/formats">Formats</Link> / {format.name}
          </nav>
          <h1 className="font-display text-4xl sm:text-[44px] leading-tight font-bold m-0">{format.fullName}</h1>
          <p className="m-0 text-lg text-mu max-w-3xl">{format.summary}</p>
          <div className="flex flex-wrap items-center gap-1.5 text-sm text-mu">
            Extensions:
            {format.extensions.map((e) => (
              <span key={e} className="chip">{e}</span>
            ))}
            <span className="ml-2">{format.binary ? "Binary file" : "Text file"}</span>
          </div>
        </Container>
      </section>

      <Container className="py-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-6 min-w-0">
          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold m-0">What it contains</h2>
            <p className="m-0">{format.description}</p>
            {format.example && (
              <>
                <span className="text-xs font-semibold text-mu uppercase tracking-wider">Example</span>
                <pre className="m-0 bg-sf2 border border-bd rounded-xl p-3 font-mono text-[13px] overflow-x-auto">{format.example}</pre>
              </>
            )}
            {format.specUrl && (
              <a className="link text-sm" href={format.specUrl} target="_blank" rel="noopener noreferrer">
                Read the specification
              </a>
            )}
          </Card>

          <Card className="grid gap-5 sm:grid-cols-2">
            <ToolColumn title={`Tools that read ${format.name}`} list={readers} more={{ n: reads, href: `/tools?input=${id}` }} />
            <ToolColumn title={`Tools that write ${format.name}`} list={writers} more={{ n: writes, href: `/tools?output=${id}` }} />
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-lg font-semibold m-0">Converters</h2>
            <p className="m-0 text-sm text-mu">They only change the file format. They run no analysis.</p>
            {convs.length === 0 && <p className="m-0 text-sm text-mu">No converter in the catalog yet.</p>}
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {convs.map((c) => (
                <li key={c.id} className="flex flex-col gap-1.5">
                  <span className="flex flex-wrap items-center gap-2 rounded-2xl bg-cvs py-1 pl-1 pr-3">
                    <ConverterMark />
                    <ConversionLabel c={c} linked />
                    <span className="text-xs text-mu">with {c.tool}</span>
                  </span>
                  {c.loss ? (
                    <span className="text-xs text-or bg-ors rounded-md px-2 py-1">Loses information: {c.loss}</span>
                  ) : (
                    <span className="text-xs text-mu pl-2">Lossless{c.note ? `. ${c.note}` : ""}</span>
                  )}
                </li>
              ))}
            </ul>
            {cannot.length > 0 && (
              <>
                <span className="text-sm font-semibold mt-2">Not possible</span>
                <ul className="list-none m-0 p-0 flex flex-col gap-2">
                  {cannot.map((i) => (
                    <li key={i.from + i.to} className="text-xs text-rd bg-rds rounded-md px-2 py-1">
                      {i.reason}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Card>
        </aside>
      </Container>
    </>
  );
}

function ToolColumn({ title, list, more }: { title: string; list: Tool[]; more: { n: number; href: string } }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-lg font-semibold m-0">{title}</h2>
      {list.length === 0 ? (
        <span className="text-sm text-mu">None in the catalog yet.</span>
      ) : (
        <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
          {list.map((t) => (
            <li key={t.id}>
              <Link className="link font-medium" href={`/tools/${t.id}`}>{t.name}</Link>
              <span className="text-sm text-mu"> · {t.category}</span>
            </li>
          ))}
        </ul>
      )}
      {more.n > list.length && (
        <Link className="link text-sm" href={more.href}>See all {more.n.toLocaleString("en")} in the catalog</Link>
      )}
    </div>
  );
}

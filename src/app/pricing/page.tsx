import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Pricing" };

const PLANS = [
  {
    name: "Free",
    price: "Free",
    blurb: "For anyone who wants to find tools and design an analysis.",
    features: ["Full tool and format catalog, without an account", "Pipeline builder with automatic format conversion", "Saved pipelines, on any computer"],
    cta: { label: "Open the builder", href: "/builder" },
  },
  {
    name: "Pro",
    price: "Coming soon",
    blurb: "For researchers who run analyses.",
    features: ["Everything in Free", "Analyses run on our servers", "Results and history of every analysis"],
    highlight: true,
  },
  {
    name: "Team",
    price: "Coming soon",
    blurb: "For labs, core facilities and companies.",
    features: ["Everything in Pro", "Shared pipelines and results", "Shared credits, with a limit for each member"],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing">
        <p className="m-0 text-mu max-w-2xl">
          The catalog is open to everyone. Building and saving pipelines is free with an account. Paid plans will run your analyses, and are not open yet.
        </p>
      </PageHeader>
      <Container className="py-8 grid gap-4 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`bg-sf border rounded-2xl p-6 flex flex-col gap-3 ${p.highlight ? "border-or border-2" : "border-bd"}`}>
            <span className="font-display text-xl font-semibold">{p.name}</span>
            <span className="font-display text-3xl font-bold">{p.price}</span>
            <span className="text-mu">{p.blurb}</span>
            <ul className="m-0 pl-5 flex flex-col gap-1.5 flex-1">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {p.cta && (
              <Link href={p.cta.href} className="inline-flex justify-center items-center min-h-11 px-4 rounded-xl font-semibold border border-bd hover:bg-sf2">
                {p.cta.label}
              </Link>
            )}
          </div>
        ))}
      </Container>
    </>
  );
}

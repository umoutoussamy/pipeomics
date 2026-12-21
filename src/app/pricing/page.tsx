import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Pricing" };

const PLANS = [
  {
    name: "Free",
    price: "Free",
    blurb: "For anyone looking for a tool.",
    features: ["Full tool and format catalog", "Install commands and examples", "Ready-made pipeline descriptions"],
    cta: { label: "Browse the catalog", href: "/tools" },
  },
  {
    name: "Pro",
    price: "[PRICE] / month",
    blurb: "For researchers who run analyses.",
    features: ["Pipeline builder with automatic format conversion", "Saved pipelines and history", "Included compute: [QUOTA]"],
    cta: { label: "Try the builder", href: "/builder" },
    highlight: true,
  },
  {
    name: "Lab / Institution",
    price: "[PRICE]",
    blurb: "For teams and core facilities.",
    features: ["Everything in Pro", "Shared workspaces and quotas", "Priority support"],
    cta: { label: "Contact us", href: "#" },
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing">
        <p className="m-0 text-mu max-w-2xl">The catalog stays free. Pro adds the pipeline builder and compute. Prices are not set yet.</p>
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
            <Link href={p.cta.href} className={`inline-flex justify-center items-center min-h-11 px-4 rounded-xl font-semibold ${p.highlight ? "bg-or text-sf" : "border border-bd"}`}>
              {p.cta.label}
            </Link>
          </div>
        ))}
      </Container>
    </>
  );
}

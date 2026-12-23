import type { Metadata } from "next";
import { Suspense } from "react";
import { Builder } from "@/components/builder/Builder";
import { BuilderGate } from "@/components/builder/BuilderGate";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { getUser } from "@/lib/server/accounts";
import { getPipeline } from "@/lib/server/pipelines";

export const metadata: Metadata = { title: "Pipeline builder" };

export default function BuilderPage({ searchParams }: PageProps<"/builder">) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-7xl px-4 sm:px-8 py-8 text-mu">Loading the builder…</p>}>
      {ACCOUNTS_ENABLED ? <AccountBuilder searchParams={searchParams} /> : <Builder accounts={false} />}
    </Suspense>
  );
}

async function AccountBuilder({ searchParams }: Pick<PageProps<"/builder">, "searchParams">) {
  const params = await searchParams;
  const user = await getUser();
  if (!user) {
    // Come back to the same tool or template after signing in.
    const query = new URLSearchParams(Object.entries(params).flatMap(([k, v]) => (typeof v === "string" ? [[k, v]] : []))).toString();
    return <BuilderGate next={query ? `/builder?${query}` : "/builder"} />;
  }
  const saved = typeof params.saved === "string" ? await getPipeline(user.id, params.saved) : undefined;
  return <Builder accounts saved={saved} />;
}

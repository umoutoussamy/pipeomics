import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { SignInForm } from "@/components/account/SignInForm";
import { Card, Container } from "@/components/ui";
import { ACCOUNTS_ENABLED, SIGN_IN_METHODS } from "@/lib/auth-config";
import { safeNext } from "@/lib/safe-next";
import { getUser } from "@/lib/server/accounts";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return (
    <Container className="py-12 grid gap-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start">
      <Suspense fallback={<Card className="p-8 min-h-96 text-mu">Loading…</Card>}>
        <SignIn searchParams={searchParams} />
      </Suspense>
      <section className="flex flex-col gap-5 lg:pt-8 lg:pl-6">
        <h2 className="font-display text-2xl font-semibold m-0">Build pipelines and keep them, for free</h2>
        <Benefit title="Use the pipeline builder">Chain tools together. Formats are converted for you.</Benefit>
        <Benefit title="Save your pipelines">Open them again on any computer.</Benefit>
        <p className="m-0 text-mu">
          The <Link className="link" href="/tools">tool catalog</Link> stays open to everyone, without an account.
        </p>
      </section>
    </Container>
  );
}

async function SignIn({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const { next, error, from } = await searchParams;
  const target = safeNext(next);
  if (await getUser()) redirect(target);
  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      {error && (
        <p role="alert" className="m-0 rounded-xl bg-rds text-rd p-3 text-sm">
          {from === "link"
            ? "This link has expired or was already used. Sign-in links work once, for one hour. Ask for a new one and use the latest email you receive."
            : "Sign-in did not finish. Please try again."}
        </p>
      )}
      <SignInForm methods={SIGN_IN_METHODS} next={target}>
        <h1 className="font-display text-3xl font-bold m-0">Sign in to PipeOmics</h1>
        <p className="m-0 text-mu">First time here? This also creates your account.</p>
      </SignInForm>
    </Card>
  );
}

function Benefit({ title, children }: { title: string; children: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-semibold">{title}</span>
      <span className="text-mu">{children}</span>
    </div>
  );
}

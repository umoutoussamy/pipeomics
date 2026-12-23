import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ImportPipelines } from "@/components/account/ImportPipelines";
import { SubmitButton } from "@/components/account/forms";
import { Card, Container } from "@/components/ui";
import { finishWelcomeAction } from "@/lib/actions";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { safeNext } from "@/lib/safe-next";
import { requireUser } from "@/lib/server/accounts";

export const metadata: Metadata = { title: "Welcome" };

/** Shown once, right after the account is created. */
export default function WelcomePage({ searchParams }: PageProps<"/welcome">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return (
    <Container className="py-12 max-w-2xl flex flex-col gap-5">
      <h1 className="font-display text-4xl font-bold m-0">Welcome to PipeOmics</h1>
      <Suspense fallback={<p className="m-0 text-mu">Loading…</p>}>
        <Welcome searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Welcome({ searchParams }: Pick<PageProps<"/welcome">, "searchParams">) {
  const next = safeNext((await searchParams).next);
  const user = await requireUser("/welcome");
  if (user.welcomed) redirect(next);
  return (
    <>
      <p className="m-0 text-mu">Your account is ready: {user.email}</p>
      <ImportPipelines />
      <Card>
        <form action={finishWelcomeAction} className="flex flex-col gap-3">
          <input type="hidden" name="next" value={next} />
          <label htmlFor="name" className="font-medium">What should we call you? (optional)</label>
          <input id="name" name="name" defaultValue={user.name} maxLength={100} autoComplete="name" className="h-12 px-3 rounded-xl border border-bd bg-sf" />
          <SubmitButton>Continue</SubmitButton>
        </form>
      </Card>
    </>
  );
}

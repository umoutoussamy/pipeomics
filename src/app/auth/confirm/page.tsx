import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Card, Container } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Confirm sign-in", referrer: "no-referrer" };

/** Opened from the email. The button uses the link, so that a mail filter that opens the page does not. */
export default function ConfirmPage({ searchParams }: PageProps<"/auth/confirm">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return (
    <Container className="py-16 flex justify-center">
      <Card className="p-8 max-w-md w-full flex flex-col gap-4">
        <h1 className="font-display text-3xl font-bold m-0">Welcome to PipeOmics</h1>
        <p className="m-0 text-mu">One last click to sign in on this device.</p>
        <Suspense fallback={<div className="min-h-12" />}>
          <ConfirmForm searchParams={searchParams} />
        </Suspense>
      </Card>
    </Container>
  );
}

async function ConfirmForm({ searchParams }: Pick<PageProps<"/auth/confirm">, "searchParams">) {
  const { token, next } = await searchParams;
  const target = safeNext(next);
  return (
    <form action="/api/auth/magic-link/verify" method="get">
      <input type="hidden" name="token" value={typeof token === "string" ? token : ""} />
      <input type="hidden" name="callbackURL" value={target} />
      <input type="hidden" name="newUserCallbackURL" value={`/welcome?next=${encodeURIComponent(target)}`} />
      <input type="hidden" name="errorCallbackURL" value={`/sign-in?next=${encodeURIComponent(target)}&from=link`} />
      <button type="submit" className="w-full min-h-12 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer">
        Sign in
      </button>
    </form>
  );
}

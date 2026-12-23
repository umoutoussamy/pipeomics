import type { Metadata } from "next";
import { ImportPipelines } from "@/components/account/ImportPipelines";
import { MyPipelines } from "@/components/account/MyPipelines";
import { AccountShell } from "@/components/account/Shells";
import { Workspace } from "@/components/Workspace";
import { Container, PageHeader } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { requireUser } from "@/lib/server/accounts";
import { listPipelines } from "@/lib/server/pipelines";

export const metadata: Metadata = { title: "My pipelines" };

export default function WorkspacePage() {
  if (ACCOUNTS_ENABLED) {
    return (
      <AccountShell title="My pipelines">
        <Pipelines />
      </AccountShell>
    );
  }
  return (
    <>
      <PageHeader title="My workspace">
        <p className="m-0 text-mu max-w-2xl">
          Your saved pipelines. Accounts are not available yet, so pipelines are kept in this browser only.
        </p>
      </PageHeader>
      <Container className="py-8">
        <Workspace />
      </Container>
    </>
  );
}

async function Pipelines() {
  const user = await requireUser("/workspace");
  return (
    <>
      <ImportPipelines />
      <MyPipelines list={await listPipelines(user.id)} />
    </>
  );
}

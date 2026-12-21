import type { Metadata } from "next";
import { PageHeader, Container } from "@/components/ui";
import { Workspace } from "@/components/Workspace";

export const metadata: Metadata = { title: "My workspace" };

export default function WorkspacePage() {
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

import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of use"><p className="m-0 text-mu">Last updated: 23 December 2026</p></PageHeader>
      <Container className="py-8">
        <div className="max-w-3xl flex flex-col gap-6 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:m-0 [&_section]:flex [&_section]:flex-col [&_section]:gap-2 [&_p]:m-0">
          <section>
            <h2>For research use only</h2>
            <p>PipeOmics is for research use only. It is not for diagnostic use, and it must not be used to make decisions about the care of a patient.</p>
          </section>
          <section>
            <h2>No patient data</h2>
            <p>Do not enter patient data or any information that identifies a patient, including in the names of your pipelines and in your reports.</p>
          </section>
          <section>
            <h2>Your account</h2>
            <p>You need an account to use the pipeline builder and to save pipelines. Give an email address that belongs to you, and keep access to it: it is how you sign in. You can delete your account at any time from the Account page.</p>
          </section>
          <section>
            <h2>Your pipelines</h2>
            <p>The pipelines you build are yours. They are private to your account.</p>
          </section>
          <section>
            <h2>The catalog and the tools</h2>
            <p>The tools listed here belong to their authors and have their own licenses, which you must follow. The catalog is put together from public sources and may contain mistakes. Check commands and results before you rely on them.</p>
          </section>
          <section>
            <h2>Fair use</h2>
            <p>Do not try to access other people&apos;s accounts, to disturb the service, or to send abusive reports. An account that does so can be closed.</p>
          </section>
        </div>
      </Container>
    </>
  );
}

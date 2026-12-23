import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy"><p className="m-0 text-mu">Last updated: 23 December 2026</p></PageHeader>
      <Container className="py-8">
        <div className="max-w-3xl flex flex-col gap-6 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:m-0 [&_section]:flex [&_section]:flex-col [&_section]:gap-2 [&_p]:m-0 [&_ul]:m-0 [&_ul]:pl-5">
          <section>
            <h2>Without an account</h2>
            <p>You can read the whole catalog without an account. Your colour theme is remembered in your browser only.</p>
          </section>
          <section>
            <h2>With an account, we keep</h2>
            <ul>
              <li>your email address, and your name and organisation if you give them;</li>
              <li>if you sign in with Google: your name, your profile picture address and your Google account number, as Google sends them;</li>
              <li>the pipelines you save and the reports you send;</li>
              <li>for each session: its date, your IP address and your browser type, to protect your account.</li>
            </ul>
            <p>We use this only to run your account and to keep the service safe. We do not sell it and we do not use it for advertising.</p>
          </section>
          <section>
            <h2>Files</h2>
            <p>The builder reads only the name of the file you choose, inside your browser. The file is not sent to us.</p>
          </section>
          <section>
            <h2>Cookies</h2>
            <p>We only use the cookies needed to sign you in and keep you signed in. There is no advertising or audience tracking cookie.</p>
          </section>
          <section>
            <h2>Who can see it</h2>
            <p>Your pipelines are private. Our moderators can see your name, email address, organisation, plan and the reports you send, to help you and to handle them. They do not see your pipelines.</p>
          </section>
          <section>
            <h2>Where it is kept, and for how long</h2>
            <p>The account database is hosted by Neon in Frankfurt, Germany. The site is hosted by Vercel. An email provider delivers the sign-in links. Your data is kept until you delete your account; a copy can stay in short-term backups for a few hours after that.</p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>You can correct your details, download your data and delete your account yourself, from the Account page. You can also complain to your data protection authority, for example the CNIL in France.</p>
          </section>
        </div>
      </Container>
    </>
  );
}

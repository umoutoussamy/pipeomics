import type { ReactNode } from "react";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import type { Role } from "@/lib/server/accounts";
import { SideNav, type AccountLink } from "./AccountMenu";

const ACCOUNT: AccountLink[] = [
  { href: "/workspace", label: "My pipelines" },
  { href: "/account", label: "Account" },
];

function Shell({ label, links, title, children }: { label: string; links: AccountLink[]; title: string; children: ReactNode }) {
  return (
    <Container className="py-8 grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)] items-start">
      <SideNav label={label} links={links} />
      <div className="flex flex-col gap-5 min-w-0">
        <h1 className="font-display text-3xl sm:text-4xl font-bold m-0">{title}</h1>
        <Suspense fallback={<p className="m-0 text-mu">Loading…</p>}>{children}</Suspense>
      </div>
    </Container>
  );
}

export function AccountShell({ title, children }: { title: string; children: ReactNode }) {
  return <Shell label="Your account" links={ACCOUNT} title={title}>{children}</Shell>;
}

/** The pages check the role themselves: these links only help to move around. */
export function StaffShell({ title, role, children }: { title: string; role: Role; children: ReactNode }) {
  const links = [
    { href: "/staff", label: "Reports" },
    { href: "/staff/tool", label: "Correct a page" },
    { href: "/staff/people", label: "People" },
    ...(role === "admin" ? [{ href: "/staff/log", label: "Activity log" }] : []),
  ];
  return <Shell label="Moderation" links={links} title={title}>{children}</Shell>;
}

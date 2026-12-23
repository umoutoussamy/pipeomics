"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/tools", label: "Tools" },
  { href: "/formats", label: "Formats" },
  { href: "/pipelines", label: "Pipelines" },
  { href: "/builder", label: "Builder" },
  { href: "/pricing", label: "Pricing" },
];

/** `account` comes from the server: the sign-in link, or the menu of the signed-in person. */
export function Header({ account }: { account: ReactNode }) {
  const pathname = usePathname();
  return (
    <header className="border-b border-bd bg-sf">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex flex-wrap items-center gap-x-7 gap-y-2">
        <Link href="/" className="flex items-center gap-2.5 text-tx no-underline">
          <Logo />
          <span className="font-display font-bold text-xl">PipeOmics</span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-0.5 flex-1">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 min-h-10 px-3 rounded-lg font-medium ${
                  active ? "bg-acs text-ac" : "text-mu hover:text-tx hover:bg-sf2"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <ThemeToggle />
          {account}
          <Link href="/builder" className="inline-flex items-center min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold hover:opacity-90">
            Build a pipeline
          </Link>
        </div>
      </div>
    </header>
  );
}

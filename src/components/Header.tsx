"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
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
  // The small-screen menu, remembered with its page so that it closes on the next one.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  return (
    <header className="border-b border-bd bg-sf">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2 lg:py-3 flex flex-wrap items-center gap-x-2 lg:gap-x-7 gap-y-2">
        <Link href="/" className="flex items-center gap-2.5 min-h-11 text-tx no-underline max-lg:mr-auto">
          <Logo />
          <span className="font-display font-bold text-xl">PipeOmics</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label="Menu"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="lg:hidden order-2 w-11 h-11 rounded-xl border border-bd grid place-items-center cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={`${open ? "grid grid-cols-2 sm:grid-cols-5" : "hidden"} max-lg:order-3 max-lg:basis-full gap-1 max-lg:py-1 lg:flex lg:gap-0.5 lg:flex-1`}>
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpenOn(null)}
                className={`inline-flex items-center gap-1.5 min-h-11 lg:min-h-10 px-3 rounded-lg font-medium ${
                  active ? "bg-acs text-ac" : "text-mu hover:text-tx hover:bg-sf2"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <span className="sm:hidden flex items-center justify-between px-3">Dark mode <ThemeToggle /></span>
        </nav>
        <div className="flex items-center gap-2 max-lg:order-1">
          <span className="max-sm:hidden"><ThemeToggle /></span>
          {account}
          <Link href="/builder" className="hidden lg:inline-flex items-center min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold hover:opacity-90">
            Build a pipeline
          </Link>
        </div>
      </div>
    </header>
  );
}

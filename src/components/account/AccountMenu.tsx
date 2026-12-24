"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export interface AccountLink {
  href: string;
  label: string;
}

export async function signOut() {
  await fetch("/api/auth/sign-out", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
  // A full load, so that nothing of the account stays in the page.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign("/");
}

const item = "flex items-center min-h-11 px-3 rounded-lg text-left hover:bg-sf2";

export function AccountMenu({ name, links }: { name: string; links: AccountLink[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="account-menu"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 min-h-11 px-3 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2"
      >
        <span className="sr-only">Your account: </span>
        <span aria-hidden="true" className="sm:hidden w-6 h-6 rounded-full bg-acs text-ac text-sm grid place-items-center">{[...name][0]?.toUpperCase()}</span>
        <span className="max-w-32 truncate max-sm:sr-only">{name}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <div id="account-menu" className="absolute right-0 top-[calc(100%+6px)] z-40 w-52 p-1.5 rounded-xl border border-bd bg-sf shadow-lg flex flex-col">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={item}>
              {l.label}
            </Link>
          ))}
          <button type="button" onClick={signOut} className={`${item} cursor-pointer`}>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export function SideNav({ label, links }: { label: string; links: AccountLink[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="flex lg:flex-col gap-1 flex-wrap">
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex items-center min-h-11 px-3 rounded-lg font-medium ${active ? "bg-acs text-ac" : "text-mu hover:text-tx hover:bg-sf2"}`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

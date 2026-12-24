"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/** A link inside a popover: closes it, since the target can be on the same page. */
export function PopoverLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} onClick={(e) => e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()} />;
}

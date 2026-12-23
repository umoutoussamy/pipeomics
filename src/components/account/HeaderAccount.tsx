import { headers } from "next/headers";
import Link from "next/link";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { getUser, isStaff } from "@/lib/server/accounts";
import { AccountMenu } from "./AccountMenu";

const link = "inline-flex items-center min-h-11 px-3.5 rounded-xl border border-bd text-tx font-medium hover:bg-sf2";

export async function HeaderAccount() {
  if (!ACCOUNTS_ENABLED) return <Link href="/workspace" className={link}>My workspace</Link>;
  // Outside the catch below: while the page is prerendered, this is what tells Next.js to wait for a visitor.
  await headers();
  const user = await getUser().catch((e) => {
    // The catalog must stay readable when the database is not.
    console.error("The session could not be read:", e);
    return null;
  });
  if (!user) return <Link href="/sign-in" className={link}>Sign in</Link>;
  return (
    <AccountMenu
      name={user.name || user.email}
      links={[
        { href: "/workspace", label: "My pipelines" },
        { href: "/account", label: "Account" },
        ...(isStaff(user) ? [{ href: "/staff", label: "Moderation" }] : []),
      ]}
    />
  );
}

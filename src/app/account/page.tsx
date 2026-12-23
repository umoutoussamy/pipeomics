import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteAccount, ProfileForm } from "@/components/account/forms";
import { AccountShell } from "@/components/account/Shells";
import { Card } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { requireUser } from "@/lib/server/accounts";
import { query } from "@/lib/server/db";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  if (!ACCOUNTS_ENABLED) notFound();
  return (
    <AccountShell title="Account">
      <Account />
    </AccountShell>
  );
}

async function Account() {
  const user = await requireUser("/account");
  const google = await query(`select 1 from accounts where "userId" = $1 and "providerId" = 'google'`, [user.id]);
  return (
    <>
      <Card className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold m-0">Profile</h2>
        <ProfileForm name={user.name} organisation={user.organisation} />
      </Card>
      <Card className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-semibold m-0">Signing in</h2>
        <p className="m-0 break-all">{user.email}</p>
        <p className="m-0 text-sm text-mu">
          {google.length > 0
            ? "You can sign in with Google, or with a link sent to this address: both open the same account."
            : "You sign in with a link sent to this address. Google also works if it uses the same address."}
        </p>
      </Card>
      <Card className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-semibold m-0">Plan</h2>
        <p className="m-0">{user.plan === "pro" ? "Pro" : "Free"}</p>
        <p className="m-0 text-sm text-mu">
          <Link className="link" href="/pricing">See what each plan includes</Link>
        </p>
      </Card>
      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-semibold m-0">Your data</h2>
        <p className="m-0 text-mu">Download everything we hold about you, or close your account.</p>
        <div className="flex flex-wrap gap-2">
          <a href="/account/export" download className="inline-flex items-center min-h-11 px-4 rounded-xl border border-bd font-medium hover:bg-sf2">
            Download my data
          </a>
          {user.role !== "admin" && <DeleteAccount />}
        </div>
        {user.role === "admin" && <p className="m-0 text-sm text-mu">An admin account cannot be deleted. Another admin has to remove the role first.</p>}
      </Card>
    </>
  );
}

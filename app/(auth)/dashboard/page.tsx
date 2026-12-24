import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthHeader } from "@/components/auth/auth-header";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { getAuthStatus } from "@/lib/supabase/mfa";
import { signOut } from "./actions";

export default async function DashboardPage() {
  const auth = await getAuthStatus(await createClient());

  if (auth.status === "signed-out") redirect("/email-password");
  if (auth.status === "needs-mfa") redirect("/2fa/verify");

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader step="Protected" title="Dashboard" subtitle={`Signed in as ${auth.user.email}`} />
      <Link href="/2fa" className="text-center text-sm font-medium text-accent hover:text-accent-hi">
        Manage two-factor auth
      </Link>
      <form action={signOut}>
        <Button type="submit" variant="outline">Sign out</Button>
      </form>
    </div>
  );
}

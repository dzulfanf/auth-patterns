import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthHeader } from "@/components/auth/auth-header";
import { createClient } from "@/lib/supabase/server";
import { getAuthStatus } from "@/lib/supabase/mfa";
import { TotpEnroll } from "./totp-enroll";
import { TotpRemove } from "./totp-remove";

export const metadata = { title: "Two-factor auth · Auth Patterns" };

export default async function TwoFactorPage() {
  const supabase = await createClient();
  const auth = await getAuthStatus(supabase);

  if (auth.status === "needs-mfa") redirect("/2fa/verify");

  if (auth.status === "signed-out") {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader
          step="Pattern 03"
          title="Two-Factor Auth"
          subtitle="2FA is a second step on top of an account, so sign in first."
        />
        <Link href="/email-password" className="text-center text-sm font-medium text-accent hover:text-accent-hi">
          Sign in with email and password
        </Link>
      </div>
    );
  }

  const { data: factors, error } = await supabase.auth.mfa.listFactors();
  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader step="Pattern 03" title="Two-Factor Auth" />
        <p role="alert" className="text-center text-sm text-danger">
          Could not load your 2FA status. Reload the page to try again.
        </p>
      </div>
    );
  }
  const enabled = factors.totp.length > 0;

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 03"
        title={enabled ? "2FA is on" : "Set up 2FA"}
        subtitle={
          enabled
            ? "You will be asked for a code each time you sign in."
            : "Add an authenticator app as a second sign-in step."
        }
      />
      {enabled ? <TotpRemove /> : <TotpEnroll />}
      <Link href="/dashboard" className="text-center text-sm text-fg-soft hover:text-accent">
        Go to dashboard
      </Link>
    </div>
  );
}

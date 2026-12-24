import { redirect } from "next/navigation";
import { SignOutForm } from "@/components/auth/sign-out-form";
import { AuthHeader } from "@/components/auth/auth-header";
import { createClient } from "@/lib/supabase/server";
import { getAuthStatus } from "@/lib/supabase/mfa";
import { VerifyForm } from "./verify-form";

export const metadata = { title: "Enter your code · Auth Patterns" };

export default async function VerifyTwoFactorPage() {
  const auth = await getAuthStatus(await createClient());

  if (auth.status === "signed-out") redirect("/email-password");
  if (auth.status === "signed-in") redirect("/dashboard");

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        step="Pattern 03"
        title="Enter your code"
        subtitle="Open your authenticator app and type the current 6-digit code. It submits after the sixth digit."
      />
      <VerifyForm />
      <SignOutForm />
    </div>
  );
}

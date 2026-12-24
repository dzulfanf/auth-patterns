"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAuthStatus } from "@/lib/supabase/mfa";
import { codeSchema } from "@/lib/schemas";

export type EnrollState =
  | { ok: true; factorId: string; qr: string; secret: string }
  | { error: string };

export type ActionState = { error: string } | null;

export async function enrollTotp(): Promise<EnrollState> {
  const supabase = await createClient();
  const auth = await getAuthStatus(supabase);
  if (auth.status === "signed-out") {
    return { error: "You must be signed in before enrolling 2FA." };
  }

  const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
  if (listError) return { error: listError.message };
  if (factors.totp.length > 0) return { error: "2FA is already on for this account." };

  // Clear abandoned enrolments only. A verified factor is never touched here.
  for (const factor of factors.all) {
    if (factor.factor_type === "totp" && factor.status === "unverified") {
      const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
      if (error) return { error: error.message };
    }
  }

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: `totp-${Date.now()}`,
  });
  if (error) return { error: error.message };

  return { ok: true, factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}

// Confirms enrolment. Supabase upgrades the current session to aal2.
export async function activateTotp(factorId: string, code: string): Promise<ActionState> {
  const parsed = codeSchema.safeParse({ code });
  if (!parsed.success) return { error: "Code must be 6 digits." };

  const supabase = await createClient();
  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId,
    code: parsed.data.code,
  });
  if (error) return { error: error.message };

  redirect("/dashboard");
}

// Sign-in step two. The factor is looked up on the server, not sent by the client.
export async function verifyLogin(code: string): Promise<ActionState> {
  const parsed = codeSchema.safeParse({ code });
  if (!parsed.success) return { error: "Code must be 6 digits." };

  const supabase = await createClient();
  const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
  if (listError) return { error: listError.message };

  const factor = factors.totp[0];
  if (!factor) return { error: "No authenticator is set up for this account." };

  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId: factor.id,
    code: parsed.data.code,
  });
  if (error) return { error: error.message };

  redirect("/dashboard");
}

export async function removeTotp(): Promise<ActionState> {
  const supabase = await createClient();
  const auth = await getAuthStatus(supabase);
  if (auth.status !== "signed-in") {
    return { error: "Verify your current code before removing 2FA." };
  }

  const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
  if (listError) return { error: listError.message };

  for (const factor of factors.totp) {
    const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
    if (error) return { error: error.message };
  }

  // Without a refresh the old token keeps claiming aal2 until it expires.
  const { error } = await supabase.auth.refreshSession();
  if (error) return { error: error.message };

  redirect("/dashboard");
}

"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type EnrollState =
  | { ok: true; factorId: string; qr: string; secret: string }
  | { error: string };

export type ActionState = { ok: true } | { error: string } | null;

export async function enrollTotp(): Promise<EnrollState> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "You must be signed in before enrolling 2FA." };
  }

  // Unenroll all existing TOTP factors before enrolling fresh.
  const { data: existing } = await supabase.auth.mfa.listFactors();
  for (const factor of existing?.all?.filter((f) => f.factor_type === "totp") ?? []) {
    await supabase.auth.mfa.unenroll({ factorId: factor.id });
  }

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: `totp-${Date.now()}`,
  });

  if (error) return { error: error.message };

  return {
    ok: true,
    factorId: data.id,
    qr: data.totp.qr_code,
    secret: data.totp.secret,
  };
}

// Verify enrollment — activates the factor, no redirect.
export async function activateTotp(
  factorId: string,
  code: string
): Promise<ActionState> {
  const supabase = await createClient();

  const { data: challenge, error: challengeError } =
    await supabase.auth.mfa.challenge({ factorId });

  if (challengeError) return { error: challengeError.message };

  const { error } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });

  if (error) return { error: error.message };
  return { ok: true };
}

// MFA login — challenge + verify, then redirect.
export async function loginWithTotp(
  factorId: string,
  code: string
): Promise<ActionState> {
  const supabase = await createClient();

  const { data: challenge, error: challengeError } =
    await supabase.auth.mfa.challenge({ factorId });

  if (challengeError) return { error: challengeError.message };

  const { error } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });

  if (error) return { error: error.message };
  redirect("/?success=1");
}

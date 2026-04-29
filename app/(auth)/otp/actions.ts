"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { emailOnlySchema } from "@/lib/schemas";

export type RequestOtpState = { ok: true; email: string } | { error: string } | null;
export type VerifyOtpState = { error: string } | null;

export async function requestOtp(
  _prev: RequestOtpState,
  formData: FormData
): Promise<RequestOtpState> {
  const raw = { email: formData.get("email") as string };
  const parsed = emailOnlySchema.safeParse(raw);

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors.email?.[0] ?? "Invalid email." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: { shouldCreateUser: true },
  });

  if (error) return { error: error.message };
  return { ok: true, email: parsed.data.email };
}

export async function verifyOtp(
  _prev: VerifyOtpState,
  formData: FormData
): Promise<VerifyOtpState> {
  const rawEmail = { email: formData.get("email") as string };
  const rawCode = { code: formData.get("code") as string };

  const emailParsed = emailOnlySchema.safeParse(rawEmail);
  if (!emailParsed.success) return { error: "Invalid email." };

  const code = rawCode.code?.replace(/\D/g, "");
  if (!code || code.length !== 8) return { error: "Code must be 8 digits." };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    email: emailParsed.data.email,
    token: code,
    type: "email",
  });

  if (error) return { error: error.message };
  redirect("/?success=1");
}

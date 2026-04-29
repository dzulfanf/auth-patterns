"use server";

import { createClient } from "@/lib/supabase/server";
import { emailOnlySchema } from "@/lib/schemas";

export type SendMagicLinkState = { ok: true; email: string } | { error: string } | null;

export async function sendMagicLink(
  _prev: SendMagicLinkState,
  formData: FormData
): Promise<SendMagicLinkState> {
  const raw = { email: formData.get("email") as string };
  const parsed = emailOnlySchema.safeParse(raw);

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors.email?.[0] ?? "Invalid email." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_ORIGIN}/auth/callback`,
      shouldCreateUser: true,
    },
  });

  if (error) return { error: error.message };
  return { ok: true, email: parsed.data.email };
}

"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAuthStatus } from "@/lib/supabase/mfa";
import { emailPasswordSchema } from "@/lib/schemas";

export type ActionState = {
  error?: string;
  success?: string;
  fields?: {
    email?: string;
  };
} | null;

export async function signIn(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const parsed = emailPasswordSchema.safeParse(raw);

  if (!parsed.success) {
    const { fieldErrors } = parsed.error.flatten();
    const firstError =
      fieldErrors.email?.[0] ?? fieldErrors.password?.[0] ?? "Invalid input.";

    return {
      error: firstError,
      fields: { email: raw.email },
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      error: error.message,
      fields: { email: parsed.data.email },
    };
  }

  // The password only gets the session to aal1. Ask for the code if a factor exists.
  const auth = await getAuthStatus(supabase);
  if (auth.status === "signed-out") {
    return {
      error: "Could not confirm your session. Please try again.",
      fields: { email: parsed.data.email },
    };
  }

  redirect(auth.status === "needs-mfa" ? "/2fa/verify" : "/dashboard");
}

export async function signUp(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const parsed = emailPasswordSchema.safeParse(raw);

  if (!parsed.success) {
    const { fieldErrors } = parsed.error.flatten();
    const firstError =
      fieldErrors.email?.[0] ?? fieldErrors.password?.[0] ?? "Invalid input.";

    return {
      error: firstError,
      fields: { email: raw.email },
    };
  }

  const supabase = await createClient();

  const origin = process.env.NEXT_PUBLIC_ORIGIN ?? "http://localhost:3000";

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    return {
      error: error.message,
      fields: { email: parsed.data.email },
    };
  }

  // If email confirmation is disabled, session is returned immediately
  if (data.session) {
    redirect("/?success=1");
  }

  // Email confirmation required
  return {
    success: `We sent a confirmation link to ${parsed.data.email}. Check your inbox.`,
  };
}

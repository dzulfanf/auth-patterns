"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Provider } from "@supabase/supabase-js";

export async function signInWithProvider(
  provider: Provider
): Promise<{ error: string }> {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_ORIGIN}/auth/callback`,
    },
  });

  if (error) return { error: error.message };
  if (!data.url) return { error: "No redirect URL returned from provider." };

  redirect(data.url);
}

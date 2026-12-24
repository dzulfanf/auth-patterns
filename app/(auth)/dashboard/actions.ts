"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signOut(): Promise<{ error: string } | null> {
  const supabase = await createClient();
  // On a server or network error the session stays alive, so say so.
  const { error } = await supabase.auth.signOut();
  if (error) return { error: `Sign out failed: ${error.message}` };
  redirect("/email-password");
}

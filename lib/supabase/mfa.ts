import type { SupabaseClient, User } from "@supabase/supabase-js";

export type AuthStatus =
  | { status: "signed-out" }
  | { status: "needs-mfa"; user: User }
  | { status: "signed-in"; user: User };

/**
 * The one place that decides whether a session is good enough.
 * Passing the access token makes Supabase validate it and read fresh factors,
 * not the copy of the user stored in the cookie. Any error counts as signed out.
 */
export async function getAuthStatus(supabase: SupabaseClient): Promise<AuthStatus> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return { status: "signed-out" };

  const {
    data: { user },
  } = await supabase.auth.getUser(session.access_token);
  if (!user) return { status: "signed-out" };

  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel(
    session.access_token
  );
  if (error) return { status: "signed-out" };

  if (data.nextLevel === "aal2" && data.currentLevel !== "aal2") {
    return { status: "needs-mfa", user };
  }
  return { status: "signed-in", user };
}

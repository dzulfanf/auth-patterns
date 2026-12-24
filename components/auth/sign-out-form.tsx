"use client";

import { useActionState } from "react";
import { signOut } from "@/app/(auth)/dashboard/actions";
import { Button } from "@/components/ui/button";

export function SignOutForm() {
  const [state, action, isPending] = useActionState(() => signOut(), null);

  return (
    <form action={action} className="flex flex-col gap-3">
      {state?.error && (
        <p role="alert" className="text-sm text-danger">{state.error}</p>
      )}
      <Button type="submit" variant="outline" loading={isPending}>
        Sign out
      </Button>
    </form>
  );
}

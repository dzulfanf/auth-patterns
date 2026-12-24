"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { removeTotp, type ActionState } from "./actions";

export function TotpRemove() {
  const [state, action, isPending] = useActionState<ActionState, FormData>(() => removeTotp(), null);

  return (
    <form action={action} className="flex flex-col gap-4">
      {state?.error && (
        <p role="alert" className="text-sm text-danger">{state.error}</p>
      )}
      <Button type="submit" variant="outline" loading={isPending}>
        Remove authenticator
      </Button>
    </form>
  );
}

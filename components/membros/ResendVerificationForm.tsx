"use client";

import { useActionState } from "react";

import { reenviarVerificacao, type AuthState } from "@/app/membros/actions";

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-[#081626] px-3.5 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/20";

const initialState: AuthState = { error: null, message: null };

export function ResendVerificationForm({
  defaultEmail = "",
}: {
  defaultEmail?: string;
}) {
  const [state, formAction, pending] = useActionState(
    reenviarVerificacao,
    initialState,
  );

  return (
    <form action={formAction} className="mt-7 space-y-4">
      <label htmlFor="verify-email" className="block text-xs font-medium text-slate-300">
        E-mail
        <input
          id="verify-email"
          name="email"
          type="email"
          required
          defaultValue={defaultEmail}
          className={fieldClass}
          placeholder="voce@email.com"
        />
      </label>
      {state.error ? (
        <p className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/40 hover:text-accent disabled:opacity-70"
      >
        {pending ? "Enviando..." : "Reenviar confirmação"}
      </button>
    </form>
  );
}

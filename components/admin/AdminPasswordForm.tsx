"use client";

import { useActionState } from "react";

import {
  atualizarSenhaAdmin,
  type AccountState,
} from "@/app/admin/actions";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-[#081626] px-3.5 py-2.5 text-sm text-white outline-none focus:border-accent";

const initialState: AccountState = { error: null, message: null };

export function AdminPasswordForm() {
  const [state, action, pending] = useActionState(
    atualizarSenhaAdmin,
    initialState,
  );

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-xs font-medium text-slate-300">
        Senha atual
        <input
          type="password"
          name="currentPassword"
          required
          autoComplete="current-password"
          className={fieldClass}
        />
      </label>
      <label className="block text-xs font-medium text-slate-300">
        Nova senha
        <input
          type="password"
          name="newPassword"
          required
          minLength={8}
          autoComplete="new-password"
          className={fieldClass}
        />
      </label>
      <label className="block text-xs font-medium text-slate-300">
        Confirmar nova senha
        <input
          type="password"
          name="confirmPassword"
          required
          minLength={8}
          autoComplete="new-password"
          className={fieldClass}
        />
      </label>
      {state.error ? (
        <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-100">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:brightness-95 disabled:opacity-70"
      >
        {pending ? "Salvando..." : "Atualizar senha"}
      </button>
    </form>
  );
}
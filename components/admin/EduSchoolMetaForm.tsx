"use client";

import { useActionState } from "react";

import {
  saveEduSchoolMetaAction,
  type SchoolMetaState,
} from "@/app/admin/edu-actions";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-[#081626] px-3.5 py-2.5 text-sm text-white outline-none focus:border-accent";
const initial: SchoolMetaState = { error: null, message: null };

export function EduSchoolMetaForm({
  schoolSlug,
  defaultTitle,
  defaultSummary,
  initialMeta,
}: {
  schoolSlug: string;
  defaultTitle: string;
  defaultSummary: string;
  initialMeta: {
    title: string | null;
    summary: string | null;
    coverImageUrl: string;
    free: boolean | null;
  } | null;
}) {
  const [state, action, pending] = useActionState(
    saveEduSchoolMetaAction,
    initial,
  );

  return (
    <form
      action={action}
      className="rounded-2xl border border-white/10 bg-[#081a2e] p-4 md:p-5"
    >
      <input type="hidden" name="schoolSlug" value={schoolSlug} />
      <p className="text-sm font-semibold text-white">{defaultTitle}</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <label className="block text-xs text-slate-400">
          Nome (override)
          <input
            name="title"
            defaultValue={initialMeta?.title ?? ""}
            placeholder={defaultTitle}
            className={fieldClass}
          />
        </label>
        <label className="block text-xs text-slate-400">
          URL da capa
          <input
            name="coverImageUrl"
            defaultValue={initialMeta?.coverImageUrl ?? ""}
            placeholder="/images/..."
            className={fieldClass}
          />
        </label>
      </div>
      <label className="mt-3 block text-xs text-slate-400">
        Resumo
        <textarea
          name="summary"
          rows={2}
          defaultValue={initialMeta?.summary ?? ""}
          placeholder={defaultSummary}
          className={`${fieldClass} resize-y`}
        />
      </label>
      <label className="mt-3 block text-xs text-slate-400">
        Acesso gratuito
        <select
          name="free"
          defaultValue={
            initialMeta?.free === null || initialMeta?.free === undefined
              ? "inherit"
              : initialMeta.free
                ? "true"
                : "false"
          }
          className={fieldClass}
        >
          <option value="inherit">Seguir padrão do código</option>
          <option value="true">Liberada (gratuita)</option>
          <option value="false">Bloqueada</option>
        </select>
      </label>
      {state.error ? (
        <p className="mt-3 text-sm text-rose-200">{state.error}</p>
      ) : null}
      {state.message ? (
        <p className="mt-3 text-sm text-emerald-200">{state.message}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:border-accent/40 disabled:opacity-70"
      >
        {pending ? "Salvando..." : "Salvar escola"}
      </button>
    </form>
  );
}

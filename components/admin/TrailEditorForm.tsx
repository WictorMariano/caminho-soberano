"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  deleteTrailAction,
  saveTrailAction,
  type TrailSaveState,
} from "@/app/admin/trail-actions";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-[#081626] px-3.5 py-2.5 text-sm text-white outline-none focus:border-accent";
const labelClass = "block text-xs font-medium text-slate-300";

const initial: TrailSaveState = { error: null, message: null };

export function TrailEditorForm({
  initialValues,
}: {
  initialValues: {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    accent: string;
    sortOrder: number;
    published: boolean;
  };
}) {
  const [state, action, pending] = useActionState(saveTrailAction, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="max-w-2xl space-y-4 rounded-2xl border border-white/10 bg-[#081a2e] p-5 md:p-6">
        <input type="hidden" name="id" value={initialValues.id} />
        <label className={labelClass}>
          Título
          <input
            name="title"
            required
            defaultValue={initialValues.title}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          Slug (URL)
          <input
            name="slug"
            defaultValue={initialValues.slug}
            className={fieldClass}
            placeholder="minha-trilha"
          />
        </label>
        <label className={labelClass}>
          Subtítulo
          <input
            name="subtitle"
            defaultValue={initialValues.subtitle}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          Descrição
          <textarea
            name="description"
            rows={5}
            defaultValue={initialValues.description}
            className={`${fieldClass} resize-y`}
          />
        </label>
        <label className={labelClass}>
          URL da capa
          <input
            name="image"
            defaultValue={initialValues.image}
            className={fieldClass}
            placeholder="/images/... ou https://..."
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Cor de destaque
            <input
              name="accent"
              defaultValue={initialValues.accent}
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            Ordem
            <input
              name="sortOrder"
              type="number"
              defaultValue={initialValues.sortOrder}
              className={fieldClass}
            />
          </label>
        </div>
        <label className={labelClass}>
          Status
          <select
            name="published"
            defaultValue={initialValues.published ? "true" : "false"}
            className={fieldClass}
          >
            <option value="true">Publicada</option>
            <option value="false">Rascunho</option>
          </select>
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
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={pending}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink disabled:opacity-70"
          >
            {pending ? "Salvando..." : "Salvar trilha"}
          </button>
          <Link
            href="/admin/trilhas"
            className="rounded-xl border border-white/15 px-5 py-2.5 text-sm text-slate-200"
          >
            Voltar
          </Link>
        </div>
      </form>

      {initialValues.id && !initialValues.id.startsWith("trail-new") ? (
        <form action={deleteTrailAction}>
          <input type="hidden" name="id" value={initialValues.id} />
          <button
            type="submit"
            className="rounded-xl border border-rose-400/40 px-4 py-2 text-sm text-rose-200 hover:bg-rose-500/10"
          >
            Excluir trilha
          </button>
        </form>
      ) : null}
    </div>
  );
}

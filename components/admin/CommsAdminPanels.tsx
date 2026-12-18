"use client";

import { useActionState, useState } from "react";
import { Megaphone, BellRing, Plus, Trash2 } from "lucide-react";

import {
  saveAnnouncementsAction,
  saveNoticesAction,
  type CommsSaveState,
} from "@/app/admin/comms-actions";
import type { MemberAnnouncement, MemberNotice } from "@/lib/membros/comms";

const initialSave: CommsSaveState = { error: null, message: null };

export function AnnouncementsAdminPanel({
  initialItems,
}: {
  initialItems: MemberAnnouncement[];
}) {
  const [items, setItems] = useState(initialItems);
  const [state, action, pending] = useActionState(
    saveAnnouncementsAction,
    initialSave,
  );

  function update(id: string, patch: Partial<MemberAnnouncement>) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  function addItem() {
    setItems((prev) => [
      {
        id: `anuncio-${Date.now()}`,
        title: "Novo anúncio",
        text: "Escreva o texto do banner para os membros.",
        ctaLabel: "Saiba mais",
        ctaHref: "/membros",
        image: "/images/gallery/gallery-12.jpg",
        active: true,
      },
      ...prev,
    ]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          Os banners ativos aparecem no carrossel da home dos membros.
        </p>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-ink"
        >
          <Plus size={16} /> Novo banner
        </button>
      </div>

      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-white/10 bg-[#081a2e] p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <Megaphone size={16} /> Banner
              </p>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={item.active}
                    onChange={(event) =>
                      update(item.id, { active: event.target.checked })
                    }
                    className="accent-[#fff100]"
                  />
                  Ativo
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-red-300"
                  aria-label="Remover anúncio"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <Field
                label="Título"
                value={item.title}
                onChange={(value) => update(item.id, { title: value })}
              />
              <Field
                label="Imagem (caminho ou URL)"
                value={item.image}
                onChange={(value) => update(item.id, { image: value })}
              />
              <Field
                label="CTA"
                value={item.ctaLabel ?? ""}
                onChange={(value) => update(item.id, { ctaLabel: value })}
              />
              <Field
                label="Link do CTA"
                value={item.ctaHref ?? ""}
                onChange={(value) => update(item.id, { ctaHref: value })}
              />
            </div>
            <label className="mt-3 block text-xs text-slate-400">
              Texto
              <textarea
                value={item.text}
                onChange={(event) =>
                  update(item.id, { text: event.target.value })
                }
                rows={3}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#061222] px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
              />
            </label>
          </li>
        ))}
      </ul>

      <form action={action}>
        <input type="hidden" name="items" value={JSON.stringify(items)} />
        {state.error ? (
          <p className="mb-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-100">
            {state.error}
          </p>
        ) : null}
        {state.message ? (
          <p className="mb-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100">
            {state.message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink disabled:opacity-70"
        >
          {pending ? "Salvando..." : "Salvar anúncios"}
        </button>
      </form>
    </div>
  );
}

export function NoticesAdminPanel({
  initialItems,
}: {
  initialItems: MemberNotice[];
}) {
  const [items, setItems] = useState(initialItems);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [state, action, pending] = useActionState(
    saveNoticesAction,
    initialSave,
  );

  function sendNotice() {
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (cleanTitle.length < 2 || cleanBody.length < 2) return;
    setItems((prev) => [
      {
        id: `aviso-${Date.now()}`,
        title: cleanTitle,
        body: cleanBody,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ]);
    setTitle("");
    setBody("");
  }

  function removeNotice(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#081a2e] p-5">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
          <BellRing size={16} /> Novo aviso rápido
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Aparece no sininho da área de membros.
        </p>
        <div className="mt-4 grid gap-3">
          <Field label="Título" value={title} onChange={setTitle} />
          <label className="block text-xs text-slate-400">
            Mensagem
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#061222] px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
              placeholder="Texto curto para o membro"
            />
          </label>
          <button
            type="button"
            onClick={sendNotice}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-accent/40"
          >
            Adicionar à lista
          </button>
        </div>
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#081a2e] px-4 py-3.5"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-sm text-slate-400">{item.body}</p>
              <p className="mt-2 text-[11px] text-slate-500">
                {new Date(item.createdAt).toLocaleString("pt-BR")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeNotice(item.id)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-red-300"
              aria-label="Remover aviso"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>

      <form action={action}>
        <input type="hidden" name="items" value={JSON.stringify(items)} />
        {state.error ? (
          <p className="mb-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-100">
            {state.error}
          </p>
        ) : null}
        {state.message ? (
          <p className="mb-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100">
            {state.message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink disabled:opacity-70"
        >
          {pending ? "Salvando..." : "Salvar avisos"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-xs text-slate-400">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#061222] px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
      />
    </label>
  );
}

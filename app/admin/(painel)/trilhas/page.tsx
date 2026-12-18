import type { Metadata } from "next";
import Link from "next/link";

import { ensureTrailsSeeded } from "@/app/admin/trail-actions";
import { PageHeader } from "@/components/admin/AdminUi";
import { requireAdmin } from "@/lib/admin/dal";
import { listTrailRows } from "@/lib/membros/trails-store";

export const metadata: Metadata = { title: "Trilhas" };

export default async function AdminTrilhasPage() {
  await requireAdmin();
  await ensureTrailsSeeded();
  const rows = await listTrailRows();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHeader
          title="Trilhas"
          description="Crie e edite trilhas que aparecem na área de membros."
        />
        <Link
          href="/admin/trilhas/nova"
          className="rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink hover:brightness-95"
        >
          Nova trilha
        </Link>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#081a2e]">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.1em] text-slate-400">
              <th className="px-4 py-3">Ordem</th>
              <th className="px-4 py-3">Título</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Ação</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-white/5">
                <td className="px-4 py-3 text-slate-400">{row.sortOrder}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-white">{row.title}</p>
                  <p className="text-xs text-slate-500">{row.subtitle}</p>
                </td>
                <td className="px-4 py-3">
                  {row.published ? (
                    <span className="text-emerald-200">Publicada</span>
                  ) : (
                    <span className="text-slate-400">Rascunho</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/trilhas/${row.id}`}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    Editar
                  </Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                  Nenhuma trilha ainda.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

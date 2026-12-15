import Link from "next/link";
import { ListChecks, MessageCircle, UserRound } from "lucide-react";

import { DataError, PageHeader, StatCard } from "@/components/admin/AdminUi";
import {
  fetchCommunitySignups,
  fetchMembers,
  fetchWaitlistSignups,
  formatDateTime,
} from "@/lib/admin/data";

export async function LiveDashboard() {
  try {
    const [waitlist, community, members] = await Promise.all([
      fetchWaitlistSignups(),
      fetchCommunitySignups(),
      fetchMembers(),
    ]);

    return (
      <div className="space-y-8">
        <PageHeader
          title="Dashboard"
          description="Inscrições da lista de espera, do grupo do WhatsApp e contas da área de membros."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/admin/lista-de-espera" className="block transition hover:brightness-110">
            <StatCard icon={ListChecks} label="Lista de espera" value={waitlist.length} />
          </Link>
          <Link href="/admin/grupo-whatsapp" className="block transition hover:brightness-110">
            <StatCard icon={MessageCircle} label="Grupo WhatsApp" value={community.length} />
          </Link>
          <Link href="/admin/membros" className="block transition hover:brightness-110">
            <StatCard icon={UserRound} label="Membros" value={members.length} />
          </Link>
        </div>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#081a2e] p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Últimos da lista de espera</h2>
              <Link href="/admin/lista-de-espera" className="text-sm text-accent hover:underline">
                Ver todas
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {waitlist.slice(0, 5).map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium">{row.name}</p>
                    <p className="text-xs text-slate-400">{row.email}</p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-500">
                    {formatDateTime(row.created_at)}
                  </span>
                </li>
              ))}
              {waitlist.length === 0 ? (
                <li className="text-sm text-slate-500">Nenhuma inscrição ainda.</li>
              ) : null}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#081a2e] p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Últimos membros</h2>
              <Link href="/admin/membros" className="text-sm text-accent hover:underline">
                Ver todos
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {members.slice(0, 5).map((row) => (
                <li
                  key={row.user_id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium">{row.name}</p>
                    <p className="text-xs text-slate-400">{row.email}</p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-500">
                    {formatDateTime(row.created_at)}
                  </span>
                </li>
              ))}
              {members.length === 0 ? (
                <li className="text-sm text-slate-500">Nenhum membro cadastrado ainda.</li>
              ) : null}
            </ul>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error("LiveDashboard", error);
    return (
      <>
        <PageHeader title="Dashboard" />
        <DataError />
      </>
    );
  }
}

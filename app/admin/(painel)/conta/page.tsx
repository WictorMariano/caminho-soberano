import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/AdminUi";
import { AdminPasswordForm } from "@/components/admin/AdminPasswordForm";
import { requireAdmin } from "@/lib/admin/dal";

export const metadata: Metadata = { title: "Conta" };

export default async function AdminContaPage() {
  const session = await requireAdmin();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Conta"
        description="Altere a senha do seu acesso administrativo."
      />
      <div className="max-w-lg rounded-2xl border border-white/10 bg-[#081a2e] p-5 md:p-6">
        <p className="text-sm text-slate-400">
          E-mail: <span className="text-white">{session.email}</span>
        </p>
        <AdminPasswordForm />
      </div>
    </div>
  );
}

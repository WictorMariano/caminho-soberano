import type { Metadata } from "next";

import { NoticesAdminPanel } from "@/components/admin/CommsAdminPanels";
import { PageHeader } from "@/components/admin/AdminUi";
import { requireAdmin } from "@/lib/admin/dal";
import { listNotices, seedCommsIfEmpty } from "@/lib/membros/comms-store";

export const metadata: Metadata = { title: "Avisos" };

export default async function AdminAvisosPage() {
  const session = await requireAdmin();
  await seedCommsIfEmpty(session.userId);
  const items = await listNotices();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Avisos rápidos"
        description="Mensagens curtas que chegam no sininho da área de membros — como notificações do Instagram."
      />
      <NoticesAdminPanel initialItems={items} />
    </div>
  );
}

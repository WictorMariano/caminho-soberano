import type { Metadata } from "next";

import { AnnouncementsAdminPanel } from "@/components/admin/CommsAdminPanels";
import { PageHeader } from "@/components/admin/AdminUi";
import { requireAdmin } from "@/lib/admin/dal";
import {
  listAnnouncements,
  seedCommsIfEmpty,
} from "@/lib/membros/comms-store";

export const metadata: Metadata = { title: "Anúncios" };

export default async function AdminAnunciosPage() {
  const session = await requireAdmin();
  await seedCommsIfEmpty(session.userId);
  const items = await listAnnouncements();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Anúncios (carrossel)"
        description="Banners que aparecem no topo do dashboard dos membros. Ideal para eventos, lançamentos e avisos da plataforma."
      />
      <AnnouncementsAdminPanel initialItems={items} />
    </div>
  );
}

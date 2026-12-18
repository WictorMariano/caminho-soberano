import type { Metadata } from "next";

import { AnnouncementCarousel } from "@/components/membros/AnnouncementCarousel";
import { MemberDashboard } from "@/components/membros/MemberDashboard";
import { listAnnouncements } from "@/lib/membros/comms-store";
import { requireMember } from "@/lib/membros/session";
import { listTrails } from "@/lib/membros/trails-store";

export const metadata: Metadata = { title: "Início" };

export default async function MembrosHomePage() {
  const { name } = await requireMember();
  const [announcements, trails] = await Promise.all([
    listAnnouncements({ activeOnly: true }),
    listTrails(),
  ]);

  return (
    <div className="space-y-6 md:space-y-8">
      <AnnouncementCarousel initialItems={announcements} />
      <MemberDashboard name={name} trails={trails} />
    </div>
  );
}

import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/AdminUi";
import { TrailEditorForm } from "@/components/admin/TrailEditorForm";
import { requireAdmin } from "@/lib/admin/dal";

export const metadata: Metadata = { title: "Nova trilha" };

export default async function AdminNovaTrilhaPage() {
  await requireAdmin();
  return (
    <div className="space-y-8">
      <PageHeader title="Nova trilha" description="Crie uma trilha para os membros." />
      <TrailEditorForm
        initialValues={{
          id: `trail-${Date.now()}`,
          slug: "",
          title: "",
          subtitle: "",
          description: "",
          image: "/images/events/banners/soberania.jpg",
          accent: "#e8c43a",
          sortOrder: 0,
          published: true,
        }}
      />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";

import { PageHeader } from "@/components/admin/AdminUi";
import { TrailEditorForm } from "@/components/admin/TrailEditorForm";
import { requireAdmin } from "@/lib/admin/dal";
import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";

export const metadata: Metadata = { title: "Editar trilha" };

export default async function AdminEditTrilhaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const db = getDb();
  const rows = await db
    .select()
    .from(schema.trail)
    .where(eq(schema.trail.id, id))
    .limit(1);
  const row = rows[0];
  if (!row) notFound();

  return (
    <div className="space-y-8">
      <PageHeader title="Editar trilha" description={row.title} />
      <TrailEditorForm
        initialValues={{
          id: row.id,
          slug: row.slug,
          title: row.title,
          subtitle: row.subtitle ?? "",
          description: row.description ?? "",
          image: row.image ?? "",
          accent: row.accent || "#e8c43a",
          sortOrder: row.sortOrder ?? 0,
          published: row.published,
        }}
      />
    </div>
  );
}

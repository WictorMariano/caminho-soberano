import { asc, eq } from "drizzle-orm";

import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { trails as defaultTrails, type Trail } from "@/lib/membros/catalog";

function mapRow(row: typeof schema.trail.$inferSelect): Trail {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? "",
    description: row.description ?? "",
    image: row.image ?? "",
    accent: row.accent || "#e8c43a",
    courseIds: Array.isArray(row.courseIds) ? row.courseIds : [],
  };
}

export async function listTrails(opts?: {
  includeDrafts?: boolean;
}): Promise<Trail[]> {
  const db = getDb();
  try {
    const rows = await db
      .select()
      .from(schema.trail)
      .orderBy(asc(schema.trail.sortOrder));
    if (rows.length === 0) return defaultTrails;
    const mapped = rows
      .filter((row) => opts?.includeDrafts || row.published)
      .map(mapRow);
    return mapped.length > 0 ? mapped : defaultTrails;
  } catch {
    return defaultTrails;
  }
}

export async function getTrailBySlug(slug: string): Promise<Trail | null> {
  const db = getDb();
  try {
    const rows = await db
      .select()
      .from(schema.trail)
      .where(eq(schema.trail.slug, slug))
      .limit(1);
    if (rows[0]) return mapRow(rows[0]);
  } catch {
    // fallback
  }
  return defaultTrails.find((t) => t.slug === slug) ?? null;
}

export async function listTrailRows() {
  const db = getDb();
  return db.select().from(schema.trail).orderBy(asc(schema.trail.sortOrder));
}

export async function upsertTrail(
  input: {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    accent: string;
    sortOrder: number;
    published: boolean;
    courseIds: string[];
  },
  updatedBy?: string | null,
) {
  const db = getDb();
  const updatedAt = new Date();
  await db
    .insert(schema.trail)
    .values({
      ...input,
      updatedAt,
      updatedBy: updatedBy ?? null,
    })
    .onConflictDoUpdate({
      target: schema.trail.id,
      set: {
        slug: input.slug,
        title: input.title,
        subtitle: input.subtitle,
        description: input.description,
        image: input.image,
        accent: input.accent,
        sortOrder: input.sortOrder,
        published: input.published,
        courseIds: input.courseIds,
        updatedAt,
        updatedBy: updatedBy ?? null,
      },
    });
}

export async function deleteTrail(id: string) {
  const db = getDb();
  await db.delete(schema.trail).where(eq(schema.trail.id, id));
}

export async function seedDefaultTrailsIfEmpty(updatedBy?: string | null) {
  const db = getDb();
  const existing = await db.select().from(schema.trail).limit(1);
  if (existing[0]) return;
  let order = 0;
  for (const t of defaultTrails) {
    await upsertTrail(
      {
        id: t.id,
        slug: t.slug,
        title: t.title,
        subtitle: t.subtitle,
        description: t.description,
        image: t.image,
        accent: t.accent,
        sortOrder: order++,
        published: true,
        courseIds: t.courseIds,
      },
      updatedBy,
    );
  }
}

import { asc, desc, eq } from "drizzle-orm";

import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import {
  defaultAnnouncements,
  defaultNotices,
  type MemberAnnouncement,
  type MemberNotice,
} from "@/lib/membros/comms";

function mapAnnouncement(
  row: typeof schema.announcement.$inferSelect,
): MemberAnnouncement {
  return {
    id: row.id,
    title: row.title,
    text: row.text ?? "",
    ctaLabel: row.ctaLabel || undefined,
    ctaHref: row.ctaHref || undefined,
    image: row.image ?? "",
    active: row.active,
  };
}

function mapNotice(row: typeof schema.notice.$inferSelect): MemberNotice {
  return {
    id: row.id,
    title: row.title,
    body: row.body ?? "",
    createdAt:
      row.createdAt instanceof Date
        ? row.createdAt.toISOString()
        : new Date().toISOString(),
    read: false,
  };
}

export async function listAnnouncements(opts?: {
  activeOnly?: boolean;
}): Promise<MemberAnnouncement[]> {
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(schema.announcement)
      .orderBy(asc(schema.announcement.sortOrder));
    if (rows.length === 0) {
      return opts?.activeOnly
        ? defaultAnnouncements.filter((a) => a.active)
        : defaultAnnouncements;
    }
    const mapped = rows.map(mapAnnouncement);
    return opts?.activeOnly ? mapped.filter((a) => a.active) : mapped;
  } catch {
    return opts?.activeOnly
      ? defaultAnnouncements.filter((a) => a.active)
      : defaultAnnouncements;
  }
}

export async function listNotices(): Promise<MemberNotice[]> {
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(schema.notice)
      .orderBy(desc(schema.notice.createdAt));
    if (rows.length === 0) return defaultNotices;
    return rows.map(mapNotice);
  } catch {
    return defaultNotices;
  }
}

export async function replaceAnnouncements(
  items: MemberAnnouncement[],
  updatedBy?: string | null,
) {
  const db = getDb();
  const existing = await db.select({ id: schema.announcement.id }).from(
    schema.announcement,
  );
  const keep = new Set(items.map((i) => i.id));
  for (const row of existing) {
    if (!keep.has(row.id)) {
      await db
        .delete(schema.announcement)
        .where(eq(schema.announcement.id, row.id));
    }
  }
  let order = 0;
  for (const item of items) {
    const updatedAt = new Date();
    await db
      .insert(schema.announcement)
      .values({
        id: item.id,
        title: item.title,
        text: item.text,
        ctaLabel: item.ctaLabel || null,
        ctaHref: item.ctaHref || null,
        image: item.image,
        active: item.active,
        sortOrder: order++,
        updatedAt,
        updatedBy: updatedBy ?? null,
      })
      .onConflictDoUpdate({
        target: schema.announcement.id,
        set: {
          title: item.title,
          text: item.text,
          ctaLabel: item.ctaLabel || null,
          ctaHref: item.ctaHref || null,
          image: item.image,
          active: item.active,
          sortOrder: order - 1,
          updatedAt,
          updatedBy: updatedBy ?? null,
        },
      });
  }
}

export async function replaceNotices(
  items: MemberNotice[],
  updatedBy?: string | null,
) {
  const db = getDb();
  const existing = await db.select({ id: schema.notice.id }).from(schema.notice);
  const keep = new Set(items.map((i) => i.id));
  for (const row of existing) {
    if (!keep.has(row.id)) {
      await db.delete(schema.notice).where(eq(schema.notice.id, row.id));
    }
  }
  for (const item of items) {
    const updatedAt = new Date();
    const createdAt = item.createdAt ? new Date(item.createdAt) : new Date();
    await db
      .insert(schema.notice)
      .values({
        id: item.id,
        title: item.title,
        body: item.body,
        createdAt,
        updatedAt,
        updatedBy: updatedBy ?? null,
      })
      .onConflictDoUpdate({
        target: schema.notice.id,
        set: {
          title: item.title,
          body: item.body,
          updatedAt,
          updatedBy: updatedBy ?? null,
        },
      });
  }
}

export async function seedCommsIfEmpty(updatedBy?: string | null) {
  const db = getDb();
  const a = await db.select().from(schema.announcement).limit(1);
  if (!a[0]) await replaceAnnouncements(defaultAnnouncements, updatedBy);
  const n = await db.select().from(schema.notice).limit(1);
  if (!n[0]) await replaceNotices(defaultNotices, updatedBy);
}

import { eq } from "drizzle-orm";

import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import {
  emptyLessonContent,
  lessonContentKey,
  type EduContentMap,
  type EduLessonContent,
  type EduLessonDownload,
} from "@/lib/edu/content";

function normalizeDownloads(value: unknown): EduLessonDownload[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (d): d is EduLessonDownload =>
        !!d &&
        typeof d === "object" &&
        typeof (d as EduLessonDownload).id === "string" &&
        typeof (d as EduLessonDownload).label === "string" &&
        typeof (d as EduLessonDownload).url === "string",
    )
    .map((d) => ({ id: d.id, label: d.label, url: d.url }));
}

export async function getEduLessonContent(
  schoolSlug: string,
  moduleSlug: string,
  lessonSlug: string,
): Promise<EduLessonContent> {
  const key = lessonContentKey(schoolSlug, moduleSlug, lessonSlug);
  const db = getDb();
  const rows = await db
    .select()
    .from(schema.eduLessonContent)
    .where(eq(schema.eduLessonContent.key, key))
    .limit(1);
  const row = rows[0];
  if (!row) return emptyLessonContent(key);
  return {
    key: row.key,
    videoUrl: row.videoUrl ?? "",
    description: row.description ?? "",
    downloads: normalizeDownloads(row.downloads),
    updatedAt:
      row.updatedAt instanceof Date
        ? row.updatedAt.toISOString()
        : new Date().toISOString(),
  };
}

export async function getEduContentMap(): Promise<EduContentMap> {
  const db = getDb();
  const rows = await db.select().from(schema.eduLessonContent);
  const map: EduContentMap = {};
  for (const row of rows) {
    map[row.key] = {
      key: row.key,
      videoUrl: row.videoUrl ?? "",
      description: row.description ?? "",
      downloads: normalizeDownloads(row.downloads),
      updatedAt:
        row.updatedAt instanceof Date
          ? row.updatedAt.toISOString()
          : new Date().toISOString(),
    };
  }
  return map;
}

export async function upsertEduLessonContent(
  content: EduLessonContent,
  updatedBy?: string | null,
) {
  const db = getDb();
  const updatedAt = new Date();
  await db
    .insert(schema.eduLessonContent)
    .values({
      key: content.key,
      videoUrl: content.videoUrl,
      description: content.description,
      downloads: content.downloads,
      updatedAt,
      updatedBy: updatedBy ?? null,
    })
    .onConflictDoUpdate({
      target: schema.eduLessonContent.key,
      set: {
        videoUrl: content.videoUrl,
        description: content.description,
        downloads: content.downloads,
        updatedAt,
        updatedBy: updatedBy ?? null,
      },
    });

  return {
    ...content,
    updatedAt: updatedAt.toISOString(),
  };
}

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

export type EduSchoolMeta = {
  schoolSlug: string;
  title: string | null;
  summary: string | null;
  coverImageUrl: string;
  free: boolean | null;
  updatedAt: string;
};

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

function mapLessonRow(
  row: typeof schema.eduLessonContent.$inferSelect,
): EduLessonContent {
  return {
    key: row.key,
    videoUrl: row.videoUrl ?? "",
    description: row.description ?? "",
    downloads: normalizeDownloads(row.downloads),
    titleOverride: row.titleOverride ?? "",
    coverImageUrl: row.coverImageUrl ?? "",
    publishedOverride:
      typeof row.publishedOverride === "boolean" ? row.publishedOverride : null,
    updatedAt:
      row.updatedAt instanceof Date
        ? row.updatedAt.toISOString()
        : new Date().toISOString(),
  };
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
  return mapLessonRow(row);
}

export async function getEduContentMap(): Promise<EduContentMap> {
  const db = getDb();
  const rows = await db.select().from(schema.eduLessonContent);
  const map: EduContentMap = {};
  for (const row of rows) map[row.key] = mapLessonRow(row);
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
      titleOverride: content.titleOverride || null,
      coverImageUrl: content.coverImageUrl || "",
      publishedOverride: content.publishedOverride,
      updatedAt,
      updatedBy: updatedBy ?? null,
    })
    .onConflictDoUpdate({
      target: schema.eduLessonContent.key,
      set: {
        videoUrl: content.videoUrl,
        description: content.description,
        downloads: content.downloads,
        titleOverride: content.titleOverride || null,
        coverImageUrl: content.coverImageUrl || "",
        publishedOverride: content.publishedOverride,
        updatedAt,
        updatedBy: updatedBy ?? null,
      },
    });

  return { ...content, updatedAt: updatedAt.toISOString() };
}

export async function getEduSchoolMeta(
  schoolSlug: string,
): Promise<EduSchoolMeta | null> {
  const db = getDb();
  const rows = await db
    .select()
    .from(schema.eduSchoolMeta)
    .where(eq(schema.eduSchoolMeta.schoolSlug, schoolSlug))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return {
    schoolSlug: row.schoolSlug,
    title: row.title,
    summary: row.summary,
    coverImageUrl: row.coverImageUrl ?? "",
    free: typeof row.free === "boolean" ? row.free : null,
    updatedAt:
      row.updatedAt instanceof Date
        ? row.updatedAt.toISOString()
        : new Date().toISOString(),
  };
}

export async function getAllEduSchoolMeta(): Promise<
  Record<string, EduSchoolMeta>
> {
  const db = getDb();
  const rows = await db.select().from(schema.eduSchoolMeta);
  const map: Record<string, EduSchoolMeta> = {};
  for (const row of rows) {
    map[row.schoolSlug] = {
      schoolSlug: row.schoolSlug,
      title: row.title,
      summary: row.summary,
      coverImageUrl: row.coverImageUrl ?? "",
      free: typeof row.free === "boolean" ? row.free : null,
      updatedAt:
        row.updatedAt instanceof Date
          ? row.updatedAt.toISOString()
          : new Date().toISOString(),
    };
  }
  return map;
}

export async function getCurriculumWithMeta() {
  const { getCurriculum } = await import("@/lib/edu/curriculum");
  const schools = getCurriculum();
  let meta: Record<string, EduSchoolMeta> = {};
  try {
    meta = await getAllEduSchoolMeta();
  } catch {
    return schools;
  }
  return schools.map((school) => {
    const row = meta[school.slug];
    if (!row) return school;
    return {
      ...school,
      title: row.title?.trim() || school.title,
      summary: row.summary?.trim() || school.summary,
      free: typeof row.free === "boolean" ? row.free : school.free,
    };
  });
}

export async function upsertEduSchoolMeta(
  meta: Omit<EduSchoolMeta, "updatedAt">,
  updatedBy?: string | null,
) {
  const db = getDb();
  const updatedAt = new Date();
  await db
    .insert(schema.eduSchoolMeta)
    .values({
      schoolSlug: meta.schoolSlug,
      title: meta.title,
      summary: meta.summary,
      coverImageUrl: meta.coverImageUrl || "",
      free: meta.free,
      updatedAt,
      updatedBy: updatedBy ?? null,
    })
    .onConflictDoUpdate({
      target: schema.eduSchoolMeta.schoolSlug,
      set: {
        title: meta.title,
        summary: meta.summary,
        coverImageUrl: meta.coverImageUrl || "",
        free: meta.free,
        updatedAt,
        updatedBy: updatedBy ?? null,
      },
    });
  return { ...meta, updatedAt: updatedAt.toISOString() };
}

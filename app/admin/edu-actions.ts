"use server";

import { requireAdmin } from "@/lib/admin/dal";
import {
  emptyLessonContent,
  toEmbedUrl,
  type EduLessonContent,
  type EduLessonDownload,
} from "@/lib/edu/content";
import {
  getEduLessonContent,
  getEduSchoolMeta,
  upsertEduLessonContent,
  upsertEduSchoolMeta,
} from "@/lib/edu/store";

export type EduSaveState = {
  error: string | null;
  content: EduLessonContent | null;
};

export type SchoolMetaState = {
  error: string | null;
  message: string | null;
};

export async function loadEduLessonContentAction(
  schoolSlug: string,
  moduleSlug: string,
  lessonSlug: string,
): Promise<EduLessonContent> {
  await requireAdmin();
  try {
    return await getEduLessonContent(schoolSlug, moduleSlug, lessonSlug);
  } catch {
    return emptyLessonContent(`${schoolSlug}/${moduleSlug}/${lessonSlug}`);
  }
}

export async function saveEduLessonContentAction(
  _prev: EduSaveState,
  formData: FormData,
): Promise<EduSaveState> {
  const session = await requireAdmin();
  const key = String(formData.get("key") ?? "").trim();
  const videoUrl = String(formData.get("videoUrl") ?? "").trim();
  const description = String(formData.get("description") ?? "");
  const titleOverride = String(formData.get("titleOverride") ?? "").trim();
  const coverImageUrl = String(formData.get("coverImageUrl") ?? "").trim();
  const publishedRaw = String(formData.get("publishedOverride") ?? "inherit");
  const downloadsRaw = String(formData.get("downloads") ?? "[]");

  if (!key) return { error: "Aula inválida.", content: null };

  let downloads: EduLessonDownload[] = [];
  try {
    const parsed = JSON.parse(downloadsRaw) as unknown;
    if (!Array.isArray(parsed)) throw new Error("invalid");
    downloads = parsed
      .filter(
        (d): d is EduLessonDownload =>
          !!d &&
          typeof d === "object" &&
          typeof (d as EduLessonDownload).id === "string" &&
          typeof (d as EduLessonDownload).label === "string" &&
          typeof (d as EduLessonDownload).url === "string",
      )
      .map((d) => ({
        id: d.id,
        label: d.label.trim(),
        url: d.url.trim(),
      }));
  } catch {
    return { error: "Materiais inválidos.", content: null };
  }

  if (videoUrl && !toEmbedUrl(videoUrl)) {
    return {
      error:
        "Não foi possível ler este link de vídeo. Use YouTube, Vimeo ou um link direto.",
      content: null,
    };
  }
  for (const file of downloads) {
    if (!file.label || !file.url) {
      return {
        error: "Preencha nome e link de cada material para download.",
        content: null,
      };
    }
  }

  const publishedOverride =
    publishedRaw === "true" ? true : publishedRaw === "false" ? false : null;

  try {
    const content = await upsertEduLessonContent(
      {
        key,
        videoUrl,
        description,
        downloads,
        titleOverride,
        coverImageUrl,
        publishedOverride,
        updatedAt: new Date().toISOString(),
      },
      session.userId,
    );
    return { error: null, content };
  } catch {
    return {
      error: "Não foi possível salvar no banco. Tente de novo.",
      content: null,
    };
  }
}

export async function saveEduSchoolMetaAction(
  _prev: SchoolMetaState,
  formData: FormData,
): Promise<SchoolMetaState> {
  const session = await requireAdmin();
  const schoolSlug = String(formData.get("schoolSlug") ?? "").trim();
  if (!schoolSlug) return { error: "Escola inválida.", message: null };
  const freeRaw = String(formData.get("free") ?? "inherit");
  try {
    await upsertEduSchoolMeta(
      {
        schoolSlug,
        title: String(formData.get("title") ?? "").trim() || null,
        summary: String(formData.get("summary") ?? "").trim() || null,
        coverImageUrl: String(formData.get("coverImageUrl") ?? "").trim(),
        free: freeRaw === "true" ? true : freeRaw === "false" ? false : null,
      },
      session.userId,
    );
    return { error: null, message: "Escola atualizada." };
  } catch {
    return { error: "Não foi possível salvar a escola.", message: null };
  }
}

export async function loadEduSchoolMetaAction(schoolSlug: string) {
  await requireAdmin();
  try {
    return await getEduSchoolMeta(schoolSlug);
  } catch {
    return null;
  }
}

/** Conteúdo editável das aulas Edu (persistido no Neon). */

export const EDU_CONTENT_STORAGE_KEY = "cs_edu_lesson_content_v1";

export type EduLessonDownload = {
  id: string;
  label: string;
  url: string;
};

export type EduLessonContent = {
  /** school/module/lesson */
  key: string;
  videoUrl: string;
  description: string;
  downloads: EduLessonDownload[];
  titleOverride: string;
  coverImageUrl: string;
  /** null = usar status da planilha */
  publishedOverride: boolean | null;
  updatedAt: string;
};

export type EduContentMap = Record<string, EduLessonContent>;

export function lessonContentKey(
  schoolSlug: string,
  moduleSlug: string,
  lessonSlug: string,
) {
  return `${schoolSlug}/${moduleSlug}/${lessonSlug}`;
}

export function emptyLessonContent(key: string): EduLessonContent {
  return {
    key,
    videoUrl: "",
    description: "",
    downloads: [],
    titleOverride: "",
    coverImageUrl: "",
    publishedOverride: null,
    updatedAt: new Date().toISOString(),
  };
}

export function parseEduContentMap(raw: string | null): EduContentMap {
  if (!raw) return {};
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== "object") return {};
    const map: EduContentMap = {};
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      if (!value || typeof value !== "object") continue;
      const item = value as Partial<EduLessonContent>;
      map[key] = {
        key,
        videoUrl: typeof item.videoUrl === "string" ? item.videoUrl : "",
        description: typeof item.description === "string" ? item.description : "",
        downloads: Array.isArray(item.downloads)
          ? item.downloads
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
                label: d.label,
                url: d.url,
              }))
          : [],
        titleOverride:
          typeof item.titleOverride === "string" ? item.titleOverride : "",
        coverImageUrl:
          typeof item.coverImageUrl === "string" ? item.coverImageUrl : "",
        publishedOverride:
          typeof item.publishedOverride === "boolean"
            ? item.publishedOverride
            : null,
        updatedAt:
          typeof item.updatedAt === "string"
            ? item.updatedAt
            : new Date().toISOString(),
      };
    }
    return map;
  } catch {
    return {};
  }
}

export function getLessonContent(
  map: EduContentMap,
  schoolSlug: string,
  moduleSlug: string,
  lessonSlug: string,
) {
  const key = lessonContentKey(schoolSlug, moduleSlug, lessonSlug);
  return map[key] ?? emptyLessonContent(key);
}

/** Converte URL do YouTube, Vimeo ou similar em URL de embed. */
export function toEmbedUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.replace(/^\//, "").split("/")[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname.startsWith("/embed/")) {
        return `https://www.youtube.com${url.pathname}${url.search}`;
      }
      const id = url.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      const shorts = url.pathname.match(/^\/shorts\/([^/]+)/);
      if (shorts?.[1]) return `https://www.youtube.com/embed/${shorts[1]}`;
      const live = url.pathname.match(/^\/live\/([^/]+)/);
      if (live?.[1]) return `https://www.youtube.com/embed/${live[1]}`;
    }

    if (host === "vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }

    if (host === "player.vimeo.com") {
      return url.toString();
    }

    // Outros players / links diretos de vídeo ou páginas embedáveis
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(url.pathname)) {
      return url.toString();
    }

    return url.toString();
  } catch {
    return null;
  }
}

export function isDirectVideoFile(url: string) {
  try {
    const parsed = new URL(url);
    return /\.(mp4|webm|ogg)(\?|$)/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

export const EDU_CONTENT_UPDATED_EVENT = "cs-edu-content-updated";

"use client";

import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";

import {
  EDU_CONTENT_STORAGE_KEY,
  EDU_CONTENT_UPDATED_EVENT,
  emptyLessonContent,
  getLessonContent,
  isDirectVideoFile,
  parseEduContentMap,
  toEmbedUrl,
  type EduLessonContent,
} from "@/lib/edu/content";

export function EduLessonPlayer({
  schoolSlug,
  moduleSlug,
  lessonSlug,
  lessonTitle,
}: {
  schoolSlug: string;
  moduleSlug: string;
  lessonSlug: string;
  lessonTitle: string;
}) {
  const [content, setContent] = useState<EduLessonContent>(() =>
    emptyLessonContent(`${schoolSlug}/${moduleSlug}/${lessonSlug}`),
  );

  useEffect(() => {
    function load() {
      const map = parseEduContentMap(
        window.localStorage.getItem(EDU_CONTENT_STORAGE_KEY),
      );
      setContent(getLessonContent(map, schoolSlug, moduleSlug, lessonSlug));
    }
    load();
    window.addEventListener(EDU_CONTENT_UPDATED_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(EDU_CONTENT_UPDATED_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, [schoolSlug, moduleSlug, lessonSlug]);

  const embedUrl = toEmbedUrl(content.videoUrl);
  const hasDescription = content.description.trim().length > 0;
  const hasDownloads = content.downloads.length > 0;

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1c30]">
        {embedUrl ? (
          isDirectVideoFile(embedUrl) ? (
            <video src={embedUrl} controls className="aspect-video w-full bg-black" />
          ) : (
            <iframe
              src={embedUrl}
              title={lessonTitle}
              className="aspect-video w-full bg-black"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )
        ) : (
          <div className="flex aspect-video items-center justify-center bg-black/40 px-6 text-center">
            <p className="max-w-md text-sm text-slate-300">
              O vídeo desta aula ainda não foi publicado. Quando o admin colar o
              link do YouTube ou Vimeo, o player aparece aqui.
            </p>
          </div>
        )}
      </div>

      {hasDescription ? (
        <section className="rounded-2xl border border-white/10 bg-[#0b1c30] p-5 md:p-6">
          <div className="flex items-center gap-2 text-accent">
            <FileText size={18} />
            <h2 className="text-lg font-bold text-white">Sobre esta aula</h2>
          </div>
          <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-300 md:text-base">
            {content.description}
          </div>
        </section>
      ) : null}

      {hasDownloads ? (
        <section className="rounded-2xl border border-white/10 bg-[#0b1c30] p-5 md:p-6">
          <h2 className="text-lg font-bold text-white">Materiais</h2>
          <ul className="mt-4 space-y-2">
            {content.downloads.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold text-white transition hover:border-accent/40 hover:text-accent"
                >
                  <span>{item.label}</span>
                  <Download size={16} className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

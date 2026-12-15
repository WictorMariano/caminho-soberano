import { Download, FileText } from "lucide-react";

import {
  isDirectVideoFile,
  toEmbedUrl,
  type EduLessonContent,
} from "@/lib/edu/content";

export function EduLessonPlayer({
  lessonTitle,
  content,
}: {
  schoolSlug?: string;
  moduleSlug?: string;
  lessonSlug?: string;
  lessonTitle: string;
  content: EduLessonContent;
}) {
  const embedUrl = toEmbedUrl(content.videoUrl);
  const hasDescription = content.description.trim().length > 0;
  const hasDownloads = content.downloads.length > 0;

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1c30]">
        {embedUrl ? (
          isDirectVideoFile(embedUrl) ? (
            <video
              src={embedUrl}
              controls
              className="aspect-video w-full bg-black"
            />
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
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em]">
              Sobre a aula
            </h2>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
            {content.description}
          </p>
        </section>
      ) : null}

      {hasDownloads ? (
        <section className="rounded-2xl border border-white/10 bg-[#0b1c30] p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Materiais
          </h2>
          <ul className="mt-4 space-y-2">
            {content.downloads.map((file) => (
              <li key={file.id}>
                <a
                  href={file.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-white transition hover:border-accent/40 hover:text-accent"
                >
                  <Download size={16} /> {file.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

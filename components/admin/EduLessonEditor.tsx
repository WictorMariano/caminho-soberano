"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { ArrowLeft, ExternalLink, Plus, Save, Trash2 } from "lucide-react";

import {
  loadEduLessonContentAction,
  saveEduLessonContentAction,
} from "@/app/admin/edu-actions";
import {
  emptyLessonContent,
  isDirectVideoFile,
  toEmbedUrl,
  type EduLessonContent,
  type EduLessonDownload,
} from "@/lib/edu/content";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-[#081626] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-accent";
const labelClass = "block text-xs font-medium text-slate-300";

export function EduLessonEditor({
  schoolSlug,
  schoolTitle,
  moduleSlug,
  moduleTitle,
  lessonSlug,
  lessonTitle,
  initialContent,
}: {
  schoolSlug: string;
  schoolTitle: string;
  moduleSlug: string;
  moduleTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  initialContent?: EduLessonContent;
}) {
  const key = `${schoolSlug}/${moduleSlug}/${lessonSlug}`;
  const [content, setContent] = useState<EduLessonContent>(
    () => initialContent ?? emptyLessonContent(key),
  );
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (initialContent) {
      setContent(initialContent);
      return;
    }
    let cancelled = false;
    loadEduLessonContentAction(schoolSlug, moduleSlug, lessonSlug).then(
      (loaded) => {
        if (!cancelled) setContent(loaded);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [schoolSlug, moduleSlug, lessonSlug, initialContent]);

  const embedUrl = useMemo(
    () => toEmbedUrl(content.videoUrl),
    [content.videoUrl],
  );

  function save() {
    if (content.videoUrl.trim() && !toEmbedUrl(content.videoUrl)) {
      setError(
        "Não foi possível ler este link de vídeo. Use YouTube, Vimeo ou um link direto.",
      );
      return;
    }
    for (const file of content.downloads) {
      if (!file.label.trim() || !file.url.trim()) {
        setError("Preencha nome e link de cada material para download.");
        return;
      }
    }

    const formData = new FormData();
    formData.set("key", key);
    formData.set("videoUrl", content.videoUrl);
    formData.set("description", content.description);
    formData.set("titleOverride", content.titleOverride);
    formData.set("coverImageUrl", content.coverImageUrl);
    formData.set(
      "publishedOverride",
      content.publishedOverride === null
        ? "inherit"
        : content.publishedOverride
          ? "true"
          : "false",
    );
    formData.set("downloads", JSON.stringify(content.downloads));

    startTransition(async () => {
      const result = await saveEduLessonContentAction(
        { error: null, content: null },
        formData,
      );
      if (result.error) {
        setError(result.error);
        setSaved(false);
        return;
      }
      if (result.content) setContent(result.content);
      setError("");
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1800);
    });
  }

  function addDownload() {
    const item: EduLessonDownload = {
      id: `dl-${Date.now()}`,
      label: "Material PDF",
      url: "",
    };
    setContent({ ...content, downloads: [...content.downloads, item] });
  }

  function updateDownload(id: string, patch: Partial<EduLessonDownload>) {
    setContent({
      ...content,
      downloads: content.downloads.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    });
  }

  function removeDownload(id: string) {
    setContent({
      ...content,
      downloads: content.downloads.filter((item) => item.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/edu"
            className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
          >
            <ArrowLeft size={14} /> Voltar para Edu
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-slate-400">
            {schoolTitle.replace(/^Escola da /, "")} · {moduleTitle}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {lessonTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Preencha o vídeo, a descrição e os materiais. O conteúdo fica salvo
            no banco e aparece para todos os membros.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:brightness-95 disabled:opacity-70"
        >
          <Save size={16} /> {pending ? "Salvando..." : "Salvar conteúdo"}
        </button>
      </div>

      {saved ? (
        <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
          Conteúdo salvo. Abra a aula na área de membros para conferir.
        </p>
      ) : null}
      {error ? (
        <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-100">
          {error}
        </p>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 rounded-2xl border border-white/10 bg-[#081a2e] p-5 md:p-6">
          <label className={labelClass}>
            Nome da aula (opcional)
            <input
              value={content.titleOverride}
              onChange={(event) =>
                setContent({ ...content, titleOverride: event.target.value })
              }
              placeholder={lessonTitle}
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            URL da capa (opcional)
            <input
              value={content.coverImageUrl}
              onChange={(event) =>
                setContent({ ...content, coverImageUrl: event.target.value })
              }
              placeholder="https://... ou /images/..."
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            Publicação para membros
            <select
              value={
                content.publishedOverride === null
                  ? "inherit"
                  : content.publishedOverride
                    ? "true"
                    : "false"
              }
              onChange={(event) => {
                const value = event.target.value;
                setContent({
                  ...content,
                  publishedOverride:
                    value === "inherit" ? null : value === "true",
                });
              }}
              className={fieldClass}
            >
              <option value="inherit">Seguir planilha (padrão)</option>
              <option value="true">Publicada / liberada</option>
              <option value="false">Oculta</option>
            </select>
          </label>
          <label className={labelClass}>
            Link do vídeo (YouTube, Vimeo ou outro)
            <input
              value={content.videoUrl}
              onChange={(event) =>
                setContent({ ...content, videoUrl: event.target.value })
              }
              placeholder="https://www.youtube.com/watch?v=..."
              className={fieldClass}
            />
          </label>
          <p className="text-xs text-slate-500">
            Cole o link normal do YouTube ou Vimeo. O sistema transforma em
            player embutido automaticamente.
          </p>

          <label className={labelClass}>
            Descrição da aula
            <textarea
              value={content.description}
              onChange={(event) =>
                setContent({ ...content, description: event.target.value })
              }
              rows={8}
              placeholder="Explique o que o aluno vai aprender, o contexto da aula e orientações práticas."
              className={`${fieldClass} resize-y`}
            />
          </label>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">
                Materiais para download
              </p>
              <button
                type="button"
                onClick={addDownload}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-accent/40 hover:text-accent"
              >
                <Plus size={14} /> Adicionar
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Use link do Google Drive, Dropbox, PDF público ou qualquer arquivo
              hospedado.
            </p>
            {content.downloads.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/15 px-4 py-6 text-center text-sm text-slate-500">
                Nenhum material ainda.
              </p>
            ) : (
              <ul className="space-y-3">
                {content.downloads.map((item) => (
                  <li
                    key={item.id}
                    className="grid gap-3 rounded-xl border border-white/10 bg-[#061322] p-4 sm:grid-cols-[1fr_1.2fr_auto]"
                  >
                    <label className={labelClass}>
                      Nome do arquivo
                      <input
                        value={item.label}
                        onChange={(event) =>
                          updateDownload(item.id, { label: event.target.value })
                        }
                        className={fieldClass}
                        placeholder="Planilha de exercício"
                      />
                    </label>
                    <label className={labelClass}>
                      Link (Drive ou download)
                      <input
                        value={item.url}
                        onChange={(event) =>
                          updateDownload(item.id, { url: event.target.value })
                        }
                        className={fieldClass}
                        placeholder="https://drive.google.com/..."
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeDownload(item.id)}
                      className="inline-flex h-10 items-center justify-center self-end rounded-xl border border-white/10 px-3 text-rose-200 hover:border-rose-300/40"
                      aria-label="Remover material"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#081a2e] p-5">
            <p className="text-sm font-semibold text-white">Prévia do vídeo</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/40">
              {embedUrl ? (
                isDirectVideoFile(embedUrl) ? (
                  <video
                    src={embedUrl}
                    controls
                    className="aspect-video w-full"
                  />
                ) : (
                  <iframe
                    src={embedUrl}
                    title={`Prévia de ${lessonTitle}`}
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )
              ) : (
                <div className="flex aspect-video items-center justify-center px-6 text-center text-sm text-slate-400">
                  Cole um link de vídeo para ver a prévia aqui.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#081a2e] p-5">
            <p className="text-sm font-semibold text-white">Como o membro vê</p>
            <Link
              href={`/membros/edu/${schoolSlug}/${moduleSlug}/${lessonSlug}`}
              target="_blank"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Abrir aula na área de membros <ExternalLink size={14} />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Salve primeiro. Depois abra a aula para ver o conteúdo atualizado
              para todos os membros.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

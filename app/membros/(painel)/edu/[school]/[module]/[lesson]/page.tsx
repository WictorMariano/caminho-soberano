import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";

import { EduLessonPlayer } from "@/components/edu/EduLessonPlayer";
import { emptyLessonContent } from "@/lib/edu/content";
import { getLesson, isSchoolOpen } from "@/lib/edu/curriculum";
import { getEduLessonContent, getEduSchoolMeta } from "@/lib/edu/store";

export const metadata: Metadata = { title: "Aula" };

export default async function EduLessonPage({
  params,
}: {
  params: Promise<{ school: string; module: string; lesson: string }>;
}) {
  const { school: schoolSlug, module: moduleSlug, lesson: lessonSlug } =
    await params;
  const found = getLesson(schoolSlug, moduleSlug, lessonSlug);
  if (!found) notFound();
  const { school, module, lesson } = found;
  let content = emptyLessonContent(
    `${school.slug}/${module.slug}/${lesson.slug}`,
  );
  try {
    content = await getEduLessonContent(
      school.slug,
      module.slug,
      lesson.slug,
    );
  } catch (error) {
    console.error("EduLessonPage content", error);
  }
  const published =
    content.publishedOverride === null
      ? lesson.published
      : content.publishedOverride;
  let schoolOpen = isSchoolOpen(school);
  try {
    const meta = await getEduSchoolMeta(school.slug);
    if (typeof meta?.free === "boolean") schoolOpen = meta.free;
  } catch {
    // keep curriculum default
  }
  const playable = schoolOpen && published;
  const displayTitle = content.titleOverride.trim() || lesson.title;

  return (
    <div className="space-y-6">
      <header>
        <Link
          href={`/membros/edu/${school.slug}/${module.slug}`}
          className="text-sm text-accent hover:underline"
        >
          ← {module.title}
        </Link>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-accent">
          {school.title.replace(/^Escola da /, "")} · Módulo {module.number}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{displayTitle}</h1>
      </header>

      {playable ? (
        <EduLessonPlayer lessonTitle={displayTitle} content={content} />
      ) : (
        <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0b1c30] p-5 text-sm text-slate-300">
          <Lock size={18} className="mt-0.5 shrink-0 text-accent" />
          <p>
            {schoolOpen
              ? "Esta aula ainda não está disponível."
              : "Esta escola está bloqueada no acesso gratuito."}
          </p>
        </div>
      )}
    </div>
  );
}

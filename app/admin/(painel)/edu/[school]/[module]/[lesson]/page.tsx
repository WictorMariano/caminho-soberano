import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EduLessonEditor } from "@/components/admin/EduLessonEditor";
import { requireAdmin } from "@/lib/admin/dal";
import { getLesson } from "@/lib/edu/curriculum";

export const metadata: Metadata = { title: "Editar aula · Edu" };

export default async function AdminEduLessonEditPage({
  params,
}: {
  params: Promise<{ school: string; module: string; lesson: string }>;
}) {
  await requireAdmin();
  const { school: schoolSlug, module: moduleSlug, lesson: lessonSlug } =
    await params;
  const found = getLesson(schoolSlug, moduleSlug, lessonSlug);
  if (!found) notFound();

  const { school, module, lesson } = found;

  return (
    <EduLessonEditor
      schoolSlug={school.slug}
      schoolTitle={school.title}
      moduleSlug={module.slug}
      moduleTitle={module.title}
      lessonSlug={lesson.slug}
      lessonTitle={lesson.title}
    />
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EduLessonEditor } from "@/components/admin/EduLessonEditor";
import { requireAdmin } from "@/lib/admin/dal";
import { emptyLessonContent } from "@/lib/edu/content";
import { getLesson } from "@/lib/edu/curriculum";
import { getEduLessonContent } from "@/lib/edu/store";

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
  let initialContent = emptyLessonContent(
    `${school.slug}/${module.slug}/${lesson.slug}`,
  );
  try {
    initialContent = await getEduLessonContent(
      school.slug,
      module.slug,
      lesson.slug,
    );
  } catch (error) {
    console.error("AdminEduLessonEditPage content", error);
  }

  return (
    <EduLessonEditor
      schoolSlug={school.slug}
      schoolTitle={school.title}
      moduleSlug={module.slug}
      moduleTitle={module.title}
      lessonSlug={lesson.slug}
      lessonTitle={lesson.title}
      initialContent={initialContent}
    />
  );
}

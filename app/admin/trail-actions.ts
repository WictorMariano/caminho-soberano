"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/dal";
import {
  deleteTrail,
  seedDefaultTrailsIfEmpty,
  upsertTrail,
} from "@/lib/membros/trails-store";

export type TrailSaveState = { error: string | null; message: string | null };

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export async function ensureTrailsSeeded() {
  const session = await requireAdmin();
  await seedDefaultTrailsIfEmpty(session.userId);
}

export async function saveTrailAction(
  _prev: TrailSaveState,
  formData: FormData,
): Promise<TrailSaveState> {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim() || `trail-${Date.now()}`;
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 2) {
    return { error: "Informe o título da trilha.", message: null };
  }
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugRaw || title);
  if (!slug) return { error: "Slug inválido.", message: null };

  try {
    await upsertTrail(
      {
        id,
        slug,
        title,
        subtitle: String(formData.get("subtitle") ?? "").trim(),
        description: String(formData.get("description") ?? "").trim(),
        image: String(formData.get("image") ?? "").trim(),
        accent: String(formData.get("accent") ?? "#e8c43a").trim() || "#e8c43a",
        sortOrder: Number(formData.get("sortOrder") ?? 0) || 0,
        published: String(formData.get("published") ?? "true") === "true",
        courseIds: [],
      },
      session.userId,
    );
    revalidatePath("/admin/trilhas");
    revalidatePath("/membros/trilhas");
    return { error: null, message: "Trilha salva." };
  } catch {
    return { error: "Não foi possível salvar a trilha.", message: null };
  }
}

export async function deleteTrailAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  await deleteTrail(id);
  revalidatePath("/admin/trilhas");
  revalidatePath("/membros/trilhas");
}

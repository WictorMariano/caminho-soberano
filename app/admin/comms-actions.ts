"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/dal";
import type { MemberAnnouncement, MemberNotice } from "@/lib/membros/comms";
import {
  listAnnouncements,
  listNotices,
  replaceAnnouncements,
  replaceNotices,
  seedCommsIfEmpty,
} from "@/lib/membros/comms-store";

export type CommsSaveState = { error: string | null; message: string | null };

export async function loadAnnouncementsAction() {
  await requireAdmin();
  await seedCommsIfEmpty();
  return listAnnouncements();
}

export async function loadNoticesAction() {
  await requireAdmin();
  await seedCommsIfEmpty();
  return listNotices();
}

export async function saveAnnouncementsAction(
  _prev: CommsSaveState,
  formData: FormData,
): Promise<CommsSaveState> {
  const session = await requireAdmin();
  try {
    const raw = String(formData.get("items") ?? "[]");
    const items = JSON.parse(raw) as MemberAnnouncement[];
    if (!Array.isArray(items)) throw new Error("invalid");
    await replaceAnnouncements(items, session.userId);
    revalidatePath("/membros");
    revalidatePath("/admin/anuncios");
    return { error: null, message: "Anúncios salvos no banco." };
  } catch {
    return { error: "Não foi possível salvar os anúncios.", message: null };
  }
}

export async function saveNoticesAction(
  _prev: CommsSaveState,
  formData: FormData,
): Promise<CommsSaveState> {
  const session = await requireAdmin();
  try {
    const raw = String(formData.get("items") ?? "[]");
    const items = JSON.parse(raw) as MemberNotice[];
    if (!Array.isArray(items)) throw new Error("invalid");
    await replaceNotices(items, session.userId);
    revalidatePath("/membros");
    revalidatePath("/admin/avisos");
    return { error: null, message: "Avisos salvos no banco." };
  } catch {
    return { error: "Não foi possível salvar os avisos.", message: null };
  }
}

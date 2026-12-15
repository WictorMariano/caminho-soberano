"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth, isAdminUser } from "@/lib/auth";

export type LoginState = { error: string | null };

function readEmail(value: FormDataEntryValue | null) {
  return String(value ?? "").trim().toLowerCase();
}

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = readEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Informe e-mail e senha." };

  try {
    const result = await auth.api.signInEmail({
      body: { email, password },
      headers: await headers(),
    });
    const user = result.user;
    if (!user?.id) return { error: "Não foi possível entrar." };
    const ok = await isAdminUser(user.id, user.email);
    if (!ok) {
      await auth.api.signOut({ headers: await headers() });
      return { error: "Esta conta não tem permissão de admin." };
    }
  } catch (error) {
    if (error instanceof APIError) {
      return { error: "E-mail ou senha incorretos." };
    }
    return { error: "E-mail ou senha incorretos." };
  }

  redirect("/admin");
}

export async function logout() {
  try {
    await auth.api.signOut({ headers: await headers() });
  } catch {
    // ignore
  }
  redirect("/admin/login");
}

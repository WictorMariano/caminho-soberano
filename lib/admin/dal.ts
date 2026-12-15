import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { getAuthSession, isAdminUser } from "@/lib/auth";

export type AdminSession =
  | { status: "anonymous" }
  | { status: "forbidden"; email: string }
  | { status: "admin"; email: string; userId: string };

export const getAdminSession = cache(async (): Promise<AdminSession> => {
  await connection();
  const session = await getAuthSession();
  if (!session?.user) return { status: "anonymous" };

  const email = session.user.email;
  const ok = await isAdminUser(session.user.id, email);
  if (!ok) return { status: "forbidden", email };

  return { status: "admin", email, userId: session.user.id };
});

export async function requireAdmin() {
  const session = await getAdminSession();
  if (session.status === "admin") return session;
  redirect(
    session.status === "forbidden"
      ? "/admin/login?erro=sem-permissao"
      : "/admin/login",
  );
}

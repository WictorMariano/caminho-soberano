import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { getAuthSession } from "@/lib/auth";

export type MemberSession =
  | { status: "anonymous" }
  | { status: "member"; email: string; name: string; userId: string; emailVerified: boolean };

export const getMemberSession = cache(async (): Promise<MemberSession> => {
  await connection();
  const session = await getAuthSession();
  if (!session?.user) return { status: "anonymous" };
  return {
    status: "member",
    email: session.user.email,
    name: session.user.name || session.user.email.split("@")[0] || "Membro",
    userId: session.user.id,
    emailVerified: !!session.user.emailVerified,
  };
});

export async function requireMember() {
  const session = await getMemberSession();
  if (session.status !== "member") redirect("/membros/login");
  // Só bloqueia por verificação quando o e-mail de confirmação está ativo (Resend).
  if (
    process.env.RESEND_API_KEY &&
    !session.emailVerified
  ) {
    redirect(
      `/membros/verificar-email?email=${encodeURIComponent(session.email)}`,
    );
  }
  return session;
}

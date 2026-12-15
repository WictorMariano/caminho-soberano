import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { eq } from "drizzle-orm";
import { Resend } from "resend";

import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";

const appUrl =
  process.env.BETTER_AUTH_URL ||
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "http://localhost:3000";

const bootstrapAdminEmail = (
  process.env.ADMIN_BOOTSTRAP_EMAIL || "marianowictor@gmail.com"
)
  .trim()
  .toLowerCase();

const hasResend = Boolean(process.env.RESEND_API_KEY);

async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info("[auth-email]", { to, subject, html });
    return;
  }
  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM_EMAIL || "Caminho Soberano <onboarding@resend.dev>";
  await resend.emails.send({ from, to, subject, html });
}

export const auth = betterAuth({
  database: drizzleAdapter(getDb(), {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  baseURL: appUrl,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    "https://www.caminhosoberano.com.br",
    "https://caminhosoberano.com.br",
    "http://localhost:3000",
  ],
  emailAndPassword: {
    enabled: true,
    // Sem Resend, libera login após cadastro; com Resend, exige confirmação.
    requireEmailVerification: hasResend,
    minPasswordLength: 8,
  },
  emailVerification: {
    sendOnSignUp: hasResend,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Confirme seu e-mail · Caminho Soberano",
        html: `
          <p>Olá${user.name ? `, ${user.name}` : ""}!</p>
          <p>Confirme seu e-mail para acessar a área de membros do Caminho Soberano.</p>
          <p><a href="${url}">Confirmar e-mail</a></p>
          <p>Se você não criou essa conta, ignore este e-mail.</p>
        `,
      });
    },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (created) => {
          const db = getDb();
          // Sem provedor de e-mail, marca como verificado para não travar o acesso.
          if (!hasResend && !created.emailVerified) {
            await db
              .update(schema.user)
              .set({ emailVerified: true, updatedAt: new Date() })
              .where(eq(schema.user.id, created.id));
          }
          if (created.email.toLowerCase() !== bootstrapAdminEmail) return;
          await db
            .insert(schema.admin)
            .values({
              userId: created.id,
              email: created.email.toLowerCase(),
            })
            .onConflictDoNothing();
        },
      },
    },
  },
  // Precisa ser o último plugin: grava cookies nas Server Actions do Next.js.
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;

export async function getAuthSession() {
  const { headers } = await import("next/headers");
  return auth.api.getSession({ headers: await headers() });
}

export async function isAdminUser(userId: string, email: string) {
  const db = getDb();
  const row = await db
    .select()
    .from(schema.admin)
    .where(eq(schema.admin.userId, userId))
    .limit(1);
  if (row[0]) return true;
  if (email.toLowerCase() === bootstrapAdminEmail) {
    await db
      .insert(schema.admin)
      .values({ userId, email: email.toLowerCase() })
      .onConflictDoNothing();
    return true;
  }
  return false;
}

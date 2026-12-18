/**
 * Cria/atualiza contas admin no Neon.
 * Uso: node scripts/seed-admins.mjs
 * Requer DATABASE_URL em .env.local
 */
import { config } from "dotenv";
import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { hashPassword } from "better-auth/crypto";

config({ path: ".env.local" });

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL é obrigatório.");
  process.exit(1);
}

function genPassword() {
  const alphabet =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$";
  const bytes = randomBytes(16);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

const admins = [
  {
    email: "contato@machadodigital.com.br",
    name: "Machado Digital",
    password: genPassword(),
  },
  {
    email: "contato@caminhosoberano.com.br",
    name: "Caminho Soberano",
    password: genPassword(),
  },
];

const sql = neon(url);
const results = [];

for (const admin of admins) {
  const email = admin.email.toLowerCase();
  const hashed = await hashPassword(admin.password);
  const existing =
    await sql`SELECT id FROM "user" WHERE email = ${email} LIMIT 1`;

  let userId = existing[0]?.id;
  if (!userId) {
    userId = randomBytes(16).toString("hex");
    await sql`
      INSERT INTO "user" (id, name, email, email_verified, created_at, updated_at)
      VALUES (${userId}, ${admin.name}, ${email}, true, now(), now())
    `;
  } else {
    await sql`
      UPDATE "user"
      SET email_verified = true, name = ${admin.name}, updated_at = now()
      WHERE id = ${userId}
    `;
  }

  const accounts =
    await sql`SELECT id FROM account WHERE user_id = ${userId} AND provider_id = 'credential' LIMIT 1`;
  if (accounts[0]) {
    await sql`
      UPDATE account
      SET password = ${hashed}, updated_at = now()
      WHERE id = ${accounts[0].id}
    `;
  } else {
    const accountId = randomBytes(16).toString("hex");
    await sql`
      INSERT INTO account (id, account_id, provider_id, user_id, password, created_at, updated_at)
      VALUES (${accountId}, ${userId}, 'credential', ${userId}, ${hashed}, now(), now())
    `;
  }

  await sql`
    INSERT INTO admin (user_id, email, created_at)
    VALUES (${userId}, ${email}, now())
    ON CONFLICT (user_id) DO NOTHING
  `;

  results.push({
    email,
    password: admin.password,
    status: existing[0] ? "updated" : "created",
  });
}

console.log("\n=== ADMIN CREDENTIALS (guarde e compartilhe com segurança) ===\n");
for (const row of results) {
  console.log(`Email: ${row.email}`);
  console.log(`Senha: ${row.password}`);
  console.log(`Status: ${row.status}`);
  console.log("---");
}
console.log("Login: https://www.caminhosoberano.com.br/admin/login\n");

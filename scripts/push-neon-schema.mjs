import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const sql = neon(url);

await sql`
  CREATE TABLE IF NOT EXISTS "user" (
    id text PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL UNIQUE,
    email_verified boolean NOT NULL DEFAULT false,
    image text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS session (
    id text PRIMARY KEY,
    expires_at timestamptz NOT NULL,
    token text NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    ip_address text,
    user_agent text,
    user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS account (
    id text PRIMARY KEY,
    account_id text NOT NULL,
    provider_id text NOT NULL,
    user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    access_token text,
    refresh_token text,
    id_token text,
    access_token_expires_at timestamptz,
    refresh_token_expires_at timestamptz,
    scope text,
    password text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS verification (
    id text PRIMARY KEY,
    identifier text NOT NULL,
    value text NOT NULL,
    expires_at timestamptz NOT NULL,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS admin (
    user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
    email text NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS edu_lesson_content (
    key text PRIMARY KEY,
    video_url text NOT NULL DEFAULT '',
    description text NOT NULL DEFAULT '',
    downloads jsonb NOT NULL DEFAULT '[]'::jsonb,
    title_override text,
    cover_image_url text NOT NULL DEFAULT '',
    published_override boolean,
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by text REFERENCES "user"(id) ON DELETE SET NULL
  )
`;

await sql`ALTER TABLE edu_lesson_content ADD COLUMN IF NOT EXISTS title_override text`;
await sql`ALTER TABLE edu_lesson_content ADD COLUMN IF NOT EXISTS cover_image_url text NOT NULL DEFAULT ''`;
await sql`ALTER TABLE edu_lesson_content ADD COLUMN IF NOT EXISTS published_override boolean`;

await sql`
  CREATE TABLE IF NOT EXISTS edu_school_meta (
    school_slug text PRIMARY KEY,
    title text,
    summary text,
    cover_image_url text NOT NULL DEFAULT '',
    free boolean,
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by text REFERENCES "user"(id) ON DELETE SET NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS trail (
    id text PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    subtitle text NOT NULL DEFAULT '',
    description text NOT NULL DEFAULT '',
    image text NOT NULL DEFAULT '',
    accent text NOT NULL DEFAULT '#e8c43a',
    sort_order integer NOT NULL DEFAULT 0,
    published boolean NOT NULL DEFAULT true,
    course_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by text REFERENCES "user"(id) ON DELETE SET NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS announcement (
    id text PRIMARY KEY,
    title text NOT NULL,
    text text NOT NULL DEFAULT '',
    cta_label text,
    cta_href text,
    image text NOT NULL DEFAULT '',
    active boolean NOT NULL DEFAULT true,
    sort_order integer NOT NULL DEFAULT 0,
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by text REFERENCES "user"(id) ON DELETE SET NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS notice (
    id text PRIMARY KEY,
    title text NOT NULL,
    body text NOT NULL DEFAULT '',
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by text REFERENCES "user"(id) ON DELETE SET NULL
  )
`;

const tables = await sql`
  SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY 1
`;
console.log("OK tables:", tables.map((t) => t.tablename).join(", "));

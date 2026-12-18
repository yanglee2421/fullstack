import { defineConfig } from "drizzle-kit";

const POSTGRES_URL =
  "postgresql://postgres:postgresql2026@db.klibaldsvrxgtdraaugd.supabase.co:5432/postgres";

export default defineConfig({
  schema: "./src/ioc/pgsql/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: POSTGRES_URL,
  },
  tablesFilter: [],
  schemaFilter: ["public", "app"],
});

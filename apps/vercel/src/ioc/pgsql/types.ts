import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type { Sql } from "postgres";
import type { relations } from "./relations";

export type PgClient = PostgresJsDatabase<typeof relations> & {
  $client: Sql;
};

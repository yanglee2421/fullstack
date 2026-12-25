import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import type { AppCradle } from "../types";
import { relations } from "./relations";
import type { PgClient } from "./types";

export class PgSQL {
  readonly client: PgClient;

  constructor({ pgsql_url }: AppCradle) {
    const client = postgres(pgsql_url, { prepare: false });
    this.client = drizzle({ client, relations });
  }

  dispose() {
    this.client.$client.end();
  }
}

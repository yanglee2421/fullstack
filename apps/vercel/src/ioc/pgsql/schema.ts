import {
  boolean,
  date,
  integer,
  pgSchema,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const app = pgSchema("app");

export const kvTable = app.table("kv", {
  key: text("key").primaryKey(),
  value: text("value"),
});

export const credentials = pgTable("credentials", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  accessToken: text("accessToken").notNull().unique(),
  displayName: text("displayName"),

  createAt: timestamp("createAt", {
    mode: "date",
    withTimezone: true,
  }).defaultNow(),
  updateAt: timestamp("updateAt", { mode: "date", withTimezone: true })
    .defaultNow()
    .$onUpdateFn(() => new Date()),
});

export const overtimes = pgTable("overtimes", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  date: date("date", { mode: "string" }).notNull(),
  duration: integer().default(8),
  note: text(),
  cashed: boolean().default(false),

  createAt: timestamp("createAt", {
    mode: "date",
    withTimezone: true,
  }).defaultNow(),
  updateAt: timestamp("updateAt", { mode: "date", withTimezone: true })
    .defaultNow()
    .$onUpdateFn(() => new Date()),

  credentialId: integer("credentialId")
    .notNull()
    .references(() => credentials.id),
});

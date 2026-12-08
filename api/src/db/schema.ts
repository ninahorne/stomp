import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const dances = sqliteTable("dances", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
});

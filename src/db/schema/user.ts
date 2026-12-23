import { boolean, integer, pgEnum, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const userTable = pgTable("user", {
    id: uuid().primaryKey(),
    name: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).unique().notNull(),
    password: varchar({length: 255}).notNull(),
    age: integer(),
    isActive: boolean(),
    // varification: pgEnum("none", ["two-factor", "none", "normal"]),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
})
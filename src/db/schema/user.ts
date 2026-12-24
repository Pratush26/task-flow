import { sql } from "drizzle-orm";
import {
	boolean,
	check,
	integer,
	pgEnum,
	pgTable,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

export const userTable = pgTable(
	"user",
	{
		id: uuid().defaultRandom().primaryKey(),
		name: varchar({ length: 255 }).notNull(),
		email: varchar({ length: 255 }).unique().notNull(),
		password: varchar({ length: 255 }).notNull(),
		age: integer(),
		isActive: boolean(),
		// varification_type: pgEnum("none", ["two-factor", "none", "normal"]),
		createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
		updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
	},
	(table) => [check("age_check1", sql`${table.age} >= 18`)],
);

export type TUser = typeof userTable.$inferSelect;
export type TNewUser = typeof userTable.$inferInsert;

import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const events = sqliteTable('events', {
	id: text().primaryKey(),
	adminToken: text().notNull().unique(),
	title: text().notNull(),
	createdAt: integer({mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const games = sqliteTable('games', {
	id: integer().primaryKey({ autoIncrement: true }),
	eventId: text().notNull().references(() => events.id, { onDelete: 'cascade' }),
	title: text().notNull(),
	minPlayers: integer(),
	maxPlayers: integer(),
	duration: integer(),
	description: text(),
	createdAt: integer({mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const gameLinks = sqliteTable('game_links', {
	id: integer().primaryKey({autoIncrement: true}),
	gameId: integer().notNull().references(() => games.id, { onDelete: 'cascade' }),
	url: text().notNull(),
	label: text(),
	category: text({ enum: ['rules', 'tutorial', 'other']}).notNull().default('other'),
	position: integer().notNull().default(0),
	createdAt: integer({mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
export type GameLink = typeof gameLinks.$inferSelect;
export type NewGameLink = typeof gameLinks.$inferInsert;

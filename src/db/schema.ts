import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const events = sqliteTable('events', {
	id: text().primaryKey(),
	adminToken: text().notNull().unique(),
	title: text().notNull(),
	// Vides à la création : l'admin les remplit ensuite sur « Prépare ta soirée ».
	hostName: text(),
	/** Au format `2027-01-16`. */
	date: text(),
	place: text(),
	createdAt: integer({mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/** Les outils externes de la soirée : sondage de dates, liste d'apports… */
export const eventLinks = sqliteTable('event_links', {
	id: integer().primaryKey({ autoIncrement: true }),
	eventId: text().notNull().references(() => events.id, { onDelete: 'cascade' }),
	url: text().notNull(),
	category: text({ enum: ['date', 'items', 'other'] }).notNull().default('other'),
	position: integer().notNull().default(0),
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
export type EventLink = typeof eventLinks.$inferSelect;
export type NewEventLink = typeof eventLinks.$inferInsert;
export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
export type GameLink = typeof gameLinks.$inferSelect;
export type NewGameLink = typeof gameLinks.$inferInsert;

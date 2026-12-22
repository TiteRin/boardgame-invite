CREATE TABLE `events` (
	`id` text PRIMARY KEY NOT NULL,
	`adminToken` text NOT NULL,
	`title` text NOT NULL,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `events_adminToken_unique` ON `events` (`adminToken`);--> statement-breakpoint
CREATE TABLE `game_links` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`gameId` integer NOT NULL,
	`url` text NOT NULL,
	`label` text,
	`category` text DEFAULT 'other' NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`gameId`) REFERENCES `games`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `games` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`eventId` text NOT NULL,
	`title` text NOT NULL,
	`minPlayers` integer,
	`maxPlayers` integer,
	`duration` integer,
	`description` text,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`eventId`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);

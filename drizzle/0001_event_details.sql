CREATE TABLE `event_links` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`eventId` text NOT NULL,
	`url` text NOT NULL,
	`category` text DEFAULT 'other' NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`eventId`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
ALTER TABLE `events` ADD `hostName` text;--> statement-breakpoint
ALTER TABLE `events` ADD `date` text;--> statement-breakpoint
ALTER TABLE `events` ADD `place` text;
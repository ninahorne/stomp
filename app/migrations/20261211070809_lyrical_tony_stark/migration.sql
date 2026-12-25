CREATE TABLE `songs` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`artist` text NOT NULL,
	`title` text NOT NULL,
	CONSTRAINT `songs_artist_title_unique` UNIQUE(`artist`,`title`)
);
--> statement-breakpoint
ALTER TABLE `dances` ADD `title` text NOT NULL;--> statement-breakpoint
ALTER TABLE `dances` ADD `choreographer` text;--> statement-breakpoint
ALTER TABLE `dances` ADD `song_id` integer REFERENCES songs(id) ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE `dances` ADD `level` text NOT NULL;--> statement-breakpoint
ALTER TABLE `dances` ADD `demoVideo` text;--> statement-breakpoint
ALTER TABLE `dances` DROP COLUMN `name`;
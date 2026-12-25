-- Hand-edited: recreating `songs` would trigger ON DELETE SET NULL on dances.song_id in D1.
ALTER TABLE `songs` ADD `musicBrainsId` text;--> statement-breakpoint
CREATE UNIQUE INDEX `songs_musicBrainsId_unique` ON `songs` (`musicBrainsId`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_dances` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`choreographer` text,
	`song_id` integer,
	`level` text,
	`url` text UNIQUE,
	`demoVideo` text,
	CONSTRAINT `fk_dances_song_id_songs_id_fk` FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON DELETE SET NULL
);
--> statement-breakpoint
INSERT INTO `__new_dances`(`id`, `title`, `choreographer`, `song_id`, `level`, `demoVideo`) SELECT `id`, `title`, `choreographer`, `song_id`, `level`, `demoVideo` FROM `dances`;--> statement-breakpoint
DROP TABLE `dances`;--> statement-breakpoint
ALTER TABLE `__new_dances` RENAME TO `dances`;--> statement-breakpoint
PRAGMA foreign_keys=ON;
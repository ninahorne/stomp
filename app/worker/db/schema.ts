import { int, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core'

export const songs = sqliteTable(
  'songs',
  {
    id: int().primaryKey({ autoIncrement: true }),
    artist: text().notNull(),
    title: text().notNull(),
    musicBrainsId: text(),
  },
  (t) => [unique().on(t.artist, t.title), unique().on(t.musicBrainsId)],
)

export const dances = sqliteTable('dances', {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  choreographer: text(),
  songId: int('song_id').references(() => songs.id, { onDelete: 'set null' }),
  level: text(),
  url: text().unique(),
  demoVideo: text(),
})

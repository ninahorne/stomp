import { int, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core'

export const songs = sqliteTable(
  'songs',
  {
    id: int().primaryKey({ autoIncrement: true }),
    artist: text().notNull(),
    name: text().notNull(),
  },
  (t) => [unique().on(t.artist, t.name)],
)

export const dances = sqliteTable('dances', {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  choreographer: text(),
  songId: int('song_id').references(() => songs.id, { onDelete: 'set null' }),
  level: text().notNull(),
  demoVideo: text()
})

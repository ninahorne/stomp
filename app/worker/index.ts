import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { dances } from "./db/schema";

// Every route here lives under /api. All other paths are served
// from the React app's static files (see cloudflare.config.ts).
const app = new Hono<{ Bindings: Env }>().basePath("/api");

app.get("/library", async (c) => {
  const db = drizzle(c.env.DB);
  return c.json(await db.select().from(dances).all());
});

export default app;

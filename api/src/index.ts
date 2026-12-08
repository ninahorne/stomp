import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { dances } from "./db/schema";

const app = new Hono<{ Bindings: Env }>();

app.get("/library", async (c) => {
  const db = drizzle(c.env.DB);
  return c.json(await db.select().from(dances).all());
});

export default app;

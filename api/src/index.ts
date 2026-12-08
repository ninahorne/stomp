import { Hono } from "hono";
import { cors } from "hono/cors";
import { drizzle } from "drizzle-orm/d1";
import { dances } from "./db/schema";

const app = new Hono<{ Bindings: Env }>();

app.use(
  "*",
  cors({
    origin: ["http://localhost:3000"],
  }),
);

app.get("/library", async (c) => {
  const db = drizzle(c.env.DB);
  return c.json(await db.select().from(dances).all());
});

export default app;

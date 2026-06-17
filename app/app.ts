import { getMediaItemDetails } from "@services/get-media-item-details";
import { searchMediaItem } from "@services/imdb/search-media-item";
import { NoItemsFoundError } from "@utils/errors";
import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use(cors());

app.get("/api/search", async (c) => {
  const query = c.req.query("q");
  if (!query) return c.json({ error: "invalid query" }, 400);

  try {
    const results = await searchMediaItem(query);
    return c.json({ data: results });
  } catch (error) {
    console.error("Error searching media items:", error);
    return c.json({ error: "unknown error" }, 500);
  }
});

app.get("/api/tv/:id", async (c) => {
  const id = c.req.param("id");
  if (!id) return c.json({ error: "Invalid id" }, 400);

  try {
    const item = await getMediaItemDetails(id, "tv");
    return c.json({ data: item });
  } catch (error) {
    if (error instanceof NoItemsFoundError) {
      return c.json({ error: "No items found" }, 404);
    }
    console.error("Error fetching tv details:", error);
    return c.json({ error: "unknown error" }, 500);
  }
});

app.get("/api/movie/:id", async (c) => {
  const id = c.req.param("id");
  if (!id) return c.json({ error: "Invalid id" }, 400);

  try {
    const item = await getMediaItemDetails(id, "movie");
    return c.json({ data: item });
  } catch (error) {
    if (error instanceof NoItemsFoundError) {
      return c.json({ error: "No items found" }, 404);
    }
    console.error("Error fetching movie details:", error);
    return c.json({ error: "unknown error" }, 500);
  }
});

export default app;

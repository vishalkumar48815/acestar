/**
 * Adds new News items from src/data/news.json to the database, without touching Blog, Gallery
 * or stories that are already there (unlike db:reset).
 *
 *   npm run db:sync-news
 *
 * - A story whose URL (or, with no URL, title + date) isn't in the database is added, published.
 * - If the JSON marks a story as featured, it becomes the one top story.
 * Safe to run more than once.
 */
import { stat } from "node:fs/promises";
import path from "node:path";
import { and, eq, isNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import newsJson from "../../src/data/news.json" with { type: "json" };
import * as schema from "../../src/server/db/schema";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {}
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set (copy .env.example to .env.local).");
  process.exit(1);
}

const client = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
const db = drizzle(client, { schema, casing: "snake_case" });
type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
type Img = { src: string; width: number; height: number };
type Item = {
  title: string;
  date: string;
  publisher: string;
  language: "en" | "ms" | "zh";
  excerpt: string;
  url?: string;
  image?: Img;
  featured?: boolean;
};

async function asset(tx: Tx, img: Img | undefined) {
  if (!img) return null;
  const bytes = await stat(path.join(process.cwd(), "public", img.src))
    .then((s) => s.size)
    .catch(() => null);
  const [row] = await tx
    .insert(schema.mediaAssets)
    .values({ url: img.src, storage: "static", width: img.width, height: img.height, bytes, mimeType: "image/webp" })
    .onConflictDoUpdate({ target: schema.mediaAssets.url, set: { width: img.width, height: img.height } })
    .returning({ id: schema.mediaAssets.id });
  return row.id;
}

async function main() {
  let added = 0;
  let featuredTitle: string | null = null;

  await db.transaction(async (tx) => {
    for (const item of newsJson.items as Item[]) {
      const existing = await tx.query.pressItems.findFirst({
        where: item.url
          ? eq(schema.pressItems.url, item.url)
          : and(
              isNull(schema.pressItems.url),
              eq(schema.pressItems.title, item.title),
              eq(schema.pressItems.publishedOn, item.date),
            ),
      });
      let id = existing?.id;
      if (!id) {
        const [row] = await tx
          .insert(schema.pressItems)
          .values({
            title: item.title,
            publisher: item.publisher,
            language: item.language,
            excerpt: item.excerpt,
            url: item.url ?? null,
            imageId: await asset(tx, item.image),
            featured: false,
            status: "published",
            publishedOn: item.date,
          })
          .returning({ id: schema.pressItems.id });
        id = row.id;
        added++;
      }
      if (item.featured && !featuredTitle) {
        // Only one top story is allowed: clear the current one first.
        await tx.update(schema.pressItems).set({ featured: false }).where(eq(schema.pressItems.featured, true));
        await tx.update(schema.pressItems).set({ featured: true }).where(eq(schema.pressItems.id, id));
        featuredTitle = item.title;
      }
    }
  });

  console.log(`✓ News synced: ${added} new stories${featuredTitle ? `; top story: "${featuredTitle}"` : ""}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => client.end());

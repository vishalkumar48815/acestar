/**
 * Adds new gallery albums and photos from src/data/gallery.json to the database, without
 * touching News, Blog or anything already in the gallery (unlike db:reset).
 *
 *   npm run db:sync-gallery
 *
 * - An album in the JSON that isn't in the database (matched by slug) is created, published.
 * - A photo whose image isn't in its album yet (matched by URL) is added.
 * - Album order and photo order follow the JSON for everything the JSON lists; photos added in
 *   /admin that aren't in the JSON keep their place after them.
 * Safe to run more than once.
 */
import { stat } from "node:fs/promises";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import galleryJson from "../../src/data/gallery.json" with { type: "json" };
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

async function asset(tx: Tx, img: Img) {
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
  let newAlbums = 0;
  let newPhotos = 0;

  await db.transaction(async (tx) => {
    for (const [i, album] of galleryJson.albums.entries()) {
      let row = await tx.query.albums.findFirst({ where: eq(schema.albums.slug, album.id) });
      if (!row) {
        [row] = await tx
          .insert(schema.albums)
          .values({
            slug: album.id,
            title: album.title,
            period: album.year,
            description: album.description,
            position: i,
            status: "published",
          })
          .returning();
        newAlbums++;
      } else {
        await tx.update(schema.albums).set({ position: i }).where(eq(schema.albums.id, row.id));
      }

      const existing = await tx.query.galleryPhotos.findMany({
        where: eq(schema.galleryPhotos.albumId, row.id),
        with: { asset: { columns: { url: true } } },
      });
      const byUrl = new Map(existing.map((p) => [p.asset.url, p.id]));

      let coverId: string | null = null;
      for (const [j, photo] of album.photos.entries()) {
        let id = byUrl.get(photo.src);
        if (id) {
          await tx.update(schema.galleryPhotos).set({ position: j }).where(eq(schema.galleryPhotos.id, id));
        } else {
          const [p] = await tx
            .insert(schema.galleryPhotos)
            .values({ albumId: row.id, assetId: await asset(tx, photo), alt: photo.alt, position: j })
            .returning({ id: schema.galleryPhotos.id });
          id = p.id;
          newPhotos++;
        }
        if (photo.id === album.cover) coverId = id;
      }
      // Photos added in /admin (not in the JSON) go after the JSON ones, in their current order.
      let k = album.photos.length;
      const listed = new Set(album.photos.map((p) => p.src));
      for (const p of existing.sort((a, b) => a.position - b.position)) {
        if (!listed.has(p.asset.url)) {
          await tx
            .update(schema.galleryPhotos)
            .set({ position: k++ })
            .where(and(eq(schema.galleryPhotos.id, p.id), eq(schema.galleryPhotos.albumId, row.id)));
        }
      }
      if (!row.coverPhotoId && coverId) {
        await tx.update(schema.albums).set({ coverPhotoId: coverId }).where(eq(schema.albums.id, row.id));
      }
    }
  });

  console.log(`✓ Gallery synced: ${newAlbums} new albums, ${newPhotos} new photos`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => client.end());

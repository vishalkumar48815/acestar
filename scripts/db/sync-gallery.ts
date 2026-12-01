/**
 * Brings the database gallery in line with src/data/gallery.json, without touching News, Blog
 * or photos uploaded in /admin (unlike db:reset).
 *
 *   npm run db:sync-gallery
 *
 * - An album in the JSON that isn't in the database (matched by slug) is created, published.
 * - A photo whose image isn't in its album yet (matched by URL) is added.
 * - Photos served from /images/media/gallery/ (the files the JSON owns) that the JSON no longer
 *   lists in that album are taken out: moved to another album, or dropped.
 * - Albums the JSON no longer has are deleted once they are empty.
 * - Album order and photo order follow the JSON; photos added in /admin keep their place after
 *   the JSON ones. Album covers follow the JSON.
 * Safe to run more than once.
 */
import { stat } from "node:fs/promises";
import path from "node:path";
import { eq, inArray } from "drizzle-orm";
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

const OWNED = "/images/media/gallery/";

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
  let removedPhotos = 0;
  let removedAlbums = 0;

  await db.transaction(async (tx) => {
    // 1. Take out JSON-owned photos that the JSON no longer lists in their album.
    const listed = new Map(galleryJson.albums.map((a) => [a.id, new Set(a.photos.map((p) => p.src))]));
    const current = await tx.query.galleryPhotos.findMany({
      columns: { id: true },
      with: { asset: { columns: { url: true } }, album: { columns: { slug: true } } },
    });
    const stale = current
      .filter((p) => p.asset.url.startsWith(OWNED) && !listed.get(p.album.slug)?.has(p.asset.url))
      .map((p) => p.id);
    if (stale.length) {
      await tx.delete(schema.galleryPhotos).where(inArray(schema.galleryPhotos.id, stale));
      removedPhotos = stale.length;
    }

    // 2. Create albums, add photos, and set order and covers as the JSON says.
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
        await tx
          .update(schema.albums)
          .set({ position: i, title: album.title, period: album.year, description: album.description })
          .where(eq(schema.albums.id, row.id));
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
          await tx
            .update(schema.galleryPhotos)
            .set({ position: j, alt: photo.alt })
            .where(eq(schema.galleryPhotos.id, id));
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
      const inJson = new Set(album.photos.map((p) => p.src));
      for (const p of existing.sort((a, b) => a.position - b.position)) {
        if (!inJson.has(p.asset.url) && !p.asset.url.startsWith(OWNED)) {
          await tx.update(schema.galleryPhotos).set({ position: k++ }).where(eq(schema.galleryPhotos.id, p.id));
        }
      }
      if (coverId) {
        await tx.update(schema.albums).set({ coverPhotoId: coverId }).where(eq(schema.albums.id, row.id));
      }
    }

    // 3. Delete albums the JSON no longer has, once they are empty.
    const slugs = new Set(galleryJson.albums.map((a) => a.id));
    const albumsNow = await tx.query.albums.findMany({ with: { photos: { columns: { id: true } } } });
    for (const a of albumsNow) {
      if (!slugs.has(a.slug) && a.photos.length === 0) {
        await tx.delete(schema.albums).where(eq(schema.albums.id, a.id));
        removedAlbums++;
      }
    }
  });

  console.log(
    `✓ Gallery synced: ${newAlbums} new albums, ${newPhotos} new photos, ` +
      `${removedPhotos} photos taken out, ${removedAlbums} empty albums deleted`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => client.end());

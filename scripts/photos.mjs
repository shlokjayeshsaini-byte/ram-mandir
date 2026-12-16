/**
 * Makes every size of every photo before the site is built, so nobody waits for a
 * photo to be resized. Runs by itself before `pnpm dev` and `pnpm build`.
 * The name of each file holds a fingerprint of the photo, so phones can keep it for good.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const { widths, folders } = JSON.parse(readFileSync("lib/photo-widths.json", "utf8"));
const out = "public/img";
mkdirSync(out, { recursive: true });
const map = {};
const keep = new Set();
for (const folder of folders) {
  for (const file of readdirSync(join("public", folder)).filter((f) => /\.(webp|jpe?g|png)$/.test(f)).sort()) {
    const data = readFileSync(join("public", folder, file));
    const quality = folder === "media" ? 74 : 84;
    const id = `${parse(file).name}-${createHash("sha256").update(data).update(`v1-${quality}`).digest("hex").slice(0, 8)}`;
    const { hasAlpha } = await sharp(data).metadata();
    for (const width of widths) {
      const name = `${id}-${width}.webp`;
      keep.add(name);
      if (!existsSync(join(out, name))) await sharp(data).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(join(out, name));
    }
    // A very small copy, carried inside the page, shows while the photo arrives.
    const blur = hasAlpha ? null : `data:image/webp;base64,${(await sharp(data).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer()).toString("base64")}`;
    map[`/${folder}/${file}`] = { id, blur };
  }
}
for (const f of readdirSync(out)) if (!keep.has(f)) rmSync(join(out, f));
writeFileSync("content/photo-map.json", `${JSON.stringify(map, null, 1)}\n`);
console.log(`Photos ready: ${Object.keys(map).length} photos, ${keep.size} files`);

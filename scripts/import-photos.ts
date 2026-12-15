/**
 * Copies the mandir's photographs from the old WordPress site into public/media.
 * Run it BEFORE the domain moves to the new site: pnpm import:photos
 * Files already in public/media are kept, so hand-placed pictures are safe.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { photos } from "../content/photos";

const dir = join(process.cwd(), "public", "media");

async function main() {
  await mkdir(dir, { recursive: true });
  const sizes: Record<string, { width: number; height: number }> = {};
  const failed: string[] = [];
  for (const p of photos) {
    const path = join(dir, p.file);
    try {
      if (!existsSync(path)) {
        const res = await fetch(p.source);
        const type = res.headers.get("content-type") ?? "";
        if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type}`);
        await writeFile(path, await sharp(Buffer.from(await res.arrayBuffer())).rotate().jpeg({ quality: 86 }).toBuffer());
      }
      const { width, height } = await sharp(await readFile(path)).metadata();
      sizes[p.file] = { width: width ?? 1200, height: height ?? 900 };
      console.log("ok     ", p.file);
    } catch (err) {
      failed.push(`${p.file}  <-  ${p.source}  (${err instanceof Error ? err.message : err})`);
    }
  }
  await writeFile(join(dir, "sizes.json"), JSON.stringify(sizes, null, 2));
  if (failed.length) {
    console.log(`\n${failed.length} not copied. Open each address in a browser, save it into public/media under the name on the left, then run this again:\n`);
    console.log(failed.join("\n"));
    process.exitCode = 1;
  }
}
main();

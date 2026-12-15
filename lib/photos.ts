import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { photos, type Photo } from "@/content/photos";

type Sizes = Record<string, { width: number; height: number }>;
export type ReadyPhoto = Photo & { src: string; width: number; height: number };

/** Only photos that are actually in public/media, so a missing file never shows as broken. */
export function readyPhotos(): ReadyPhoto[] {
  const dir = join(process.cwd(), "public", "media");
  let sizes: Sizes = {};
  try {
    sizes = JSON.parse(readFileSync(join(dir, "sizes.json"), "utf8")) as Sizes;
  } catch {}
  return photos
    .filter((p) => existsSync(join(dir, p.file)))
    .map((p) => ({ ...p, src: `/media/${p.file}`, width: sizes[p.file]?.width ?? 1200, height: sizes[p.file]?.height ?? 900 }));
}
export const photo = (file: string) => readyPhotos().find((p) => p.file === file);

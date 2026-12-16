import map from "@/content/photo-map.json";

const photos = map as Record<string, { id: string; blur: string | null }>;
/** Points next/image at the sizes made by scripts/photos.mjs. */
export default function photoLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return photos[src] ? `/img/${photos[src].id}-${width}.webp` : src;
}
export const blurOf = (src: string) => photos[src]?.blur ?? undefined;

import { Photo } from "@/components/Photo";
import type { Shot } from "@/content/photos";

/** A square-edged photograph that opens up slightly as it scrolls into view. */
export function Pic({ shot, sizes, className = "", preload }: { shot: Shot; sizes: string; className?: string; preload?: boolean }) {
  return <Photo src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} preload={preload} className={`pic ${className}`} />;
}

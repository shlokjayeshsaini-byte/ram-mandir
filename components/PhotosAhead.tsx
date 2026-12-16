"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Once a page has settled, fetches its remaining photos, so they are there before anyone scrolls to them. */
export function PhotosAhead() {
  const path = usePathname();
  useEffect(() => {
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
    let id: ReturnType<typeof setTimeout>;
    const go = () => {
      id = setTimeout(() => {
        for (const img of document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]')) {
          const wide = img.closest(".wide");
          // Sections that phones never show are left alone; hidden tabs are not.
          if (wide && getComputedStyle(wide).display === "none") continue;
          img.loading = "eager";
        }
      }, 250);
    };
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
    return () => { clearTimeout(id); removeEventListener("load", go); };
  }, [path]);
  return null;
}

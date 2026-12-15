import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/katha", "/about", "/programmes", "/gallery", "/donate", "/visit", "/privacy"].map((p) => ({ url: `${SITE_URL}${p}` }));
}

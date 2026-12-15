import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/katha", "/retirement-home", "/community-events", "/about", "/programmes", "/gallery", "/donate", "/visit", "/privacy"].map((p) => ({ url: `${SITE_URL}${p}` }));
}

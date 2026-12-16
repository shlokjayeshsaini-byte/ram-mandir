import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/katha", "/retirement-home", "/community-events", "/about", "/darshan", "/seva", "/gallery", "/donate", "/donations", "/visit", "/app", "/privacy"].map((p) => ({ url: `${SITE_URL}${p}` }));
}

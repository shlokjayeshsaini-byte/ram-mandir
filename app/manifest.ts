import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  const icons = [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }];
  return {
    id: "/",
    name: "Shree Ram Mandir Nairobi",
    short_name: "Ram Mandir",
    description: "Calendar, darshan, community events and giving at Shree Ram Mandir, Nairobi.",
    start_url: "/?from=app",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "en",
    categories: ["lifestyle"],
    icons: [
      ...icons,
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-mask.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Calendar", url: "/community-events#calendar", icons },
      { name: "Darshan", url: "/darshan", icons },
      { name: "Donate", url: "/donate", icons },
    ],
  };
}

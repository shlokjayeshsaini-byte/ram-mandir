import type { NextConfig } from "next";
import photoWidths from "./lib/photo-widths.json";

const { widths } = photoWidths;
const dev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src https://www.youtube-nocookie.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  poweredByHeader: false,
  images: { loader: "custom", loaderFile: "./lib/photo-loader.ts", imageSizes: widths.filter((w) => w < 640), deviceSizes: widths.filter((w) => w >= 640) },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
    // The file name changes when the photo does, so phones never need to ask again.
    { source: "/img/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/:folder(media|events|brand|icons)/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  // Addresses on the old WordPress site.
  async redirects() {
    return [
      { source: "/about-temple", destination: "/about", permanent: true },
      { source: "/donors", destination: "/donations#donors", permanent: true },
      { source: "/donation", destination: "/donate", permanent: true },
      { source: "/live", destination: "/community-events", permanent: true },
      { source: "/programmes", destination: "/community-events", permanent: true },
    ];
  },
};
export default nextConfig;

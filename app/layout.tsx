import type { Metadata, Viewport } from "next";
import "@fontsource/tiro-devanagari-hindi/latin-400.css";
import "@fontsource/tiro-devanagari-hindi/devanagari-400.css";
import "@fontsource/mukta/latin-400.css";
import "@fontsource/mukta/latin-600.css";
import "./globals.css";
import { mandir, SITE_URL } from "@/content/site";
import { kathaIsOn } from "@/content/katha";
import { AppSetup } from "@/components/GetApp";
import { nativeApp } from "@/content/app";
import { StartAtTop } from "@/components/StartAtTop";
import { PhotosAhead } from "@/components/PhotosAhead";
import { Header } from "@/components/Header";
import { ArchDefs } from "@/components/Arch";
import { Footer } from "@/components/Footer";

// Rebuilt hourly, so the Katha steps back and past festivals drop off by themselves.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${mandir.fullName} | Bhanderi Road, Parklands`, template: `%s | ${mandir.fullName}` },
  description: "Shree Ram Mandir on Bhanderi Road, Parklands, Nairobi: weekly satsangs, festivals, food seva, how to visit and how to donate.",
  appleWebApp: { capable: true, title: "Ram Mandir", statusBarStyle: "default" },
  ...(nativeApp.appStoreId ? { itunes: { appId: nativeApp.appStoreId } } : {}),
  openGraph: { siteName: mandir.fullName, type: "website", locale: "en_GB", images: ["/brand/share.jpg"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HinduTemple",
  name: mandir.fullName,
  alternateName: mandir.hindi,
  url: SITE_URL,
  email: mandir.email,
  telephone: mandir.phone,
  image: `${SITE_URL}/media/hall.webp`,
  address: { "@type": "PostalAddress", streetAddress: mandir.street, addressLocality: "Nairobi", addressCountry: "KE" },
  sameAs: [mandir.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AppSetup />
        <PhotosAhead />
        <StartAtTop />
        <ArchDefs />
        <Header katha={kathaIsOn()} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

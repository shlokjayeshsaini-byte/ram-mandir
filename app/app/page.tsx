import type { Metadata } from "next";
import QRCode from "qrcode";
import { nativeApp } from "@/content/app";
import { SITE_URL } from "@/content/site";
import { GetAppButton } from "@/components/GetApp";

export const metadata: Metadata = { title: "Get the app", description: "Put Shree Ram Mandir, Nairobi on your phone: calendar, darshan, photos and giving.", alternates: { canonical: "/app" } };

export default async function AppPage() {
  const qr = await QRCode.toString(`${SITE_URL}/app`, { type: "svg", margin: 0, color: { dark: "#6e1e32", light: "#ffffff" } });
  const stores = nativeApp.appStoreUrl || nativeApp.playStoreUrl;
  return (
    <section className="section app-page"><div className="wrap">
      <div>
        <h1>The mandir on your phone</h1>
        <p className="lead">See what is on today, take darshan, look through photos and find the Paybill number. Pages you have opened still work when the signal is weak.</p>
        {stores ? (
          <div className="actions">{nativeApp.appStoreUrl ? <a className="btn" href={nativeApp.appStoreUrl}>iPhone: App Store</a> : null}{nativeApp.playStoreUrl ? <a className="btn" href={nativeApp.playStoreUrl}>Android: Google Play</a> : null}</div>
        ) : (
          <>
            <div className="app-how">
              <div><h2>iPhone</h2><ol><li>Open this page in Safari.</li><li>Tap the Share button, the square with an arrow.</li><li>Choose &ldquo;Add to Home Screen&rdquo;, then &ldquo;Add&rdquo;.</li></ol></div>
              <div><h2>Android</h2><ol><li>Open this page in Chrome.</li><li>Tap the three dots at the top.</li><li>Choose &ldquo;Add to Home screen&rdquo; or &ldquo;Install app&rdquo;.</li></ol></div>
            </div>
            <div className="only-android"><GetAppButton /></div>
          </>
        )}
      </div>
      <figure className="qr"><div role="img" aria-label="QR code that opens this page on a phone" dangerouslySetInnerHTML={{ __html: qr }} /><figcaption>On a computer? Point your phone&apos;s camera here.</figcaption></figure>
    </div></section>
  );
}

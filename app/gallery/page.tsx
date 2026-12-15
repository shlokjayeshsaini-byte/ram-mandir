import type { Metadata } from "next";
import Image from "next/image";
import { mandir } from "@/content/site";
import { readyPhotos } from "@/lib/photos";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Gallery", description: "Photographs of darshan, festivals and seva at Shree Ram Mandir, Nairobi.", alternates: { canonical: "/gallery" } };

export default function Gallery() {
  const all = readyPhotos();
  const albums = [...new Set(all.map((p) => p.album))].filter((a) => a !== "History");
  return (
    <>
      <PageHead title="Gallery" lead="Darshan, festivals and seva at the mandir." />
      {albums.length ? albums.map((a) => (
        <section className="section album" key={a}>
          <div className="wrap">
            <h2>{a}</h2>
            <div className="photos">
              {all.filter((p) => p.album === a).map((p) => (
                <a key={p.file} href={p.src}><Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 600px) 90vw, 400px" /></a>
              ))}
            </div>
          </div>
        </section>
      )) : (
        <section className="section"><div className="wrap narrow">
          <p className="lead">Photographs from the mandir are on our Facebook page.</p>
          <div className="actions"><a className="btn" href={mandir.facebook}>See photos on Facebook</a></div>
        </div></section>
      )}
    </>
  );
}

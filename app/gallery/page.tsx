import type { Metadata } from "next";
import { albums } from "@/content/photos";
import { mandir } from "@/content/site";
import { MandirNav } from "@/components/MandirNav";
import { PageHead } from "@/components/PageHead";
import { PageTabs } from "@/components/PageTabs";
import { Viewer } from "@/components/Viewer";

export const metadata: Metadata = { title: "Photos", description: "Photographs of darshan, festivals and seva at Shree Ram Mandir, Nairobi.", alternates: { canonical: "/gallery" } };

export default function Gallery() {
  return (
    <>
      <MandirNav here="/gallery" />
      <PageHead title="Photos" lead="Moments of darshan, festivals and seva at the mandir. Select a photograph for a full view." sections={albums.map((a) => [a.id, a.title.split(",")[0]])} />
      <PageTabs tabs={albums.map((a): [string, string] => [a.id, a.title.split(",")[0]])}>
      {albums.map((a) => <section className="section album" key={a.id} id={a.id}><div className="wrap"><h2>{a.title}</h2><Viewer className="photos" shots={a.shots} /></div></section>)}
      </PageTabs>
      <section className="section rule-top"><div className="wrap"><p className="lead">Recent photographs and videos are shared on <a href={mandir.facebook}>our Facebook page</a>.</p></div></section>
    </>
  );
}

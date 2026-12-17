import type { Metadata } from "next";
import Link from "next/link";
import { albums, carrots, kitchen, serving } from "@/content/photos";
import { mandir } from "@/content/site";
import { MandirNav } from "@/components/MandirNav";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { Viewer } from "@/components/Viewer";

export const metadata: Metadata = { title: "Seva", description: "Food seva and community service at Shree Ram Mandir, Nairobi, and how to join.", alternates: { canonical: "/seva" } };

export default function Seva() {
  return (
    <>
      <MandirNav here="/seva" />
      <PageHead title="Seva" lead="Seva is selfless service, offered to God through the care of others." shot={kitchen} />
      <section className="section"><div className="wrap split mid">
        <Pic shot={serving} sizes="(max-width: 900px) 92vw, 600px" />
        <div><h2>Food for 2,000 children</h2><p className="lead">On 12 January 2026, volunteers prepared a food donation for 2,000 children.</p><p>This is a long tradition of the mandir. At Eastleigh, around 500 children were fed every Sunday.</p></div>
      </div></section>
      <section className="section rule-top"><div className="wrap split mid">
        <div><h2>Care for those in need</h2><p className="lead">The mandir regularly donates food, milk, medicines and other essentials.</p><p>The mandir now plans <Link href="/retirement-home">a home for our Hindu elders</Link>, with 42 beds to be offered completely free of cost.</p></div>
        <Pic shot={carrots} sizes="(max-width: 900px) 92vw, 600px" />
      </div></section>
      <section className="section rule-top"><div className="wrap">
        <h2>Offer your seva</h2>
        <p className="lead">All who wish to serve are welcome. To learn about the next seva, please call the mandir office on <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a>.</p>
        <div className="actions gap-b"><Link className="btn" href="/visit#contact">Write to us</Link><Link className="btn btn-line" href="/donate">Donate towards seva</Link></div>
        <Viewer className="photos" shots={albums.find((a) => a.id === "seva")!.shots} />
      </div></section>
    </>
  );
}

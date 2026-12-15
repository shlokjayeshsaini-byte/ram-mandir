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
      <PageHead title="Seva" lead="Seva is service, given without asking for anything back. Most of ours begins in the kitchen." shot={kitchen} />
      <section className="section"><div className="wrap split mid">
        <Pic shot={serving} sizes="(max-width: 900px) 92vw, 600px" />
        <div><h2>Food for 2,000 children</h2><p className="lead">On 12 January 2026, volunteers prepared a food donation for 2,000 children.</p><p>It is an old habit here. At the first temple, in Eastleigh, around 500 children were fed every Sunday.</p></div>
      </div></section>
      <section className="section rule-top"><div className="wrap split mid">
        <div><h2>More than meals</h2><p className="lead">The mandir regularly donates food, milk, medicines and other essentials.</p><p>The next great seva is <Link href="/retirement-home">a home for our elders</Link>, with 42 beds that will be completely free.</p></div>
        <Pic shot={carrots} sizes="(max-width: 900px) 92vw, 600px" />
      </div></section>
      <section className="section rule-top"><div className="wrap">
        <h2>Come and help</h2>
        <p className="lead">No experience needed. Call the office on <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a> and ask when the next seva is.</p>
        <div className="actions gap-b"><Link className="btn" href="/visit#contact">Write to us</Link><Link className="btn btn-line" href="/donate">Give towards seva</Link></div>
        <Viewer className="photos" shots={albums.find((a) => a.id === "seva")!.shots} />
      </div></section>
    </>
  );
}

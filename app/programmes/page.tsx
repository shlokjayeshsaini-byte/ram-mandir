import type { Metadata } from "next";
import Link from "next/link";
import { katha, kathaIsOn } from "@/content/katha";
import { mandir } from "@/content/site";
import { Festivals } from "@/components/Festivals";
import { PageHead } from "@/components/PageHead";
import { Weekly } from "@/components/Weekly";

export const metadata: Metadata = { title: "Programmes and festivals", description: "Weekly satsangs and 2027 festival dates at Shree Ram Mandir, Nairobi.", alternates: { canonical: "/programmes" } };

export default function Programmes() {
  return (
    <>
      <PageHead title="Programmes and festivals" lead="Four satsangs every week, and the great festivals through the year." />
      {kathaIsOn() ? (
        <section className="cause"><div className="wrap cause-grid">
          <h2>{katha.title}</h2>
          <div><p className="lead">{katha.dates}, {katha.time}, {katha.venue}. By {katha.speaker}.</p><Link className="btn btn-gold" href="/katha">See the full invitation</Link></div>
        </div></section>
      ) : null}
      <section className="section">
        <div className="wrap">
          <h2>Every week</h2>
          <Weekly />
          <p className="after">For this week&apos;s start times, <Link href="/visit#contact">write to the mandir</Link>.</p>
          <p><Link href="/community-events#calendar">Open the calendar</Link></p>
          <h3>Satsang at your home</h3>
          <p>The Stri Sabha also holds satsangs at the homes of devotees on request. <Link href="/visit#contact">Ask for a satsang</Link></p>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <h2>Festivals in 2027</h2>
          <Festivals />
          <p className="after">Dates follow the New Delhi panchang. The mandir confirms each celebration nearer the time.</p>
        </div>
      </section>
      <section className="section" id="live">
        <div className="wrap narrow">
          <h2>Live and latest</h2>
          <p className="lead">Follow the mandir on Facebook for news and videos.</p>
          <div className="actions"><a className="btn" href={mandir.facebook}>Open Facebook</a></div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { katha, kathaIsOn, retirementHome } from "@/content/katha";
import { deities } from "@/content/mandir";
import { community } from "@/content/events";
import { mandir } from "@/content/site";
import { photo } from "@/lib/photos";
import { KathaHero } from "@/components/KathaHero";
import { MandirHero } from "@/components/MandirHero";
import { Weekly } from "@/components/Weekly";
import { Festivals } from "@/components/Festivals";
import { Mpesa } from "@/components/Giving";

export function generateMetadata(): Metadata {
  if (!kathaIsOn()) return { alternates: { canonical: "/" } };
  const description = `${katha.title} by ${katha.speaker}, ${katha.dates}, ${katha.time}, ${katha.venue}, ${katha.venueAddress}.`;
  return { alternates: { canonical: "/" }, description, openGraph: { title: mandir.fullName, description, images: [{ url: katha.flyer, width: 864, height: 1152 }] } };
}

export default function Home() {
  const on = kathaIsOn();
  const seva = photo("seva-2.jpg");
  return (
    <>
      {on ? <KathaHero /> : <MandirHero />}

      <section className="cause">
        <div className="wrap cause-grid">
          <h2>{retirementHome.title}</h2>
          <div>
            <p className="lead">{on ? retirementHome.body : "The proposed first-ever Mega Community Retirement Home, within the Ram Mandir premises in Parklands."}</p>
            <p>{retirementHome.line} {retirementHome.close}</p>
            <p>It will have 42 free beds for elders who cannot afford the cost, 142 more beds, and a hospital. The estimated cost is KES 1 billion.</p>
            <Link className="btn btn-gold" href="/retirement-home">See the plans</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {on ? (
            <div className="welcome">
              <p lang="hi" className="welcome-hi">{mandir.hindi}</p>
              <div>
                <h2>Welcome to Shree Ram Mandir, Nairobi</h2>
                <p>The mandir began with a foundation stone laid in Eastleigh in 1919. Today it stands on 16 pillars on Bhanderi Road in Parklands. <Link href="/about">Read its history</Link></p>
              </div>
            </div>
          ) : null}
          <h2 className={on ? "spaced" : undefined}>Every week at the mandir</h2>
          <Weekly />
          <p className="after"><Link href="/programmes">All programmes and festivals</Link></p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>Free for the community</h2>
          <ul className="free">
            {community.map((c) => (
              <li key={c.slug}>
                <Image src={c.poster} alt="" width={c.width} height={c.height} sizes="160px" />
                <div><h3>{c.name}</h3><p className="when">{c.when}</p><p>{c.time}</p><p>With {c.by}</p><p><Link href={`/community-events#${c.slug}`} aria-label={`Details of the ${c.name.toLowerCase()}`}>Details</Link></p></div>
              </li>
            ))}
          </ul>
          <div className="actions"><Link className="btn" href="/community-events#calendar">Open the calendar</Link></div>
        </div>
      </section>

      <section className="deities">
        <div className="wrap">
          <h2>Darshan</h2>
          <ul>{deities.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className={seva ? "wrap split" : "wrap narrow"}>
          <div>
            <h2>Food for 2,000 children in a day</h2>
            <p className="lead">On 12 January 2026, volunteers at the mandir prepared a food donation for 2,000 children.</p>
            <p>It is an old habit here. At the Eastleigh temple around 500 children were fed every Sunday. The mandir also regularly donates food, milk, medicines and other essentials.</p>
            <p><Link href="/visit#contact">Volunteer for seva</Link></p>
          </div>
          {seva ? <Image src={seva.src} alt={seva.alt} width={seva.width} height={seva.height} sizes="(max-width: 860px) 90vw, 600px" /> : null}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>Next festivals</h2>
          <Festivals limit={3} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Support the mandir</h2>
            <p className="lead">Give by M-Pesa from your phone, or by bank transfer.</p>
            <Mpesa />
            <p className="after"><Link href="/donate">Bank details and other ways to donate</Link></p>
          </div>
          <div>
            <h2>Find us</h2>
            <p className="lead">{mandir.street}, {mandir.city}</p>
            <p>The mandir has two levels of underground parking at the Ram Krishna Hall.</p>
            <div className="actions">
              <a className="btn" href={mandir.mapUrl}>Open in Google Maps</a>
              <Link className="btn btn-line" href="/visit">Plan your visit</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

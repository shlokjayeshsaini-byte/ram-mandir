import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { katha, kathaIsOn } from "@/content/katha";
import { community } from "@/content/events";
import { aartiLine, mandir } from "@/content/site";
import { hall, janmashtami, kitchen, krishna, pot, shrines, sunderkand, temple } from "@/content/photos";
import { builtOn } from "@/lib/today";
import { Centre } from "@/components/Centre";
import { Darshan } from "@/components/Darshan";
import { GetAppCard } from "@/components/GetApp";
import { Festivals } from "@/components/Festivals";
import { Mpesa } from "@/components/Giving";
import { KathaBand } from "@/components/KathaBand";
import { Pic } from "@/components/Pic";
import { Viewer } from "@/components/Viewer";
import { TodayLine, Week } from "@/components/Week";

export function generateMetadata(): Metadata {
  if (!kathaIsOn()) return { alternates: { canonical: "/" } };
  const description = `${katha.title} by ${katha.speaker}, ${katha.dates}, ${katha.time}, ${katha.venue}, ${katha.venueAddress}.`;
  return { alternates: { canonical: "/" }, description, openGraph: { title: mandir.fullName, description, images: [{ url: katha.flyer, width: 864, height: 1152 }] } };
}

export default function Home() {
  const on = kathaIsOn();
  const today = builtOn();
  return (
    <>
      <section className={on ? "hero" : "hero hero-tall"}>
        <div className="wrap hero-copy">
          <p lang="hi" className="hero-hi">जय श्री राम</p>
          <h1>Shree Ram Mandir</h1>
          <p className="lead">Serving the Hindu community of Nairobi with devotion since 1919.</p>
          <div className="actions">
            <Link className="btn" href="/visit">Plan your visit</Link>
            <a className="btn btn-line wide" href={`tel:${mandir.phone.replace(/\s/g, "")}`}>Call {mandir.phoneLocal}</a>
          </div>
          <p className="aarti-line">Aarti {aartiLine}</p>
          <TodayLine builtOn={today} />
        </div>
        <div className="hero-scene">
          <span className="sun" />
          <Photo src={temple.src} alt={temple.alt} width={temple.width} height={temple.height} sizes="(max-width: 760px) 210vw, 100vw" preload />
        </div>
      </section>

      {on ? <KathaBand /> : null}

      <GetAppCard />

      <nav className="tiles" aria-label="Explore the mandir"><div className="wrap">
        {([["/darshan", "Darshan", shrines.durga.src], ["/community-events", "Calendar", janmashtami.src], ["/retirement-home", "Senior home", sunderkand.src], ["/gallery", "Photos", krishna.src], ["/seva", "Seva", kitchen.src], ["/about", "History", hall.src]] as const).map(([href, label, src]) => (
          <Link key={href} href={href}><Photo src={src} alt="" width={300} height={220} sizes="46vw" /><span>{label}</span></Link>
        ))}
      </div></nav>

      <Darshan />

      <section className="section shrine-section wide">
        <div className="wrap">
          <Viewer arches className="shrines" shots={[shrines.radhaKrishna, shrines.durga, shrines.hanuman, shrines.lakshmi]} sizes="(max-width: 760px) 46vw, 300px" />
        </div>
      </section>

      <section className="inside wide">
        <Pic shot={hall} sizes="100vw" />
        <div className="wrap inside-copy">
          <h2>All are welcome at the mandir</h2>
          <div>
            <p className="lead">We warmly invite devotees, and visitors of every faith, to come for darshan, to pray, or to sit in quiet reflection.</p>
            <div className="actions"><Link className="btn" href="/visit#first">Guidance for your first visit</Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap days">
          <div>
            <h2>This week at the mandir</h2>
            <p className="lead gap-b">Aarti is held {aartiLine}.</p>
            <Week builtOn={today} />
            <div className="actions"><Link className="btn" href="/community-events#calendar">View the calendar</Link></div>
          </div>
          <div className="days-photos">
            <Pic shot={sunderkand} sizes="(max-width: 900px) 92vw, 560px" />
            <ul className="free">
              {community.map((c) => (
                <li key={c.slug}>
                  <Link href={`/community-events#${c.slug}`}>
                    <Photo src={c.poster} alt="" width={c.width} height={c.height} sizes="200px" />
                    <span><b>{c.name}</b>{c.when}<br />{c.time}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-band">
        <div className="wrap home-grid">
          <div>
            <h2>A home for our Hindu elders</h2>
            <p className="lead">With the blessings of Shree Ram, the mandir plans to build a community centre beside the temple. At its heart is a home where our Hindu elders may live with dignity, comfort and care. The mandir knows of no other facility like it in East and Central Africa.</p>
            <dl className="big-facts">
              <div><dt>residential beds, from shared rooms to private apartments</dt><dd>142</dd></div>
              <div><dt>beds to be offered completely free of cost to elders in need</dt><dd>42</dd></div>
            </dl>
            <p>The centre will also have a medical centre, an extension to the temple, and halls for weddings and community functions. The estimated cost is KES 1 billion.</p>
            <div className="actions"><Link className="btn btn-gold" href="/retirement-home">View the plans</Link><Link className="btn btn-ghost" href="/retirement-home#support">Support this seva</Link></div>
          </div>
          <Centre />
        </div>
      </section>

      <section className="festival wide">
        <Pic shot={janmashtami} sizes="100vw" />
        <div className="wrap">
          <p className="caption">Janmashtami at the mandir, 2026</p>
          <h2>Upcoming festivals</h2>
          <Festivals limit={3} />
          <div className="actions"><Link className="btn btn-line" href="/community-events#festivals">All festivals in 2027</Link><Link className="btn btn-line" href="/gallery">View photographs</Link></div>
        </div>
      </section>

      <section className="section wide">
        <div className="wrap seva">
          <Pic shot={kitchen} sizes="(max-width: 900px) 92vw, 620px" className="seva-a" />
          <Pic shot={pot} sizes="(max-width: 900px) 60vw, 380px" className="seva-b" />
          <div>
            <h2>Food for 2,000 children</h2>
            <p className="lead">On 12 January 2026 our volunteers prepared a food donation for 2,000 children. Devotees who wish to offer their time in seva are always welcome.</p>
            <div className="actions"><Link className="btn" href="/seva">Offer your seva</Link></div>
          </div>
        </div>
      </section>

      <section className="section give-home wide">
        <div className="wrap give-grid">
          <Pic shot={krishna} sizes="(max-width: 900px) 92vw, 420px" />
          <div>
            <h2>Offer a donation</h2>
            <Mpesa />
            <p><Link href="/donate">Bank details and donations from abroad</Link></p>
          </div>
          <div>
            <h2>Visit the mandir</h2>
            <p className="lead">{mandir.street}, {mandir.city}</p>
            <p>Parking is available on two underground levels.</p>
            <div className="actions"><a className="btn" href={mandir.mapUrl}>Open in Google Maps</a><a className="btn btn-line" href={`tel:${mandir.phone.replace(/\s/g, "")}`}>Call {mandir.phoneLocal}</a></div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { katha, retirementHome } from "@/content/katha";
import { SITE_URL } from "@/content/site";
import { KathaHero } from "@/components/KathaHero";
import { Bank, Mpesa } from "@/components/Giving";

const description = `By ${katha.speaker}. ${katha.dates}, ${katha.time}, ${katha.venue}, ${katha.venueAddress}. ${katha.welcome}.`;
export const metadata: Metadata = {
  title: `${katha.title}, ${katha.dates}`,
  description,
  alternates: { canonical: "/katha" },
  openGraph: { title: katha.title, description, images: [{ url: katha.flyer, width: 864, height: 1152 }] },
};

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: katha.title,
  description,
  startDate: katha.startsAt,
  endDate: katha.endsAt,
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "Place", name: katha.venue, address: katha.venueAddress },
  performer: { "@type": "Person", name: katha.speaker },
  organizer: { "@type": "Organization", name: katha.presenter },
  image: [`${SITE_URL}${katha.flyer}`],
};

export default function KathaPage() {
  return (
    <>
      <KathaHero onKathaPage />
      <section className="section">
        <div className="wrap">
          <p lang="hi" className="mantra">{katha.mantra}</p>
          <p className="statement">{katha.invitation}</p>
          <p className="lead centre">{katha.welcome}. {katha.values}.</p>
          <h2 className="spaced">Seven evenings</h2>
          <ol className="evenings">
            {katha.evenings.map(([day, date]) => (
              <li key={date}>
                <svg viewBox="0 0 48 56" aria-hidden="true"><path d="M24 4q14 18 6 29q-6 7-12 0q-7-10 6-29Z" fill="#f7a416" /><path d="M2 36q22 9 44 0q-3 16-14 18H16Q5 52 2 36Z" fill="#a3161a" /></svg>
                <strong>{date} January</strong><span>{day}</span><span>5:00 to 8:00 pm</span>
              </li>
            ))}
          </ol>
          <p>Prasad follows each evening.</p>
        </div>
      </section>

      <section className="cause">
        <div className="wrap cause-grid">
          <h2>{retirementHome.title}</h2>
          <div>
            <h3>{retirementHome.milestone}</h3>
            <p className="lead">{retirementHome.body}</p>
            <p>{retirementHome.line} {retirementHome.close}</p>
            <p>It will have 42 free beds for elders who cannot afford the cost, 142 more beds, and a hospital. The estimated cost is KES 1 billion.</p>
            <Link className="btn btn-gold" href="/retirement-home">See the plans</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Donations and seva contributions</h2>
          <p className="lead sub">{retirementHome.seva}</p>
          <div className="split give"><Mpesa /><Bank /></div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div>
            <h2>Getting there</h2>
            <p className="lead">{katha.venue}, {katha.venueAddress}</p>
            <p>The Katha is at the Brahma Samaj Hall, not at the mandir itself.</p>
            <div className="actions"><a className="btn" href={katha.venueMap}>Open in Google Maps</a></div>
          </div>
          <div>
            <h2>Watch live</h2>
            <p className="lead">Each evening is shown live on <a href={katha.live.url}>{katha.live.label}</a>.</p>
            <p>More about Bhaishri&apos;s work at <a href={katha.web.url}>{katha.web.label}</a>. Questions? <Link href="/visit#contact">Write to the mandir</Link>.</p>
            <div className="actions"><a className="btn btn-line" href={katha.flyer} download>Download the invitation</a></div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} />
    </>
  );
}

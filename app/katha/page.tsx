import type { Metadata } from "next";
import Link from "next/link";
import { katha, retirementHome } from "@/content/katha";
import { giving, mandir, SITE_URL } from "@/content/site";
import { shrines } from "@/content/photos";
import { Arch } from "@/components/Arch";
import { Bank, Mpesa } from "@/components/Giving";
import { KathaBand } from "@/components/KathaBand";
import { PageTabs } from "@/components/PageTabs";
import { Pic } from "@/components/Pic";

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
      <KathaBand page />
      <PageTabs tabs={[["info", "Getting there"], ["cause", "The cause"], ["give", "Give"], ["invitation", "Invitation"]]}>
      <section className="section" id="invitation">
        <div className="wrap invite">
          <Arch wide><Pic shot={shrines.ramParivar} sizes="(max-width: 900px) 92vw, 620px" /></Arch>
          <div>
            <p lang="hi" className="mantra">{katha.mantra}</p>
            <p className="statement">Jai Siya Ram! {katha.invitation}</p>
            <p className="lead">{katha.welcome}. Presented by the {katha.presenter}. {katha.values}.</p>
          </div>
        </div>
      </section>
      <section className="section rule-top" id="info">
        <div className="wrap three">
          <div><h2>Getting there</h2><p className="lead">{katha.venue}, {katha.venueAddress}</p><p>Kindly note that the Katha will be held at the Brahma Samaj Hall, not at the mandir.</p><div className="actions"><a className="btn" href={katha.venueMap}>Open in Google Maps</a></div></div>
          <div><h2>Watch live</h2><p className="lead">On YouTube, at <a href={katha.live.url}>@SandipaniTV</a></p><p>For devotees abroad and those unable to attend in person. To learn more about Pujya Bhaishri, please visit <a href={katha.web.url}>{katha.web.label}</a>.</p></div>
          <div><h2>Enquiries</h2><p className="lead"><a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a></p><p>Please call the mandir office, or <Link href="/visit#contact">write to us</Link>.</p><div className="actions"><a className="btn btn-line" href={katha.flyer} download>Download the invitation</a></div></div>
        </div>
      </section>
      <section className="home-band" id="cause">
        <div className="wrap band-split">
          <div><h2>{retirementHome.title}</h2><p className="milestone">{retirementHome.milestone}</p></div>
          <div><p className="lead">{retirementHome.body}</p><p>{retirementHome.line} {retirementHome.close}</p><div className="actions"><Link className="btn btn-gold" href="/retirement-home">View the plans</Link></div></div>
        </div>
      </section>
      <section className="section" id="give">
        <div className="wrap"><h2>Donations and seva contributions</h2><p className="lead gap-b">{retirementHome.seva} The M-Pesa account number has changed since the invitation was printed. Please use {giving.mpesa.account}.</p><div className="split"><Mpesa /><Bank /></div></div>
      </section>
      </PageTabs>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} />
    </>
  );
}

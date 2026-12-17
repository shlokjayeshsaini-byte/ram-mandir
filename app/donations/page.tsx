import type { Metadata } from "next";
import Link from "next/link";
import { tracker } from "@/content/donations";
import { donorTiers, renovation } from "@/content/donors";
import { mandir } from "@/content/site";
import { PageHead } from "@/components/PageHead";
import { PageTabs } from "@/components/PageTabs";
import { Tiers } from "@/components/Tiers";
import { Tracker } from "@/components/Tracker";

export const metadata: Metadata = { title: "Donations", description: "Follow the donations for the proposed senior home at Shree Ram Mandir, Nairobi, with gratitude to our donors.", alternates: { canonical: "/donations" } };
const sections: [string, string][] = [["senior-home", "Senior home"], ["donors", "Donors"], ["renovation-2024", "2024 renovation"]];

export default function Donations() {
  return (
    <>
      <PageHead title="Donations" lead="With heartfelt gratitude to all who give in the service of Shree Ram." sections={sections} />
      <PageTabs tabs={sections}>
        <section className="section" id="senior-home"><div className="wrap">
          <h2>A home for our Hindu elders</h2>
          <p className="milestone">{tracker.name}</p>
          <Tracker />
        </div></section>
        <section className="section rule-top" id="donors"><div className="wrap">
          <h2>Our donors</h2>
          <div className="tribute">
            <p className="statement">We honour those who have devoted themselves to uplifting our community.</p>
            <p className="lead">Through their generosity, the mandir continues as a place of worship, culture and seva for the generations to come. May Shree Ram bless them and their families.</p>
          </div>
          <Tiers tiers={donorTiers} list="donors" />
          <p className="lead gap-t">To offer a donation, or to ask about being listed here, please call the mandir office on <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a>.</p>
          <div className="actions"><Link className="btn" href="/donate">Donate</Link></div>
        </div></section>
        <section className="section rule-top" id="renovation-2024"><div className="wrap">
          <h2>{renovation.title}</h2>
          <p className="lead gap-b">With gratitude to the donors of the kitchen renovation project.</p>
          <Tiers tiers={renovation.tiers} list="renovation" />
        </div></section>
      </PageTabs>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { donorTiers } from "@/content/donors";
import { mandir } from "@/content/site";
import { MandirNav } from "@/components/MandirNav";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Our donors", description: "With gratitude to the donors of Shree Ram Mandir, Nairobi: Platinum, Gold, Silver, Bronze and Seva.", alternates: { canonical: "/donors" } };

export default function Donors() {
  return (
    <>
      <MandirNav here="/donors" />
      <PageHead title="Our donors" lead="With heartfelt gratitude to all who give in the service of Shree Ram." />
      <section className="section donors"><div className="wrap">
        <div className="tribute">
          <p className="statement">We honour those who have devoted themselves to uplifting our community.</p>
          <p className="lead">Through their generosity, the mandir continues as a place of worship, culture and seva for the generations to come. May Shree Ram bless them and their families.</p>
        </div>
        {donorTiers.map((t) => (
          <section key={t.id} id={t.id} className={`tier tier-${t.id}`} aria-labelledby={`${t.id}-title`}>
            <div><h2 id={`${t.id}-title`}>{t.title}</h2>{t.about ? <p>{t.about}</p> : null}</div>
            {t.donors.length ? <div>{[...new Set(t.donors.map((d) => d.gift))].map((gift) => (
              <div className="gift" key={gift ?? "all"}>
                {gift ? <h3>({gift})</h3> : null}
                <ul>{t.donors.filter((d) => d.gift === gift).map((d) => <li key={d.name}><b>{d.name}</b>{d.note ? <span>{d.note}</span> : null}</li>)}</ul>
              </div>
            ))}</div> : <p className="tier-soon">Names to be announced</p>}
          </section>
        ))}
        <p className="lead gap-t">To offer a donation, or to ask about being listed here, please call the mandir office on <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a>.</p>
        <div className="actions"><Link className="btn" href="/donate">Donate</Link></div>
      </div></section>
    </>
  );
}

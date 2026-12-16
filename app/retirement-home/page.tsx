import type { Metadata } from "next";
import Link from "next/link";
import { katha, kathaIsOn } from "@/content/katha";
import { project } from "@/content/retirement-home";
import { mandir, SITE_URL } from "@/content/site";
import { Building } from "@/components/Building";
import { Bank, Mpesa } from "@/components/Giving";
import { ShareWhatsApp } from "@/components/Share";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = {
  title: "Senior home",
  description: "Shree Ram Mandir plans to build a retirement home in Parklands, Nairobi, with 42 beds free of cost for elders in need, 142 further beds and a hospital. Estimated cost KES 1 billion.",
  alternates: { canonical: "/retirement-home" },
};

export default function RetirementHome() {
  return (
    <>
      <section className="home-band home-top">
        <div className="wrap home-grid">
          <div>
            <h1>A home for our elders</h1>
            <p className="lead">{project.lead}</p>
            <dl className="big-facts">
              <div><dt>{project.facts[0].label}</dt><dd>42</dd></div>
              <div><dt>{project.facts[1].label}</dt><dd>142</dd></div>
            </dl>
            <div className="actions"><a className="btn btn-gold" href="#support">Support this seva</a><a className="btn btn-ghost" href="#building">View each floor</a></div>
            <nav aria-label="On this page" className="jump"><a href="#why">Why</a><a href="#building">The building</a><a href="#life">Life at the home</a><a href="#people">Leadership</a><a href="#support">Give</a></nav>
          </div>
          <Building />
        </div>
      </section>

      <PageTabs tabs={[["why", "Why"], ["building", "The building"], ["life", "Life at the home"], ["people", "Leadership"], ["support", "Give"]]}>
      <section className="section" id="why"><div className="wrap band-split">
        <h2>Why this home is needed</h2>
        <div><p className="lead">{project.why[0]}</p><p>{project.why[1]}</p><p>{project.first}</p></div>
      </div></section>

      <section className="section rule-top" id="building"><div className="wrap">
        <h2>The proposed building</h2>
        <p className="lead gap-b">{project.size}</p>
        <ol className="floors">
          {project.floors.map((f) => (
            <li key={f.level} className={`floor-${f.kind}`}><p>{f.level}</p><div><h3>{f.title}</h3><p>{f.text}</p></div></li>
          ))}
        </ol>
        <p className="gap-t">{project.access}</p>
      </div></section>

      <section className="section rule-top" id="life"><div className="wrap">
        <h2>Life at the home</h2>
        <ul className="wall">{project.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
      </div></section>

      <section className="section rule-top" id="people"><div className="wrap split">
        <div><h2>Project leadership</h2><p>{project.decision}</p><p>It also approved three appointments to carry out the project:</p><ul className="ticks">{project.roles.map((r) => <li key={r}>{r}</li>)}</ul></div>
        <div><h2>Bhumi Poojan</h2><p className="lead">{project.bhumiPoojan}</p>{kathaIsOn() ? <p>The <Link href="/katha">{katha.title}</Link>, {katha.dates}, is held in support of the project.</p> : null}</div>
      </div></section>

      <section className="section rule-top" id="support"><div className="wrap">
        <h2>Support this noble cause</h2>
        <p className="lead gap-b">The estimated cost is {project.cost}. Contributions in cash or as building materials are gratefully received. To offer materials, please call {mandir.phoneLocal} or <Link href="/visit#contact">write to us</Link>.</p>
        <div className="split"><Mpesa project /><Bank /></div>
        <div className="actions"><ShareWhatsApp text={`Jai Siya Ram. Shree Ram Mandir, Nairobi plans to build a home for our elders, with 42 beds free of cost for those in need. Please support this noble cause: ${SITE_URL}/retirement-home`} /></div>
      </div></section>
    </PageTabs>
    </>
  );
}

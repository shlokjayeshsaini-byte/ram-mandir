import { nb } from "@/lib/nb";
import type { Metadata } from "next";
import Link from "next/link";
import { katha, kathaIsOn } from "@/content/katha";
import { project } from "@/content/retirement-home";
import { mandir, SITE_URL } from "@/content/site";
import { plans } from "@/content/photos";
import { Centre } from "@/components/Centre";
import { Viewer } from "@/components/Viewer";
import { Bank, Mpesa } from "@/components/Giving";
import { ShareWhatsApp } from "@/components/Share";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = {
  title: "Senior home",
  description: "The proposed Shree Ram Mandir Community Centre in Parklands, Nairobi: a home for our Hindu elders with 142 beds, a medical centre, a temple extension and halls. Estimated cost KES 1 billion.",
  alternates: { canonical: "/retirement-home" },
  openGraph: { title: "Shree Ram Mandir Community Centre", description: "A home for our Hindu elders, beside the mandir in Parklands, Nairobi.", images: [{ url: "/brand/community-centre.jpg", width: 1200, height: 630 }] },
};

export default function RetirementHome() {
  return (
    <>
      <section className="home-band home-top">
        <div className="wrap home-grid">
          <div>
            <h1>A home for our Hindu elders</h1>
            <p className="milestone">{project.name}</p>
            <p className="lead">{project.lead}</p>
            <dl className="big-facts">
              <div><dt>{project.facts[0].label}</dt><dd>{project.facts[0].value}</dd></div>
              <div><dt>{project.facts[1].label}</dt><dd>{project.facts[1].value}</dd></div>
            </dl>
            <div className="actions"><a className="btn btn-gold" href="#support">Support this seva</a><a className="btn btn-ghost" href={project.brochure}>Open the brochure (PDF, 7 MB)</a></div>
            <nav aria-label="On this page" className="jump"><a href="#why">Why</a><a href="#building">The building</a><a href="#plans">Floor plans</a><a href="#life">Life at the home</a><a href="#people">Leadership</a><a href="#support">Give</a></nav>
          </div>
          <Centre preload />
        </div>
      </section>

      <PageTabs tabs={[["why", "Why"], ["building", "The building"], ["plans", "Floor plans"], ["life", "Life at the home"], ["people", "Leadership"], ["support", "Give"]]}>
      <section className="section" id="why"><div className="wrap band-split">
        <h2>Why this home is needed</h2>
        <div><p className="lead">{project.why[0]}</p><p>{project.why[1]}</p><p>{project.first}</p></div>
      </div></section>

      <section className="section rule-top" id="building"><div className="wrap">
        <h2>The proposed building</h2>
        <p className="lead">{project.size}</p>
        <dl className="figures">{project.figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        <ol className="floors">
          {project.floors.map((f) => (
            <li key={f.level} className={`floor-${f.kind}`}><p>{f.level}</p><div><h3>{f.title}</h3><p>{f.text}</p></div></li>
          ))}
        </ol>
        <p className="gap-t">{project.access}</p>
        <p>{project.planNote}</p>
      </div></section>

      <section className="section rule-top" id="plans"><div className="wrap">
        <h2>Floor plans</h2>
        <p className="lead gap-b">Select a plan to see it in full. The drawings are by {project.architects}.</p>
        <Viewer captions className="plans" shots={plans} sizes="(max-width: 760px) 46vw, 300px" />
        <p className="gap-t">{project.planNote}</p>
        <div className="actions"><a className="btn" href={project.brochure}>Open the brochure (PDF, 7 MB)</a></div>
      </div></section>

      <section className="section rule-top" id="life"><div className="wrap">
        <h2>Life at the home</h2>
        <ul className="wall">{project.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
      </div></section>

      <section className="section rule-top" id="people"><div className="wrap split">
        <div><h2>Project leadership</h2><p>The developer is the {project.developer}. The architects are {project.architects}.</p><p>{project.decision}</p><p>It also approved three appointments to carry out the project:</p><ul className="ticks">{project.roles.map((r) => <li key={r}>{r}</li>)}</ul></div>
        <div><h2>Bhumi Poojan</h2><p className="lead">{project.bhumiPoojan}</p>{kathaIsOn() ? <p>The <Link href="/katha">{katha.title}</Link>, {nb(katha.dates)}, is held in support of the project.</p> : null}</div>
      </div></section>

      <section className="section rule-top" id="support"><div className="wrap">
        <h2>Support this noble cause</h2>
        <p className="lead gap-b">The estimated cost is {project.cost}. Contributions in cash or as building materials are gratefully received. To offer materials, please call {mandir.phoneLocal} or <Link href="/visit#contact">write to us</Link>.</p>
        <div className="split"><Mpesa project /><Bank /></div>
        <div className="actions"><Link className="btn" href="/donations">Follow the donations</Link><ShareWhatsApp text={`Jai Siya Ram. Shree Ram Mandir, Nairobi plans to build a community centre beside the temple, with a home for our Hindu elders. Please support this noble cause: ${SITE_URL}/retirement-home`} /></div>
      </div></section>
    </PageTabs>
    </>
  );
}

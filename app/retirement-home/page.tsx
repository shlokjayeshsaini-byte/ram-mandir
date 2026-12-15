import type { Metadata } from "next";
import Link from "next/link";
import { katha, kathaIsOn } from "@/content/katha";
import { project } from "@/content/retirement-home";
import { Bank, Mpesa } from "@/components/Giving";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Retirement home",
  description: "Shree Ram Mandir is building a retirement home in Parklands, Nairobi, with 42 free beds, 142 more beds and a hospital. Estimated cost KES 1 billion.",
  alternates: { canonical: "/retirement-home" },
};

export default function RetirementHome() {
  return (
    <>
      <PageHead title={project.title} lead={project.lead} />
      <section className="section"><div className="wrap">
        <dl className="figures">{project.facts.map((f) => <div key={f.value}><dd>{f.value}</dd><dt>{f.label}</dt></div>)}</dl>
        <div className="split spaced-top">
          <h2>Why we are building it</h2>
          <div>{project.why.map((p) => <p key={p}>{p}</p>)}<p>{project.first}</p></div>
        </div>
      </div></section>

      <section className="section tint"><div className="wrap">
        <h2>The proposed building</h2>
        <p className="lead">{project.size}</p>
        <ol className="building">
          {project.floors.map((f) => (
            <li key={f.level} className={`floor floor-${f.kind}`}>
              <p>{f.level}</p>
              <div><h3>{f.title}</h3><p>{f.text}</p></div>
            </li>
          ))}
        </ol>
        <p className="after">{project.access}</p>
      </div></section>

      <section className="deities"><div className="wrap">
        <h2>For the residents</h2>
        <ul>{project.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
      </div></section>

      <section className="section" id="support"><div className="wrap">
        <h2>Support the project</h2>
        <p className="lead">You can give money or building materials. To offer materials, <Link href="/visit#contact">write to the mandir</Link>.</p>
        <div className="split give top-gap"><Mpesa /><Bank /></div>
      </div></section>

      <section className="section tint"><div className="wrap split">
        <div>
          <h2>Bhumi Poojan</h2>
          <p className="lead">{project.bhumiPoojan}</p>
          {kathaIsOn() ? <p>The <Link href="/katha">{katha.title}</Link>, {katha.dates}, is held in support of the project.</p> : null}
        </div>
        <div>
          <h2>Who is leading it</h2>
          <p>{project.decision}</p>
          <p>It also approved three appointments to carry out the project:</p>
          <ul className="plain roles">{project.roles.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </div></section>
    </>
  );
}

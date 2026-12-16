import type { Metadata } from "next";
import { founders, history, places, striSabha } from "@/content/mandir";
import { trustees, umeshSaini } from "@/content/people";
import { hall, shot } from "@/content/photos";
import { MandirNav } from "@/components/MandirNav";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = { title: "Our mandir", description: "The history of Shree Ram Mandir, Nairobi, from Eastleigh in 1919 to Parklands today.", alternates: { canonical: "/about" } };
const spires = shot("temple.webp", "The spires of Shree Ram Mandir");

export default function About() {
  return (
    <>
      <MandirNav here="/about" />
      <PageHead title="From Eastleigh to Parklands" lead="More than a century of worship, culture and service to the community in Nairobi." shot={spires} sections={[["history", "History"], ["buildings", "The buildings"], ["people", "The people"]]} />
      <PageTabs tabs={[["history", "History"], ["buildings", "Buildings"], ["people", "People"]]}>
      <section className="section" id="history"><div className="wrap">
        <h2>History</h2>
        <p className="lead gap-b">{umeshSaini.history}</p>
        <ol className="timeline">{history.map((h) => <li key={h.when}><p>{h.when}</p><div><h3>{h.title}</h3><p>{h.text}</p></div></li>)}</ol>
        <p className="gap-t">The sale of the Eastleigh plot later paid for residential flats on Desai Road.</p>
      </div></section>
      <section className="inside" id="buildings"><Pic shot={hall} sizes="100vw" />
        <div className="wrap"><h2 className="gap-t">The buildings</h2><dl className="places">{places.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.text}</dd></div>)}</dl><p className="gap-t">To learn more about the Sri Ayyappa temple, please visit <a href="https://ayyappakenya.org">ayyappakenya.org</a>.</p></div>
      </section>
      <section className="section" id="people"><div className="wrap">
        <h2>Those who serve the mandir</h2>
        <p className="lead">The mandir is sustained by its Chairman and Managing Committee, the Stri Sabha, the Trustees, the families of the founder members, devotees, volunteers and well-wishers.</p>
        <h3 className="gap-t">Our trustees</h3>
        <ul className="wall">{trustees.map((n) => <li key={n}>{n}</li>)}</ul>
        <h3 className="gap-t">With gratitude</h3>
        <p className="statement">{umeshSaini.name}</p>
        <p className="lead">{umeshSaini.gratitude}</p>
        <div className="split gap-t">
          <details><summary>Founder members ({founders.length})</summary><ul className="names">{founders.map((n) => <li key={n}>{n}</li>)}</ul></details>
          <details><summary>Pioneers of the Stri Sabha, from August 1955 ({striSabha.length})</summary><ul className="names">{striSabha.map((n) => <li key={n}>{n}</li>)}</ul></details>
        </div>
      </div></section>
    </PageTabs>
    </>
  );
}

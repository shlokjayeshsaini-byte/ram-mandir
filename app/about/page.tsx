import type { Metadata } from "next";
import Image from "next/image";
import { deities, founders, history, places, striSabha } from "@/content/mandir";
import { photo } from "@/lib/photos";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "About the mandir", description: "The history of Shree Ram Mandir, Nairobi, from Eastleigh in 1919 to Parklands today.", alternates: { canonical: "/about" } };

export default function About() {
  const img = photo("history.jpg");
  return (
    <>
      <PageHead title="From Eastleigh to Parklands" lead="Shree Ram Mandir has served the Hindu community of Nairobi since a foundation stone was laid in 1919." />
      <section className="section">
        <div className="wrap">
          {img ? <Image className="wide" src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="90vw" /> : null}
          <h2>History</h2>
          <ol className="timeline">
            {history.map((h) => <li key={h.when}><p className="when">{h.when}</p><div><h3>{h.title}</h3><p>{h.text}</p></div></li>)}
          </ol>
          <p className="after">The sale of the Eastleigh plot later paid for residential flats on Desai Road.</p>
        </div>
      </section>
      <section className="deities">
        <div className="wrap"><h2>Deities at the mandir</h2><ul>{deities.map((d) => <li key={d}>{d}</li>)}</ul></div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>The buildings</h2>
          <dl className="places">{places.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.text}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap split">
          <div><h2>Founder members</h2><ul className="names">{founders.map((n) => <li key={n}>{n}</li>)}</ul></div>
          <div><h2>Pioneers of the Stri Sabha</h2><p>Active from August 1955.</p><ul className="names">{striSabha.map((n) => <li key={n}>{n}</li>)}</ul></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <h2>With thanks</h2>
          <p className="lead">The mandir is sustained by its Chairman and Managing Committee, the Stri Sabha, the Trustees, the families of the founder members, devotees, volunteers and well-wishers.</p>
        </div>
      </section>
    </>
  );
}

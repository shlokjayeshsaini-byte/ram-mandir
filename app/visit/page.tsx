import type { Metadata } from "next";
import { mandir } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Visit and contact", description: "Where to find Shree Ram Mandir in Parklands, Nairobi, what to know before you come, and how to contact us.", alternates: { canonical: "/visit" } };

export default function Visit() {
  return (
    <>
      <PageHead title="Visit the mandir" lead={`${mandir.street}, ${mandir.city}`} />
      <section className="section"><div className="wrap split">
        <div>
          <h2>Getting here</h2>
          <p className="lead">The mandir is on Bhanderi Road in Parklands.</p>
          <p>There are two levels of underground parking at the Ram Krishna Hall.</p>
          <div className="actions"><a className="btn" href={mandir.mapUrl}>Open in Google Maps</a></div>
          {mandir.darshanHours ? <><h2 className="spaced">Darshan hours</h2><dl className="places">{mandir.darshanHours.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.time}</dd></div>)}</dl></> : null}
        </div>
        <div>
          <h2>Before you come in</h2>
          <ul className="plain">
            <li>Take off your shoes before you enter the prayer area.</li>
            <li>Dress modestly, with shoulders and knees covered.</li>
            <li>Put your phone on silent, and ask before you take photographs.</li>
            <li>Please do not bring meat, eggs, alcohol or tobacco.</li>
            <li>If this is your first visit to a mandir, ask a volunteer or a priest to show you around.</li>
          </ul>
        </div>
      </div></section>
      <section className="section tint" id="contact"><div className="wrap split">
        <div>
          <h2>Write to us</h2>
          <p className="lead"><a href={`mailto:${mandir.email}`}>{mandir.email}</a></p>
          {mandir.phone ? <p className="lead"><a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phone}</a></p> : null}
          <p>{mandir.poBox}</p>
        </div>
        <ContactForm />
      </div></section>
    </>
  );
}

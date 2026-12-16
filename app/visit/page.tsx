import type { Metadata } from "next";
import { hall } from "@/content/photos";
import { aartiLine, mandir } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = { title: "Visit and contact", description: "Where to find Shree Ram Mandir in Parklands, Nairobi, what to expect on your first visit, and how to contact us.", alternates: { canonical: "/visit" } };
const steps: [string, string][] = [
  ["Remove your shoes", "As a mark of respect, please leave your shoes outside before entering the prayer hall."],
  ["Sound the bell", "Devotees gently sound the bell on entering, to come before God with full attention."],
  ["Take darshan", "Stand or sit before the shrine with folded hands and offer your prayers, or rest in silence."],
  ["Receive prasad", "Prasad is food blessed by being offered to God. Please receive it in your right hand."],
];
const questions: [string, string][] = [
  ["Are visitors of other faiths welcome?", "Yes. All are welcome at the mandir."],
  ["What should I wear?", "Please dress modestly, with shoulders and knees covered."],
  ["May I take photographs?", "Please ask for permission first, and keep your phone on silent."],
  ["Is there anything I should not bring?", "To keep the mandir pure, please do not bring meat, eggs, alcohol or tobacco."],
];
export default function Visit() {
  const tel = `tel:${mandir.phone.replace(/\s/g, "")}`;
  return (
    <>
      <PageHead title="Visit the mandir" lead={`${mandir.street}, ${mandir.city}`} shot={hall} sections={[["here", "Getting here"], ["first", "Your first visit"], ["contact", "Contact"]]} />
      <PageTabs tabs={[["here", "Getting here"], ["first", "First visit"], ["contact", "Contact"]]}>
      <section className="section" id="here"><div className="wrap three">
        <div><h2>Getting here</h2><p className="lead">The mandir is on Bhanderi Road in Parklands.</p><div className="actions"><a className="btn" href={mandir.mapUrl}>Open in Google Maps</a></div></div>
        <div><h2>Parking</h2><p className="lead">Parking is available on two underground levels at the Ram Krishna Hall.</p></div>
        <div><h2>Aarti and darshan</h2><p className="lead">Aarti is held {aartiLine}.</p>{mandir.darshanHours ? <dl className="places">{mandir.darshanHours.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.time}</dd></div>)}</dl> : <p>For darshan hours, please call the mandir office.</p>}<div className="actions"><a className="btn btn-line" href={tel}>Call {mandir.phoneLocal}</a></div></div>
      </div></section>
      <section className="section rule-top" id="first"><div className="wrap">
        <h2>Guidance for your first visit</h2>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <dl className="qa">{questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </div></section>
      <section className="section rule-top" id="contact"><div className="wrap band-split">
        <div><h2>Contact</h2><p className="big-tel"><a href={tel}>{mandir.phoneLocal}</a></p><p>Mandir office</p><p><a href={`mailto:${mandir.email}`}>{mandir.email}</a><br />{mandir.poBox}</p></div>
        <ContactForm />
      </div></section>
    </PageTabs>
    </>
  );
}

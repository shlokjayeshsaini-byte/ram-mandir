import type { Metadata } from "next";
import { hall } from "@/content/photos";
import { mandir } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = { title: "Visit and contact", description: "Where to find Shree Ram Mandir in Parklands, Nairobi, what to expect on your first visit, and how to contact us.", alternates: { canonical: "/visit" } };
const steps: [string, string][] = [
  ["Take off your shoes", "Leave them outside the prayer hall before you go in."],
  ["Ring the bell, if you like", "Many people ring it as they enter, to greet God. A soft ring is enough."],
  ["Stand or sit before a shrine", "Join your palms, close your eyes, or simply look. Stay as long as you want."],
  ["Receive the prasad", "Prasad is food that has been offered in prayer. Take it in your right hand."],
];
const questions: [string, string][] = [
  ["Do I need to be Hindu?", "No. Everyone is welcome."],
  ["What should I wear?", "Anything modest and comfortable that covers your shoulders and knees."],
  ["Can I take photos?", "Please ask first, and keep your phone on silent."],
  ["What should I not bring?", "Please do not bring meat, eggs, alcohol or tobacco."],
];
export default function Visit() {
  const tel = `tel:${mandir.phone.replace(/\s/g, "")}`;
  return (
    <>
      <PageHead title="Visit the mandir" lead={`${mandir.street}, ${mandir.city}`} shot={hall} sections={[["here", "Getting here"], ["first", "Your first visit"], ["contact", "Contact"]]} />
      <PageTabs tabs={[["here", "Getting here"], ["first", "First visit"], ["contact", "Contact"]]}>
      <section className="section" id="here"><div className="wrap three">
        <div><h2>Getting here</h2><p className="lead">The mandir is on Bhanderi Road in Parklands.</p><div className="actions"><a className="btn" href={mandir.mapUrl}>Open in Google Maps</a></div></div>
        <div><h2>Parking</h2><p className="lead">There are two levels of underground parking at the Ram Krishna Hall.</p></div>
        <div><h2>Opening hours</h2>{mandir.darshanHours ? <dl className="places">{mandir.darshanHours.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.time}</dd></div>)}</dl> : <p className="lead">Please call for today&apos;s darshan and aarti times.</p>}<div className="actions"><a className="btn btn-line" href={tel}>Call {mandir.phoneLocal}</a></div></div>
      </div></section>
      <section className="section rule-top" id="first"><div className="wrap">
        <h2>Your first visit</h2>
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

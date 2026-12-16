import { nb } from "@/lib/nb";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { community } from "@/content/events";
import { katha, kathaIsOn } from "@/content/katha";
import { weekly } from "@/content/mandir";
import { janmashtami, sunderkand } from "@/content/photos";
import { aartiLine, mandir, SITE_URL } from "@/content/site";
import { builtOn } from "@/lib/today";
import { Calendar } from "@/components/Calendar";
import { Festivals } from "@/components/Festivals";
import { PageHead } from "@/components/PageHead";
import { Pic } from "@/components/Pic";
import { ShareWhatsApp } from "@/components/Share";
import { PageTabs } from "@/components/PageTabs";

export const metadata: Metadata = {
  title: "Community events and calendar",
  description: "Free yoga every Thursday, free Reiki every Wednesday, weekly satsangs, 2027 festivals and the full calendar at Shree Ram Mandir, Nairobi.",
  alternates: { canonical: "/community-events" },
};

export default function CommunityEvents() {
  return (
    <>
      <PageHead title="Community events" lead="Devotees and visitors are warmly invited to join the satsangs, festivals and community programmes held at the mandir." shot={janmashtami} sections={[["calendar", "Calendar"], ["classes", "Free programmes"], ["weekly", "Weekly satsangs"], ["festivals", "Festivals"]]} />
      {kathaIsOn() ? (
        <section className="katha-strip"><div className="wrap"><p><b>{katha.title}</b> <span>{nb(katha.dates)},</span> <span>{nb(katha.time)}</span></p><Link className="btn btn-gold" href="/katha">View the invitation</Link></div></section>
      ) : null}
      <PageTabs tabs={[["calendar", "Calendar"], ["classes", "Free programmes"], ["weekly", "Weekly satsangs"], ["festivals", "Festivals"]]}>
      <section className="section" id="calendar"><div className="wrap">
        <h2>Calendar</h2>
        <p className="lead gap-b">Aarti is held {aartiLine}.</p>
        <Calendar builtOn={builtOn()} />
        <div className="actions"><a className="btn" href={`${SITE_URL.replace(/^https?/, "webcal")}/calendar.ics`}>Add the calendar to my phone</a><a className="btn btn-line" href="/calendar.ics" download>Download the calendar</a></div>
        <p className="gap-t">Weekly programmes may change around festivals. Please call {mandir.phoneLocal} to confirm before you travel.</p>
      </div></section>
      <section className="section rule-top" id="classes"><div className="wrap">
        <h2>Free community programmes</h2>
        <div className="community">
          {community.map((c) => (
            <article key={c.slug} id={c.slug}>
              <a href={c.poster} aria-label={`Open the ${c.name} flyer full size`}><Photo src={c.poster} alt={`${c.name} flyer: ${c.when.toLowerCase()}, ${c.time}, Shree Ram Mandir`} width={c.width} height={c.height} sizes="(max-width: 700px) 90vw, 300px" /></a>
              <div>
                <h3>{c.name}</h3>
                <p className="lead"><b>{c.when}</b><br />{nb(c.time)}</p>
                <p>Offered by {c.by}.</p>
                {c.points.length ? <><p>Benefits of yoga:</p><ul className="ticks">{c.points.map((p) => <li key={p}>{p}</li>)}</ul></> : <p>{c.text}</p>}
                {c.phone ? <p>Please call <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a> {c.phoneNote}.</p> : null}
                <div className="actions"><a className="btn" href={`/calendar/${c.slug}.ics`} download>Add to my calendar</a><ShareWhatsApp text={`${c.name} at Shree Ram Mandir, Parklands. ${c.when}, ${c.time}. ${SITE_URL}/community-events`} /></div>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <section className="section rule-top" id="weekly"><div className="wrap split">
        <div>
          <h2>Weekly satsangs</h2>
          <ul className="weekly">{weekly.map((w) => <li key={w.day}><b>{w.dayName}</b><div><h3>{w.name}</h3><p>{w.detail}</p>{w.time ? <p>{w.time}</p> : null}</div></li>)}</ul>
          <p>For start times, please call <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a>.</p>
        </div>
        <div><Pic shot={sunderkand} sizes="(max-width: 900px) 92vw, 600px" /><h3 className="gap-t">Satsang at your home</h3><p>The Stri Sabha also conducts satsangs at the homes of devotees on request. <Link href="/visit#contact">Request a satsang</Link></p></div>
      </div></section>
      <section className="section rule-top" id="festivals"><div className="wrap">
        <h2>Festivals in 2027</h2>
        <Festivals />
        <p className="gap-t">Dates follow the New Delhi panchang. The mandir confirms each celebration nearer the time. News and videos are shared on <a href={mandir.facebook}>Facebook</a>.</p>
      </div></section>
    </PageTabs>
    </>
  );
}

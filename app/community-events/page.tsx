import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { community } from "@/content/events";
import { katha, kathaIsOn } from "@/content/katha";
import { weekly } from "@/content/mandir";
import { janmashtami, sunderkand } from "@/content/photos";
import { mandir, SITE_URL } from "@/content/site";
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
      <PageHead title="Community events" lead="Something happens at the mandir almost every day. Come to any of it." shot={janmashtami} sections={[["calendar", "Calendar"], ["classes", "Free classes"], ["weekly", "Every week"], ["festivals", "Festivals"]]} />
      {kathaIsOn() ? (
        <section className="katha-strip"><div className="wrap"><p><b>{katha.title}</b> {katha.dates}, {katha.time}</p><Link className="btn btn-gold" href="/katha">See the invitation</Link></div></section>
      ) : null}
      <PageTabs tabs={[["calendar", "Calendar"], ["classes", "Free classes"], ["weekly", "Every week"], ["festivals", "Festivals"]]}>
      <section className="section" id="calendar"><div className="wrap">
        <h2>Calendar</h2>
        <Calendar builtOn={builtOn()} />
        <div className="actions"><a className="btn" href={`${SITE_URL.replace(/^https?/, "webcal")}/calendar.ics`}>Add it all to my phone</a><a className="btn btn-line" href="/calendar.ics" download>Download the calendar</a></div>
        <p className="gap-t">Weekly events may change around festivals. If you are travelling far, call {mandir.phoneLocal} first.</p>
      </div></section>
      <section className="section rule-top" id="classes"><div className="wrap">
        <h2>Free classes</h2>
        <div className="community">
          {community.map((c) => (
            <article key={c.slug} id={c.slug}>
              <a href={c.poster} aria-label={`Open the ${c.name} flyer full size`}><Image src={c.poster} alt={`${c.name} flyer: ${c.when.toLowerCase()}, ${c.time}, Shree Ram Mandir`} width={c.width} height={c.height} sizes="(max-width: 700px) 90vw, 300px" quality={90} /></a>
              <div>
                <h3>{c.name}</h3>
                <p className="lead"><b>{c.when}</b><br />{c.time}</p>
                <p>With {c.by}.</p>
                {c.points.length ? <><p>Benefits of yoga:</p><ul className="ticks">{c.points.map((p) => <li key={p}>{p}</li>)}</ul></> : <p>{c.text}</p>}
                {c.phone ? <p>Call <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a> {c.phoneNote}.</p> : null}
                <div className="actions"><a className="btn" href={`/calendar/${c.slug}.ics`} download>Add to my calendar</a><ShareWhatsApp text={`${c.name} at Shree Ram Mandir, Parklands. ${c.when}, ${c.time}. ${SITE_URL}/community-events`} /></div>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <section className="section rule-top" id="weekly"><div className="wrap split">
        <div>
          <h2>Every week</h2>
          <ul className="weekly">{weekly.map((w) => <li key={w.day}><b>{w.dayName}</b><div><h3>{w.name}</h3><p>{w.detail}</p>{w.time ? <p>{w.time}</p> : null}</div></li>)}</ul>
          <p>For start times, call <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a>.</p>
        </div>
        <div><Pic shot={sunderkand} sizes="(max-width: 900px) 92vw, 600px" /><h3 className="gap-t">Satsang at your home</h3><p>The Stri Sabha also holds satsangs at the homes of devotees. <Link href="/visit#contact">Ask for a satsang</Link></p></div>
      </div></section>
      <section className="section rule-top" id="festivals"><div className="wrap">
        <h2>Festivals in 2027</h2>
        <Festivals />
        <p className="gap-t">Dates follow the New Delhi panchang. The mandir confirms each celebration nearer the time. News and videos are on <a href={mandir.facebook}>Facebook</a>.</p>
      </div></section>
    </PageTabs>
    </>
  );
}

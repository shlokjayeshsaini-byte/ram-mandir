import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { community } from "@/content/events";
import { SITE_URL } from "@/content/site";
import { Calendar } from "@/components/Calendar";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Community events and calendar",
  description: "Free yoga every Thursday, free Reiki every Wednesday, and the full calendar of satsangs and festivals at Shree Ram Mandir, Nairobi.",
  alternates: { canonical: "/community-events" },
};

const builtOn = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);

export default function CommunityEvents() {
  return (
    <>
      <PageHead title="Community events" lead="Free weekly events at the mandir, and a calendar of everything that is coming up." />
      <section className="section"><div className="wrap community">
        {community.map((c) => (
          <article key={c.slug} id={c.slug}>
            <a href={c.poster} aria-label={`Open the ${c.name} flyer full size`}><Image src={c.poster} alt={`${c.name} flyer: ${c.when.toLowerCase()}, ${c.time}, Shree Ram Mandir`} width={c.width} height={c.height} sizes="(max-width: 560px) 90vw, 260px" quality={90} /></a>
            <div>
              <h2>{c.name}</h2>
              <p className="lead"><strong>{c.when}</strong><br />{c.time}</p>
              <p>With {c.by}.</p>
              <p>{c.text}</p>
              {c.points.length ? <><p>Benefits of yoga:</p><ul className="bullets">{c.points.map((p) => <li key={p}>{p}</li>)}</ul></> : null}
              {c.phone ? <p>Call <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a> {c.phoneNote}.</p> : null}
              <div className="actions"><a className="btn" href={`/calendar/${c.slug}.ics`} download>Add to my calendar</a></div>
            </div>
          </article>
        ))}
      </div></section>
      <section className="section tint" id="calendar"><div className="wrap">
        <h2>Calendar</h2>
        <Calendar builtOn={builtOn()} />
        <div className="actions"><a className="btn" href={`${SITE_URL.replace(/^https?/, "webcal")}/calendar.ics`}>Subscribe on your phone</a><a className="btn btn-line" href="/calendar.ics" download>Download the calendar</a></div>
        <p className="after">When you subscribe, new events appear in your phone&apos;s calendar by themselves. Weekly events may change around festivals, so check with the mandir first.</p>
      </div></section>
      <section className="section"><div className="wrap narrow">
        <h2>Hold an event at the mandir</h2>
        <p className="lead">To offer a class or a seva for the community, <Link href="/visit#contact">write to the mandir</Link>.</p>
      </div></section>
    </>
  );
}

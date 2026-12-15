import Image from "next/image";
import Link from "next/link";
import { katha } from "@/content/katha";
import { Colonnade } from "./Colonnade";
import { Countdown } from "./Countdown";

export function KathaFacts() {
  return (
    <dl className="facts">
      <div><dt>Dates</dt><dd>{katha.dates}<small>{katha.days}</small></dd></div>
      <div><dt>Time</dt><dd>{katha.time}<small>{katha.after}</small></dd></div>
      <div><dt>Venue</dt><dd><a href={katha.venueMap}>{katha.venue}</a><small>{katha.venueAddress}</small></dd></div>
    </dl>
  );
}

export function KathaHero({ onKathaPage = false }: { onKathaPage?: boolean }) {
  return (
    <section className="hero hero-katha">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-line">Jai Siya Ram! {katha.presenter} presents</p>
          <h1>{katha.title}</h1>
          <p className="hero-by">by {katha.speaker}</p>
          <KathaFacts />
          <Countdown startsAt={katha.startsAt} endsAt={katha.endsAt} />
          <div className="actions">
            {onKathaPage ? <a className="btn" href="/katha/ram-katha-2027.ics" download>Add to calendar</a> : <Link className="btn" href="/katha">See the full invitation</Link>}
            <Link className="btn btn-line" href="/donate">Donate to the cause</Link>
          </div>
        </div>
        <a className="poster" href={katha.flyer} aria-label="Open the invitation full size">
          <Image src={katha.flyer} alt="Invitation to the Shree Ramcharit Manas Katha by Pujya Bhaishri Rameshbhai Oza, 14 to 20 January 2027, Kenya Brahma Samaj Hall" width={864} height={1152} sizes="(max-width: 860px) 80vw, 420px" quality={90} preload />
        </a>
      </div>
      <Colonnade shikhara={false} />
    </section>
  );
}

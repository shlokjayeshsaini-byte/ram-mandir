import { nb } from "@/lib/nb";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { katha } from "@/content/katha";
import { giving, SITE_URL } from "@/content/site";
import { Countdown } from "./Countdown";
import { Diyas } from "./Diyas";
import { ShareWhatsApp } from "./Share";

export function KathaBand({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  return (
    <section className={page ? "katha katha-page" : "katha"} aria-labelledby="katha-title">
      <div className="wrap katha-grid">
        <div>
          <H id="katha-title">{katha.title}</H>
          <p className="katha-by">by {katha.speaker}</p>
          <p className="katha-dates"><span>14 to 20</span> January 2027</p>
          <dl className="katha-facts">
            <div><dt>Time</dt><dd>{nb(katha.time)}</dd><dd>{katha.after}</dd></div>
            <div><dt>Venue</dt><dd>{katha.venue}</dd><dd>{katha.venueAddress}</dd></div>
          </dl>
          <div className="actions">
            {page ? null : <Link className="btn btn-gold" href="/katha">View the invitation</Link>}
            <a className={page ? "btn btn-gold" : "btn btn-ghost"} href="/calendar/ram-katha.ics" download>Add to my calendar</a>
            <ShareWhatsApp className="btn btn-ghost" text={`${katha.title} by ${katha.speaker}. ${katha.dates}, ${katha.time}, ${katha.venue}, ${katha.venueAddress}. ${katha.welcome}. ${SITE_URL}/katha`} />
          </div>
        </div>
        <a className="poster" href={katha.flyer} aria-label="Open the invitation full size">
          <Photo src={katha.flyer} alt="Invitation to the Shree Ramcharit Manas Katha by Pujya Bhaishri Rameshbhai Oza, presented by the Kenya Hindu Community" width={864} height={1152} sizes="(max-width: 900px) 86vw, 460px" />
        </a>
        {page ? <p className="poster-note">The M-Pesa account number has changed since the invitation was printed. Please use {giving.mpesa.account}.</p> : null}
        <div className="katha-nights">
          <Countdown startsAt={katha.startsAt} endsAt={katha.endsAt} />
          <Diyas />
        </div>
      </div>
    </section>
  );
}

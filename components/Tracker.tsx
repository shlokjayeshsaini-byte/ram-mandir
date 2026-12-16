import Link from "next/link";
import { kes, levels, tracker } from "@/content/donations";

/** The proposed building, filling from the basements to the roof garden as donations are received. */
export function Tracker() {
  const { goal, raised, asOf, entries } = tracker;
  const each = goal / levels.length;
  const share = raised === null ? 0 : Math.min(1, raised / goal);
  const percent = share * 100;
  const shown = percent > 0 && percent < 1 ? "Less than 1%" : `${Math.floor(percent)}%`;
  return (
    <div className="tracker">
      <div>
        <dl className="track-facts">
          <div><dt>Raised so far</dt><dd className={raised === null ? "track-soon" : undefined}>{raised === null ? "To be announced" : kes(raised)}</dd></div>
          <div><dt>Estimated cost</dt><dd>{kes(goal)}</dd></div>
        </dl>
        {raised === null
          ? <p className="lead">The mandir will announce the total received here.</p>
          : <p className="lead">{shown} of the estimated cost{asOf ? `, as of ${asOf}` : ""}.</p>}
        {entries.length ? <ul className="track-list" aria-label="Amounts recorded">{entries.map((e) => <li key={e.from}><span>{e.from}</span><b>{kes(e.amount)}</b></li>)}</ul> : null}
        <p>Each level of the building stands for {kes(each)}. The levels fill from the basements to the roof garden as funds are received.</p>
        <div className="actions"><Link className="btn" href="/retirement-home#support">Support this seva</Link><Link className="btn btn-line" href="/retirement-home">View the plans</Link></div>
      </div>
      <div className="tower" role="img" aria-label={raised === null ? "Drawing of the proposed building, with sixteen levels to fill" : `Drawing of the proposed building, filled to ${shown.toLowerCase()}`}>
        {levels.map((l, i) => {
          const fill = raised === null ? 0 : Math.max(0, Math.min(1, raised / each - i));
          return <div key={i} className={`level level-${l.kind}`}><span className="level-box"><i style={{ width: `${fill * 100}%` }} /></span><span className="level-name">{l.label}</span></div>;
        }).reverse()}
      </div>
    </div>
  );
}

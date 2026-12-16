"use client";
import { nb } from "@/lib/nb";
import Link from "next/link";
import { aartiLine } from "@/content/site";
import { useState, useSyncExternalStore } from "react";
import { addDays, entriesOn, isoDay, kinds, type Kind } from "@/content/events";

const never = () => () => {};
const nairobiToday = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const say = (iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/** `builtOn` is the server's date, used until the browser takes over. */
export function Calendar({ builtOn }: { builtOn: string }) {
  const today = useSyncExternalStore(never, nairobiToday, () => builtOn);
  const [pickedMonth, setMonth] = useState<string | null>(null);
  const [pickedDay, setDay] = useState<string | null>(null);
  const [hidden, setHidden] = useState<Kind[]>([]);
  const month = pickedMonth ?? `${today.slice(0, 7)}-01`;
  const day = pickedDay ?? today;

  const start = addDays(month, -((isoDay(month) + 6) % 7));
  const inMonth = (iso: string) => iso.slice(0, 7) === month.slice(0, 7);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const weeks = [0, 1, 2, 3, 4, 5].map((w) => cells.slice(w * 7, w * 7 + 7)).filter((w) => w.some(inMonth));
  const on = (iso: string) => entriesOn(iso).filter((e) => !hidden.includes(e.kind));

  function move(step: number) {
    const [y, m] = month.split("-").map(Number);
    const next = new Date(Date.UTC(y, m - 1 + step, 1)).toISOString().slice(0, 10);
    setMonth(next);
    setDay(next.slice(0, 7) === today.slice(0, 7) ? today : next);
  }
  const chosen = on(day);

  return (
    <div className="calendar">
      <div className="cal-bar">
        <h3 aria-live="polite">{say(month, { month: "long", year: "numeric" })}</h3>
        <div className="cal-move">
          <button type="button" onClick={() => move(-1)}>Previous<span className="sr"> month</span></button>
          <button type="button" onClick={() => { setMonth(null); setDay(null); }}>Today</button>
          <button type="button" onClick={() => move(1)}>Next<span className="sr"> month</span></button>
        </div>
      </div>
      <fieldset className="cal-filter">
        <legend className="sr">Show in the calendar</legend>
        {(Object.keys(kinds) as Kind[]).map((k) => (
          <label key={k}><input type="checkbox" checked={!hidden.includes(k)} onChange={() => setHidden(hidden.includes(k) ? hidden.filter((h) => h !== k) : [...hidden, k])} /><i className={`dot dot-${k}`} />{kinds[k]}</label>
        ))}
      </fieldset>
      <div className="cal-body">
        <table>
          <thead><tr>{WEEK.map((d) => <th key={d} scope="col"><abbr title={d}>{d.slice(0, 3)}</abbr></th>)}</tr></thead>
          <tbody>
            {weeks.map((w) => (
              <tr key={w[0]}>
                {w.map((iso) => {
                  if (!inMonth(iso)) return <td key={iso} />;
                  const list = on(iso);
                  return (
                    <td key={iso}>
                      <button type="button" className={iso === today ? "day is-today" : "day"} aria-pressed={iso === day} aria-label={`${say(iso, { weekday: "long", day: "numeric", month: "long" })}${iso === today ? ", today" : ""}: ${list.map((e) => e.name).join(", ") || "no events"}`} onClick={() => setDay(iso)}>
                        <b>{Number(iso.slice(8))}</b>
                        {list.map((e) => <span key={e.slug} className={`chip chip-${e.kind}`}>{e.name}</span>)}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cal-day" aria-live="polite">
          <h3>{say(day, { weekday: "long", day: "numeric", month: "long" })}</h3>
          {chosen.length ? (
            <ul>
              {chosen.map((e) => (
                <li key={e.slug}>
                  <p className="cal-name"><i className={`dot dot-${e.kind}`} /><Link href={e.href}>{e.name}</Link></p>
                  <p>{(e.time && nb(e.time)) ?? (e.kind === "festival" ? "The mandir will announce the programme" : "Please call the mandir for the start time")}</p>
                  <p>{e.place}</p>
                  <p><a href={`/calendar/${e.slug}.ics`} download aria-label={`Add ${e.name} to your calendar`}>Add to my calendar</a></p>
                </li>
              ))}
            </ul>
          ) : <p>Aarti is held {aartiLine}. No other programme is listed for this day.</p>}
        </div>
      </div>
    </div>
  );
}

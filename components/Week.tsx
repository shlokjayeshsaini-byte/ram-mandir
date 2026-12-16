"use client";
import { nb } from "@/lib/nb";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { addDays, entriesOn } from "@/content/events";

const never = () => () => {};
const nairobiToday = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);
const say = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...o, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

export function Week({ builtOn }: { builtOn: string }) {
  const today = useSyncExternalStore(never, nairobiToday, () => builtOn);
  return (
    <ol className="week">
      {Array.from({ length: 7 }, (_, i) => addDays(today, i)).map((iso, i) => {
        const list = entriesOn(iso);
        return (
          <li key={iso} className={i ? undefined : "is-today"}>
            <p className="week-day"><b>{i === 0 ? "Today" : i === 1 ? "Tomorrow" : say(iso, { weekday: "long" })}</b><span>{say(iso, { day: "numeric", month: "long" })}</span></p>
            <div>{list.length ? list.map((e) => <p key={e.slug}><Link href={e.href}>{e.name}</Link><span>{(e.time && nb(e.time)) ?? (e.kind === "satsang" ? "Please call for the time" : "")}</span></p>) : <p className="week-none">Morning and evening aarti</p>}</div>
          </li>
        );
      })}
    </ol>
  );
}

/** Nairobi date and time, to the minute: 2027-01-14T18:30 */
const nairobiNow = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 16);

/** The next thing on: the Katha first, and nothing that has already finished. */
export function TodayLine({ builtOn }: { builtOn: string }) {
  const now = useSyncExternalStore(never, nairobiNow, () => `${builtOn}T00:00`);
  const today = now.slice(0, 10);
  for (let n = 0; n < 8; n++) {
    const iso = addDays(today, n);
    const left = entriesOn(iso).filter((x) => n > 0 || !x.end || x.end > now.slice(11));
    const e = left.find((x) => x.kind === "katha") ?? left.find((x) => x.time) ?? left[0];
    if (e) return <p className="today-line"><b>{n === 0 ? "Today" : n === 1 ? "Tomorrow" : say(iso, { weekday: "long" })}</b><Link href={e.href}>{e.name}</Link>{e.time ? <span>{e.time ? nb(e.time) : null}</span> : null}</p>;
  }
  return null;
}

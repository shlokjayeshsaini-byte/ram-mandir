"use client";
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
            <div>{list.length ? list.map((e) => <p key={e.slug}><Link href={e.href}>{e.name}</Link><span>{e.time ?? (e.kind === "satsang" ? "Call for the time" : "")}</span></p>) : <p className="week-none">No group programme</p>}</div>
          </li>
        );
      })}
    </ol>
  );
}

export function TodayLine({ builtOn }: { builtOn: string }) {
  const today = useSyncExternalStore(never, nairobiToday, () => builtOn);
  const offset = [0, 1, 2, 3, 4, 5, 6].find((n) => entriesOn(addDays(today, n)).length) ?? 0;
  const iso = addDays(today, offset);
  const e = entriesOn(iso)[0];
  if (!e) return null;
  return <p className="today-line"><b>{offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : say(iso, { weekday: "long" })}</b><Link href={e.href}>{e.name}</Link>{e.time ? <span>{e.time}</span> : null}</p>;
}

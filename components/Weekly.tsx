"use client";
import { useSyncExternalStore } from "react";
import { weekly } from "@/content/mandir";

const never = () => () => {};
const nairobiDay = () => new Date(Date.now() + 3 * 3_600_000).getUTCDay();

export function Weekly() {
  const today = useSyncExternalStore(never, nairobiDay, () => -1);
  return (
    <ul className="weekly">
      {weekly.map((w) => (
        <li key={w.day} className={w.day === today ? "is-today" : undefined}>
          <div className="weekly-day">{w.dayName}{w.day === today ? <span>Today</span> : null}</div>
          <h3>{w.name}</h3>
          <p>{w.detail}{w.time ? <><br />{w.time}</> : null}</p>
        </li>
      ))}
    </ul>
  );
}

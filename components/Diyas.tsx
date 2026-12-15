"use client";
import { useSyncExternalStore } from "react";
import { katha } from "@/content/katha";

const never = () => () => {};
const now = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 13);

/** One diya for each evening of the Katha. Each is lit once its evening begins. */
export function Diyas() {
  const t = useSyncExternalStore(never, now, () => "");
  return (
    <ol className="diyas">
      {katha.evenings.map(([day, date]) => {
        const lit = t >= `2027-01-${date}T17`;
        return (
          <li key={date} className={lit ? "is-lit" : undefined}>
            <svg viewBox="0 0 60 64" aria-hidden="true">
              <path className="flame" d="M30 4q14 17 6 27q-6 7-12 0q-8-10 6-27Z" />
              <path className="bowl" d="M4 38q26 11 52 0q-4 18-18 21H22Q8 56 4 38Z" />
            </svg>
            <b>{date}</b><span>{day}</span>{lit ? <span className="sr">, begun</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

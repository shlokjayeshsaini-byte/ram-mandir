"use client";
import { useSyncExternalStore } from "react";

const DAY = 86_400_000;
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

/** Counts calendar days in Nairobi, so it agrees with "tomorrow" and "tonight". */
export function Countdown({ startsAt, endsAt }: { startsAt: string; endsAt: string }) {
  const now = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000) * 60_000, () => 0);
  const eat = (ms: number) => Math.floor((ms + 3 * 3_600_000) / DAY);
  const start = Date.parse(startsAt);
  const end = Date.parse(endsAt);
  let text = "";
  if (now) {
    const days = eat(start) - eat(now);
    if (days > 1) text = `${days} days to go`;
    else if (days === 1) text = "Begins tomorrow at 5:00 pm";
    else if (now < end) text = `Evening ${eat(now) - eat(start) + 1} of 7 is today, from 5:00 pm`;
    else text = "The Katha has concluded";
  }
  return <p className="countdown">{text || " "}</p>;
}

import { addDays, isoDay, type Entry } from "@/content/events";

const FIRST = "2026-12-16"; // Weekly events are written from this date on.
const esc = (s: string) => s.replace(/([\\,;])/g, "\\$1");
const flat = (iso: string) => iso.replace(/-/g, "");
/** Nairobi is UTC+3 all year. */
const utc = (iso: string, hm: string) => new Date(`${iso}T${hm}:00+03:00`).toISOString().replace(/[-:]|\.\d+/g, "");

function event(e: Entry): string[] {
  const weekly = e.day !== undefined;
  const from = weekly ? addDays(FIRST, (e.day! - isoDay(FIRST) + 7) % 7) : e.from!;
  const nights = weekly ? 0 : Math.round((Date.parse(e.to!) - Date.parse(e.from!)) / 86_400_000);
  const timed = e.start && e.end;
  return [
    "BEGIN:VEVENT",
    `UID:${e.slug}@srmnairobi.com`,
    "DTSTAMP:20261216T000000Z",
    ...(timed
      ? [`DTSTART:${utc(from, e.start!)}`, `DTEND:${utc(from, e.end!)}`]
      : [`DTSTART;VALUE=DATE:${flat(from)}`, `DTEND;VALUE=DATE:${flat(addDays(from, nights + 1))}`]),
    ...(weekly ? ["RRULE:FREQ=WEEKLY"] : timed && nights ? [`RRULE:FREQ=DAILY;COUNT=${nights + 1}`] : []),
    `SUMMARY:${esc(e.name)}`,
    ...(!timed && weekly ? ["DESCRIPTION:Ask the mandir for this week's start time."] : []),
    `LOCATION:${esc(e.place)}\\, Nairobi`.replace("\\, Nairobi\\, Nairobi", "\\, Nairobi"),
    "END:VEVENT",
  ];
}

/** Lines over 75 characters continue on the next line after a space. */
const fold = (l: string) => l.match(/.{1,70}/g)!.join("\r\n ");

export function calendar(list: Entry[]): Response {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shree Ram Mandir Nairobi//EN", "X-WR-CALNAME:Shree Ram Mandir Nairobi", ...list.flatMap(event), "END:VCALENDAR", ""];
  return new Response(lines.map((l) => (l ? fold(l) : l)).join("\r\n"), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}

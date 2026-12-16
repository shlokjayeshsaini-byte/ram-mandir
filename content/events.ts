import { festivals, weekly } from "./mandir";
import { katha } from "./katha";

export type Kind = "community" | "satsang" | "festival" | "katha";
export const kinds: Record<Kind, string> = {
  community: "Community events",
  satsang: "Satsangs",
  festival: "Festivals",
  katha: "Ram Katha",
};

/**
 * Free community events at the mandir. Add a new one here and it appears on the
 * Community events page, in the calendar and in the calendar downloads.
 * day: 0 is Sunday. start and end are 24-hour Nairobi times.
 */
export const community = [
  {
    slug: "reiki", name: "Free Reiki treatment", by: "the Lotus Healing Seva Group", day: 3, when: "Every Wednesday", start: "10:00", end: "11:30",
    time: "10:00 am to 11:30 am", poster: "/events/reiki.jpg", width: 1084, height: 1353,
    text: "The sessions are offered as seva, free of charge.", points: [] as string[], phone: null as string | null, phoneNote: "",
  },
  {
    slug: "yoga", name: "Free yoga class", by: "Swati Patil, certified Hath Yoga instructor", day: 4, when: "Every Thursday", start: "11:00", end: "12:00",
    time: "11:00 am to 12 noon", poster: "/events/yoga.jpg", width: 720, height: 1280,
    text: "A weekly Hath Yoga class in the mandir hall.",
    points: ["Reduces stress and anxiety", "Improves balance and coordination", "Builds strength and endurance", "Boosts mood and energy levels"],
    phone: "+254 733 811 941", phoneNote: "to register, or to enquire about the class or personalised sessions",
  },
];

/** One entry in the calendar: weekly (day) or on dates (from, to). */
export type Entry = {
  slug: string; kind: Kind; name: string; place: string; href: string; time: string | null;
  start?: string; end?: string; day?: number; from?: string; to?: string;
};

const here = "Shree Ram Mandir, Bhanderi Road, Parklands";
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export const entries: Entry[] = [
  { slug: "ram-katha", kind: "katha", name: katha.title, place: `${katha.venue}, ${katha.venueAddress}`, href: "/katha", time: "5:00 pm to 8:00 pm", start: "17:00", end: "20:00", from: "2027-01-14", to: "2027-01-20" },
  ...festivals.filter((f) => !f.unconfirmed).map((f): Entry => ({ slug: slugify(f.name), kind: "festival", name: f.name, place: here, href: "/community-events#festivals", time: null, from: f.from ?? f.on, to: f.to ?? f.on })),
  ...community.map((c): Entry => ({ slug: c.slug, kind: "community", name: c.name, place: here, href: `/community-events#${c.slug}`, time: c.time, start: c.start, end: c.end, day: c.day })),
  ...weekly.map((w): Entry => ({ slug: slugify(w.name), kind: "satsang", name: w.name, place: here, href: "/community-events#weekly", time: w.time, day: w.day })),
];

export const isoDay = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();
export const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

export function entriesOn(iso: string): Entry[] {
  const day = isoDay(iso);
  return entries.filter((e) => (e.day !== undefined ? e.day === day : iso >= e.from! && iso <= e.to!)).sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""));
}

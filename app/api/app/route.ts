import { community, entries } from "@/content/events";
import { tracker } from "@/content/donations";
import { donorTiers, renovation } from "@/content/donors";
import { katha, kathaIsOn, retirementHome } from "@/content/katha";
import { deities, festivals, history, weekly } from "@/content/mandir";
import { trustees } from "@/content/people";
import { albums, centre, plans, shrineList } from "@/content/photos";
import { project } from "@/content/retirement-home";
import { giving, mandir, SITE_URL } from "@/content/site";

/**
 * Everything the phone app needs, from the same files that build the website.
 * Change content once and both update. See docs/APP.md. Only add fields to
 * version 1: never rename or remove them, because installed apps rely on them.
 */
export const revalidate = 3600;
const link = (p: string) => (/^https?:/.test(p) ? p : `${SITE_URL}${p}`);
const photo = <T extends { src: string }>(s: T) => ({ ...s, src: link(s.src) });

export function GET() {
  return Response.json(
    {
      version: 1,
      updatedAt: new Date().toISOString(),
      timeZone: "Africa/Nairobi",
      mandir: { ...mandir, website: SITE_URL },
      giving: { ...giving, donateUrl: link("/donate") },
      katha: { ...katha, active: kathaIsOn(), flyer: link(katha.flyer), url: link("/katha") },
      calendar: entries.map((e) => ({ ...e, href: link(e.href), ics: link(`/calendar/${e.slug}.ics`) })),
      community: community.map((c) => ({ ...c, poster: link(c.poster) })),
      weekly,
      festivals,
      seniorHome: { ...project, brochure: link(project.brochure), picture: link(centre.src), plans: plans.map(photo), ...{ summary: retirementHome }, url: link("/retirement-home") },
      darshan: shrineList.map(photo),
      albums: albums.map((a) => ({ ...a, shots: a.shots.map(photo) })),
      deities,
      history,
      trustees,
      donors: donorTiers,
      donorLists: [renovation],
      donations: [{ id: "senior-home", ...tracker, currency: "KES", url: link("/donations") }],
    },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600" } },
  );
}

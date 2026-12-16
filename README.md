# Shree Ram Mandir, Nairobi

Website of Shree Ram Mandir, Bhanderi Road, Parklands, Nairobi. Next.js 16, TypeScript, plain CSS. It uses the same structure as the ABCD site.

## Run

```bash
pnpm install
pnpm dev             # http://localhost:3000
pnpm build           # production build
```

## Change the content

| To change | Edit |
| --- | --- |
| Address, phone, darshan hours, donation details | `content/site.ts` |
| Ram Katha | `content/katha.ts` |
| Community centre and senior home | `content/retirement-home.ts`, floor plans in `content/photos.ts` |
| Community events and the calendar | `content/events.ts` |
| Weekly satsangs, festivals, history, deities | `content/mandir.ts` |
| Trustees | `content/people.ts` |
| Donation tracker: total raised and its date | `content/donations.ts` |
| Donors | `content/donors.ts` |
| Photographs | `content/photos.ts`, files in `public/media/`, sizes in `content/photo-sizes.json`. Every screen size is made during the build by `scripts/photos.mjs` |
| App Store and Google Play links | `content/app.ts` |
| Colours and type | top of `app/globals.css` |

The Ram Katha leads the home page until the night of 20 January 2027, then steps back by itself.

## The phone app

Phones can install the site today. The native app reads `/api/app`, which is built from the same files. See `docs/APP.md`.

## Contact form

Set `RESEND_API_KEY` and `RESEND_FROM` (see `.env.example`). Without them the form asks people to email info@srmnairobi.com.

## To confirm with the committee

1. Darshan hours, and start times for the weekly satsangs.
2. The title to use before Vidya Parihar, and the dates of Shravan Maas.
3. The names on the Durga Maa, Mataji and Lakshmi Narayan photographs.
4. The first-visit guidance on `/visit`, which is general mandir etiquette.
5. Festival dates, which follow the New Delhi panchang.
6. Community centre: whether the 42 free beds are part of the 142, the current cost estimate, and the year of the 10 November meeting.
7. Consent before using the food seva photographs that show children. They are not on the site.

## Sources

Trustees, aarti times and the yearly programme: the mandir, 16 December 2026. Others: srmnairobi.com, the Ram Katha invitation, the mandir's printed posters (office number 0796 206 292), the mandir's New Year announcement, ayyappakenya.org, the Hindu Council of Kenya newsletter of July 2024, People Daily of 25 January 2024, and the High Commission of India in Nairobi (December 2025 visit).

Fonts: Tiro Devanagari Hindi and Mukta, SIL Open Font License.

## Deploy

Pushing to `main` deploys to production on Vercel (team suka2, project ram-mandir): https://www.srmnairobi.com. The domain, DNS and email are on Safaricom Business (cPanel); A @ 216.150.1.1 and CNAME www point to Vercel

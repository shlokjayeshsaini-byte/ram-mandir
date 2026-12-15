# Shree Ram Mandir, Nairobi

Website of Shree Ram Mandir, Bhanderi Road, Parklands, Nairobi. Next.js 16, TypeScript, plain CSS. It uses the same structure as the ABCD site.

## Run

```bash
pnpm install
pnpm dev             # http://localhost:3000
pnpm build           # production build
pnpm import:photos   # copy the photographs from the old site
```

## Change the content

| To change | Edit |
| --- | --- |
| Address, phone, darshan hours, donation details | `content/site.ts` |
| Ram Katha | `content/katha.ts` |
| Retirement home project | `content/retirement-home.ts` |
| Weekly programmes, festivals, history, deities | `content/mandir.ts` |
| Community events and the calendar | `content/events.ts` |
| Photographs | `content/photos.ts`, files in `public/media/` |
| Colours and type | top of `app/globals.css` |

The Ram Katha leads the home page until midnight on 20 January 2027. After that the mandir takes over the home page by itself.

## Photographs

The old site's photographs are listed in `content/photos.ts` but are not in this repository yet. Run `pnpm import:photos` while the old site is still online and commit `public/media/`. If the old site refuses, the script lists each address to save by hand. Gallery pictures appear as soon as the files exist.

## Contact form

Set `RESEND_API_KEY` and `RESEND_FROM` (see `.env.example`). Without them the form asks people to email info@srmnairobi.com.

## To confirm with the committee

1. Phone number. The old site shows +254 976 206 292, which is not a valid Kenyan prefix, so no number is shown.
2. Darshan and aarti hours, and start times for the weekly satsangs. The old site gives none.
3. Visitor guidance on `/visit`. It is general mandir etiquette, not the mandir's own published rules.
4. Festival dates. They follow the New Delhi panchang.
5. Retirement home: the announcement says 11 floors above ground but describes ten, and gives no year for the 10 November meeting.

## Sources

srmnairobi.com (home, about, gallery, donation) and the printed Ram Katha invitation. The old donation page has the account name and number the wrong way round; the invitation confirms the order used here.

Old addresses `/about-temple`, `/donation` and `/live` redirect to the new pages.
Fonts: Rozha One and Mukta, SIL Open Font License.

## Deploy

Pushing to `main` deploys to production on Vercel (team suka2, project ram-mandir): https://ram-mandir-swart.vercel.app

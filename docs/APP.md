# How the website and the phone app work together

**One source.** All content lives in `content/` in this repository. The website is built from it, and the app reads the same content from:

    GET https://www.srmnairobi.com/api/app

It returns JSON with `version: 1`: `mandir`, `giving` (`mpesa` for the Katha and daily activities, `mpesaProject` for the senior home), `katha`, `calendar`, `community`, `weekly`, `festivals`, `seniorHome`, `darshan`, `albums`, `deities`, `history`, `trustees`, `donors` (tiers, highest first), `donorLists` (donors of past projects), `donations` (the tracker; `raised: null` means no total has been announced). Picture and page addresses are complete links. No key is needed and any origin may read it. Read it when the app opens and keep the last copy for offline use.

Calendar entries are either weekly (`day`, 0 is Sunday) or dated (`from`, `to`). `start` and `end` are Nairobi times. `time: null` means the mandir has not confirmed it: show "Call the office".

**Who does what**

| | Website | Phone app |
| --- | --- | --- |
| Made for | Larger screens, search, sharing links, donors abroad | Devotees, every day |
| Content, calendar, darshan, photos | Source | Reads `/api/app` |
| Donations | Takes them, on `/donate` | Opens `giving.donateUrl` in the browser. Apple restricts collecting charity donations inside apps |
| Alerts, waitlists, mahaprasad status | Not here | Needs its own database (Supabase is the plan) |

**Today.** Phones can already install this website: it has an icon, opens full screen and keeps opened pages for weak signal. "Get the app" does that.

**When the native app is live.** Put the store links in `content/app.ts`. Every "Get the app" button switches to the App Store or Google Play, and Safari shows Apple's own banner.

**When events move to Supabase.** Keep `/api/app` as the address and change what it reads from, so the app does not need an update.

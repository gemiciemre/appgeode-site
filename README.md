# appgeode.com

The AppGeode studio site: a home page, one page per app, About, Support and the help and legal pages. Built with Astro into plain HTML; no cookies, no analytics, no third-party requests.

    npm install
    npm run dev       # local preview
    npm run build     # writes dist/
    npm run share     # redraws the 1200 × 630 share images (needs Google Chrome)

## Where things are

- `src/data/apps/` — everything the site says about each app. `index.ts` sets the order.
- `src/data/studio.ts` — studio address, year, and the list of help and legal pages.
- `src/legal/` — the text of the help and legal pages.
- `src/components/app/` — the sections of an app page. `src/components/inventally/` — the two sections only InvenTally has.
- `src/styles/` — `base` (everywhere), `home`, `app`, `page` (About, Support, legal), `inventally`.
- `public/img/` — pictures, QR codes and Apple's badge. `public/share/` — share images.

## Adding an app

1. Copy `src/data/apps/sprig.ts` to a new file and fill it in. `src/data/types.ts` explains the fields.
2. Put the pictures in `public/img/` as WebP. The hero needs a transparent background; add a 900 px wide copy of it named `<hero>-900.webp`.
3. Make the QR code: `swift tools/qr.swift https://apps.apple.com/app/id<ID> public/img/qr-<slug>.svg`
4. Add the app to `src/data/apps/index.ts`, and its help and legal pages to `src/data/studio.ts`.
5. `npm run share`, then `npm run build`.

The home page, About, Support, the footers, the 404 page and the site map pick the app up from there. The layouts were tried with two, four and six apps.

## Rules worth keeping

- One App Store badge per page, on the app page only. Never recolor or crop it.
- An app gets a page once it is on the App Store, and the page only promises what the version on the store does.
- These addresses are used by the apps and must not change: `/wrenstitch/`, `/wrenstitch/privacy/`, `/wrenstitch/support/`.

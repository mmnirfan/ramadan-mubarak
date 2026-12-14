# RamadanHub

Community Sehri registration and prayer-time information for Hoskote, Karnataka.

## Search and sharing metadata

The public site origin and shared description are maintained in `lib/site.ts`.
The homepage and privacy policy are the canonical public pages listed in
`app/sitemap.ts`; the robots route excludes private, offline, and API routes.
`llms.txt` describes the site's public content for AI tools. The PWA icons and
Open Graph image are generated from the SVG sources in `public/icons` with
`npm run icons`; keep the manifest dimensions in sync with generated assets.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run lint`, `npx tsc --noEmit`, and `npm run build` to validate changes.

## Prayer times

Prayer times are fetched server-side over HTTPS from the free AlAdhan API. The
site uses Hoskote coordinates (13.07°N, 77.80°E), the University of Islamic
Sciences, Karachi calculation method, Hanafi Asr, and the Asia/Kolkata timezone.

- `/api/prayer-times` returns the current day's six prayer times year-round.
- `/api/prayer-times/ramadan` returns the timetable for the currently configured first fasting date.
- Provider responses are cached for up to 24 hours. Sehri end is shown as five
  minutes before Fajr; Iftar uses Maghrib.

Prayer calculations can differ from local mosque timetables. Confirm prayer
times and Ramadan dates with the local mosque.

## Moon-sighting date

The schedule defaults to 9 February 2027 until an organiser changes it. After
the official first fasting date is announced, sign in at `/admin`, set
**Official first fasting date**, and save. The public timetable, date picker,
and server-side registration and cancellation limits will then use that date
and the following 29 days. The value is stored in Google Apps Script project
properties; the first deployment of the updated `google-apps-script.js` must
be deployed as a new version.

Changing the start date does not move existing registrations. They remain on
the Gregorian dates originally selected and should be reviewed separately.

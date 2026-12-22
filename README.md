# CleverCV website

The public site reads published Sanity posts. Studio runs at `/studio`. Use the allowed development origin [localhost:3333](http://localhost:3333/studio) for its editor.

## Run locally

Use Node 22.22 or newer and `npm ci`. Put `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in the ignored `.env.local`. Public pages use published data and need no read token. Keep `SANITY_REVALIDATE_SECRET` server-side. The Sanity webhook calls `POST /api/revalidate` with the secret in `x-revalidate-secret`.

```sh
npm run dev -- --port 3333
```

## Website analytics

Production needs the server environment variables `POSTHOG_PROJECT_TOKEN` and `POSTHOG_HOST` from the existing Clever Labs project. Use the project ingestion token and regional ingestion host from project settings. Never commit credentials. The client sends a small same-origin request to `/api/events`. The handler validates the fields, then delivers the event through [PostHog's Node SDK](https://posthog.com/docs/libraries/next-js) after it responds. A 202 confirms acceptance for processing. Verify delivery in PostHog after deployment.

Filter by `surface = website`, `analytics_schema = 2`, `analytics_environment = production` and `app_platform = web`. All events carry the page, placement, viewport class and referring site category. Optional source, medium and campaign tags accept up to 64 letters, numbers, hyphens or underscores. Keep campaign names non-personal.

| Event | Trigger |
| --- | --- |
| `landing_viewed` | Opening the homepage, including a return from another route |
| `download_clicked` | A Google Play download link outside an article |
| `demo_opened` | Opening the video dialog |
| `career_demo_interacted` | Manual phone steps, role changes and editor actions |
| `feature_demo_interacted` | Changing the import, template or application example |
| `plan_compared` | Selecting a different plan by pointer or keyboard |
| `faq_expanded` | Opening a closed question on the homepage or support page |
| `article_viewed` | Opening a published article, identified by slug |
| `article_download_clicked` | Clicking a download link on an article page, including the navigation |
| `support_contact_clicked` | Activating the support email link |

The visit ID stays in memory across client navigation and resets on a full reload. No cookies, profiles, replay, form values, search terms or full referring URLs are collected by this integration. Local origins, Vercel previews, Studio, unknown routes, Do Not Track and Global Privacy Control are excluded.

Count the two download events together for total click intent. The clickable Play links pass the website source, campaign and placement to Play without a visit ID. Static QR scans, review links, completed installs and sent emails are outside these counts.

## Release checks

```sh
npm run test:site
npm run lint
npm run build -- --webpack
npm run test:routes
npm run start -- --port 3232
```

The tests use mock delivery. Route checks inspect generated HTML, anchors, download placements, structured data, cards and published feeds. Check the homepage at 320, 390, 768, 1024, 1440 and 1920 pixels. Exercise keyboard navigation, reduced motion, the phone, sentence editor and plan switch. Audit mobile and desktop against the production build. Record Lighthouse performance, accessibility and best practices against 95 and SEO against 100. Check LCP at 2.5 s, CLS at 0.1 and INP at 200 ms with real interaction data. Keep local simulations separate from field measurements.

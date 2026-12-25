# Aisrtix

## Run locally

```sh
npm i
npm run dev
```

The static English pages in `../site` are the content source. Run `npm run import` after updating them; `prebuild` runs the importer automatically. It generates page components and metadata in `content/`, copies the stylesheet to `app/globals.css`, and copies static assets to `public/`.

## Deploy

Connect this directory to Vercel or run `vercel --prod` from it. Production builds import the latest static source before Next.js builds the site.

## Analytics

PostHog (EU) runs on aisrtix.com only, after the visitor answers the cookie banner. The code is in `lib/analytics.ts` and `lib/useFormTracking.ts`. To test elsewhere, set `NEXT_PUBLIC_POSTHOG_FORCE=1`. To leave our own visits out, open `https://aisrtix.com/?team=1` once in each browser. Update the privacy page whenever this changes.

# Aisrtix

## Run locally

```sh
npm i
npm run dev
```

The static bilingual pages in `../site` are the content source. Run `npm run import` after updating them; `prebuild` runs the importer automatically. It generates page components and metadata in `content/`, copies the stylesheet to `app/globals.css`, and copies static assets to `public/`.

## Deploy

Connect this directory to Vercel or run `vercel --prod` from it. Production builds import the latest static source before Next.js builds the site.

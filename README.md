# portal website

The website of Cedar Creative Lab, built with Next.js (App Router) and TypeScript.

## Run it

Needs Node.js 20.9 or later (24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` to the public address when building (see `.env.example`).

## Where things are

- `src/content/site.ts`: services, figures and contact details
- `src/content/cases.ts`: case studies; each entry gets a page at `/work/<slug>`
- `src/components/`, `src/app/`: components, pages and styles
- `images/`: photos, resized and compressed by Next.js
- `index.html`: the previous static page, kept for comparison

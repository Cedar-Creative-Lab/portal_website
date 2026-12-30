# portal website

The website of Cedar Creative Lab, built with Next.js (App Router) and TypeScript.

## Run it

Needs Node.js 20.9 or later (24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ locally
npm run lint && npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` to the public address when building, and `NEXT_PUBLIC_SITE_ENV=dev`
for the test site (see `.env.example`).

The site is exported as static files, so it has no server features (API routes, logins).
GitHub Actions runs lint, type checks and a build on every push and pull request.

## Where things are

- `src/content/site.ts`: services, figures and contact details
- `src/content/cases.ts`: case studies; each entry gets a page at `/work/<slug>`
- `src/components/`, `src/app/`: components, pages and styles
- `images/`: photos; the build writes smaller WebP versions of each
- `index.html`: the previous static page, kept for comparison

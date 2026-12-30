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
## Releases

Work on a feature branch and open a pull request to `main`.

1. **Pull request**: GitHub Actions runs lint, type checks and a build. Once they pass, the
   result is deployed to the dev site (Cloudflare Pages). There is one dev site, so it shows
   the most recent pull request that passed.
2. **Merge**: the push to `main` runs the same checks, then publishes the live site to
   GitHub Pages.

Setup, in the repository settings:

- Pages → Source: "GitHub Actions". After changing the custom domain there, re-run the
  latest workflow on `main` so links use the new address.
- Secrets and variables → Actions: variables `CLOUDFLARE_ACCOUNT_ID` and
  `CLOUDFLARE_PROJECT`, and secret `CLOUDFLARE_API_TOKEN` (permission: Cloudflare Pages, Edit).
  The dev deploy is skipped until the account ID is set. The Cloudflare project's production
  branch must be `main`.

## Where things are

- `src/content/site.ts`: services, figures and contact details
- `src/content/cases.ts`: case studies; each entry gets a page at `/work/<slug>`
- `src/components/`, `src/app/`: components, pages and styles
- `images/`: photos; the build writes smaller WebP versions of each
- `index.html`: the previous static page, kept for comparison

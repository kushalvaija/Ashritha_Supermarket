# Ashritha Supermarket

A responsive, static corporate brand website for **Ashritha Supermarket**, part of Ashritha Group. Its purpose is to introduce the brand, showcase six grocery departments, describe the in-store experience and help visitors discover store information.

## Scope

This is an informational website only. It intentionally excludes e-commerce, product/SKU catalogues, prices, offers, stock availability, shopping lists, customer accounts, checkout, payments, order fulfilment, backend APIs, databases, contact-form submissions and analytics features.

## Pages

- **Home** — brand introduction, photo-led hero, six department previews, experience highlights and featured sample-store preview
- **Departments** — editorial overview of fresh produce, rice and pulses, dairy, cooking essentials, snacks and home care
- **Experience** — in-store discovery and familiar everyday-kitchen inspiration
- **Stores** — searchable and area-filterable illustrative sample directory with an empty state
- **About** — brand purpose and Ashritha Group identity
- **Contact** — customer-assistance guidance and verified-details notice
- **Privacy** — draft static-site privacy notice pending business/legal approval
- **404** — custom not-found page

## Tech stack

- Next.js App Router (16)
- React 19
- Strict TypeScript
- Tailwind CSS and CSS design tokens
- Vitest unit/content tests
- Playwright browser acceptance tests
- Static export to `out/`

## Requirements

- Node.js 20.9+ (Node 20 LTS recommended)
- npm 10 recommended

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Test and build

```bash
npm test
npm run test:e2e
npm run build
```

Playwright installs Chromium in CI. For local browser testing:

```bash
npx playwright install chromium
npm run test:e2e
```

The production static site is generated in `out/`. Preview it locally with:

```bash
npx serve out
```

## Responsive and accessibility checks

The Playwright suite covers:
- Primary and footer navigation
- Store name search, area filtering and empty results
- Keyboard operation of the mobile navigation
- Direct route entry and refresh
- Custom 404 response
- Metadata presence
- Horizontal overflow at 360px, 390px, 768px and 1440px
- Desktop and mobile homepage screenshots

The GitHub Actions workflow runs the unit tests, static production build and browser tests. Screenshot and test artifacts are retained for 14 days.

## Content, sample data and visual assets

Brand, navigation, department, editorial and sample-store content is centralized in `lib/site-data.ts`. The header and footer use an original Ashritha Supermarket project wordmark at `public/ashritha-wordmark.svg`. This is a temporary project identity created for the internship deliverable, not a supplied or officially approved corporate logo.

The Snacks department uses an original local SVG illustration at `public/snacks-illustration.svg`, so that category no longer depends on a missing external snack photo. Other department and editorial photographs are illustrative remote Unsplash image assets; replace them with business-approved photography and usage rights before public commercial launch.

The two store entries — **Demo Market A** and **Demo Market B** — are fictional layout examples and must never be used for navigation. No real contact details, addresses, opening hours, awards, certifications, sourcing partnerships, statistics or customer testimonials have been invented.

## Business inputs still required before official publication

These are client-owned facts and cannot responsibly be fabricated:

- Official Ashritha Supermarket logo, brand assets and brand guidelines (the project wordmark is temporary)
- Approved corporate story, mission and final brand copy
- Official store names, addresses, map links, opening hours and facilities
- Verified customer-support phone number, email and business address
- Store, produce and editorial photography with usage rights
- Approved privacy notice and confirmation of hosting/data-handling disclosures

Until those are supplied, sample entries remain labelled, contact details remain unlisted and the privacy notice remains marked as a draft.

## Deployment

The project is configured for Next.js static export and Vercel deployment from the connected GitHub repository. Production domain currently configured in metadata and sitemap:

https://ashrithasupermarket-orcin.vercel.app/

Push commits to `main` to trigger the connected production deployment. Verify the Vercel deployment status and test the deployed routes after each release.

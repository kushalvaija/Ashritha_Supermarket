# Ashritha Supermarket

A responsive, informational brand website for **Ashritha Supermarket**, part of Ashritha Group. The site introduces the brand, showcases six grocery departments, describes the intended in-store experience and provides a searchable sample store directory.

## Scope

This is a static, frontend-only corporate website. It does not provide e-commerce, product prices, live stock information, customer accounts, checkout, online payments, shopping lists, contact-form submissions, backend APIs or databases.

## Pages

- Home — brand introduction, department preview and visit prompts
- Departments — fresh produce, rice and pulses, dairy, cooking essentials, snacks and home care
- Experience — in-store discovery and everyday kitchen inspiration
- Stores — searchable and filterable illustrative sample directory
- About — brand purpose and Ashritha Group identity
- Contact — store assistance guidance and verified-details placeholder
- Privacy — draft static-site privacy notice pending business review
- Custom 404 page

## Run locally

Requires Node.js 18.17+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

## Build and tests

```bash
npm test
npm run build
npm run test:e2e
```

Playwright browser tests require the browser binary to be installed:

```bash
npx playwright install chromium
```

The Next.js static export generates the `out/` directory.

## Before public business launch

The visual and editorial content is populated, but these business-owned details still require confirmation:

- Approved logo, brand assets and usage guidelines
- Final approved corporate story, mission and brand copy
- Official store names, addresses, map links, opening hours and facilities
- Verified customer-support phone number, email and business address
- Approved store, produce and editorial photography with usage rights
- Business-approved privacy notice and hosting/privacy review

The two store directory entries are fictional examples labelled as samples. Do not use them for navigation. No real contact details, awards, certifications, sourcing claims, statistics or customer testimonials have been invented.

## Deployment

The project is configured for Next.js static export and can be deployed to Vercel from the connected GitHub repository. Push changes to the production branch to trigger a new deployment when the repository integration is active.

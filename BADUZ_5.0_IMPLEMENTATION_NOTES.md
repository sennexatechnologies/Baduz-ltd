# BADUZ 5.0 — Implementation Notes

## What changed in this build

This is an incremental evolution of the supplied V4.2.5 application. The existing React/Vite/TypeScript frontend, React Router routes, product catalogue, quote workflow, PHP enquiry endpoint and cPanel deployment model have been retained.

### Experience upgrades
- Added a corporate editorial introduction immediately after the division navigation band.
- Added a data-driven catalogue index linking directly to all 18 existing product categories.
- Added catalogue overview metrics derived from the actual catalogue (18 categories, 209 sub-types) and four existing divisions.
- Refined division cards with larger imagery, stronger editorial spacing and clearer hierarchy.
- Refined product-card hover behaviour and gallery presentation.
- Added Open Graph and social-sharing metadata to the document head.
- Updated package version metadata to 5.0.0.

### Preserved systems
- React 19 / TypeScript / Vite.
- Existing route definitions and page components.
- Existing catalogue JSON and all product records.
- Existing product search and filtering.
- Existing quote-list persistence and enquiry flow.
- Existing PHP/Resend enquiry integration.
- Existing media manifest and reduced-motion handling.
- Existing brand assets and cPanel deployment approach.

## Validation completed

- `node --experimental-strip-types scripts/check-site.mjs` — passed.
- Catalogue validation — 18 categories, 209 sub-types, 496 approved content/media records, zero unapproved records.
- `php -l public/api/enquiries.php` — passed.
- Referenced homepage slideshow and gallery media paths — checked and present.

## Not yet verified

- `npm ci` did not complete in the build environment because package registry access timed out.
- Consequently, TypeScript compilation and `vite build` have not been run here, and no production `dist/` folder is included.
- Browser-based visual QA and live PHP/Resend delivery require a staging environment with dependencies and the client's private configuration.

## Build locally

Use Node.js 20.19+ or 22.12+ and npm, then run:

```bash
npm ci
npm run build
```

The production output will be generated in `dist/`. Follow `CPANEL-DEPLOYMENT.md` for the cPanel deployment process. Keep the private PHP configuration outside `public_html`.

## Client approvals still required

- Final public contact details and email recipient configuration.
- Approval and rights for the five client references/logos. The current source uses externally hosted logo assets; replace them with approved self-hosted files before a final production release.
- Evidence and approved wording for the Rotork authorised-reseller statement.
- Actual BADUZ project and product photographs to replace illustrative imagery where available.
- Confirmation of corporate facts currently included in the source, including the stated founding year.

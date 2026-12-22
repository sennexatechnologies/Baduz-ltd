# BADUZ V4.2.5 — Website refinement notes

## Included changes

- Replaced the website's previous reconstructed SVG wordmark reference with the supplied official BADUZ artwork, stored as `public/brand/baduz-logo-master.webp` (transparent PNG master also included).
- Updated the site favicon and Apple touch icon to use a crop of the original blue BZ monogram from the supplied logo.
- Replaced the static homepage hero poster with an automatic crossfade slideshow using existing bundled BADUZ project media.
- Hero transitions run at approximately six seconds per image, pause when the hero is off-screen or the browser tab is hidden, and respect `prefers-reduced-motion`.
- Reworked the homepage gallery cards to cycle through existing relevant media while visible; reduced-motion preferences disable automatic cycling.
- Removed the hero overview play control to keep the hero presentation automatic and uncluttered.
- Kept client organisation names as text rather than fabricating or approximating official corporate logo artwork. Official logo assets should be added only after the appropriate brand assets and permissions are confirmed.

## Validation

- `node --experimental-strip-types scripts/check-site.mjs` passed: 18 categories, 209 sub-types, 0 unapproved records, and brand/contrast/catalogue/poster checks passed.
- A full `npm run build` could not be completed in this environment because project dependencies were not installed; attempts to restore them with `npm ci` timed out. Run the commands below in a terminal with package-registry access.

## Build and preview

```bash
npm ci
npm run build
npm run preview
```

The existing React + Vite architecture and cPanel deployment configuration have been retained.


## Selected client logo integration

The homepage selected-client text row has been replaced with a five-logo responsive brand wall:
- TotalEnergies — Wikimedia Commons wordmark rendition (based on the current 2021 identity).
- VTTI — SVG hosted on VTTI's official website.
- RUBiS Energy Kenya — logo image hosted on RUBiS Energy Kenya's official website.
- Kenya Pipeline Company — Commons file attributed to Kenya Pipeline Company (CC BY-SA 4.0).
- KenGen — official KenGen social profile image.

The marks preserve their source colours and proportions and link to each organisation's website. The page notes that trademarks remain the property of their respective owners.

Important deployment note: this environment could not retrieve remote binary assets into the project package. The logo images are therefore referenced from their source hosts and require internet access at page-render time. For a more resilient production deployment, download/obtain approved copies from the brand owners and self-host them in `public/brand/clients/`, then replace the remote `src` URLs. VTTI, RUBiS, and KenGen sources are current brand references; the KPC Commons image is an older file and should be checked against KPC's current brand files before final production sign-off.

# Baduz V4.2 — Media Integration Guide

Use this guide alongside `src/content/media.ts`. The project is configured so every catalogue category and subtype has a stable media ID. Do not rename IDs unless the catalogue itself changes.

## 1. Where media is managed

- `src/content/catalogue.json`: product category names, route slugs, category film IDs and subtype IDs. Edit only when the catalogue itself changes.
- `src/content/media.ts`: all image paths, poster images, video URLs, media origins and approval statuses. This is the normal place to connect new media.
- `src/content/site.ts`: four main service definitions and the engineering, lifecycle, delivery and fabrication chapter media IDs.
- `src/ui.tsx`: shared `MediaPlayer` that renders either an image or video. Normally no edits are needed here.
- `src/pages.tsx`: page placement and layout. Normally no edits are needed when replacing media.

## 2. Product category image slots

Each category introduction uses its `film` ID. In this catalogue the film ID matches the category ID. Category posters are connected in `categoryPosters` in `src/content/media.ts`. Existing bundled category images are used as initial illustrative posters; replace them with approved Baduz product photography when available.

| Category | Media ID | Current category poster |
|---|---|---|
| Actuators | `actuators` | `/media/products/actuators/actuators-family.webp` |
| Seals and Gaskets | `seals-and-gaskets` | `/media/seals-and-gaskets.webp` |
| Valves and Flow Control | `valves-and-flow-control` | `/media/valves-and-flow-control.webp` |
| Lifting Equipment | `lifting-equipment` | `/media/lifting-equipment.webp` |
| Shafts | `shafts` | `/media/shafts.webp` |
| Fittings | `fittings` | `/media/fittings.webp` |
| Industrial Ceramics | `industrial-ceramics` | `/media/industrial-ceramics.webp` |
| Safety Gear | `safety-gear` | `/media/safety-gear.webp` |
| Water Meters | `water-meters` | `/media/water-meters.webp` |
| Boiler Spares | `boiler-spares` | `/media/boiler-spares.webp` |
| Steam Fittings | `steam-fittings` | `/media/steam-fittings.webp` |
| Wire Ropes | `wire-ropes` | `/media/wire-ropes.webp` |
| Pressure Gauges | `pressure-gauges` | `/media/pressure-gauges.webp` |
| Surveying Equipment | `surveying-equipment` | `/media/surveying-equipment.webp` |
| Wheels and Castors | `wheels-and-castors` | `/media/wheels-and-castors.webp` |
| Motors and Gearboxes | `motors-and-gearboxes` | `/media/motors-and-gearboxes.webp` |
| Industrial Tools | `industrial-tools` | `/media/industrial-tools.webp` |
| Mobile Breathing-Air Systems | `mobile-breathing-air-systems` | `/media/mobile-breathing-air-systems.webp` |

## 3. All subtype image slots

Every subtype below is already registered in `mediaManifest` and currently falls back to `/media/components-preview.svg`. Replace a subtype poster by adding an override to `src/content/media.ts`, using the exact media ID shown.

### Actuators (`actuators`)

| Subtype | Media ID |
|---|---|
| Hydraulic | `actuators:hydraulic` |
| Pneumatic | `actuators:pneumatic` |
| Electrical | `actuators:electrical` |
| Thermal or Magnetic | `actuators:thermal-or-magnetic` |
| Mechanical | `actuators:mechanical` |

### Seals and Gaskets (`seals-and-gaskets`)

| Subtype | Media ID |
|---|---|
| TC Oil Seals | `seals-and-gaskets:tc-oil-seals` |
| O-Rings and O-Ring Cord | `seals-and-gaskets:o-rings-and-o-ring-cord` |
| Wiper Seals | `seals-and-gaskets:wiper-seals` |
| Pneumatic Seals | `seals-and-gaskets:pneumatic-seals` |
| Hydraulic Seals | `seals-and-gaskets:hydraulic-seals` |
| Mechanical Seals | `seals-and-gaskets:mechanical-seals` |
| Gland Packing | `seals-and-gaskets:gland-packing` |
| Gasket Sheets | `seals-and-gaskets:gasket-sheets` |
| Custom-Made Seals | `seals-and-gaskets:custom-made-seals` |
| Seal Kits | `seals-and-gaskets:seal-kits` |

### Valves and Flow Control (`valves-and-flow-control`)

| Subtype | Media ID |
|---|---|
| Ball Valves | `valves-and-flow-control:ball-valves` |
| Butterfly Valves | `valves-and-flow-control:butterfly-valves` |
| Needle Valves | `valves-and-flow-control:needle-valves` |
| Gate Valves | `valves-and-flow-control:gate-valves` |
| Stainless Steel Valves | `valves-and-flow-control:stainless-steel-valves` |
| Solenoid Valves | `valves-and-flow-control:solenoid-valves` |
| Pressure Control Systems | `valves-and-flow-control:pressure-control-systems` |
| Proportional Controls | `valves-and-flow-control:proportional-controls` |
| Valve Bases and Manifolds | `valves-and-flow-control:valve-bases-and-manifolds` |
| Flow Meters and Gauges | `valves-and-flow-control:flow-meters-and-gauges` |
| Manual and Mechanical Valves | `valves-and-flow-control:manual-and-mechanical-valves` |

### Lifting Equipment (`lifting-equipment`)

| Subtype | Media ID |
|---|---|
| Chains and Hooks | `lifting-equipment:chains-and-hooks` |
| Chain Slings | `lifting-equipment:chain-slings` |
| Steel Wire Ropes | `lifting-equipment:steel-wire-ropes` |
| Flat Webbing Slings | `lifting-equipment:flat-webbing-slings` |
| Eye Bolts and Load Rings | `lifting-equipment:eye-bolts-and-load-rings` |
| Turnbuckles and Shackles | `lifting-equipment:turnbuckles-and-shackles` |
| Chain Blocks and Hoists | `lifting-equipment:chain-blocks-and-hoists` |
| Winches and Jacks | `lifting-equipment:winches-and-jacks` |
| Girder Trolleys and Clamps | `lifting-equipment:girder-trolleys-and-clamps` |
| Load Restraints and Tie Downs | `lifting-equipment:load-restraints-and-tie-downs` |

### Shafts (`shafts`)

| Subtype | Media ID |
|---|---|
| Boron Steel Shafts | `shafts:boron-steel-shafts` |
| Forged Motor Shafts | `shafts:forged-motor-shafts` |
| Output Motor Shafts | `shafts:output-motor-shafts` |
| Shaft Collars | `shafts:shaft-collars` |
| Bevel Gear Shafts | `shafts:bevel-gear-shafts` |
| Knurled Motor Shafts | `shafts:knurled-motor-shafts` |
| Involute Spline Shafts | `shafts:involute-spline-shafts` |
| Plunger Shafts | `shafts:plunger-shafts` |
| Aspirator Shafts | `shafts:aspirator-shafts` |
| Tapered Shafts | `shafts:tapered-shafts` |
| Piston Rod Shafts | `shafts:piston-rod-shafts` |
| Generator Shaft Assemblies | `shafts:generator-shaft-assemblies` |
| Stainless Steel Shafts | `shafts:stainless-steel-shafts` |
| Steering Control Shafts | `shafts:steering-control-shafts` |
| Input Shafts | `shafts:input-shafts` |
| Clutch Shafts | `shafts:clutch-shafts` |
| Hollow Output Shafts | `shafts:hollow-output-shafts` |
| Main Drive Shafts | `shafts:main-drive-shafts` |

### Fittings (`fittings`)

| Subtype | Media ID |
|---|---|
| Flanges | `fittings:flanges` |
| Female Fittings | `fittings:female-fittings` |
| Male Fittings | `fittings:male-fittings` |
| Elbows | `fittings:elbows` |
| Tees and Crosses | `fittings:tees-and-crosses` |
| Unions | `fittings:unions` |
| Bulkheads | `fittings:bulkheads` |
| Caps and Plugs | `fittings:caps-and-plugs` |
| Valves | `fittings:valves` |
| Banjo Couplings | `fittings:banjo-couplings` |
| Adaptors | `fittings:adaptors` |
| Swage Nipples | `fittings:swage-nipples` |

### Industrial Ceramics (`industrial-ceramics`)

| Subtype | Media ID |
|---|---|
| Thermal Insulators | `industrial-ceramics:thermal-insulators` |
| Chemical Process Products | `industrial-ceramics:chemical-process-products` |
| Grinding, Deburring and Polishing Media | `industrial-ceramics:grinding-deburring-and-polishing-media` |
| Electrical Insulators | `industrial-ceramics:electrical-insulators` |
| Kiln Furniture and Arc Chutes | `industrial-ceramics:kiln-furniture-and-arc-chutes` |
| Foundry Process Products | `industrial-ceramics:foundry-process-products` |
| Structural and Precast Products | `industrial-ceramics:structural-and-precast-products` |
| Wear-Limiting Liners | `industrial-ceramics:wear-limiting-liners` |
| Specialty Insulators | `industrial-ceramics:specialty-insulators` |

### Safety Gear (`safety-gear`)

| Subtype | Media ID |
|---|---|
| General Safety Equipment | `safety-gear:general-safety-equipment` |
| Safety Boots | `safety-gear:safety-boots` |
| Protective Workwear | `safety-gear:protective-workwear` |
| Head Protection | `safety-gear:head-protection` |
| Hearing Protection | `safety-gear:hearing-protection` |
| Safety Glasses | `safety-gear:safety-glasses` |
| Safety Goggles | `safety-gear:safety-goggles` |
| Face Shields | `safety-gear:face-shields` |
| Safety Gloves | `safety-gear:safety-gloves` |
| Sun Protection | `safety-gear:sun-protection` |
| Respirators | `safety-gear:respirators` |
| High-Visibility Clothing | `safety-gear:high-visibility-clothing` |
| Safety Vests | `safety-gear:safety-vests` |
| Safety Signs | `safety-gear:safety-signs` |

### Water Meters (`water-meters`)

| Subtype | Media ID |
|---|---|
| Single Jet | `water-meters:single-jet` |
| Multi Jet | `water-meters:multi-jet` |
| Woltmann-Type Water Meters | `water-meters:woltmann-type-water-meters` |
| Tangential/Irrigation-Type Meters | `water-meters:tangential-irrigation-type-meters` |
| Electromagnetic Flow Meters | `water-meters:electromagnetic-flow-meters` |

### Boiler Spares (`boiler-spares`)

| Subtype | Media ID |
|---|---|
| O-Rings | `boiler-spares:o-rings` |
| Acoustic Shrouds | `boiler-spares:acoustic-shrouds` |
| Air Inlet | `boiler-spares:air-inlet` |
| Brush | `boiler-spares:brush` |
| Cable and Cable Fittings | `boiler-spares:cable-and-cable-fittings` |
| Casing Fan Assembly | `boiler-spares:casing-fan-assembly` |
| Contactor/Fuses | `boiler-spares:contactor-fuses` |
| Control Boxes | `boiler-spares:control-boxes` |
| Control Packs | `boiler-spares:control-packs` |
| Diffusers | `boiler-spares:diffusers` |
| Ductings | `boiler-spares:ductings` |
| Governors/Regulators | `boiler-spares:governors-regulators` |
| Gas Boosters | `boiler-spares:gas-boosters` |
| Gas Trains | `boiler-spares:gas-trains` |

### Steam Fittings (`steam-fittings`)

| Subtype | Media ID |
|---|---|
| Bimetallic Superheat Steam Traps | `steam-fittings:bimetallic-superheat-steam-traps` |
| Clean Steam Thermostatic Traps | `steam-fittings:clean-steam-thermostatic-traps` |
| Disc Steam Traps | `steam-fittings:disc-steam-traps` |
| Dual Orifice Steam Traps | `steam-fittings:dual-orifice-steam-traps` |
| Float and Thermostatic Steam Traps | `steam-fittings:float-and-thermostatic-steam-traps` |
| Inverted Bucket Steam Traps | `steam-fittings:inverted-bucket-steam-traps` |
| Radiator Traps | `steam-fittings:radiator-traps` |
| Thermostatic Steam Traps | `steam-fittings:thermostatic-steam-traps` |
| Thermostatic Wafer Steam Traps | `steam-fittings:thermostatic-wafer-steam-traps` |
| Trap Valve Stations | `steam-fittings:trap-valve-stations` |
| Steam Distribution Manifolds | `steam-fittings:steam-distribution-manifolds` |
| Condensate Collection Assemblies | `steam-fittings:condensate-collection-assemblies` |
| Thermostatic Drain Valves | `steam-fittings:thermostatic-drain-valves` |
| Thermostatic Isolation Valves | `steam-fittings:thermostatic-isolation-valves` |
| Automatic Differential Condensate Controllers | `steam-fittings:automatic-differential-condensate-controllers` |

### Wire Ropes (`wire-ropes`)

| Subtype | Media ID |
|---|---|
| Wire Rope Fittings | `wire-ropes:wire-rope-fittings` |
| Steering Wire | `wire-ropes:steering-wire` |
| Wire Rope Slings | `wire-ropes:wire-rope-slings` |
| Metric Crane Ropes | `wire-ropes:metric-crane-ropes` |
| Fibre Rope | `wire-ropes:fibre-rope` |
| G.I. Wire Rope | `wire-ropes:g-i-wire-rope` |
| High-Tensile Steel Wire | `wire-ropes:high-tensile-steel-wire` |
| Stainless Steel Wire Strands | `wire-ropes:stainless-steel-wire-strands` |
| Stainless Steel Ropes | `wire-ropes:stainless-steel-ropes` |
| Oil Drilling Ropes | `wire-ropes:oil-drilling-ropes` |
| Specialised Wire Rope | `wire-ropes:specialised-wire-rope` |
| Surface and Underground Mining Ropes | `wire-ropes:surface-and-underground-mining-ropes` |
| Galvanised Steel Wire and Rope | `wire-ropes:galvanised-steel-wire-and-rope` |
| General Engineering Ropes | `wire-ropes:general-engineering-ropes` |
| Rotation-Resistant Ropes | `wire-ropes:rotation-resistant-ropes` |

### Pressure Gauges (`pressure-gauges`)

| Subtype | Media ID |
|---|---|
| Stainless Steel Gauges | `pressure-gauges:stainless-steel-gauges` |
| Switch Gauges | `pressure-gauges:switch-gauges` |
| Refrigeration Gauges | `pressure-gauges:refrigeration-gauges` |
| Sanitary Gauges | `pressure-gauges:sanitary-gauges` |
| General Service Gauges | `pressure-gauges:general-service-gauges` |
| Process and Differential Gauges | `pressure-gauges:process-and-differential-gauges` |
| Digital Pressure Gauges | `pressure-gauges:digital-pressure-gauges` |
| Commercial Grade Gauges | `pressure-gauges:commercial-grade-gauges` |
| Low Pressure Gauges | `pressure-gauges:low-pressure-gauges` |
| Liquid-Filled Gauges | `pressure-gauges:liquid-filled-gauges` |
| Precision Test Gauges | `pressure-gauges:precision-test-gauges` |
| Gauge Calibrators | `pressure-gauges:gauge-calibrators` |

### Surveying Equipment (`surveying-equipment`)

| Subtype | Media ID |
|---|---|
| Theodolites | `surveying-equipment:theodolites` |
| Electronic Theodolites | `surveying-equipment:electronic-theodolites` |
| Total Stations | `surveying-equipment:total-stations` |
| Transit Equipment | `surveying-equipment:transit-equipment` |
| Dumpy Levels | `surveying-equipment:dumpy-levels` |
| Alidades | `surveying-equipment:alidades` |
| Plane Tables | `surveying-equipment:plane-tables` |
| Measuring Tapes | `surveying-equipment:measuring-tapes` |
| Surveyor's Chains | `surveying-equipment:surveyors-chains` |
| Ranging Rods | `surveying-equipment:ranging-rods` |
| Tachymeters | `surveying-equipment:tachymeters` |
| Gyro-Theodolites | `surveying-equipment:gyro-theodolites` |
| Robotic Theodolites | `surveying-equipment:robotic-theodolites` |
| Construction Theodolites | `surveying-equipment:construction-theodolites` |

### Wheels and Castors (`wheels-and-castors`)

| Subtype | Media ID |
|---|---|
| Heavy-Duty Castors | `wheels-and-castors:heavy-duty-castors` |
| Stainless Steel Castors | `wheels-and-castors:stainless-steel-castors` |
| Pneumatic Castors | `wheels-and-castors:pneumatic-castors` |
| Spring-Loaded Castors | `wheels-and-castors:spring-loaded-castors` |
| High-Temperature Wheels | `wheels-and-castors:high-temperature-wheels` |
| Gate Track Wheels | `wheels-and-castors:gate-track-wheels` |
| Cast-Iron Wheels | `wheels-and-castors:cast-iron-wheels` |
| Nylon Wheels | `wheels-and-castors:nylon-wheels` |
| Rubber Wheels | `wheels-and-castors:rubber-wheels` |

### Motors and Gearboxes (`motors-and-gearboxes`)

| Subtype | Media ID |
|---|---|
| AC and DC Motors | `motors-and-gearboxes:ac-and-dc-motors` |
| Single and Three-Phase Motors | `motors-and-gearboxes:single-and-three-phase-motors` |
| Servomotors | `motors-and-gearboxes:servomotors` |
| Stainless Steel Motors | `motors-and-gearboxes:stainless-steel-motors` |
| Induction Motors | `motors-and-gearboxes:induction-motors` |
| Frequency Inverters | `motors-and-gearboxes:frequency-inverters` |
| Speed Variators | `motors-and-gearboxes:speed-variators` |
| Worm Gear Motors | `motors-and-gearboxes:worm-gear-motors` |
| Helical Gear Motors | `motors-and-gearboxes:helical-gear-motors` |
| Planetary Drives | `motors-and-gearboxes:planetary-drives` |

### Industrial Tools (`industrial-tools`)

| Subtype | Media ID |
|---|---|
| Cordless Drills and Drivers | `industrial-tools:cordless-drills-and-drivers` |
| Drills | `industrial-tools:drills` |
| Angle Grinders | `industrial-tools:angle-grinders` |
| Pliers and Snips | `industrial-tools:pliers-and-snips` |
| Jigsaws | `industrial-tools:jigsaws` |
| Spirit Levels | `industrial-tools:spirit-levels` |
| Screwdrivers | `industrial-tools:screwdrivers` |
| Nail Guns | `industrial-tools:nail-guns` |
| Routers and Trimmers | `industrial-tools:routers-and-trimmers` |
| Sanders | `industrial-tools:sanders` |
| Saws | `industrial-tools:saws` |
| Planers | `industrial-tools:planers` |
| Chisels | `industrial-tools:chisels` |
| Portable Metal-Cutting Machines | `industrial-tools:portable-metal-cutting-machines` |
| Magnetic Drilling Machines | `industrial-tools:magnetic-drilling-machines` |
| Metal-Finishing Machines | `industrial-tools:metal-finishing-machines` |
| Breakers | `industrial-tools:breakers` |
| Spanners and Wrenches | `industrial-tools:spanners-and-wrenches` |
| Impact Wrenches | `industrial-tools:impact-wrenches` |
| Multitools | `industrial-tools:multitools` |

### Mobile Breathing-Air Systems (`mobile-breathing-air-systems`)

| Subtype | Media ID |
|---|---|
| Mobile Air Trailer Responder | `mobile-breathing-air-systems:mobile-air-trailer-responder` |
| Mobile Air Trailer STAR70 DELUX | `mobile-breathing-air-systems:mobile-air-trailer-star70-delux` |
| Air Cart with Regulator | `mobile-breathing-air-systems:air-cart-with-regulator` |
| Mobile Air Trailer TCOMITE | `mobile-breathing-air-systems:mobile-air-trailer-tcomite` |
| Mobile Slide-in 6000 PSI Cascade System | `mobile-breathing-air-systems:mobile-slide-in-6000-psi-cascade-system` |
| 5000 PSI Diesel-Driven Breathing-Air Compressors | `mobile-breathing-air-systems:5000-psi-diesel-driven-breathing-air-compressors` |

## 4. Main service introduction media

These four IDs are used by the service/division landing sections in `src/content/site.ts` and rendered by `MediaPlayer` in `src/pages.tsx`. The poster image is currently configured; no video URLs are assumed.

| Service | Media ID | Current poster | Video slot |
|---|---|---|---|
| Industrial Supplies | `industrial-supplies` | `/media/services/industrial-supplies/industrial-supplies.webp` | Ready for direct HTTPS video URL |
| Engineering | `engineering` | `/media/services/engineering/engineering.webp` | Ready for direct HTTPS video URL |
| Construction | `construction` | `/media/services/construction/construction.webp` | Ready for direct HTTPS video URL |
| Fabrication | `fabrication` | `/media/services/fabrication/fabrication.webp` | Ready for direct HTTPS video URL |

## 5. Additional service/chapter media IDs

These are referenced by chapter records in `src/content/site.ts`. They already have poster assignments in `media.ts`; the same IDs can be changed to video when approved footage is ready.

| Chapter / visual | Media ID |
|---|---|
| Civil | `civil` |
| Electrical | `electrical` |
| Mechanical | `mechanical` |
| Manufacturing | `manufacturing` |
| Container Conversion | `container-conversion` |
| Container Shell | `container-shell` |

## 6. How to connect a product image

1. Put the optimised image inside `public/media/products/<category-folder>/`.
2. Use a URL beginning with `/media/`; do not include `public` in the URL.
3. Add or update the matching ID in `src/content/media.ts`.
4. Keep `origin: "illustrative"` for generated/sample imagery; use `origin: "baduz"` only for genuine Baduz-owned/approved media.
5. Keep `status: "draft"` until the relevant content/media is approved by Baduz.

Example for the Ball Valve subtype:

```ts
mediaManifest["valves-and-flow-control:ball-valves"] = {
  ...mediaManifest["valves-and-flow-control:ball-valves"],
  type: "image",
  poster: "/media/products/valves-and-flow-control/ball-valve.webp",
  origin: "illustrative",
  tier: 1,
  status: "draft",
};
```

## 7. How to connect product-category and service introduction videos

The current `MediaPlayer` already supports direct video playback. To activate a video, edit the relevant media entry in `src/content/media.ts`, keep the poster image, set `type: "video"`, and add `src` with a direct HTTPS video file URL. Optional `mobileSrc` can provide a mobile-specific encode.

Example — category introduction video:

```ts
mediaManifest.actuators = {
  ...mediaManifest.actuators,
  type: "video",
  src: "https://YOUR-VIDEO-HOST/actuators-introduction.mp4",
  poster: "/media/products/actuators/actuators-family.webp",
};
```

Example — Engineering service introduction video:

```ts
mediaManifest.engineering = {
  ...mediaManifest.engineering,
  type: "video",
  src: "https://YOUR-VIDEO-HOST/engineering-introduction.mp4",
  poster: "/media/services/engineering/engineering.webp",
};
```

Important: use a direct browser-playable HTTPS MP4/WebM URL from a video host/CDN. A YouTube watch-page URL is not a direct video source. No fake URLs are included in the project.

## 8. Image and video quality / approval rules

- Keep poster images at or below 80 KB because `scripts/check-site.mjs` enforces that limit. The source photos can remain high-resolution masters outside the poster slot.
- Use WebP for web posters where practical; preserve original source files.
- Use genuine Baduz photographs/videos for actual project claims. Generated or stock visuals must remain marked illustrative/licensed and must not imply they depict Baduz-owned equipment, installations or completed projects.
- Do not add manufacturer logos, Baduz logos, model numbers, pressure ratings or product claims unless verified against approved source material.
- Do not change a record to `approved` merely to make a production build pass. Approval must come from Baduz.

## 9. Verification

From the project root run:

```bash
npm run check:site
npm run dev
```

Test poster URLs directly in the browser. Each must return an image response (for WebP, `image/webp`) rather than an HTML fallback or 404. Then test the relevant category and service pages. The production build intentionally blocks release while draft content/media remains.


## First video added: Mechanical Engineering

The supplied `mechanical-video.mp4` has been optimised and added as `public/media/videos/mechanical-engineering.mp4` (H.264 MP4, 1280×720, 25 fps, 28.68 seconds). Its poster is `public/media/services/engineering/mechanical/mechanical-poster.webp`. The `mechanical` media ID in `src/content/media.ts` now uses this local video for localhost testing. The site checker accepts local files under `/media/videos/` as well as HTTPS-hosted video URLs. For production CDN hosting, upload the MP4 to Cloudinary/Bunny and replace the local `src` with the direct HTTPS video URL. The footage remains marked illustrative/draft until Baduz approves its use.

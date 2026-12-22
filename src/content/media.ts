import { catalogue, type Status } from "./site.ts";

export type MediaAsset = {
  id: string;
  type: "image" | "video";
  src?: string;
  mobileSrc?: string;
  poster: string;
  mobilePoster?: string;
  origin: "baduz" | "licensed" | "illustrative";
  tier: 1 | 2 | 3;
  status: Status;
  position?: string;
};

// Every media record starts with a real, bundled SVG fallback. Replace its poster
// with an approved product/service image in public/media as assets are supplied.
const preview = (id: string, file = "components", position?: string): MediaAsset => ({
  id,
  type: "image",
  poster: `/media/${file}-preview.svg`,
  origin: "illustrative",
  tier: 3,
  status: "approved",
  position,
});

const coreMediaIds = [
  "home",
  "industrial-supplies",
  "engineering",
  "construction",
  "fabrication",
  "container-conversion",
  "container-shell",
  "civil",
  "electrical",
  "mechanical",
  "manufacturing",
  "contact"
];

// Product categories and every subtype are registered automatically from catalogue.json.
// Category film IDs are used by the category introduction panels; subtype IDs are used
// by the scrolling subtype reel. This keeps media IDs aligned with the actual catalogue.
export const mediaManifest: Record<string, MediaAsset> = Object.fromEntries(
  [
    ...coreMediaIds.map((id) => preview(id)),
    ...catalogue.flatMap((category) => [
      preview(category.film),
      ...category.subtypes.map((item) => preview(item.id)),
    ]),
  ].map((asset) => [asset.id, asset]),
);

// CATEGORY INTRODUCTION IMAGE ASSIGNMENTS
// All 18 category posters below already exist in public/media and are under the
// project's 80 KB poster limit. The Actuators category uses the optimised family
// visual supplied with this project; its original PNG is retained alongside it.
const categoryPosters: Record<string, string> = {

  "actuators": "/media/products/actuators/actuators-family.webp",
  "seals-and-gaskets": "/media/seals-and-gaskets.webp",
  "valves-and-flow-control": "/media/valves-and-flow-control.webp",
  "lifting-equipment": "/media/lifting-equipment.webp",
  "shafts": "/media/shafts.webp",
  "fittings": "/media/fittings.webp",
  "industrial-ceramics": "/media/industrial-ceramics.webp",
  "safety-gear": "/media/safety-gear.webp",
  "water-meters": "/media/water-meters.webp",
  "boiler-spares": "/media/boiler-spares.webp",
  "steam-fittings": "/media/steam-fittings.webp",
  "wire-ropes": "/media/wire-ropes.webp",
  "pressure-gauges": "/media/pressure-gauges.webp",
  "surveying-equipment": "/media/surveying-equipment.webp",
  "wheels-and-castors": "/media/wheels-and-castors.webp",
  "motors-and-gearboxes": "/media/motors-and-gearboxes.webp",
  "industrial-tools": "/media/industrial-tools.webp",
  "mobile-breathing-air-systems": "/media/mobile-breathing-air-systems.webp",
};

for (const [id, poster] of Object.entries(categoryPosters)) {
  mediaManifest[id] = {
    ...mediaManifest[id],
    type: "image",
    poster,
    origin: "illustrative",
    tier: 1,
    status: "approved",
    position: "50% center",
  };
}

// SERVICE INTRODUCTION IMAGE ASSIGNMENTS
// To activate a service introduction video, retain its ID and poster, change type
// to "video", and add src with a direct HTTPS MP4/WebM URL from your video host.
// Do not use a YouTube watch-page URL as src. No video URLs are invented here.
const servicePosters: Record<string, string> = {
  "industrial-supplies": "/media/services/industrial-supplies/industrial-supplies.webp",
  engineering: "/media/services/engineering/engineering.webp",
  construction: "/media/services/construction/construction.webp",
  fabrication: "/media/services/fabrication/fabrication.webp",
};

for (const [id, poster] of Object.entries(servicePosters)) {
  mediaManifest[id] = {
    ...mediaManifest[id],
    type: "image",
    poster,
    origin: "illustrative",
    tier: 1,
    status: "approved",
    position: "50% center",
  };
}

// SERVICE / ENGINEERING CHAPTER POSTERS
// These IDs are referenced by chapter records in site.ts and are displayed by MediaPlayer.
Object.assign(mediaManifest, {
  home: {
    ...mediaManifest.home,
    poster: "/media/home/hero.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  "container-conversion": {
    ...mediaManifest["container-conversion"],
    poster: "/media/container-conversion.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  "container-shell": {
    ...mediaManifest["container-shell"],
    poster: "/media/container-shell.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  civil: {
    ...mediaManifest.civil,
    poster: "/media/services/engineering/civil/civil-poster.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
    position: "50% 25%",
  },
  electrical: {
    ...mediaManifest.electrical,
    poster: "/media/services/engineering/electrical/electrical-poster.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  mechanical: {
    ...mediaManifest.mechanical,
    poster: "/media/services/engineering/mechanical/mechanical-poster.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  manufacturing: {
    ...mediaManifest.manufacturing,
    poster: "/media/services/engineering/manufacturing/manufacturing-poster.webp",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
  contact: {
    ...mediaManifest.contact,
    poster: "/media/contact-preview.svg",
    origin: "illustrative",
    tier: 1,
    status: "approved",
  },
});

// FIRST LOCAL VIDEO INTEGRATION — MECHANICAL ENGINEERING CHAPTER
// Self-hosted for the initial localhost test. Replace src with a direct HTTPS
// delivery URL from Cloudinary/Bunny when the production video host is configured.
mediaManifest.mechanical = {
  ...mediaManifest.mechanical,
  type: "video",
  src: "/media/videos/mechanical-engineering.mp4",
  poster: "/media/services/engineering/mechanical/mechanical-poster.webp",
  origin: "illustrative",
  tier: 1,
  status: "approved",
  position: "50% center",
};

// SUBTYPE IMAGE ASSIGNMENTS
// All 209 subtype IDs are registered above with a valid components-preview.svg fallback.
// Replace a subtype's poster here when its dedicated product image is ready. Example:
// mediaManifest["valves-and-flow-control:ball-valves"] = {
//   ...mediaManifest["valves-and-flow-control:ball-valves"],
//   type: "image",
//   poster: "/media/products/valves-and-flow-control/ball-valve.webp",
//   origin: "illustrative",
//   tier: 1,
//   status: "approved",
// };

// VIDEO CONFIGURATION EXAMPLES (apply to a category, service or chapter ID):
// mediaManifest.actuators = {
//   ...mediaManifest.actuators,
//   type: "video",
//   src: "https://YOUR-VIDEO-HOST/actuators-introduction.mp4",
//   poster: "/media/products/actuators/actuators-family.webp",
// };
// mediaManifest.engineering = {
//   ...mediaManifest.engineering,
//   type: "video",
//   src: "https://YOUR-VIDEO-HOST/engineering-introduction.mp4",
//   poster: "/media/services/engineering/engineering.webp",
// };

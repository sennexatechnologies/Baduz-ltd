import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  catalogue,
  company,
  delivery,
  divisions,
  engineering,
  fabrication,
  lifecycle,
  matchesSearch,
  principles,
} from "../src/content/site.ts";
import { mediaManifest } from "../src/content/media.ts";

const sourceFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? sourceFiles(path)
      : /\.(css|ts|tsx|html)$/.test(path)
        ? [path]
        : [];
  });
const forbidden =
  /\bblack\b|#(?:000(?:0|000(?:00)?)?)\b|rgba?\(\s*0\s*[, ]\s*0\s*[, ]\s*0\b|(?:gray|slate|neutral)-(?:900|950)\b|\bzinc-\d+\b/i;
for (const file of [...sourceFiles("src"), "index.html"]) {
  assert(!forbidden.test(readFileSync(file, "utf8")), `Forbidden colour in ${file}`);
}

const css = readFileSync("src/index.css", "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/--color-([\w-]+):\s*#([0-9a-f]{6});/gi)].map(([, name, hex]) => [name, hex]),
);
const luminance = (hex) =>
  hex
    .match(/../g)
    .map((pair) => parseInt(pair, 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
for (const [ink, canvas, minimum] of [
  ...["navy-900", "blue-800", "blue-600", "steel-700"].flatMap((foreground) =>
    ["white", "sky-100", "mist-50"].map((background) => [foreground, background, 4.5]),
  ),
  ["cyan-700", "white", 4.5],
  ["steel-400", "white", 3],
]) {
  const [bright, dark] = [luminance(tokens[ink]), luminance(tokens[canvas])].sort((a, b) => b - a);
  assert(
    (bright + 0.05) / (dark + 0.05) >= minimum,
    `Contrast ${ink} / ${canvas} is below ${minimum}:1`,
  );
}

const subtypes = catalogue.flatMap((category) => category.subtypes);
const media = Object.values(mediaManifest);
const content = [
  ...catalogue,
  ...subtypes,
  ...divisions,
  ...engineering,
  ...lifecycle,
  ...delivery,
  ...fabrication,
  ...principles,
  company,
  company.contact,
  company.privacy,
];
assert.equal(
  new Set(catalogue.map(({ slug }) => slug)).size,
  catalogue.length,
  "Category routes must be unique",
);
assert.equal(
  new Set(subtypes.map(({ id }) => id)).size,
  subtypes.length,
  "Sub-type routes must be unique within each category",
);
for (const category of catalogue) {
  assert(mediaManifest[category.film], `Missing film for ${category.name}`);
  for (const item of category.subtypes) {
    assert.equal(item.categoryId, category.id);
    assert(mediaManifest[item.id], `Missing media for ${item.name}`);
  }
}
for (const asset of media) {
  for (const poster of [asset.poster, asset.mobilePoster].filter(Boolean)) {
    if (poster.startsWith("/"))
      assert(statSync(`public${poster}`).size <= 80_000, `Poster over 80 KB: ${poster}`);
  }
  if (asset.type === "video") {
    const source = asset.src ?? "";
    const remote = /^https:\/\//.test(source);
    const local = source.startsWith("/media/videos/");
    assert(remote || local, `Video ${asset.id} must use HTTPS or a local /media/videos/ asset`);
    if (local) assert(statSync(`public${source}`).isFile(), `Missing local video: ${source}`);
  }
}
const checks = [...content, ...media];
assert(
  checks.every((item) => item.status === "approved"),
  "Every content and media record must be approved",
);
assert(matchesSearch("ball VALVES", "Valves and Flow Control", "Ball Valves"));
assert(matchesSearch("o rings", "O-Rings and O-Ring Cord"));
assert(!matchesSearch("needle", "Ball Valves"));

if (process.argv.includes("--shot-list")) {
  const moves = [
    "slow push-in",
    "short lateral slide",
    "tight rack focus",
    "shallow three-quarter orbit",
  ];
  for (const category of catalogue) {
    console.log(`\n${category.name}: ${category.shot} (6–10 s)`);
    category.subtypes.forEach((item, index) => {
      console.log(
        `- ${item.name}: ${moves[index % moves.length]} on the named sub-type (3–5 s). Preview tier: ${mediaManifest[item.id].tier}.`,
      );
    });
  }
} else {
  const drafts = checks.filter((item) => item.status !== "approved").length;
  console.log(
    `${catalogue.length} categories, ${subtypes.length} sub-types; ${drafts} unapproved and ${checks.length - drafts} approved records (including media).`,
  );
  assert(
    (process.env.BADUZ_RELEASE !== "production" && process.env.SITE_INDEXABLE !== "true") ||
      drafts === 0,
    "Public release blocked: a content or media record is not approved.",
  );
  console.log("Brand, contrast, catalogue and poster checks passed.");
}

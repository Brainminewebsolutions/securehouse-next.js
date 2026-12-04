// One-off generator: AVIF + WebP variants for the photos used by the High
// Security, Communal Entrance and Bespoke door pages. Writes the files to
// public/legacy-assets/optimised/ and their sizes to lib/optimised-images.json.
// Run again after adding an entry:  node lib/optimise-images.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const uploads = path.join(root, "public", "legacy-assets", "uploads");
const outDir = path.join(root, "public", "legacy-assets", "optimised");

// name: [source under uploads/, widths, optional crop {ratio (w/h), widths, position}]
const IMAGES = {
  "hero-high-security": ["2025/01/Mask-group-21-1.webp", [1280, 1920, 2303], { ratio: 1.5, widths: [480, 750, 1080], position: "centre" }],
  "hero-communal": [
    "2025/04/Cropped_Professional_Entrance_1533x661.webp",
    [768, 1280, 1533],
    { ratio: 1.5, widths: [480, 750, 992], position: "centre" },
  ],
  "hero-bespoke": ["2025/03/elegant-black-front-door-floral-bushes-scaled-e1741685193991.webp", [1280, 1920, 2560], { ratio: 1.5, widths: [480, 750, 1080], position: "centre" }],
  "high-lock-detail": ["2025/01/open-door-1.webp", [400, 600, 754]],
  "high-decorating": ["2025/01/lifestyle-person-decorating-their-front-door-1.webp", [400, 600, 749]],
  "high-interior": ["2025/01/Mask-group-22.webp", [400, 600, 757]],
  "high-bolts": ["2025/01/sh-67-1.webp", [600, 900, 1170]],
  "visit-lock": ["2024/11/Mask-group-10.webp", [400, 760]],
  "visit-showroom": ["2025/01/Group-203-1.webp", [400, 772]],
  "communal-safety": ["2025/01/c690cb87e524ae2d3bb818998636a3d8-1.webp", [400, 600, 723]],
  "communal-pair": ["2025/01/Mask-group-24-1.webp", [640, 1024, 1534]],
  "arched-white": ["2025/04/Arched-white-door.webp", [400, 600, 800, 1040]],
  "arched-black": ["2025/03/narrow-black-security-doors-600x800.webp", [400, 600, 800, 1200]],
  "arched-fanlight": ["2025/04/Oversized-black-door-arch-lion-knocker-600x800.webp", [400, 600, 800]],
  "communal-custom": ["2025/01/Mask-group-26.webp", [400, 580]],
  "communal-swing": ["2025/01/Mask-group-27-1.webp", [400, 580]],
  "communal-sliding": ["2025/01/Mask-group-28-1.webp", [400, 580]],
  "communal-storage": ["2025/01/Mask-group-29.webp", [400, 580]],
  "communal-interiors": ["2025/01/Mask-group-30.webp", [640, 1024, 1522]],
  "communal-entrance-band": ["2025/04/Cropped_Professional_Entrance_1533x661.webp", [640, 1024, 1533]],
  "bespoke-bevelled": ["2025/01/high_gloss_door_bevelled_glass-800x1067.webp", [400, 600, 800]],
  "bespoke-glazed": ["2025/01/glaze-black-high-security-doors-with-glass-800x1067.webp", [400, 600, 800]],
};

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};

async function variants(name, source, widths, crop) {
  const meta = await sharp(source).metadata();
  const sets = { avif: [], webp: [] };
  let size;
  for (const width of widths) {
    const w = Math.min(width, meta.width);
    const height = crop ? Math.round(w / crop.ratio) : Math.round((w * meta.height) / meta.width);
    for (const format of ["avif", "webp"]) {
      const file = `${name}-${w}.${format}`;
      await sharp(source)
        .resize(w, height, { fit: "cover", position: crop?.position ?? "centre" })
        .toFormat(format, format === "avif" ? { quality: 50, effort: 6 } : { quality: 72 })
        .toFile(path.join(outDir, file));
      sets[format].push(`/legacy-assets/optimised/${file} ${w}w`);
    }
    size = { width: w, height };
  }
  const largest = sets.webp.at(-1).split(" ")[0];
  return { ...size, avif: sets.avif.join(", "), webp: sets.webp.join(", "), src: largest };
}

for (const [name, [file, widths, crop]] of Object.entries(IMAGES)) {
  const source = path.join(uploads, file);
  manifest[name] = await variants(name, source, widths);
  if (crop) manifest[name].mobile = await variants(`${name}-m`, source, crop.widths, crop);
}

fs.writeFileSync(path.join(root, "lib", "optimised-images.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`optimise-images: ${Object.keys(manifest).length} images`);

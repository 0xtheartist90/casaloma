// Prepares the pages' images from the real photos in photos\, nothing generated. Run once: npm run photos.
// Crops follow design.md. lg-10.jpg holds a ceremony aisle lower down: nothing below y 1121 of that file ever leaves here.

import path from "node:path";
import fs from "node:fs";
import sharp from "sharp";

const ROOT = process.cwd();
const IN = path.join(ROOT, "photos");
const OUT = path.join(ROOT, "public", "venues", "casaloma");
for (const d of ["brand", "photos", "og"]) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const CASTLE = "exterior/site-14880-copy.jpg";
const LIBRARY = "rooms/lg-9.jpg";
const DOME = "rooms/lg-10.jpg";
const LIBRARY_BIG = "rooms/site-img-20171110-190223.jpg";

const crops = [
  // /visit first screen, 8 Nov (Sally's plan V1, option A): the real sky, untouched. The whole castle and its towers, y 0 to
  // 1800, beside a plaster panel; no wash, no deepening.
  { file: CASTLE, to: "photos/visit-castle.jpg", x: 0, y: 0, w: 2400, h: 1800 },
  // Phone: the same frame, under the plaster stack.
  { file: CASTLE, to: "photos/visit-castle-phone.jpg", x: 0, y: 0, w: 2400, h: 1800, resize: 1400 },
  // /events first screen, 8 Nov: the larger file of the same Library shot (rooms/site-img-20171110-190223.jpg, 4000 wide),
  // cut near square so the tall desktop column is never drawn larger than the file (it was stretched 1.48 times).
  { file: LIBRARY_BIG, to: "photos/events-library.jpg", x: 500, y: 0, w: 3000, h: 2992, resize: 2200 },
  // Phone: the chandeliers and the near table.
  { file: LIBRARY_BIG, to: "photos/events-library-phone.jpg", x: 1100, y: 0, w: 2000, h: 2400, resize: 1100 },
  // The Conservatory by day, the dome only: above y 1121.
  { file: DOME, to: "photos/conservatory-dome.jpg", x: 0, y: 0, w: 1993, h: 1121, resize: 1400 },
];

const tiles = [
  { file: "interior/lg-3.jpg", to: "photos/see-rooms.jpg" },
  { file: "interior/site-140818-2196.jpg", to: "photos/see-tower.jpg" },
  { file: "interior/site-westend-0018.jpg", to: "photos/see-tunnel.jpg" },
];

// design.md: "the real file is paler, so the white words need a blue wash over the sky". The wash goes on the sky only, so
// the castle stays true: a pixel counts as sky by how far its blue runs ahead of its red, in the upper part of the frame. Roof,
// stone, trim, tree and fountain keep their real colours. Nothing is drawn or moved.
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
async function withDeepSky(buffer) {
  const { data, info } = await sharp(buffer).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: n } = info;
  const mask = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) {
    const falloff = 1 - smooth(0.5, 0.68, y / h);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * n;
      mask[y * w + x] = Math.round(255 * falloff * smooth(14, 46, data[i + 2] - data[i]));
    }
  }
  const soft = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).blur(1.2).extractChannel(0).raw().toBuffer();
  const TINT = [0.6, 0.72, 0.92];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * n;
      const m = soft[y * w + x] / 255;
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] * (1 - m * (1 - TINT[c])));
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: n } }).png().toBuffer();
}

for (const c of crops) {
  let img = sharp(path.join(IN, c.file)).extract({ left: c.x, top: c.y, width: c.w, height: c.h });
  if (c.resize) img = img.resize(c.resize);
  // The sky is the photo's own (Sally, 7 Nov: "stop the deepening in the file"). withDeepSky stays unused.
  await img.jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, c.to));
}
// Every other photo on the two pages, 8 Nov: a real file each, cut to at most 1600 wide, never enlarged. The pages draw
// each one no wider than its own pixels; the 580 px site files only ever sit in small tiles.
const GALLERY = {
  "drawing-room": "interior/site-140814-1067.jpg",
  "gold-room": "interior/lg-3.jpg",
  "henry-suite": "interior/lg-4.jpg",
  "tower-stair": "interior/site-140818-2196.jpg",
  "tunnel-1": "interior/site-westend-0018.jpg",
  "tunnel-2": "interior/site-westend-0008.jpg",
  "tower-out": "exterior/lg-5.jpg",
  "great-hall-6": "interior/site-greathall6.jpg",
  "great-hall-2": "interior/site-greathall2.jpg",
  "henry-study": "interior/site-henrysstudy2.jpg",
  "round-room": "interior/site-roundroom2.jpg",
  "windsor": "interior/site-windsor1.jpg",
  "library-5": "interior/site-library5.jpg",
  "library-6": "interior/site-library6.jpg",
  "stables": "interior/site-stables.jpg",
  "maxwell": "interior/site-1910-maxwell-model-q-standard.jpg",
  "maxwell-2": "interior/site-1910-maxwell-model-q2.jpg",
  "spiral": "interior/site-escapethetowerspiral.jpg",
  "group-of-seven": "interior/site-img-1266-hdr-edit-1.jpg",
  "hollywood": "interior/site-img-1228-edit.jpg",
  "backstage": "interior/site-2021-backstage-celebrity-previews-svphotography-ca.jpg",
  "intelligence": "interior/site-2021-casaloma-militaryintel-svphotography-ca-2-scaled.jpg",
  "powering": "interior/site-clxtoronto-hydro-exhibition.jpg",
  "visitors": "interior/site-145-copy.jpg",
  "corridor": "interior/site-img-1279-edit.jpg",
  "cafe": "food/site-libertycafe-3.jpg",
  "castle-dusk": "exterior/lg-1.jpg",
  "castle-front": "exterior/ot-rest-47221005-3.jpg",
  "library-corporate": "rooms/site-library-corporate.jpg",
  "conservatory-day": "rooms/site-conservatory9-2.jpg",
  "corporate-party": "rooms/site-corporate-1-e1529989844596.jpg",
  "pavilion": "exterior/lg-12.jpg",
  "terrace-dusk": "exterior/site-westend-0010-1.jpg",
  // 8 Nov: no diner photo ever goes up to the host. Two more of the venue's own instead.
  "dinner-set": "rooms/lg-8.jpg",
  "stage-lit": "rooms/site-img-1330.jpg",
  // 9 Nov: one gallery per event space (Roy). Sage's event-rooms research, feedback-2026-11-09\photos\, rows in sources.csv.
  "library-reception": "rooms/lgc-worldclass-105.jpg",
  "library-banquet": "rooms/site-img-20171110-190223.jpg",
  "conservatory-reception": "rooms/lgc-worldclass-96.jpg",
  "conservatory-rounds": "rooms/site-conservatory3.jpg",
  "pavilion-reception": "rooms/lgc-worldclass-53.jpg",
  "pavilion-bar": "rooms/lgc-worldclass-15.jpg",
  "pavilion-concert": "rooms/site-dsc01870.jpg",
  "pavilion-dusk": "rooms/lgc-worldclass-31.jpg",
  "gardens-castle": "exterior/site-casa-loma-gardens.jpg",
  "gardens-evening": "exterior/site-soul-in-the-city-4286.jpg",
  "gardens-runway": "rooms/lgc-seeing-red-154.jpg",
  "terrace": "exterior/site-casa-loma-terrace-original.jpg",
  "event-reception": "rooms/lgc-worldclass-102.jpg",
};
fs.mkdirSync(path.join(OUT, "photos", "g"), { recursive: true });
for (const [name, file] of Object.entries(GALLERY)) {
  await sharp(path.join(IN, file)).rotate().resize({ width: name === "castle-dusk" ? 2400 : 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, "photos", "g", `${name}.jpg`));
}

for (const t of tiles) {
  await sharp(path.join(IN, t.file)).resize(960, 720, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, t.to));
}
await sharp(path.join(IN, CASTLE))
  .extract({ left: 0, top: 90, width: 2400, height: 1260 })
  .resize(1200, 630)
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, "og", "share.jpg"));

// ------------------------------------------------------------------------- the wordmark
// The site's CasaLoma wordmark (photos\brand\casaloma-logo-on-white.jpg), black on white. Its darkness becomes the
// alpha of a clean white and a clean near black copy; the letter shapes are the file's own.
const LOGO = path.join(IN, "brand", "casaloma-logo-on-white.jpg");
const { data, info } = await sharp(LOGO).trim({ background: "#ffffff", threshold: 30 }).greyscale().raw().toBuffer({ resolveWithObject: true });
const alpha = Buffer.alloc(info.width * info.height);
for (let i = 0; i < alpha.length; i++) {
  // Levels: paper noise under 12 goes clear, ink over 235 goes solid.
  const dark = 255 - data[i * info.channels];
  alpha[i] = Math.max(0, Math.min(255, Math.round(((dark - 12) / (235 - 12)) * 255)));
}
const tint = async (rgb, file) => {
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < alpha.length; i++) {
    px[i * 4] = rgb[0];
    px[i * 4 + 1] = rgb[1];
    px[i * 4 + 2] = rgb[2];
    px[i * 4 + 3] = alpha[i];
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png({ compressionLevel: 9, palette: false }).toFile(path.join(OUT, "brand", file));
};
await tint([255, 255, 255], "logo-white.png");
await tint([26, 23, 22], "logo-black.png");
console.log("logo", info.width, info.height);

// The icon: the wordmark's own C, on plaster.
const C_W = Math.round(info.width * 0.15);
const cut = await sharp(path.join(OUT, "brand", "logo-black.png")).extract({ left: 0, top: 0, width: C_W, height: info.height }).toBuffer();
const icon = async (size, file) => {
  const inner = await sharp(cut).resize({ width: Math.round(size * 0.86), height: Math.round(size * 0.86), fit: "inside" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#f4efec" } })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile(path.join(OUT, "brand", file));
};
await icon(64, "icon-64.png");
await icon(180, "icon-180.png");

for (const f of [...crops.map((c) => c.to), ...tiles.map((t) => t.to), ...Object.keys(GALLERY).map((n) => `photos/g/${n}.jpg`), "og/share.jpg", "brand/logo-white.png", "brand/logo-black.png", "brand/icon-64.png", "brand/icon-180.png"]) {
  const m = await sharp(path.join(OUT, f)).metadata();
  console.log(f, m.width, m.height, Math.round(fs.statSync(path.join(OUT, f)).size / 1024) + " KB");
}

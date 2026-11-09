// Warm the hero photos after a deploy: the first request for each optimized size is
// made on the spot (0.4 to 0.7 s), later ones come from the edge cache (about 0.2 s). Run it once right
// after a production deploy, so the first guests and the speed test get the cached copies:
//
//   node scripts/warm-heroes.mjs https://the-deployed-address
//
// It reads the page and each ?for= version, takes every candidate of the hero's own preloads (the phone photo and the
// desktop plate, the same lists the <picture> uses), and requests each once as AVIF and once as WebP. GET requests to
// our own page only; nothing else is touched. The cache may be per region, so it helps most where it runs.

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error("Usage: node scripts/warm-heroes.mjs <https://the-deployed-address>");
  process.exit(1);
}
const FOR = (process.env.FOR_VALUES ?? "/visit,/visit?for=things-to-do,/visit?for=attractions,/visit?for=museums,/visit?for=family,/visit?for=worth-it,/events,/events?for=private-events,/events?for=event-space").split(",").filter(Boolean);
const pages = FOR;

const decode = (s) => s.replace(/&amp;/g, "&");
const urls = new Set();
for (const p of pages) {
  const html = await (await fetch(base + p, { headers: { "user-agent": "virtuo-warm-heroes" } })).text();
  for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g)) {
    const set = /imageSrcSet="([^"]+)"/i.exec(m[0]);
    if (!set) continue;
    for (const part of decode(set[1]).split(/,\s+/)) {
      const u = part.trim().split(/\s+/)[0];
      if (u) urls.add(new URL(u, base).href);
    }
  }
}
if (!urls.size) {
  console.error("No hero preloads found on the page; nothing warmed.");
  process.exit(1);
}
let n = 0;
const slow = [];
for (const u of urls) {
  for (const accept of ["image/avif,image/webp,*/*", "image/webp,*/*"]) {
    const t0 = Date.now();
    const r = await fetch(u, { headers: { accept, "user-agent": "virtuo-warm-heroes" } });
    await r.arrayBuffer();
    const ms = Date.now() - t0;
    n++;
    if (r.status !== 200) slow.push(`${r.status} ${u}`);
    else if (ms > 1500) slow.push(`${ms} ms ${u}`);
  }
}
console.log(`Warmed ${n} hero requests (${urls.size} sizes, AVIF and WebP) on ${pages.length} pages of ${base}.`);
if (slow.length) console.log(`Look at:\n${slow.join("\n")}`);

// Export the Future Traveler's eras from the HAX network bar's code and the
// era contract's registry (haxtheweb/issues#3462):
//   ../svg/future-traveler-<era>.svg   24 by 24 grid vector, with a <title>
//   ../png/future-traveler-<era>.png   512 by 512, transparent
//   ../contact-sheet.jpg               every era on the network bar's dark gray
//   ../eras.json                       the catalog: alt text, each era's contract record and sounds
//   ../future-traveler-eras.pdf        the full write-up, one page per era
//
// Usage: CHROME=/path/to/chrome node export.mjs [--from /path/to/webcomponents]
//   --from  a haxtheweb/webcomponents checkout (with node_modules), to export
//           code that is not released yet; without it the released code is
//           loaded from the HAX CDN
//
// Files this repo already has keep their names: nothing is renamed or
// deleted. An era the contract replaced (the 1990s snapback, now 1990s Gen X)
// keeps its files and is listed under `deprecated` in eras.json.
import http from "node:http";
import {
  createReadStream,
  existsSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..");
const repo = join(here, "../..");
const at = process.argv.indexOf("--from");
const from = at > -1 ? resolve(process.argv[at + 1]) : null;
const CDN = "https://cdn.hax.cloud/cdn/build/es6/node_modules/";
const RAW = "https://raw.githubusercontent.com/haxtheweb/art/main/";
const WC = "https://github.com/haxtheweb/webcomponents/blob/master/elements/";

// what each drawing shows, for alt text (unchanged eras keep theirs)
const ALT = {
  now: "The Future Traveler icon as it ships: a red dome helmet with HAX in white, a green goggle band with two cyan lenses, and a pale lightbulb on a short stalk above.",
  cave: "The Future Traveler painted in ochre: a rust-red helmet outlined in cream with a dashed handprint line, cream lenses, a torch flame for a bulb and scattered dots of pigment around him.",
  egypt: "The Future Traveler in Egyptian painted style: a gold striped headdress helmet with HAX in a lapis cartouche, eyes ringed in blue, and the red sun disc of Ra with a cobra on top.",
  phoenicia: "The Future Traveler for Phoenicia: a royal purple helmet with Hax in cream script, sea-blue lenses, riding two lines of rolling waves.",
  rome: "The Future Traveler carved in Roman stone: a pale stone helmet with HAX in incised capitals, red lens rims, and a red emblem in a gold laurel wreath on top.",
  scribes: "The Future Traveler as an illuminated page: a vellum helmet with a gold-edged blue capital H and blackletter AX, a candle for a bulb and a white quill pen beside him.",
  press: "The Future Traveler printed as a broadsheet: a black helmet with HAX knocked out in cream, and the same shape in red ink set slightly out of register behind him.",
  renaissance: "The Future Traveler as a red-chalk notebook sketch: construction circle and square behind him, schematic goggles with center lines, ribbed flying-machine wings at both sides and an italic HAX.",
  steam: "The Future Traveler as an 1880s engraving: a cream helmet with ink contour lines and a dark serif HAX, black knurled goggle rims with clear lenses, and a smokestack with puffs of smoke for a bulb.",
  nouveau: "The Future Traveler in art nouveau style: a teal helmet outlined in cream with a serif HAX, gold lenses, gold whiplash curves rising at both sides and a carbon-filament bulb.",
  deco: "The Future Traveler in art deco style: a black helmet lined in gold with a gold HAX, gold lenses and a gold sunburst fanning out behind him.",
  wartime: "The Future Traveler on the home front: an olive steel helmet with a stenciled HAX, a leather rim band and a chin strap hanging below with its buckle, and a gold star on top.",
  rainbow: "The Future Traveler in 1970s style: his helmet is one warm arch inside another, brown, red, orange, yellow and cream, with amber lenses and a red arcade joystick knob for a bulb.",
  stripes: "The Future Traveler as a 1980s home computer mark: his helmet is built from white horizontal stripes, with white goggles, on no background.",
  neon: "The Future Traveler as a neon sign: a pink tube outline of the helmet and HAX, cyan goggle rings and a yellow bulb ring, each with a soft glow.",
  handheld: "The Future Traveler as chunky pixels in four shades of green on a light green handheld screen.",
  genx: "The Future Traveler in the 1990s: a red ball cap with panel seams and a top button, HAX in a navy serif monogram outlined in white, slim dark shades, and a lit yellow bulb.",
  web: "The Future Traveler in 1990s early web style: a rainbow gradient helmet with a hard navy drop shadow, a playful HAX, bright blue lenses and a ribbed yellow starburst for a bulb.",
  polygon: "The Future Traveler in 32-bit style: a helmet of flat-shaded red polygons, teal faceted goggles and a faceted yellow bulb.",
  terminal: "The Future Traveler on a terminal: green phosphor outlines, a dashed inner arc, HAX in monospace and a block cursor at the lower right.",
  flash: "The Future Traveler as a 2000s web cartoon: a red helmet with a thick black outline, a white HAX, blue goggles with big white cartoon eyes, and a yellow bulb.",
  future: "The Future Traveler heading off into space: the red helmet with HAX, green goggles with cyan lenses and his bulb lit, tilted up among stars and trailing red, gold and cyan streaks.",
};
// the World of Tomorrow's pillar colors, by name
const TINT_NAME = {
  ubiquity: "teal",
  accessible: "Beaver Blue",
  efficient: "Invent Orange",
  extensible: "Creek Teal",
  open: "Keystone Yellow",
  agnostic: "Sky Blue",
  remixable: "Original 87 Pink",
  sustainable: "Future Lime",
};
const PILLAR_LABEL = {
  ubiquity: "Ubiquity",
  accessible: "Accessible",
  efficient: "Efficient",
  extensible: "Extensible",
  open: "Free and open",
  agnostic: "Platform agnostic",
  remixable: "Remixable",
  sustainable: "Sustainable",
};

// the previous catalog: third-party flags and the snapback carry forward
const previous = JSON.parse(readFileSync(join(out, "eras.json"), "utf8"));
const prevById = Object.fromEntries(previous.eras.map((e) => [e.id, e]));

// ---------- a page that loads the eras ----------
const base = from ? "/elements/" : CDN + "@haxtheweb/";
const importMap = from
  ? `<script type="importmap">${JSON.stringify({
      imports: {
        lit: "/node_modules/lit/index.js",
        "lit/": "/node_modules/lit/",
        "lit-html": "/node_modules/lit-html/lit-html.js",
        "lit-html/": "/node_modules/lit-html/",
        "lit-element/": "/node_modules/lit-element/",
        "@lit/reactive-element": "/node_modules/@lit/reactive-element/reactive-element.js",
        "@lit/reactive-element/": "/node_modules/@lit/reactive-element/",
      },
    })}</script>`
  : "";
const litAt = from ? "lit" : CDN + "lit/index.js";
const page = `<!doctype html><html><head><meta charset="utf-8">${importMap}</head><body style="margin:0;background:transparent">
<div id="box"></div>
<script type="module">
import { render } from "${litAt}";
const net = "${base}hax-network-bar/lib/";
const E = await import(net + "hax-future-traveler.js");
const R = await import(net + "hax-future-traveler-registry.js");
const S = await import("${base}haxcms-elements/lib/core/ui/haxcms-goggles-eras.js");
const box = document.getElementById("box");
globalThis.draw = (era, tint) => {
  render(E.futureTraveler(era, tint), box);
  // a copy without Lit's comment markers
  const copy = box.cloneNode(true);
  const walk = document.createTreeWalker(copy, NodeFilter.SHOW_COMMENT);
  const marks = [];
  while (walk.nextNode()) marks.push(walk.currentNode);
  marks.forEach((m) => m.remove());
  return copy.innerHTML;
};
globalThis.data = {
  eras: E.HAX_TRAVELER_ERAS,
  tints: Object.keys(E.HAX_TRAVELER_PILLAR_TINTS),
  registry: R.HAX_TRAVELER_REGISTRY,
  leaps: R.HAX_TRAVELER_LEAPS,
  pillars: R.HAX_TRAVELER_PILLARS,
  sounds: S.HAX_GOGGLES_ERA_SOUND_ABOUT,
  kinds: S.HAX_GOGGLES_SOUND_KINDS,
  feel: S.HAX_GOGGLES_ERA_FEEL,
};
globalThis.ready = true;
</script></body></html>`;

const types = {
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".css": "text/css",
};
const srv = http
  .createServer((q, s) => {
    const url = decodeURIComponent(q.url.split("?")[0]);
    if (url === "/" || url === "/index.html") {
      s.writeHead(200, { "content-type": "text/html" });
      return s.end(page);
    }
    const f = from ? join(from, url) : "";
    if (!from || !f.startsWith(from) || !existsSync(f) || statSync(f).isDirectory()) {
      s.writeHead(404);
      return s.end();
    }
    s.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" });
    createReadStream(f).pipe(s);
  })
  .listen(0);
const origin = `http://localhost:${srv.address().port}/`;
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--no-sandbox"],
});
const pg = await browser.newPage({ viewport: { width: 512, height: 512 } });
await pg.goto(origin);
await pg.waitForFunction(() => globalThis.ready === true, null, { timeout: 60000 });
const data = await pg.evaluate(() => globalThis.data);

// ---------- the drawings ----------
const tidy = (html) =>
  html
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();
const fileSvg = (inner, title) =>
  tidy(inner)
    .replace(
      /^<svg[^>]*>/,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="512" height="512" role="img" aria-label="${title}"><title>${title}</title>`,
    ) + "\n";

const list = [];
for (const e of data.eras) {
  if (e.id === "tomorrow") {
    for (const tint of data.tints) {
      list.push({ era: "tomorrow", tint, id: `future-traveler-tomorrow-${tint}`, title: `${e.label}: ${PILLAR_LABEL[tint]}` });
    }
  } else {
    list.push({ era: e.id, id: `future-traveler-${e.id}`, title: e.label, from: e.from });
  }
}
const drawn = {};
for (const x of list) {
  const inner = await pg.evaluate(([era, tint]) => globalThis.draw(era, tint), [x.era, x.tint || "ubiquity"]);
  drawn[x.id] = tidy(inner);
  writeFileSync(join(out, "svg", x.id + ".svg"), fileSvg(inner, `The Future Traveler, ${x.title}`));
}

// 512 by 512 PNGs, transparent (the handheld and the world of tomorrow carry their own)
const shot = await browser.newPage({ viewport: { width: 512, height: 512 } });
for (const x of list) {
  await shot.setContent(
    `<body style="margin:0;background:transparent"><div style="width:512px;height:512px">${drawn[x.id].replace("<svg ", '<svg width="512" height="512" style="overflow:visible" ')}</div></body>`,
  );
  await shot.screenshot({ path: join(out, "png", x.id + ".png"), omitBackground: true });
}

// the contact sheet: every one in catalog order, on the network bar's dark gray
const cols = 8;
const cell = 180;
const sheet = await browser.newPage({
  viewport: { width: cols * cell, height: Math.ceil(list.length / cols) * cell },
});
await sheet.setContent(
  `<body style="margin:0;background:#2b2b2b;display:grid;grid-template-columns:repeat(${cols},${cell}px)">${list
    .map((x) => `<div style="width:${cell}px;height:${cell}px;display:grid;place-items:center">${drawn[x.id].replace("<svg ", '<svg width="128" height="128" style="overflow:visible" ')}</div>`)
    .join("")}</body>`,
);
await sheet.screenshot({ path: join(out, "contact-sheet.jpg"), type: "jpeg", quality: 88, fullPage: true });

// ---------- the catalog ----------
// an era's poster: the one it grew from (its `from`), or one named for it
const poster = (name) => {
  const f = `haxtheweb/posters/social/${name}.png`;
  return name && existsSync(join(repo, f)) ? f : undefined;
};
const record = (id) => {
  const r = data.registry[id];
  return r ? { ...r, sounds: data.sounds[id], goggles: { ...r.goggles, tint: data.feel[id] } } : undefined;
};
const eras = list.map((x) => {
  const prev = prevById[x.id] || {};
  const alt =
    x.era === "tomorrow"
      ? `The Future Traveler as a 1960s travel poster badge: a ${TINT_NAME[x.tint]} helmet with HAX, navy goggles with cream lenses, on a cream disc with a tilted ${TINT_NAME[x.tint]} orbit ring and an orange star.`
      : ALT[x.era];
  const entry = {
    id: x.id,
    title: x.title,
    era: x.era,
    ...(x.tint ? { pillar: x.tint } : {}),
    file: `future-traveler-eras/svg/${x.id}.svg`,
    url: `${RAW}future-traveler-eras/svg/${x.id}.svg`,
    png: `${RAW}future-traveler-eras/png/${x.id}.png`,
    alt: alt,
  };
  const after =
    x.era === "tomorrow"
      ? prev.after_poster
      : poster(x.from) || poster(`hax_${x.era}_poster`);
  if (after) entry.after_poster = after;
  if (prev.third_party_reference) entry.third_party_reference = prev.third_party_reference;
  return entry;
});
// looks retired earlier stay retired; any era no longer drawn joins them
const deprecated = [
  ...(previous.deprecated || []),
  ...previous.eras
    .filter((e) => !list.some((x) => x.id === e.id))
    .map((e) => ({
      ...e,
      superseded_by: e.id === "future-traveler-snapback" ? "future-traveler-genx" : undefined,
    })),
].filter((e, i, all) => all.findIndex((o) => o.id === e.id) === i);
writeFileSync(
  join(out, "eras.json"),
  JSON.stringify(
    {
      source: WC + "hax-network-bar/lib/hax-future-traveler.js",
      contract: "https://github.com/haxtheweb/issues/issues/3462",
      registry: WC + "hax-network-bar/lib/hax-future-traveler-registry.js",
      sounds: WC + "haxcms-elements/lib/core/ui/haxcms-goggles-eras.js",
      leaps: data.leaps,
      pillars: data.pillars,
      eras: eras,
      records: Object.fromEntries(data.eras.map((e) => [e.id, record(e.id)])),
      deprecated: deprecated,
    },
    null,
    2,
  ) + "\n",
);

// ---------- the write-up, as a PDF ----------
const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const order = data.eras.map((e) => e.id).filter((id) => id !== "now");
const timeline = [...order.slice(0, order.indexOf("future")), "now", "future"];
const recs = timeline.map((id) => data.registry[id]);
const leapName = (id) => (data.leaps.find((l) => l[0] === id) || [id, id])[1];
const pillar = (r) => (r.pillar === "all" ? "All pillars" : data.pillars[r.pillar].label);
const dots = (r) =>
  (r.pillar === "all" ? Object.keys(data.pillars) : [r.pillar])
    .map((p) => `<i class="dot" style="background:${data.pillars[p].color}"></i>`)
    .join("");
const art = (id) => drawn[`future-traveler-${id === "tomorrow" ? "tomorrow-ubiquity" : id}`];
const STATUS = { shipped: "Shipped", approved: "Approved", proposed: "Proposed" };
const RULES = [
  ["Pillar", "No era, callback or feature ships without naming the HAX pillar it serves."],
  ["Leap", "Each era names its leap in how people share ideas, from a fixed list."],
  ["Gathering", "Every cultural callback is something people gathered around. Wired, same-room play qualifies. Isolating media does not."],
  ["Five parts", "Helmet, HAX wordmark, goggle band, lenses and bulb are always there, with the lens centers fixed."],
  ["The tear belongs to the time machine", "One shared tear between eras, which never inverts or flashes."],
  ["Sound is opt in", "Off by default, never autoplays, always captioned, licensed to ship."],
  ["Motion", "Every era stills for visitors who ask for less motion. Nothing changes more than three times a second."],
  ["Cheat code", "One uppercase word in the developer commands that travels to the era and plays one short effect that ends by itself."],
  ["Goggles", "The era tints the goggles and voices the system's sounds; spoken names let you say \"Future, travel to...\"."],
];
const eraPage = (r, i) => `<section class="page era">
  <div class="stage" style="background:${r.palette.bg}">${art(r.id)}</div>
  <div class="body">
    <p class="meta"><b>${STATUS[r.status] || r.status}</b> · ${esc(r.when)} · ${r.kind === "medium" ? "Medium style" : "Era"} · ${i + 1} of ${recs.length}</p>
    <h2>${esc(r.id === "now" ? "Today" : r.label)}</h2>
    <p class="phrase">${esc(r.phrase)}</p>
    <div class="two"><div><p class="k">Then</p><p>${esc(r.innovation.then)}</p></div><div class="nowb"><p class="k">Carried forward</p><p>${esc(r.innovation.now)}</p></div></div>
    <p class="badges">${dots(r)} <b>Pillar:</b> ${pillar(r)} &nbsp;&nbsp; <b>Leap:</b> ${leapName(r.leap)} &nbsp;&nbsp; <b>Cheat code:</b> ${esc(r.cheat.code)}</p>
    <dl>${[
      ["Technology", r.threads.tech],
      ["Gathering", r.threads.gathering],
      ["Music", r.threads.music],
      ["Entertainment", r.threads.play],
      ["Eureka! light", r.traveler.bulb],
      ["Medium", r.medium],
      ["Motion", r.traveler.motion],
      ["Arriving sounds like", (data.sounds[r.id] || {}).travel],
    ]
      .map(([k, v]) => `<div><dt class="k">${k}</dt><dd>${esc(v)}</dd></div>`)
      .join("")}</dl>
  </div></section>`;
const book = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>The Future Traveler across time</title><style>
@page{size:11in 8.5in;margin:0}*{box-sizing:border-box}
body{margin:0;font:400 10.5pt/1.45 Roboto,Arial,sans-serif;color:#001e44}
.page{width:11in;height:8.5in;padding:.55in .6in;page-break-after:always;position:relative;overflow:hidden}
h1{font:700 34pt/1.05 "Roboto Slab",Georgia,serif;margin:0}h2{font:700 24pt/1.1 "Roboto Slab",Georgia,serif;margin:4pt 0 0}h3{font:700 14pt "Roboto Slab",Georgia,serif;margin:0 0 6pt}
p{margin:0}.lead{font-size:12.5pt;max-width:7.4in;margin-top:10pt;color:#33415a}
.k{font:700 7.5pt Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#52607a;margin:0 0 1pt}
.sheet{display:grid;grid-template-columns:repeat(8,1fr);gap:8pt;margin-top:16pt}
.sheet div{text-align:center;font:500 7.5pt Roboto,sans-serif}
.sheet span{display:grid;place-items:center;aspect-ratio:1;border-radius:8pt;border:.5pt solid #9aa3b0;margin-bottom:3pt}
svg{width:62%;height:62%;overflow:visible}
.era{display:grid;grid-template-columns:3.5in 1fr;gap:.45in;align-items:start}
.era .stage{aspect-ratio:1;border-radius:14pt;border:.5pt solid #9aa3b0;display:grid;place-items:center}
.meta{font:500 9pt Roboto,sans-serif;color:#52607a}
.phrase{font:500 15pt/1.25 "Roboto Slab",Georgia,serif;color:#bc204b;margin-top:5pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14pt;margin-top:12pt}.two div{border-left:3pt solid #cfd6df;padding-left:9pt}.two .nowb{border-color:#bc204b}
.badges{margin-top:12pt}.dot{display:inline-block;width:8pt;height:8pt;border-radius:50%;border:.5pt solid #333;margin-right:2pt}
dl{display:grid;grid-template-columns:1fr 1fr;gap:8pt 18pt;margin:12pt 0 0}dd{margin:0}
table{border-collapse:collapse;width:100%;font-size:8.6pt;margin-top:10pt}th,td{text-align:left;padding:3.2pt 6pt;border-top:.5pt solid #cfd6df;vertical-align:top}th{font:700 7.5pt Roboto,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#52607a}
ol{margin:0;padding-left:16pt}li{margin-bottom:5pt}.cols{display:grid;grid-template-columns:1fr 1fr;gap:.5in;margin-top:14pt}
.foot{position:absolute;left:.6in;right:.6in;bottom:.3in;font:500 7.5pt Roboto,sans-serif;color:#52607a;display:flex;justify-content:space-between}
</style></head><body>
<section class="page"><p class="k">HAX · the era contract · haxtheweb/issues#3462</p><h1>The Future Traveler across time</h1>
<p class="lead">He reaches back across human history and carries the best ideas forward. Each era names the leap it made in how people share ideas, the HAX pillar it stands on, and where people gathered. ${recs.length} eras and styles, from cave walls to a ubiquitous future.</p>
<div class="sheet">${recs.map((r) => `<div><span style="background:${r.palette.bg}">${art(r.id)}</span>${esc(r.id === "now" ? "Today" : r.label)}</div>`).join("")}</div>
<div class="foot"><span>Drawn in code (SVG) by Claude, an AI, under HAX team direction.</span><span>art.hax.cloud/future-traveler-eras</span></div></section>
<section class="page"><h2>The contract</h2><div class="cols"><div><h3>Rules every era passes</h3><ol>${RULES.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join("")}</ol></div>
<div><h3>The leaps, in order</h3><table>${data.leaps.map((l, i) => `<tr><td>${i + 1}</td><td><b>${l[1]}</b></td><td>${l[2]}</td><td>${recs.filter((r) => r.leap === l[0]).map((r) => esc(r.id === "now" ? "Today" : r.label)).join(", ")}</td></tr>`).join("")}</table>
<h3 style="margin-top:14pt">Eras by pillar</h3><table>${Object.entries(data.pillars).map(([id, p]) => `<tr><td><i class="dot" style="background:${p.color}"></i> <b>${p.label}</b></td><td>${recs.filter((r) => r.pillar === id).map((r) => esc(r.label)).join(", ")}</td></tr>`).join("")}<tr><td><b>All pillars</b></td><td>${recs.filter((r) => r.pillar === "all").map((r) => esc(r.id === "now" ? "Today" : r.label)).join(", ")}</td></tr></table></div></div></section>
<section class="page"><h2>Every era at a glance</h2><table><tr><th>Era</th><th>When</th><th>Leap</th><th>Pillar</th><th>Phrase</th><th>Cheat code</th></tr>${recs.map((r) => `<tr><td><b>${esc(r.id === "now" ? "Today" : r.label)}</b></td><td>${esc(r.when)}</td><td>${leapName(r.leap)}</td><td>${dots(r)} ${pillar(r)}</td><td>${esc(r.phrase)}</td><td>${esc(r.cheat.code)}</td></tr>`).join("")}</table></section>
${[0, 1].map((h) => `<section class="page"><h2>Threads through time${h ? ", continued" : ""}</h2><table><tr><th>Era</th><th>Technology</th><th>Gathering</th><th>Music</th><th>Entertainment</th></tr>${recs.slice(h ? 12 : 0, h ? 99 : 12).map((r) => `<tr><td><b>${esc(r.id === "now" ? "Today" : r.label)}</b></td><td>${esc(r.threads.tech)}</td><td>${esc(r.threads.gathering)}</td><td>${esc(r.threads.music)}</td><td>${esc(r.threads.play)}</td></tr>`).join("")}</table></section>`).join("")}
${recs.map(eraPage).join("")}
</body></html>`;
const pdf = await browser.newPage();
await pdf.setContent(book);
await pdf.evaluate(() => document.fonts.ready);
await pdf.pdf({
  path: join(out, "future-traveler-eras.pdf"),
  width: "11in",
  height: "8.5in",
  printBackground: true,
});

await browser.close();
srv.close();
console.log(`exported ${list.length} drawings, the contact sheet, eras.json and the PDF`);

// HAX across time, continued: a 1080 by 1350 poster for each Future Traveler
// era that didn't have one (haxtheweb/issues#3462).
//
// Every poster keeps the series layout: HAX, Humans + Agents = Experience,
// the Headless Authoring Experience ribbon and the seven pillars on Ubiquity.
// Each era dresses it in its own look, highlights its own pillar and carries
// its own leap and phrase from the era catalog.
//
//   the Future Traveler   ../../../future-traveler-eras/svg/future-traveler-<era>.svg
//   the words             ../../../future-traveler-eras/eras.json (records, leaps, pillars)
//   the humans            the rpg-character element
//   writes                ../social/hax_<era>_poster.png
//                         ../contact-sheet.jpg (every poster in posters.json, by series)
//
// Usage: CHROME=/path/to/chrome node era-posters.mjs [--from /path/to/webcomponents] [--only cave,rome]
//   --from  a haxtheweb/webcomponents checkout (with node_modules) to load
//           rpg-character from; without it the released element comes from the HAX CDN
//   --only  render only these eras (the contact sheet is always redrawn)
import http from "node:http";
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "../social");
const erasDir = join(here, "../../../future-traveler-eras");
const fontsDir = join(here, "node_modules/@fontsource");
const arg = (name) => {
  const at = process.argv.indexOf(name);
  return at > -1 ? process.argv[at + 1] : null;
};
const from = arg("--from") ? resolve(arg("--from")) : null;
const only = arg("--only") ? arg("--only").split(",") : null;
const CDN = "https://cdn.hax.cloud/cdn/build/es6/node_modules/";

const catalog = JSON.parse(readFileSync(join(erasDir, "eras.json"), "utf8"));
const LEAP = Object.fromEntries(catalog.leaps.map(([id, name, about]) => [id, { name, about }]));
const PILLARS = ["accessible", "efficient", "extensible", "open", "agnostic", "remixable", "sustainable"];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- each era's look ----------
// fonts: @fontsource family folders; human: rpg-character settings;
// css: rules scoped to .poster; deco: markup drawn behind everything
const ERAS = {
  cave: {
    fonts: ["amatic-sc/700"],
    human: { seed: "cave", hat: "none", item: "paintbrush" },
    kicker: "Painted by firelight",
    css: `
      .poster { background: radial-gradient(ellipse at 30% 20%, #5a4130 0, #3a2a1e 55%, #24190f 100%); color: #f0dfc2; font-family: "Amatic SC", sans-serif; }
      .hax { font-family: "Amatic SC"; font-weight: 700; font-size: 250px; color: #c2552d; letter-spacing: 12px; text-shadow: 3px 4px 0 #24190f; }
      .kicker, .sub, .eq figcaption, .phrase, .foot { font-weight: 700; letter-spacing: 3px; }
      .kicker { font-size: 40px; } .sub { font-size: 44px; color: #f2a33a; }
      .eq figcaption { font-size: 34px; } .eq .op { color: #f2a33a; font-size: 90px; }
      .ribbon { background: none; border-top: 5px dashed #c2552d; border-bottom: 5px dashed #c2552d; color: #f0dfc2; font-size: 40px; font-weight: 700; }
      .pillar { background: rgba(194,85,45,.25); border: 4px solid #c2552d; border-radius: 40px 40px 6px 6px; color: #f0dfc2; font-size: 30px; font-weight: 700; }
      .pillar.lit { background: #c2552d; color: #24190f; }
      .base { background: #c2552d; color: #24190f; font-size: 42px; font-weight: 700; border-radius: 8px; }
      .phrase { font-size: 52px; color: #f2a33a; } .foot { font-size: 30px; }
      .bulb { --bulb: #f2a33a; --bulb-ink: #f0dfc2; }`,
    deco: hands(),
  },
  egypt: {
    fonts: ["cinzel/700", "cinzel/900"],
    human: { seed: "egypt", hat: "construction", item: "hammer" },
    kicker: "Carried down the Nile",
    css: `
      .poster { background: #e8d5a3; color: #1a2b4a; font-family: "Cinzel", serif; }
      .poster::before { content: ""; position: absolute; inset: 22px; border: 10px solid #1a2b4a; outline: 6px solid #c9a227; outline-offset: -22px; }
      .band { position: absolute; left: 22px; right: 22px; height: 26px; background: repeating-linear-gradient(90deg, #1f5fa8 0 26px, #c9a227 26px 40px, #c8401f 40px 66px, #c9a227 66px 80px); }
      .band.top { top: 62px; } .band.bottom { bottom: 62px; }
      .hax { font-weight: 900; font-size: 210px; color: #1a2b4a; letter-spacing: 14px; position: relative; }
      .sun { position: absolute; left: 50%; top: 178px; width: 210px; height: 210px; margin-left: -105px; border-radius: 50%; background: #c8401f; box-shadow: 0 0 0 12px #c9a227; }
      .kicker { font-size: 26px; letter-spacing: 6px; margin-top: 70px; } .sub { font-size: 30px; color: #c8401f; letter-spacing: 4px; }
      .ribbon { background: #1f5fa8; color: #f6ead0; font-weight: 700; border-top: 6px solid #c9a227; border-bottom: 6px solid #c9a227; }
      .pillar { background: #f6ead0; border: 4px solid #1a2b4a; color: #1a2b4a; border-top: 22px solid #1f5fa8; font-weight: 700; }
      .pillar.lit { background: #c9a227; }
      .base { background: #1a2b4a; color: #e8d5a3; font-weight: 700; letter-spacing: 8px; }
      .phrase { font-size: 40px; font-weight: 700; } .foot { font-size: 22px; letter-spacing: 2px; margin-bottom: 70px; }
      .bulb { --bulb: #c9a227; --bulb-ink: #1a2b4a; }`,
    deco: `<div class="band top"></div><div class="band bottom"></div><div class="sun"></div>`,
  },
  phoenicia: {
    fonts: ["marck-script/400", "cinzel/700"],
    human: { seed: "phoenicia", hat: "pirate", item: "sack" },
    kicker: "Traded at every harbor",
    css: `
      .poster { background: linear-gradient(#efe6d6 0 62%, #1e7fa3 62% 100%); color: #2a1f3d; font-family: "Cinzel", serif; }
      .hax { font-family: "Marck Script", cursive; font-size: 250px; color: #6a2c70; line-height: .9; }
      .kicker { font-size: 26px; letter-spacing: 5px; } .sub { font-family: "Marck Script"; font-size: 54px; color: #1e7fa3; }
      .ribbon { background: #6a2c70; color: #efe6d6; font-weight: 700; }
      .pillar { background: #efe6d6; border: 4px solid #2a1f3d; color: #2a1f3d; font-weight: 700; }
      .pillar.lit { background: #6a2c70; color: #efe6d6; }
      .base { background: #2a1f3d; color: #efe6d6; font-weight: 700; letter-spacing: 8px; }
      .phrase { font-family: "Marck Script"; font-size: 60px; color: #efe6d6; } .foot { color: #efe6d6; font-size: 22px; font-weight: 700; letter-spacing: 2px; }
      .waves { position: absolute; left: 0; right: 0; bottom: 0; height: 38%; }
      .bulb { --bulb: #e9c46a; --bulb-ink: #2a1f3d; }`,
    deco: waves(),
  },
  rome: {
    fonts: ["cinzel/400", "cinzel/700", "cinzel/900"],
    human: { seed: "rome", hat: "knight", item: "envelope" },
    kicker: "Every road carries news",
    css: `
      .poster { background: linear-gradient(135deg, #f7f3ec, #e4dccf); color: #3b2a2a; font-family: "Cinzel", serif; }
      .poster::before { content: ""; position: absolute; inset: 24px; border: 4px solid #9b1c1c; }
      .hax { font-weight: 900; font-size: 220px; letter-spacing: 30px; color: #3b2a2a; text-shadow: 2px 2px 0 #fff, -2px -2px 0 rgba(0,0,0,.25); }
      .kicker { font-size: 26px; letter-spacing: 8px; } .sub { font-size: 32px; letter-spacing: 6px; color: #9b1c1c; font-weight: 700; }
      .ribbon { background: #9b1c1c; color: #f7f3ec; font-weight: 700; letter-spacing: 4px; }
      .pillar { background: repeating-linear-gradient(90deg, #f7f3ec 0 10px, #ddd3c4 10px 14px); border-left: 3px solid #b9ad9b; border-right: 3px solid #b9ad9b; color: #3b2a2a; font-weight: 700; }
      .pillar::before, .pillar::after { content: ""; position: absolute; left: -12px; right: -12px; height: 18px; background: #ddd3c4; border: 3px solid #b9ad9b; }
      .pillar::before { top: -18px; } .pillar::after { bottom: -18px; }
      .pillar span { background: rgba(247,243,236,.85); padding: 6px 0; }
      .pillar.lit { background: repeating-linear-gradient(90deg, #f5e6b0 0 10px, #c9a227 10px 14px); }
      .base { background: #3b2a2a; color: #f7f3ec; font-weight: 700; letter-spacing: 10px; margin-top: 20px; }
      .phrase { font-size: 40px; font-weight: 700; letter-spacing: 2px; } .foot { font-size: 22px; letter-spacing: 3px; }
      .bulb { --bulb: #c9a227; --bulb-ink: #3b2a2a; }`,
    deco: "",
  },
  scribes: {
    fonts: ["unifrakturmaguntia/400", "old-standard-tt/400", "old-standard-tt/700"],
    human: { seed: "scribes", hat: "education", item: "book" },
    kicker: "Copied by candlelight",
    css: `
      .poster { background: #3f2d22; color: #2b1d14; font-family: "Old Standard TT", serif; }
      .poster::before { content: ""; position: absolute; inset: 36px; background: radial-gradient(ellipse at 50% 40%, #fbf4e0, #efe2bd 75%, #e0cc9a); border: 8px double #d9ad3c; }
      .poster > * { position: relative; }
      .hax { font-family: "UnifrakturMaguntia", serif; font-size: 230px; color: #2b1d14; margin-top: 20px; }
      .hax .cap { display: inline-block; font-family: "Old Standard TT"; font-weight: 700; color: #f3e9cf; background: #1e3f8a; border: 8px solid #d9ad3c; padding: 0 22px; line-height: 1.05; margin-right: 8px; }
      .kicker { font-size: 28px; color: #b3261e; font-style: italic; margin-top: 40px; } .sub { font-size: 34px; color: #b3261e; }
      .ribbon { background: #b3261e; color: #fbf4e0; font-weight: 700; }
      .pillar { background: #fbf4e0; border: 3px solid #2b1d14; border-radius: 60px 60px 0 0; color: #2b1d14; font-weight: 700; }
      .pillar.lit { background: #d9ad3c; }
      .base { background: #1e3f8a; color: #f3e9cf; font-weight: 700; border: 4px solid #d9ad3c; }
      .phrase { font-family: "UnifrakturMaguntia"; font-size: 54px; color: #2b1d14; } .foot { font-size: 22px; margin-bottom: 40px; }
      .bulb { --bulb: #d9ad3c; --bulb-ink: #2b1d14; }`,
    deco: "",
    hax: `<span class="cap">H</span>ax`,
  },
  press: {
    fonts: ["old-standard-tt/400", "old-standard-tt/700", "bebas-neue/400"],
    human: { seed: "press", hat: "visor", item: "book" },
    kicker: "Extra! Read all about it",
    css: `
      .poster { background: #efe7d8; color: #1a1a1a; font-family: "Old Standard TT", serif; }
      .poster::before { content: ""; position: absolute; inset: 28px; border-top: 8px solid #1a1a1a; border-bottom: 8px solid #1a1a1a; }
      .hax { font-family: "Bebas Neue"; font-size: 300px; line-height: .85; color: #1a1a1a; text-shadow: 9px 6px 0 rgba(179,38,30,.85); letter-spacing: 20px; }
      .kicker { font-size: 28px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; border-bottom: 3px solid #1a1a1a; padding-bottom: 8px; }
      .sub { font-size: 30px; font-style: italic; color: #b3261e; }
      .ribbon { background: #1a1a1a; color: #efe7d8; font-family: "Bebas Neue"; font-size: 44px; letter-spacing: 6px; }
      .pillar { background: #efe7d8; border: 3px solid #1a1a1a; color: #1a1a1a; font-weight: 700; box-shadow: 6px 4px 0 #b3261e; }
      .pillar.lit { background: #b3261e; color: #efe7d8; box-shadow: 6px 4px 0 #1a1a1a; }
      .base { background: #1a1a1a; color: #efe7d8; font-family: "Bebas Neue"; font-size: 46px; letter-spacing: 12px; }
      .phrase { font-size: 40px; font-weight: 700; } .foot { font-size: 22px; }
      .bulb { --bulb: #efe7d8; --bulb-ink: #1a1a1a; }`,
    deco: "",
  },
  renaissance: {
    fonts: ["caveat/400", "caveat/700"],
    human: { seed: "renaissance", hat: "beret", item: "paintbrush" },
    kicker: "Sketch it before it's possible",
    css: `
      .poster { background: radial-gradient(ellipse at 50% 45%, #f1e2bf, #e6d2a8 60%, #cdb27e); color: #5a3a22; font-family: "Caveat", cursive; }
      .hax { font-family: "Caveat"; font-weight: 700; font-size: 250px; color: #8a3b22; font-style: italic; transform: rotate(-4deg); }
      .kicker { font-size: 42px; } .sub { font-size: 46px; color: #2f5d62; }
      .eq figcaption { font-size: 34px; }
      .ribbon { background: none; color: #8a3b22; border: 3px solid #8a3b22; font-size: 42px; font-weight: 700; transform: rotate(1deg); }
      .pillar { background: none; border: 3px solid #8a3b22; border-style: solid dashed; color: #5a3a22; font-size: 34px; font-weight: 700; }
      .pillar.lit { background: rgba(138,59,34,.18); border-style: solid; }
      .base { background: none; border: 3px solid #5a3a22; color: #5a3a22; font-size: 44px; font-weight: 700; }
      .phrase { font-size: 58px; font-weight: 700; color: #8a3b22; } .foot { font-size: 30px; }
      .sketch { position: absolute; inset: 0; }
      .bulb { --bulb: none; --bulb-ink: #8a3b22; }`,
    deco: sketch(),
  },
  wartime: {
    fonts: ["stardos-stencil/700", "bebas-neue/400"],
    human: { seed: "wartime", hat: "military", item: "wrench" },
    kicker: "Together we rebuild",
    css: `
      .poster { background: #efe3c4; color: #2c3018; font-family: "Bebas Neue", sans-serif; }
      .rays { position: absolute; inset: 0; background: repeating-conic-gradient(from 0deg at 50% 26%, #e6d6aa 0 8deg, #efe3c4 8deg 16deg); }
      .poster::after { content: ""; position: absolute; inset: 24px; border: 10px solid #4b5320; pointer-events: none; }
      .hax { font-family: "Stardos Stencil"; font-weight: 700; font-size: 250px; color: #b3261e; letter-spacing: 16px; text-shadow: 6px 6px 0 #1f2f55; }
      .kicker { font-size: 46px; letter-spacing: 6px; color: #1f2f55; } .sub { font-size: 44px; letter-spacing: 4px; color: #4b5320; }
      .eq figcaption { font-size: 32px; letter-spacing: 3px; }
      .ribbon { background: #1f2f55; color: #efe3c4; font-size: 44px; letter-spacing: 6px; }
      .pillar { background: #4b5320; color: #efe3c4; font-size: 34px; letter-spacing: 3px; }
      .pillar.lit { background: #b3261e; }
      .base { background: #1f2f55; color: #efe3c4; font-size: 50px; letter-spacing: 12px; }
      .phrase { font-size: 42px; letter-spacing: 2px; color: #b3261e; } .foot { font-size: 30px; letter-spacing: 3px; }
      .bulb { --bulb: #ffd100; --bulb-ink: #2c3018; }`,
    deco: `<div class="rays"></div>`,
  },
  genx: {
    fonts: ["special-elite/400", "bebas-neue/400"],
    human: { seed: "genx", hat: "baseball", item: "guitar" },
    kicker: "Flyer for the basement show",
    css: `
      .poster { background: #2a2a28; color: #e9e4d8; font-family: "Special Elite", monospace; }
      .xerox { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 2px, transparent 2px 5px), radial-gradient(ellipse at 30% 30%, rgba(255,255,255,.08), transparent 60%); }
      .tape { position: absolute; width: 190px; height: 54px; background: rgba(233,228,216,.55); }
      .tape.a { top: 30px; left: -30px; transform: rotate(-28deg); } .tape.b { top: 30px; right: -30px; transform: rotate(28deg); }
      .crack { position: absolute; inset: 0; }
      .hax { font-family: "Bebas Neue"; font-size: 290px; line-height: .85; color: #d22630; letter-spacing: 6px; transform: rotate(-3deg); text-shadow: -4px 0 #e9e4d8; }
      .kicker { font-size: 30px; background: #e9e4d8; color: #2a2a28; display: inline-block; padding: 4px 18px; transform: rotate(2deg); }
      .sub { font-size: 32px; color: #8a9a4a; }
      .ribbon { background: #d22630; color: #e9e4d8; transform: rotate(-1deg); }
      .pillar { background: #3a3a37; border: 3px solid #e9e4d8; color: #e9e4d8; }
      .pillar:nth-child(odd) { transform: rotate(-1.5deg); } .pillar:nth-child(even) { transform: rotate(1.5deg); }
      .pillar.lit { background: #d22630; }
      .base { background: #e9e4d8; color: #2a2a28; font-family: "Bebas Neue"; font-size: 48px; letter-spacing: 10px; }
      .phrase { font-size: 40px; } .foot { font-size: 22px; }
      .bulb { --bulb: #ffd100; --bulb-ink: #e9e4d8; }`,
    deco: `<div class="xerox"></div>${crack()}<div class="tape a"></div><div class="tape b"></div>`,
  },
  flash: {
    fonts: ["luckiest-guy/400", "roboto/700"],
    human: { seed: "flash", hat: "party", item: "phone" },
    kicker: "New episode in the lab!",
    css: `
      .poster { background: radial-gradient(circle at 50% 22%, #ffffff 0 14%, #bfe6ff 40%, #2f9bd8 100%); color: #111; font-family: "Roboto", sans-serif; }
      .burst { position: absolute; left: 50%; top: 250px; width: 900px; height: 900px; margin: -450px 0 0 -450px; background: repeating-conic-gradient(rgba(255,255,255,.35) 0 9deg, transparent 9deg 18deg); border-radius: 50%; }
      .hax { font-family: "Luckiest Guy"; font-size: 250px; color: #e5352b; -webkit-text-stroke: 10px #111; paint-order: stroke fill; text-shadow: 10px 10px 0 #111; transform: rotate(-3deg); }
      .kicker { font-family: "Luckiest Guy"; font-size: 40px; color: #fff; -webkit-text-stroke: 5px #111; paint-order: stroke fill; transform: rotate(-2deg); }
      .sub { font-family: "Luckiest Guy"; font-size: 40px; color: #111; }
      .eq figure > .art { border: 6px solid #111; border-radius: 30px; background: #fff; box-shadow: 6px 6px 0 #111; }
      .eq figcaption { font-family: "Luckiest Guy"; font-size: 30px; } .eq .op { font-family: "Roboto"; font-weight: 700; color: #fff; -webkit-text-stroke: 5px #111; paint-order: stroke fill; }
      .ribbon { background: #ffd21f; color: #111; border: 6px solid #111; border-radius: 40px; font-family: "Luckiest Guy"; font-size: 40px; box-shadow: 6px 6px 0 #111; }
      .pillar { background: linear-gradient(90deg, #fff, #dff1ff); border: 5px solid #111; border-radius: 18px; color: #111; box-shadow: 5px 5px 0 #111; }
      .pillar.lit { background: #c42b22; color: #fff; }
      .base { background: #e5352b; color: #fff; border: 6px solid #111; border-radius: 24px; font-family: "Luckiest Guy"; font-size: 48px; letter-spacing: 8px; box-shadow: 6px 6px 0 #111; }
      .phrase { font-family: "Luckiest Guy"; font-size: 42px; color: #fff; -webkit-text-stroke: 4px #111; paint-order: stroke fill; } .foot { font-size: 22px; color: #111; font-weight: 700; }
      .bulb { --bulb: #ffd21f; --bulb-ink: #111; }`,
    deco: `<div class="burst"></div>`,
  },
  future: {
    fonts: ["orbitron/500", "orbitron/900"],
    human: { seed: "future", hat: "astronaut", item: "hammer" },
    kicker: "Off into space to make dreams real",
    css: `
      .poster { background: radial-gradient(ellipse at 70% 15%, #26306e 0, #0b1030 55%, #05071a 100%); color: #e8f0ff; font-family: "Orbitron", sans-serif; }
      .stars { position: absolute; inset: 0; }
      .streaks { position: absolute; left: -100px; top: 560px; width: 1400px; height: 220px; transform: rotate(-18deg); background: linear-gradient(180deg, transparent 0 20%, rgba(188,32,75,.55) 20% 32%, transparent 32% 44%, rgba(255,210,31,.55) 44% 56%, transparent 56% 68%, rgba(47,211,224,.55) 68% 80%, transparent 80%); -webkit-mask: linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent); mask: linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent); }
      .hax { font-weight: 900; font-size: 210px; letter-spacing: 24px; color: #e8f0ff; text-shadow: 0 0 24px rgba(47,211,224,.8); }
      .kicker { font-size: 24px; letter-spacing: 6px; color: #2fd3e0; } .sub { font-size: 30px; letter-spacing: 4px; color: #ffd21f; }
      .eq figcaption { font-size: 20px; letter-spacing: 3px; }
      .ribbon { background: linear-gradient(90deg, #bc204b, #ffd21f, #2fd3e0); color: #0b1030; font-weight: 900; }
      .pillar { background: rgba(232,240,255,.08); border: 3px solid #2fd3e0; color: #e8f0ff; box-shadow: 0 0 14px rgba(47,211,224,.45); }
      .pillar.lit, .lit-all .pillar { background: rgba(47,211,224,.25); }
      .base { background: #ffd21f; color: #0b1030; font-weight: 900; letter-spacing: 12px; }
      .phrase { font-size: 34px; color: #ffd21f; } .foot { font-size: 20px; letter-spacing: 2px; }
      .bulb { --bulb: #ffd21f; --bulb-ink: #e8f0ff; }`,
    deco: `${stars()}<div class="streaks"></div>`,
  },
};

// ---------- decorations ----------
function hands() {
  const at = [[70, 150, -20], [930, 120, 18], [110, 1180, 10], [960, 1150, -14], [40, 640, 30], [1000, 700, -30]];
  const hand = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})" fill="#c2552d" opacity=".55"><ellipse cx="0" cy="18" rx="30" ry="34"/><rect x="-28" y="-46" width="11" height="48" rx="5"/><rect x="-14" y="-62" width="11" height="62" rx="5"/><rect x="0" y="-58" width="11" height="58" rx="5"/><rect x="14" y="-46" width="11" height="48" rx="5"/><rect x="24" y="0" width="11" height="34" rx="5" transform="rotate(-40 24 0)"/></g>`;
  let dots = "";
  for (let i = 0; i < 90; i++) {
    const x = (i * 241) % 1080, y = (i * 467) % 1350;
    dots += `<circle cx="${x}" cy="${y}" r="${2 + (i % 4)}" fill="${i % 3 ? "#c2552d" : "#f2a33a"}" opacity=".35"/>`;
  }
  return `<svg class="layer" viewBox="0 0 1080 1350" aria-hidden="true">${dots}${at.map((a) => hand(...a)).join("")}</svg>`;
}
function waves() {
  let d = "";
  for (let row = 0; row < 5; row++) {
    let p = `M0 ${40 + row * 100}`;
    for (let x = 0; x <= 1080; x += 90) p += ` q22 -28 45 0 t45 0`;
    d += `<path d="${p}" fill="none" stroke="#efe6d6" stroke-width="5" opacity="${0.5 - row * 0.07}"/>`;
  }
  return `<svg class="waves" viewBox="0 0 1080 513" preserveAspectRatio="none" aria-hidden="true">${d}</svg>`;
}
function sketch() {
  // construction lines in red chalk: a circle and square behind HAX, rulers, a wing
  return `<svg class="sketch" viewBox="0 0 1080 1350" aria-hidden="true" fill="none" stroke="#8a3b22" stroke-width="2" opacity=".45">
    <circle cx="540" cy="250" r="230"/><rect x="330" y="40" width="420" height="420"/><line x1="540" y1="0" x2="540" y2="520" stroke-dasharray="8 8"/><line x1="250" y1="250" x2="830" y2="250" stroke-dasharray="8 8"/>
    <path d="M40 600 q120 -120 260 -60 M40 600 l60 70 M80 580 l50 80 M130 565 l40 85 M180 556 l30 88 M230 552 l20 90"/>
    <path d="M1040 600 q-120 -120 -260 -60 M1040 600 l-60 70 M1000 580 l-50 80 M950 565 l-40 85 M900 556 l-30 88 M850 552 l-20 90"/>
    <g stroke-width="1.5">${Array.from({ length: 22 }, (_, i) => `<line x1="40" y1="${700 + i * 26}" x2="${i % 5 ? 54 : 66}" y2="${700 + i * 26}"/>`).join("")}</g>
  </svg>`;
}
function crack() {
  return `<svg class="crack" viewBox="0 0 1080 1350" aria-hidden="true" fill="none" stroke="#e9e4d8" stroke-width="2.5" opacity=".5">
    <path d="M900 140 l-60 60 l-80 -10 M840 200 l-20 90 l-70 40 M840 200 l70 60 l10 90 M820 290 l60 50 M760 190 l-70 -60 M760 190 l-40 80"/>
  </svg>`;
}
function stars() {
  let s = "";
  for (let i = 0; i < 140; i++) {
    const x = (i * 389) % 1080, y = (i * 613) % 1350, r = i % 7 === 0 ? 2.6 : 1.2;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8f0ff" opacity="${0.4 + (i % 5) / 10}"/>`;
  }
  return `<svg class="stars" viewBox="0 0 1080 1350" aria-hidden="true">${s}</svg>`;
}
const BULB = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6a19 19 0 0 0-11 34.5c2.5 2 4 4.5 4 7.5h14c0-3 1.5-5.5 4-7.5A19 19 0 0 0 32 6z" fill="var(--bulb)" stroke="var(--bulb-ink)" stroke-width="3"/><path d="M26 48h12M26 53h12M28 58h8" stroke="var(--bulb-ink)" stroke-width="3" stroke-linecap="round"/><path d="M27 30l5 6 5-6M32 36v12" fill="none" stroke="var(--bulb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- the page ----------
function poster(id) {
  const look = ERAS[id];
  const rec = catalog.records[id];
  const leap = LEAP[rec.leap];
  const traveler = readFileSync(join(erasDir, "svg", `future-traveler-${id}.svg`), "utf8")
    .replace(/<title>.*?<\/title>/, "")
    .replace(/ width="512" height="512"/, "")
    .replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"');
  const lit = rec.pillar;
  const h = look.human;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>HAX across time: ${esc(rec.label)}</title>
${look.fonts.map((f) => `<link rel="stylesheet" href="/fonts/${f}.css">`).join("")}
${rpgImport()}
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1080px; height: 1350px; overflow: hidden; }
  .poster { position: relative; width: 1080px; height: 1350px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 64px 80px; text-align: center; }
  .poster > *:not(.layer):not(.band):not(.sun):not(.waves):not(.sketch):not(.rays):not(.xerox):not(.crack):not(.tape):not(.burst):not(.stars):not(.streaks) { position: relative; }
  .layer, .band, .sun, .waves, .sketch, .rays, .xerox, .crack, .tape, .burst, .stars, .streaks { position: absolute; pointer-events: none; }
  .layer { inset: 0; }
  .hax { line-height: 1; }
  .kicker { font-size: 28px; } .sub { font-size: 32px; }
  .eq { display: flex; align-items: center; justify-content: center; gap: 26px; }
  .eq figure { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .eq figure > .art { width: 176px; height: 196px; display: grid; place-items: center; overflow: hidden; }
  .eq figure > .art > * { width: 150px; height: 150px; }
  .eq rpg-character { width: 132px !important; height: 176px !important; }
  .eq figcaption { font-size: 24px; text-transform: uppercase; letter-spacing: 2px; }
  .eq .op { font-size: 76px; line-height: 1; }
  .ribbon { width: 100%; padding: 12px 20px; font-size: 32px; text-transform: uppercase; letter-spacing: 3px; }
  .temple { width: 100%; }
  .pillars { display: flex; justify-content: space-between; gap: 18px; height: 300px; padding: 0 10px; }
  .pillar { position: relative; flex: 1; display: grid; place-items: center; font-size: 24px; text-transform: uppercase; letter-spacing: 2px; }
  .pillar span { writing-mode: vertical-rl; transform: rotate(180deg); inline-size: 270px; line-height: 1.1; text-align: center; }
  .base { margin-top: 14px; padding: 10px; font-size: 36px; text-transform: uppercase; }
  .phrase { font-size: 40px; line-height: 1.2; }
  .foot { font-size: 22px; }
  ${look.css.replace(/\n\s*/g, "\n  ")}
</style></head><body>
<main class="poster era-${id}${lit === "all" ? " lit-all" : ""}">
  ${look.deco}
  <p class="kicker">${esc(rec.when)} · ${esc(look.kicker)}</p>
  <h1 class="hax" aria-label="HAX">${look.hax || "HAX"}</h1>
  <p class="sub">${esc(rec.label)} · the leap: ${esc(leap.name)}</p>
  <div class="eq" role="img" aria-label="Humans plus agents equals experience">
    <figure><div class="art"><rpg-character seed="${h.seed}" hat="${h.hat}" item="${h.item}" literalseed height="176" width="132" reduce-motion></rpg-character></div><figcaption>Humans</figcaption></figure>
    <span class="op" aria-hidden="true">+</span>
    <figure><div class="art">${traveler}</div><figcaption>Agents</figcaption></figure>
    <span class="op" aria-hidden="true">=</span>
    <figure><div class="art bulb">${BULB}</div><figcaption>Experience</figcaption></figure>
  </div>
  <div class="temple">
    <p class="ribbon">Headless Authoring Experience</p>
    <div class="pillars" style="margin-top:${id === "rome" ? 34 : 18}px">${PILLARS.map((p) => `<div class="pillar${p === lit ? " lit" : ""}"><span>${esc(catalog.pillars[p].label)}</span></div>`).join("")}</div>
    <p class="base">Ubiquity</p>
  </div>
  <p class="phrase">${esc(rec.phrase)}</p>
  <p class="foot">With the right tools, you can build anything.<br>hax.psu.edu · hax.cloud</p>
</main>
<script type="module">
  await customElements.whenDefined("rpg-character");
  await document.fonts.ready;
  await new Promise((r) => setTimeout(r, 1200));
  globalThis.ready = true;
</script>
</body></html>`;
}
function rpgImport() {
  if (!from) return `<script type="module" src="${CDN}@haxtheweb/rpg-character/rpg-character.js"></script>`;
  const map = {
    imports: {
      lit: "/wc/node_modules/lit/index.js",
      "lit/": "/wc/node_modules/lit/",
      "lit-html": "/wc/node_modules/lit-html/lit-html.js",
      "lit-html/": "/wc/node_modules/lit-html/",
      "lit-element/": "/wc/node_modules/lit-element/",
      "@lit/reactive-element": "/wc/node_modules/@lit/reactive-element/reactive-element.js",
      "@lit/reactive-element/": "/wc/node_modules/@lit/reactive-element/",
      "@haxtheweb/": "/wc/node_modules/@haxtheweb/",
    },
  };
  return `<script type="importmap">${JSON.stringify(map)}</script><script type="module" src="/wc/node_modules/@haxtheweb/rpg-character/rpg-character.js"></script>`;
}

function sheet() {
  const cat = JSON.parse(readFileSync(join(here, "../posters.json"), "utf8"));
  const series = [];
  for (const x of cat.posters) {
    const group = series.find((g) => g.name === x.series) || series[series.push({ name: x.series, items: [] }) - 1];
    group.items.push(x);
  }
  const img = (x, h) => `<img src="/posters/${x.file}" alt="" style="height:${h}px">`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="/fonts/josefin-sans/700.css">
<style>body { margin: 0; padding: 10px 5px 12px; background: #12141c; font-family: "Josefin Sans", sans-serif; }
h2 { color: #ffd100; font-size: 34px; margin: 10px 0 8px; } .row { display: flex; flex-wrap: wrap; gap: 12px; width: 2540px; } img { display: block; }</style></head><body>
${series.map((g) => `<h2>${esc(g.name === "Scenes" ? "Bulletin board scene" : g.name)}</h2><div class="row">${g.items.map((x) => img(x, g.name === "Scenes" ? 270 : 338)).join("")}</div>`).join("")}
<script type="module">await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); globalThis.ready = true;</script></body></html>`;
}

// ---------- render ----------
const types = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff", ".png": "image/png" };
const serve = (s, root, rel) => {
  const f = join(root, rel);
  if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory()) {
    s.writeHead(404);
    return s.end();
  }
  s.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" });
  createReadStream(f).pipe(s);
};
const srv = http
  .createServer((q, s) => {
    const url = decodeURIComponent(q.url.split("?")[0]);
    if (url.startsWith("/poster/")) {
      // only an era this tool knows; the id used is ours, never the URL's
      const id = Object.keys(ERAS).find((k) => k === url.slice(8));
      if (!id) {
        s.writeHead(404);
        return s.end();
      }
      s.writeHead(200, { "content-type": "text/html" });
      return s.end(poster(id));
    }
    if (url === "/sheet") {
      s.writeHead(200, { "content-type": "text/html" });
      return s.end(sheet());
    }
    if (url.startsWith("/fonts/")) return serve(s, fontsDir, url.slice(7));
    if (url.startsWith("/posters/")) return serve(s, join(here, ".."), url.slice(9));
    if (from && url.startsWith("/wc/")) return serve(s, from, url.slice(4));
    s.writeHead(404);
    s.end();
  })
  .listen(0);
const origin = `http://localhost:${srv.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const id of Object.keys(ERAS)) {
  if (only && !only.includes(id)) continue;
  await pg.goto(`${origin}/poster/${id}`);
  await pg.waitForFunction(() => globalThis.ready === true, null, { timeout: 60000 });
  writeFileSync(join(out, `hax_${id}_poster.png`), await pg.screenshot({ type: "png" }));
  console.log(`social/hax_${id}_poster.png`);
}
// the contact sheet: every poster, grouped by series, then the scenes
await pg.setViewportSize({ width: 2550, height: 800 });
await pg.goto(`${origin}/sheet`);
await pg.waitForFunction(() => globalThis.ready === true, null, { timeout: 60000 });
await pg.screenshot({ path: join(here, "../contact-sheet.jpg"), type: "jpeg", quality: 86, fullPage: true });
console.log("contact-sheet.jpg");
await browser.close();
srv.close();

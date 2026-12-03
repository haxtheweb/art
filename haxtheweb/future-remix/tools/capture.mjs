// Capture the remixer's social media from the real page (run build.mjs first):
//   ../media/golden-NN-<name>.png  1080x1350 posters, one per golden line, each in its own era
//   ../media/future-remix-card.png 1200x630 link card (og:image)
//   ../media/future-remix.gif      a 540x675 loop, shot at poster size: the words glitch and the Future Traveler tears between eras
// Usage: CHROME=/path/to/chrome node capture.mjs   (needs ffmpeg on PATH for the GIF)
// Posters hide the controls and add the page's address; everything else is the page as it ships.
import http from "node:http";
import { execFileSync } from "node:child_process";
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../../.."); // serve the whole art repo, so the page's favicon resolves
const media = join(here, "../media");
const PAGE = "haxtheweb/future-remix/index.html";
const ADDRESS = "haxtheweb.github.io/art/haxtheweb/future-remix";

// which era each golden line is shown in
const GOLDEN_ERA = {
  "the-original": "deco",
  "the-mission": "tomorrow",
  "the-backpack": "steam",
  accessible: "now",
  efficient: "handheld",
  extensible: "polygon",
  "free-and-open": "web",
  "platform-agnostic": "neon",
  remixable: "rainbow",
  sustainable: "nouveau",
};

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => {
  const f = join(repo, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(repo) || !existsSync(f) || statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" });
  createReadStream(f).pipe(s);
}).listen(0);
const base = `http://localhost:${srv.address().port}/${PAGE}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });

// poster view: controls off, the address on, the content centered in the frame
const poster = (pg, { card = false } = {}) =>
  pg.evaluate(([address, card]) => {
    const r = document.querySelector("future-remix").shadowRoot;
    // Lit keeps the element's styles in adopted stylesheets, which win over a <style> tag, so add one more
    const st = new CSSStyleSheet();
    st.replaceSync(`
      .bar, .nav, .tag { display: none !important; }
      main { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; box-sizing: border-box; }
      .address { margin: var(--ddd-spacing-6) 0 0; font-family: var(--ddd-font-primary); font-size: var(--ddd-font-size-4xs); font-weight: var(--ddd-font-weight-bold); }
      ${card
        ? "ol, .golden { display: none !important; } main { max-width: 1040px; } h1 { font-size: 88px; } .traveler { --future-traveler-size: 220px; } .readout { font-size: 34px; }"
        : `main { max-width: 960px; }
          .traveler { --future-traveler-size: 200px; }
          .era-name { font-size: 24px; }
          h1 { font-size: 84px; }
          li { padding: 0; grid-template-columns: 112px minmax(0, 1fr); }
          .init { font-size: 92px; }
          .word { font-size: 58px; padding-block: 4px; }
          .golden { font-size: 22px; margin-top: 28px; }
          .readout { font-size: 30px; }
          .address { font-size: 20px; }
          :host([era="handheld"]) h1 { font-size: 48px; }
          :host([era="handheld"]) .init { font-size: 64px; }
          :host([era="handheld"]) .word { font-size: 34px; }
          :host([era="handheld"]) .readout { font-size: 22px; }
          :host([era="terminal"]) .word { font-size: 72px; }`}`);
    r.adoptedStyleSheets = [...r.adoptedStyleSheets, st];
    const p = document.createElement("p");
    p.className = "address";
    p.textContent = "Remix it: " + address;
    r.querySelector("main").appendChild(p);
  }, [ADDRESS, card]);
const settle = async (pg) => { await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(1800); };

// 1. posters, one per golden line
const golden = Object.keys(GOLDEN_ERA);
for (const [n, slug] of golden.entries()) {
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, colorScheme: "light" });
  await pg.goto(`${base}?golden=${slug}&era=${GOLDEN_ERA[slug]}`);
  await settle(pg);
  await poster(pg);
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: join(media, `golden-${String(n + 1).padStart(2, "0")}-${slug}.png`) });
  await pg.close();
}

// 2. link card
{
  const pg = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
  await pg.goto(`${base}?golden=the-original&era=deco`);
  await settle(pg);
  await poster(pg, { card: true });
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: join(media, "future-remix-card.png") });
  await pg.close();
}

// 3. the loop: travel through eras, landing on a golden line in each. Frames are screenshots taken
// while it plays, then joined at the rate they were taken.
{
  const dir = mkdtempSync(join(tmpdir(), "future-remix-"));
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, colorScheme: "light" });
  await pg.goto(`${base}?golden=the-original&era=now`);
  await settle(pg);
  await poster(pg);
  const stops = [["deco", "the-original"], ["steam", "the-backpack"], ["tomorrow", "the-mission"], ["neon", "platform-agnostic"], ["handheld", "efficient"], ["terminal", "remixable"], ["now", "the-original"]];
  let frame = 0;
  const shoot = async (ms) => {
    const end = Date.now() + ms;
    while (Date.now() < end) await pg.screenshot({ path: join(dir, `f${String(frame++).padStart(4, "0")}.png`) });
  };
  const start = Date.now();
  for (const [era, slug] of stops) {
    await pg.evaluate(([era, slug]) => {
      const r = document.querySelector("future-remix");
      r.setEra(era);
      const g = r.shadowRoot.querySelector("simple-fields-field[label='Golden set']");
      const id = g.itemsList.find((x) => x.text.toLowerCase().replace(/[^a-z0-9]+/g, "-").endsWith(slug)).value;
      setTimeout(() => r.pickGolden(id), 420);
    }, [era, slug]);
    await shoot(1600);
  }
  const rate = (frame / ((Date.now() - start) / 1000)).toFixed(2);
  await pg.close();
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", rate, "-i", join(dir, "f%04d.png"), "-vf", "fps=12,scale=540:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4", "-loop", "0", join(media, "future-remix.gif")]);
  rmSync(dir, { recursive: true, force: true });
  console.log(`loop: ${frame} frames at ${rate} fps`);
}

await browser.close();
srv.close();
console.log(`captured ${golden.length} posters, the card and the GIF into media/`);

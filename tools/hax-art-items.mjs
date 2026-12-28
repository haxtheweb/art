// Builds the page list for the hax-art portfolio site from this repo's
// manifest.json and the catalog below, as a JOS items file for the HAX CLI:
//
//   node tools/hax-art-items.mjs hax-art-items.json
//   cd hax-art && hax site site:items-import --items-import ../hax-art-items.json --y --no-i
//
// Images are referenced in place (raw.githubusercontent.com URLs, which this
// repo promises never to rename), so the site holds no copies of the art.
// Interactive pieces link to their GitHub Pages address.
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2];
if (!out) {
  console.error("usage: node tools/hax-art-items.mjs <out.json> | --list-images");
  process.exit(1);
}
// --list-images prints every image the site shows, one repo path per line,
// for tools/web-images.py to make web-sized copies of
const listImages = out === "--list-images";
const RAW = "https://raw.githubusercontent.com/haxtheweb/art/main/";
const PAGES = "https://haxtheweb.github.io/art/";
const REPO = "https://github.com/haxtheweb/art/blob/main/";
const TREE = "https://github.com/haxtheweb/art/tree/main/";
const raw = (p) => RAW + p.split("/").map(encodeURIComponent).join("/");
// Web-sized copies (tools/web-images.py): the hero, cards and in-page images
// use a WebP copy under web/ when there is one, so a page doesn't download
// multi-megabyte originals to show them a few hundred pixels wide. The
// originals keep their paths and every page links the full-size file.
const shown = new Set();
const webCopy = (file, width) => {
  shown.add(file);
  const copy = `web/${file.replace(/\.[^./]+$/, "")}-${width}w.webp`;
  return existsSync(path.join(root, copy)) ? raw(copy) : raw(file);
};
// a card's image, given as a raw URL (or a manifest url), as its 800px copy
const cardImage = (url) => {
  if (typeof url !== "string" || url.indexOf(RAW) !== 0) {
    return url || "";
  }
  return webCopy(decodeURIComponent(url.substring(RAW.length)), 800);
};
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));

// ---------- small HTML helpers (HAX-capable tags only) ----------
const image = (file, alt, caption) =>
  `<media-image source="${webCopy(file, 1600)}" alt="${esc(alt)}"${caption ? ` caption="${esc(caption)}"` : ""}></media-image>`;
const p = (text) => `<p>${text}</p>`;
const cta = (link, label) => `<simple-cta link="${esc(link)}" label="${esc(label)}"></simple-cta>`;
const links = (pairs) =>
  `<ul>${pairs.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join("")}</ul>`;
const facts = (rows) =>
  `<ul>${rows.filter((r) => r[1]).map(([k, v]) => `<li><strong>${esc(k)}:</strong> ${esc(v)}</li>`).join("")}</ul>`;
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " ");
// cards pointing to pages elsewhere on the site (a section's interactives, its posters)
const cards = (rows) =>
  `<collection-list>${rows
    .map(
      (c) =>
        `<collection-item line1="${esc(c.title)}" line2="${esc(c.line)}" url="${esc(c.url)}" image="${esc(cardImage(c.image))}" alt="${esc(c.alt)}"${c.tags ? ` tags="${esc(c.tags)}"` : ""}></collection-item>`,
    )
    .join("")}</collection-list>`;

let order = 0;
const items = [];
// a page's indent is one more than its parent's, so sections can nest
const depth = {};
function add(item) {
  depth[item.id] = item.parent ? depth[item.parent] + 1 : 0;
  items.push({
    id: item.id,
    title: item.title,
    slug: item.slug,
    parent: item.parent || null,
    indent: depth[item.id],
    order: item.order !== undefined ? item.order : order++,
    description: item.description || "",
    metadata: {
      published: item.published !== false,
      // left out of the menu, still linked (the Privacy page)
      ...(item.hideInMenu ? { hideInMenu: true } : {}),
      image: cardImage(item.image),
      // a comma-separated string, as `hax site node:add --tags` writes it;
      // older HAXcms runtimes still call tags.split()
      tags: (item.tags || []).join(","),
    },
    content: item.content,
  });
  return item.id;
}

// ---------- the catalog of interactive pieces ----------
// Every playable piece lives under Interactives. The Future Traveler and
// rpg-character sections point to the ones they star in with cards.
const interactives = [
  {
    id: "future-remix",
    title: "F.U.T.U.R.E. Remix",
    star: "future-traveler",
    still: "haxtheweb/future-remix/media/golden-01-the-original.png",
    alt: "The Future Traveler in his 1920s roaring twenties look beside F.U.T.U.R.E. in gold, on black and gold deco, spelling out Fearlessly Unpacking Tomorrow's Ultra Rad Eurekas. A chip reads Top 3: The Original.",
    text: "Why is he the Future Traveler? Swap any word of F.U.T.U.R.E. and it is still a sentence, travel through his eras and the page changes with him, or pick one of the golden ten: the top 3 and one for each pillar. Built from real HAX elements, with posters and a GIF ready for social media.",
    line: "Swap any word of his name; every mix is a sentence.",
    play: PAGES + "haxtheweb/future-remix/",
    source: TREE + "haxtheweb/future-remix",
    tags: ["interactive"],
  },
  {
    id: "future-traveler-view",
    title: "Future Traveler View",
    star: "future-traveler",
    still: "haxtheweb/future-traveler-view/media/future-traveler-view-still.png",
    alt: "Six era scenes in a grid, each with the Future Traveler's helmet and goggles in that era's style: a steam-age bill with brass gears, a deco sunburst, the World of Tomorrow with a rainbow and a rocket, a synthwave grid in neon rain, a green handheld screen, and terminal code rain.",
    text: "Put on the Future Traveler's hat in front of your camera and the goggles go on, showing how every piece of the page is made. Opt in to become a pixel Future Traveler that talks when you do, or stand in an animated scene from any era. The camera never leaves your browser.",
    line: "Put on his hat in front of your camera and the goggles go on.",
    play: PAGES + "haxtheweb/future-traveler-view/",
    source: TREE + "haxtheweb/future-traveler-view",
    tags: ["interactive"],
  },
  {
    id: "rpg-glitch",
    title: "RPG Glitch",
    star: "rpg-character",
    still: "haxtheweb/rpg-glitch/media/rpg-glitch.gif",
    // cards show a still: the loop is 1.4 MB, and its own page plays it
    card: "haxtheweb/rpg-glitch/media/rpg-glitch-still.png",
    alt: "A pixel rpg-character on an 80s CRT over a synthwave grid, tearing into cyan and magenta slices and reassembling in a new costume, captioned hax_the_web, the future is remixable.",
    text: "The rpg-character on an 80s CRT, glitching between versions of itself. Click for a new character with a costume, pet, mood and pose from the element's wardrobe. Every character gets a link and a HAX embed code.",
    line: "Click for a new character, glitching on an 80s CRT.",
    play: PAGES + "haxtheweb/rpg-glitch/",
    source: TREE + "haxtheweb/rpg-glitch",
    tags: ["interactive"],
  },
  {
    id: "hax-the-web-game",
    title: "HAX the Web",
    star: "rpg-character",
    still: "haxtheweb/hax-the-web-game/media/01-title.png",
    alt: "Title screen: the rpg-character inside a ring of hex links above a HAX THE WEB banner and a blinking PRESS START.",
    text: "A 16-bit title screen and speed run. Race an rpg-character through the web, jumping into glowing badges that each teach one piece of HAX, then read the run report.",
    line: "A 16-bit speed run through 12 pieces of HAX.",
    play: PAGES + "haxtheweb/hax-the-web-game/",
    source: TREE + "haxtheweb/hax-the-web-game",
    tags: ["game"],
  },
  {
    id: "hax-of-the-web",
    title: "HAX of the Web",
    star: "rpg-character",
    still: "haxtheweb/hax-of-the-web/poster.png",
    alt: "Arcade title screen: a pixel-art zombie pirate girl in front of a haunted house under a full moon, beside dripping horror letters reading HAX of the Web, with PRESS START below.",
    text: "A Halloween arcade title screen starring the rpg-character's zombie pirate girl (the element's zpg seed). Type cheat codes, ask Merlin, or press start to drop into a real HAXcms site and edit it.",
    line: "A Halloween arcade title screen; press start into a real HAXcms site.",
    credit: "A homage to the title screen of a 1990s light-gun zombie arcade game. Its art, audio and text are all original.",
    play: PAGES + "haxtheweb/hax-of-the-web/",
    also: [["https://hax-of-the-web.surge.sh/", "Also live on surge"]],
    source: TREE + "haxtheweb/hax-of-the-web",
    tags: ["game"],
  },
  {
    id: "hax-the-web-intro",
    title: "HAX The Web opening titles",
    star: "hax",
    still: "presentation-materials/hax-the-web-intro/media/stills/title-lock.jpg",
    alt: "HAX / THE / WEB in red neon pixel letters, with a light bar over the A and bars flanking THE.",
    text: "A 30-second neon title sequence. Credits tell the HAX story from a napkin in 2015 to hundreds of courses while red neon letters drift by, then lock into the HAX / THE / WEB mark. Play, pause, scrub, or read every credit as text.",
    line: "A 30-second neon title sequence of the HAX story.",
    credit: "A fan homage to the synth-scored opening titles of a 1980s-set TV series. The letters, credits and type are HAX's own.",
    play: PAGES + "presentation-materials/hax-the-web-intro/",
    label: "Watch the opening titles",
    source: TREE + "presentation-materials/hax-the-web-intro",
    tags: ["film"],
  },
  {
    id: "episode-xxvi",
    title: "Episode XXVI: Return of the Open Web",
    star: "hax",
    still: "presentation-materials/episode-xxvi/episode-xxvi-crawl.jpg",
    alt: "A starfield with gold text tilted back into space: Episode XXVI, Return of the Open Web, the opening of a crawl about HAX in 2026.",
    text: "A space-opera opening crawl that catches people up on HAX: where it came from, the web standards it stands on, and where it is in 2026. It ends on a Join the Rebellion card. Viewers with reduced motion get a static, readable version.",
    line: "A space-opera crawl that catches you up on HAX in 2026.",
    credit: "A parody of the classic sci-fi film opening crawl. The text and the synthesized fanfare are original, and no footage, logo or score is used.",
    play: PAGES + "presentation-materials/episode-xxvi/",
    label: "Watch Episode XXVI",
    source: TREE + "presentation-materials/episode-xxvi",
    tags: ["film"],
  },
];
// who stars in each piece, as the tag the Interactives grid filters by
const STAR = { "future-traveler": "Future Traveler", "rpg-character": "rpg-character", hax: "HAX" };
// RPG me is its own app at rpg.art.hax.cloud; it sits with the interactives
// because it is one, and the rpg-character section points to it
const rpgMe = {
  id: "rpg-me",
  title: "RPG me",
  star: "rpg-character",
  still: "haxtheweb/rpg-glitch/media/rpg-glitch-still.png",
  alt: "A pixel rpg-character on an 80s CRT over a synthwave grid.",
  line: "Make the character that is you across HAX.",
};
const cardOf = (x) => ({ title: x.title, line: x.line, url: x.id, image: raw(x.card || x.still), alt: x.alt, tags: STAR[x.star] });

// ---------- home ----------
add({
  id: "home",
  title: "HAX art",
  slug: "home",
  description: "Art and media from the HAX project, browsed with HAX.",
  image: raw("future-traveler/funny-traveler-15.png"),
  content: [
    p("Art and media from <a href=\"https://haxtheweb.org\">HAX</a>: open-source tools that let anyone create, remix and publish on the web without needing to understand the web. This portfolio is itself a HAXsite, built with the HAX CLI, and every image on it is pulled straight from the <a href=\"https://github.com/haxtheweb/art\">haxtheweb/art</a> repository."),
    image("future-traveler/funny-traveler-15.png", "The Future Traveler: red helmet with a HAX band, cyan goggles and a green backpack with a lightbulb, chin on his arms, in front of a white starburst in a red circle.", "The Future Traveler, HAX's official mascot, in his classic pose."),
    `<h2>Browse</h2>`,
    links([
      ["interactives", "Interactives: every game, toy and playable piece in one place"],
      ["future-traveler", "Future Traveler: HAX's mascot, his story, his eras and his logo"],
      ["rpg-character", "rpg-character: HAX's remixable pixel character and everything made with it"],
      ["media", "Media and making: posters, talks, brand assets, how to use the art and how to make more"],
    ]),
    `<h2>Play something</h2>`,
    cards([interactives[0], interactives[2], interactives[3]].map(cardOf)),
    p("<strong>Dream it, remix it, have it, share it.</strong> <strong>Dream, remix, own, share, endlessly.</strong>"),
    p("Building with HAX instead? The CLI, site API and agent skills are on <a href=\"https://hax.cloud/developers\">HAX for developers</a>."),
  ].join("\n"),
});

// ---------- Interactives ----------
add({
  id: "interactives",
  title: "Interactives",
  slug: "interactives",
  description: "Every game, toy and playable piece from HAX in one place.",
  image: raw("haxtheweb/future-remix/media/golden-01-the-original.png"),
  content: p("Everything here plays in your browser: remix the Future Traveler's name, put on his goggles, glitch an rpg-character, race through the web, or watch HAX's story told as opening titles. Each page has a still, the story behind the piece and a button to play it. Filter by kind: interactive, tool, game or film."),
});
const playPage = (x) =>
  add({
    id: x.id,
    parent: "interactives",
    title: x.title,
    slug: x.id,
    description: x.text,
    image: raw(x.still),
    tags: [...x.tags, STAR[x.star]],
    content: [
      image(x.still, x.alt),
      p(x.text),
      x.credit ? p(`<em>${esc(x.credit)}</em>`) : "",
      x.play ? cta(x.play, x.label || `Play ${x.title}`) : "",
      links([...(x.also || []), [x.source, "Files, alt text and credits on GitHub"]]),
    ].filter(Boolean).join("\n"),
  });
interactives.slice(0, 2).forEach(playPage);
add({
  id: "rpg-me",
  parent: "interactives",
  title: "RPG me",
  slug: "rpg-me",
  description: "Make the character that is you across HAX, in a stand-alone tool at rpg.art.hax.cloud.",
  image: raw(rpgMe.still),
  tags: ["tool", STAR["rpg-character"]],
  content: [
    p("RPG me is one of the tools of the HAX art movement: a character builder for the <code>rpg-character</code>. Pick a base, face, hair, clothes, skin, hat and more, and RPG me gives you a character code and a link that rebuild the character that stands for you across HAX, on any page that loads HAX."),
    `<rpg-character seed="HAX" walking=""></rpg-character>`,
    p("RPG me is its own app, at its own address: rpg.art.hax.cloud. It lives here because it is part of the art; it runs on its own so you can share it, link to it and come back to it. Its old address, rpg-me.hax.cloud, takes you there."),
    cta("https://rpg.art.hax.cloud/", "Open RPG me"),
    links([["https://github.com/haxtheweb/rpg-me", "rpg-me on GitHub"], ["rpg-glitch", "RPG Glitch: its links open in RPG me"]]),
  ].join("\n"),
});
interactives.slice(2).forEach(playPage);

// ---------- Future Traveler ----------
const wt = manifest.future_traveler;
const publicWT = wt.filter((x) => !x.third_party_reference);
add({
  id: "future-traveler",
  title: "Future Traveler",
  slug: "future-traveler",
  description: "HAX's mascot and logo: his story, what makes him him, his eras, his variants and his logo.",
  image: raw("future-traveler/funny-traveler-15.png"),
  content: [
    `<h2>His story</h2>`,
    p("The Future Traveler is HAX's official mascot and its logo. He traveled to the future to bring our ideas to life. He moves through time, from exploring Egypt to 8-bit worlds, taking the best ideas of each era and carrying them forward so they can improve every space we work in. He has seen a future where data flows like water, and he is trying to bring it back so everyone can see what he sees as possible."),
    p("He is a variant of the <a href=\"rpg-character\">rpg-character</a>, itself a caricature of HAX's creator, who wears a goofy hat with steampunk goggles and sees the future. His messages include <strong>Dream it, remix it, have it, share it.</strong> and <strong>Dream, remix, own, share, endlessly.</strong>"),
    `<h2>What makes him him</h2>`,
    facts([
      ["Red helmet with HAX across it", "He wears the project's name."],
      ["Steampunk goggles", "Seeing. He lends you the view; the lenses light when you look."],
      ["The lightbulb, Eureka!", "The idea, at the moment it arrives."],
      ["Green backpack", "Every idea he has collected, from every era, which he draws on to build the future."],
    ]),
    p("Any era, any medium, but always the helmet with HAX on it, the goggles and the lightbulb. Always call him the Future Traveler; older names like World Traveler are retired. Colors: red, deep green, cyan and warm yellow. Tone: playful, never snarky."),
    `<h2>He stars in</h2>`,
    cards([
      ...interactives.filter((x) => x.star === "future-traveler").map(cardOf),
      { title: "HAX across time posters", line: "The pillars told once per era, from cave walls to a ubiquitous future.", url: "poster-1880s", image: raw("haxtheweb/posters/social/hax_1880s_poster.png"), alt: "The HAX across time poster for the 1880s steam age.", tags: "Posters" },
      { title: "World of Tomorrow posters", line: "One poster for each HAX pillar.", url: "poster-tomorrow-all", image: raw("haxtheweb/posters/social/hax_tomorrow_all_poster.png"), alt: "The World of Tomorrow poster for ubiquity, with all seven pillars.", tags: "Posters" },
    ]),
    `<h2>More about him</h2>`,
    links([
      ["https://github.com/haxtheweb/praw/blob/main/FUTURE-TRAVELER.md", "His full story and what each part of him means (PRAW)"],
      ["https://github.com/haxtheweb/issues/issues/3462", "The era contract: what every era of him carries, and the eras still to come"],
      [TREE + "future-traveler", "Character sheet, story and how to make new on-model variants on GitHub"],
      ["https://github.com/haxtheweb/webcomponents/blob/master/elements/hax-network-bar/lib/hax-future-traveler.js", "The code that draws his eras in the HAX network bar"],
    ]),
  ].join("\n"),
});

// ---------- Future Traveler: across time ----------
// The era contract (haxtheweb/issues#3462): the write-up and gallery on
// Across time, then one page per era to play, hear and read. Everything
// comes from future-traveler-eras/eras.json, which
// future-traveler-eras/tools/export.mjs exports from the HAX code. The
// playable parts are the site's own <future-traveler-era> and
// <future-traveler-eras-gallery> (hax-art/custom/src), which load the
// released eras; each page keeps a still of him for when they can't.
const ERAS = "future-traveler-eras/";
const eraCat = JSON.parse(await readFile(path.join(root, ERAS, "eras.json"), "utf8"));
const SOUNDBOARD = "https://webcomponents.hax.cloud/elements/haxcms-elements/demo/goggles-soundboard.html";
const CONTRACT = eraCat.contract;
const recs = eraCat.records;
// oldest first: the future comes after today
const eraIds = Object.keys(recs).filter((id) => id !== "now");
const timeline = [...eraIds.slice(0, eraIds.indexOf("future")), "now", ...eraIds.slice(eraIds.indexOf("future"))];
const eraName = (id) => (id === "now" ? "Today" : recs[id].label);
const pillarName = (r) => (r.pillar === "all" ? "All pillars" : eraCat.pillars[r.pillar].label);
const leapName = (id) => (eraCat.leaps.find((l) => l[0] === id) || [id, id])[1];
const entryFor = (id) => eraCat.eras.find((x) => x.id === `future-traveler-${id === "tomorrow" ? "tomorrow-ubiquity" : id}`);
const RULES = [
  ["Pillar", "No era, callback or feature ships without naming the HAX pillar it serves. Everything traces back to purpose."],
  ["Leap", "Each era names its leap in how people share ideas, from a fixed list that ends at co-construct."],
  ["Gathering", "Every cultural callback (music, screens, games) is something people gathered around."],
  ["Five parts", "The helmet with HAX on it, the goggle band, the lenses and the lightbulb are always there, with the lens centers fixed, so the goggles line up in every era."],
  ["The tear belongs to the time machine", "One shared tear between eras, which never inverts or flashes. Today is the one era that remixes the others, a block at a time."],
  ["Sound is opt in", "Nothing plays until you press it, every sound has a caption, and every sound is made in the browser, so there is nothing to license."],
  ["Motion", "Every era stills for visitors who ask for less motion, and nothing changes more than three times a second."],
  ["Cheat code", "One uppercase word in the developer commands that travels to the era and plays one short effect that ends by itself."],
  ["Goggles", "The era tints the goggles and voices the system's sounds, and has names you can say: \"Future, travel to...\"."],
];
add({
  id: "future-traveler-eras",
  parent: "future-traveler",
  title: "Across time",
  slug: "future-traveler-eras",
  description: "The Future Traveler across human history: every era he carries an idea forward from, its HAX pillar, its leap and where people gathered.",
  image: raw(ERAS + "contact-sheet.jpg"),
  content: [
    p("The Future Traveler reaches back across human history and carries the best ideas forward, as the pillars of a bright, vibrant, accessible, open, fun and remixable future where we build knowledge and tools together. Each era names the leap it made in how people share ideas, the HAX pillar it stands on, and where people gathered. Open any era to play with him there and hear what HAX sounds like in that time."),
    `<future-traveler-eras-gallery></future-traveler-eras-gallery>`,
    cta(raw(ERAS + "future-traveler-eras.pdf"), "Download the full write-up (PDF)"),
    `<h2>The contract every era keeps</h2>`,
    `<ol>${RULES.map(([k, v]) => `<li><strong>${esc(k)}.</strong> ${esc(v)}</li>`).join("")}</ol>`,
    image(ERAS + "contact-sheet.jpg", `The Future Traveler icon in all ${eraCat.eras.length} versions on dark gray, from the icon as it ships through cave walls, Egypt, Phoenicia, Rome, scribes, the press and the Renaissance, the steam age to the web, to the future we build, with the 1960s world of tomorrow in each pillar color.`, "Every era at a glance."),
    p("He is drawn in code (SVG) by Claude, an AI, under HAX team direction, in the HAX network bar, where hovering today remixes him through every era and a click keeps the next one."),
    links([
      [CONTRACT, "The era contract on GitHub"],
      [SOUNDBOARD, "The soundboard: every era's sounds in one place"],
      [TREE + "future-traveler-eras", "SVG and PNG files, alt text and the catalog on GitHub"],
      [eraCat.source, "The code that draws them"],
      [eraCat.registry, "Every era's record in code"],
    ]),
  ].join("\n"),
});
timeline.forEach((id) => {
  const r = recs[id];
  const x = entryFor(id);
  const png = ERAS + "png/" + x.id + ".png";
  const name = eraName(id);
  add({
    id: `era-${id}`,
    parent: "future-traveler-eras",
    title: name,
    slug: `era-${id}`,
    description: `${r.phrase} ${r.innovation.then}`,
    image: raw(png),
    tags: [r.kind === "medium" ? "medium" : "era", r.pillar === "all" ? "all pillars" : r.pillar],
    content: [
      `<future-traveler-era era="${esc(id)}"></future-traveler-era>`,
      p(`<strong>${esc(r.phrase)}</strong>`),
      `<h2>Then</h2>`,
      p(esc(r.innovation.then)),
      `<h2>Carried forward</h2>`,
      p(esc(r.innovation.now)),
      `<h2>The record</h2>`,
      facts([
        ["When", r.when],
        ["Kind", r.kind === "medium" ? "A dated technology style" : "A period of history"],
        ["Pillar", pillarName(r)],
        ["Leap", `${leapName(r.leap)}: ${(eraCat.leaps.find((l) => l[0] === r.leap) || [])[2] || ""}`],
        ["Technology", r.threads.tech],
        ["Gathering", r.threads.gathering],
        ["Music", r.threads.music],
        ["Entertainment", r.threads.play],
        ["Eureka! light", r.traveler.bulb],
        ["Medium", r.medium],
        ["Motion", r.traveler.motion],
        ["Cheat code", `${r.cheat.code}: ${r.cheat.effect}`],
        ["Say", (r.goggles.spoken || []).map((w) => `"Future, travel to ${w}"`).join(", ")],
      ]),
      image(png, x.alt, `${name}, as a still.`),
      x.third_party_reference
        ? p(`<strong>Review before promoting.</strong> Follows ${esc(x.third_party_reference)}. See <a href="${REPO}LICENSING.md">LICENSING.md</a>.`)
        : "",
      links([
        [`${SOUNDBOARD}?era=${id}`, `Hear ${name} on the soundboard`],
        ["future-traveler-eras", "Every era, and the contract"],
        [x.url, "SVG file"],
        [x.png, "PNG file"],
        ...(x.after_poster ? [[REPO + x.after_poster, "Its poster"]] : []),
        [CONTRACT, "The era contract"],
      ]),
    ].filter(Boolean).join("\n"),
  });
  // the world of tomorrow comes once per pillar, under its own page
  if (id === "tomorrow") {
    eraCat.eras
      .filter((t) => t.era === "tomorrow")
      .forEach((t) => {
        const tp = ERAS + "png/" + t.id + ".png";
        add({
          id: t.id.replace("future-traveler-", "era-"),
          parent: "era-tomorrow",
          title: t.title,
          slug: t.id.replace("future-traveler-", "era-"),
          description: t.alt,
          image: raw(tp),
          tags: ["pillar", t.pillar],
          content: [
            image(tp, t.alt),
            facts([
              ["Era", "1960s world of tomorrow"],
              ["Pillar", eraCat.pillars[t.pillar].label],
              ["Size", "24 by 24 grid SVG, 512 × 512 px PNG"],
            ]),
            t.third_party_reference
              ? p(`<strong>Review before promoting.</strong> Follows ${esc(t.third_party_reference)}. See <a href="${REPO}LICENSING.md">LICENSING.md</a>.`)
              : "",
            links([
              ["era-tomorrow", "The world of tomorrow: play it and hear it"],
              [t.url, "SVG file"],
              [t.png, "PNG file"],
              ...(t.after_poster ? [[REPO + t.after_poster, "Its poster"]] : []),
            ]),
          ].filter(Boolean).join("\n"),
        });
      });
  }
});
// a look the contract replaced keeps its page, pointing to what it became
(eraCat.deprecated || []).forEach((x) => {
  const png = ERAS + "png/" + x.id + ".png";
  const now = x.superseded_by ? x.superseded_by.replace("future-traveler-", "era-") : "future-traveler-eras";
  add({
    id: x.id.replace("future-traveler-", "era-"),
    parent: "future-traveler-eras",
    title: `${x.title} (earlier look)`,
    slug: x.id.replace("future-traveler-", "era-"),
    description: x.alt,
    image: raw(png),
    tags: ["era"],
    content: [
      image(png, x.alt),
      p(`An earlier look of his. It became <a href="${now}">${esc(x.superseded_by ? eraName(x.superseded_by.replace("future-traveler-", "")) : "a new era")}</a>; the files stay where they are.`),
      links([
        [x.url, "SVG file"],
        [x.png, "PNG file"],
      ]),
    ].join("\n"),
  });
});

// ---------- Future Traveler: variants ----------
add({
  id: "future-traveler-variants",
  parent: "future-traveler",
  title: "Variants",
  slug: "future-traveler-variants",
  description: "The Future Traveler in every style: badges, icons, pixel art, paper craft, scenes and more.",
  image: raw("future-traveler/contact-sheet.jpg"),
  content: [
    p("Remixing is the point, so he has been drawn many ways: a paper cut, a sticker, a pixel sprite, a toy, a comic. The variants change the style and the setting, never the helmet, the goggles, the lightbulb or the backpack. Filter the grid by what each one is best for."),
    p(`Most variants are AI-generated remixes of the original human-made character. A few riff closely on other creators' work; those are left off this site and flagged in <a href="${REPO}manifest.json">manifest.json</a>.`),
    links([[TREE + "future-traveler", "All files and the contact sheet on GitHub"]]),
  ].join("\n"),
});
const wtPage = (x, parent, published) => {
  const n = x.id.slice(-2);
  add({
    id: x.id,
    parent,
    published,
    title: x.title,
    slug: `future-traveler-${n}`,
    description: x.alt,
    image: x.url,
    tags: [x.role, ...x.styles.filter((s) => s !== x.role)],
    content: [
      image(x.file, x.alt),
      facts([
        ["Variant", `#${n}`],
        ["Best for", label(x.role)],
        ["Style", x.styles.map(label).join(", ")],
        ["Setting", label(x.setting)],
        ["Size", `${x.width} × ${x.height} px`],
        ["Notes", x.notes],
      ]),
      x.third_party_reference
        ? p(`<strong>Review before promoting.</strong> ${esc(x.third_party_reference)}. See <a href="${REPO}LICENSING.md">LICENSING.md</a>.`)
        : "",
      links([
        [x.url, "Full-size file"],
        [REPO + x.file, "View on GitHub"],
      ]),
    ].filter(Boolean).join("\n"),
  });
};
publicWT.forEach((x) => wtPage(x, "future-traveler-variants", true));

// ---------- Future Traveler: logo and icons ----------
const LOGO = "future-traveler-logo/";
add({
  id: "future-traveler-logo",
  parent: "future-traveler",
  title: "Logo and icons",
  slug: "future-traveler-logo",
  description: "The Future Traveler as HAX's logo: the platform icon in every size, the badge and the helmet mark.",
  image: raw(LOGO + "png/logo-512.png"),
  content: [
    p("The Future Traveler is the logo that represents the HAX platform. The <code>hax:future-traveler</code> icon comes in every size favicons, web app manifests and app installers need, with ready-to-copy sets for the HAXcms site boilerplate, the HAXcms platform pages and the desktop app. Start with the SVG."),
    image(LOGO + "png/logo-512.png", "The Future Traveler logo: his red helmet with HAX across it, goggles with cyan lenses and a lightbulb on a stalk.", "The platform logo, as it ships."),
    p("When there is no room for all of him, the short form is the goggles: the two lenses. A lightbulb on its own is not HAX, since a bulb by itself means a tip everywhere else."),
    links([
      [raw(LOGO + "svg/logo.svg"), "Logo SVG"],
      [raw(LOGO + "svg/logo-on-white.svg"), "Logo SVG on white"],
      [TREE + "future-traveler-logo", "Every size, and the sets for HAXcms and the desktop app, on GitHub"],
    ]),
  ].join("\n"),
});
// the badge and the helmet mark are his logo forms, so they sit here, not with the brand assets
const logoForms = [
  ["future-traveler-badge", "Future Traveler badge", "haxtheweb/HAX.psu Future traveler-circle.png", "Circular badge: the Future Traveler in a red HAX helmet and cyan goggles peeking over his arms in front of a red and white starburst, lightbulb glowing.", "badge"],
  ["helmet-mark", "Helmet mark", "haxtheweb/hax-full.png", "The Future Traveler's red HAX helmet and glowing cyan goggles peeking over folded arms, on white.", "logo", "Black-background version: hax.png."],
];
const assetPage = (parent) => ([id, title, file, alt, tag, note]) =>
  add({
    id,
    parent,
    title,
    slug: id,
    description: alt,
    image: raw(file),
    tags: [tag],
    content: [image(file, alt), note ? p(esc(note)) : "", links([[raw(file), "Full-size file"], [REPO + file, "View on GitHub"]])].filter(Boolean).join("\n"),
  });
logoForms.forEach(assetPage("future-traveler-logo"));

// ---------- Select your era shirt ----------
const SHIRT = "haxtheweb/select-your-era-shirt/";
add({
  id: "select-your-era-shirt",
  parent: "future-traveler",
  title: "Select your era shirt",
  slug: "select-your-era-shirt",
  description: "A black t-shirt design: the Future Traveler in all 23 eras, as an arcade character select screen.",
  image: raw(SHIRT + "select-your-era-shirt-on-black.jpg"),
  tags: ["merch"],
  content: [
    image(SHIRT + "select-your-era-shirt-on-black.jpg", "A pixel-lettered character select screen on black, titled Select your era. A large center tile marked 1P shows the Future Traveler today with his bulb lit; 22 smaller tiles around him show every other era, from cave walls to the future, marked 2P. Below: With the right future, you can build anything."),
    p("Every era of the Future Traveler on one black shirt, laid out like an arcade character select screen. Today is in the middle with his bulb lit, and the rest run in time order from cave walls to the future."),
    cta(raw(SHIRT + "select-your-era-shirt.png"), "Get the print file (transparent PNG)"),
    p("The background is transparent, so it prints on black shirts only: the era names are white. Laid out in code by Claude, an AI, under HAX team direction."),
    links([
      ["future-traveler-eras", "Meet every era"],
      [TREE + "haxtheweb/select-your-era-shirt", "Files, alt text and credits on GitHub"],
    ]),
  ].join("\n"),
});

// ---------- rpg-character ----------
add({
  id: "rpg-character",
  title: "rpg-character",
  slug: "rpg-character",
  description: "HAX's remixable pixel character, and everything made with it.",
  image: raw("haxtheweb/rpg-glitch/media/rpg-glitch-still.png"),
  content: [
    p("The <code>rpg-character</code> is a HAX web component: a little pixel character built from a seed, with hats, costumes, pets and more. The same seed always makes the same character, so a name or a code is all it takes to bring yours anywhere HAX runs. The Future Traveler is one of its variants. Here is one, live on this page:"),
    `<rpg-character seed="btopro" hat="knight" walking=""></rpg-character>`,
    `<h2>Play with it</h2>`,
    cards([rpgMe, ...interactives.filter((x) => x.star === "rpg-character")].map(cardOf)),
    `<h2>Made with it</h2>`,
    p("Media that stars the character, below. Every piece uses the element's own art."),
    links([["https://github.com/haxtheweb/webcomponents/tree/main/elements/rpg-character", "rpg-character on GitHub"]]),
  ].join("\n"),
});
const rpgMedia = [
  {
    id: "hax-morph",
    title: "HAX Morph",
    still: "haxtheweb/hax-morph/media/hax-morph.gif",
    alt: "Pixel text reads HAX, then breaks apart into rainbow pixel blocks, scanline tears and streams of ones and zeros with rpg-characters flashing through the static, rebuilding as Headless Authoring Experience, back to HAX, then Human, Agent, Experience, with the H, A and X lit in teal.",
    text: "HAX decays into Headless Authoring Experience, back to HAX, then into Human, Agent, Experience. Every transition breaks down into pixel blocks and bit noise, with rpg-characters thrown into the static.",
    source: TREE + "haxtheweb/hax-morph",
    tags: ["gif"],
  },
  {
    id: "wanted-poster",
    title: "WANTED: HAX",
    still: "haxtheweb/wanted-poster/hax-wanted-poster-wall.jpg",
    alt: "A weathered old-west wanted poster tacked to a dark wall: WANTED HAX, aka The Open Web Outlaw, with an engraved-style rpg-character in a cowboy hat and a $0 reward because the source is free for any who fork it.",
    text: "An old-west wanted poster for the Open Web Outlaw, starring the rpg-character in its cowboy hat. The reward is $0, because the source is already free for anyone who forks it.",
    source: TREE + "haxtheweb/wanted-poster",
    tags: ["poster"],
  },
];
rpgMedia.forEach((x) =>
  add({
    id: x.id,
    parent: "rpg-character",
    title: x.title,
    slug: x.id,
    description: x.text,
    image: raw(x.still),
    tags: x.tags,
    content: [image(x.still, x.alt), p(x.text), links([[x.source, "Files, alt text and credits on GitHub"]])].join("\n"),
  }),
);

// ---------- Media and making ----------
add({
  id: "media",
  title: "Media and making",
  slug: "media",
  description: "Posters, talks and brand assets, how to use the art, and how to make more.",
  image: raw("haxtheweb/posters/contact-sheet.jpg"),
  content: [
    p("The rest of the collection, and the how-to: the poster campaign, diagrams and explainers for talks, HAX's brand assets, how you may use any of it, and how to add something new."),
    links([
      ["posters", "Posters: the HAX campus and social campaign"],
      ["talks", "Talks and explainers: diagrams and videos for presentations"],
      ["brand", "Brand assets: wordmarks, stickers, banners and flyers"],
      ["use-the-art", "Use the art: attribution, licensing and hotlinking"],
      ["make-more", "Make more: add a variant, an era, a poster or an interactive"],
    ]),
  ].join("\n"),
});

// ---------- Posters ----------
// One page per poster in haxtheweb/posters/posters.json. Stills are in git;
// video, GIF and 11x17 print files are assets on the GitHub release the
// catalog names, so those links work once that release is published.
const POSTERS = "haxtheweb/posters/";
const posterCat = JSON.parse(await readFile(path.join(root, POSTERS, "posters.json"), "utf8"));
const asset = (name) => (posterCat.release_assets.find((a) => a.file === name) || {}).url;
const SERIES_TAG = {
  "HAX across time": "across-time",
  "Game consoles": "consoles",
  "The Quest": "quest",
  "World of Tomorrow pillars": "tomorrow",
  "Stage select": "stage-select",
  Scenes: "scene",
};
const PILLAR_NAME = {
  accessible: "Accessible",
  efficient: "Efficient",
  extensible: "Extensible",
  open: "Free and Open",
  agnostic: "Platform Agnostic",
  remixable: "Remixable",
  sustainable: "Sustainable",
};
add({
  id: "posters",
  parent: "media",
  title: "Posters",
  slug: "posters",
  description: "The HAX campus and social campaign: posters across time, console homages, the Quest and the World of Tomorrow.",
  image: raw(POSTERS + "social/hax_tomorrow_all_poster.png"),
  content: [
    p("Posters for the HAX campus and social campaign. HAX brings the best ideas of every era into the future, so the series travels from cave walls to a ubiquitous future, through console start-up screens and a Game Boy battle against THE VOID, to a World of Tomorrow poster for each HAX pillar. Each poster is a 1080×1350 still for social posts; the original 23 also come as a 5-second video, a GIF and an 11×17 print."),
    image(POSTERS + "contact-sheet.jpg", "Every HAX poster grouped by series: HAX across time, game consoles, the Quest, World of Tomorrow pillars, stage select, and the bulletin board scene.", "The whole campaign at a glance."),
    links([
      [TREE + "haxtheweb/posters", "Stills, alt text and the catalog on GitHub"],
      [posterCat.release, "Videos, GIFs and print PDFs (GitHub release)"],
    ]),
  ].join("\n"),
});
posterCat.posters.forEach((x) => {
  const pillar = x.id.startsWith("tomorrow_") ? x.id.slice("tomorrow_".length) : null;
  const stage = pillar && PILLAR_NAME[pillar] ? asset(`hax_stage_${pillar}_full.mp4`) : null;
  add({
    id: `poster-${x.id.replace(/_/g, "-")}`,
    parent: "posters",
    title: x.title,
    slug: `poster-${x.id.replace(/_/g, "-")}`,
    description: x.alt,
    image: x.url,
    tags: [SERIES_TAG[x.series] || "poster"],
    content: [
      image(POSTERS + x.file, x.alt),
      facts([
        ["Series", x.series],
        ["Size", `${x.width} × ${x.height} px`],
      ]),
      x.note ? p(`<strong>Review before promoting.</strong> ${esc(x.note)} See <a href="${REPO}LICENSING.md">LICENSING.md</a>.`) : "",
      stage ? p(`See the ${esc(PILLAR_NAME[pillar])} pillar in action in its 42-second stage video, recorded on the live haxtheweb.org.`) : "",
      links([
        [x.url, "Full-size still"],
        ...(x.video ? [[x.video, "Video (MP4)"]] : []),
        ...(x.gif ? [[x.gif, "GIF"]] : []),
        ...(x.print_11x17 ? [[x.print_11x17, "11×17 print (PDF)"]] : []),
        ...(stage ? [[stage, `${PILLAR_NAME[pillar]} stage video (MP4)`]] : []),
        [REPO + POSTERS + x.file, "View on GitHub"],
      ]),
    ].filter(Boolean).join("\n"),
  });
});
add({
  id: "poster-videos",
  parent: "posters",
  title: "Campaign videos",
  slug: "poster-videos",
  description: "Pillar stage videos, student stories, the logo sting and console start-up intros.",
  image: raw(POSTERS + "social/hax_stage_select_poster.png"),
  tags: ["video"],
  content: [
    p("Videos from the campaign that don't have a poster of their own. They live on the GitHub release, not in git."),
    `<h2>Pillar stages</h2>`,
    p("An 8-bit stage select, a power card, a live demo recorded on the real haxtheweb.org, and a stage-clear card, 42 seconds each. Every stage also comes as four separate segment files on the release."),
    links(Object.entries(PILLAR_NAME).map(([k, v]) => [asset(`hax_stage_${k}_full.mp4`), v])),
    `<h2>Stories</h2>`,
    links([
      [asset("hax_story_generic.mp4"), "Three students find HAX Lab, learn by doing and ride into the future (fictional)"],
      [asset("hax_story_real.mp4"), "Jimmy Kane, Winston White and Zach Dodson: from HAX Lab to Ford, IBM and Penn State"],
    ]),
    `<h2>Logo sting and console intros</h2>`,
    links([
      [asset("hax_logo_sting.mp4"), "Rolling H cube logo sting"],
      ...["gameboy", "gba", "playstation", "wii", "hacker"].map((k) => [asset(`hax_intro_${k}.mp4`), `Start-up intro: ${{ gameboy: "Game Boy", gba: "Game Boy Advance", playstation: "PlayStation", wii: "Wii", hacker: "Hacker (ASCII)" }[k]}`]),
    ]),
    p("<em>The console intros are homages to well-known start-up screens: review them before official promotion.</em>"),
  ].join("\n"),
});

// ---------- Talks ----------
add({
  id: "talks",
  parent: "media",
  title: "Talks and explainers",
  slug: "talks",
  description: "Diagrams and explainers for presentations.",
  image: raw("presentation-materials/hax-in-a-minute/media/stills/05-lift-off.png"),
  content: p("Diagrams and explainers for talks about HAX. The PNGs are ready for slides; the explainer comes as a page, a video, GIFs and a deck. The opening titles and Episode XXVI are with the <a href=\"interactives\">interactives</a>."),
});
add({
  id: "hax-in-a-minute",
  parent: "talks",
  title: "HAX in under a minute",
  slug: "hax-in-a-minute",
  description: "A one-minute doodle explainer of HAX.",
  image: raw("presentation-materials/hax-in-a-minute/media/stills/05-lift-off.png"),
  tags: ["explainer"],
  content: [
    image("presentation-materials/hax-in-a-minute/media/hax-in-a-minute.gif", "Whiteboard doodle explainer of HAX in five scenes, ending with five rockets labeled Docs, Portfolio, Website, Blog and Course lifting off through falling stars."),
    p("A whiteboard-doodle explainer in five scenes: what HAX is, why the ecosystem is powerful, how the magic script makes later pages faster, the seven community pillars, and what you will launch. Its cast are real <code>rpg-character</code> combinations."),
    cta(PAGES + "presentation-materials/hax-in-a-minute/", "Watch HAX in under a minute"),
    links([[TREE + "presentation-materials/hax-in-a-minute", "MP4, GIFs, PPTX and stills on GitHub"]]),
  ].join("\n"),
});
const talks = [
  ["by-the-numbers", "HAX by the numbers", "presentation-materials/3.png", "HAX by the numbers, 2015 to 2025: six colored icons with counts, including 675, 53, 29, 44, 247, 567, 67,515 and 14.", "diagram"],
  ["hax-history", "HAX history", "presentation-materials/HAX history.png", "Dense timeline of HAX history on a black background, with many small yellow lightbulb markers and labeled icons along a horizontal line.", "diagram"],
  ["legend", "Legend", "presentation-materials/Legend.png", "Legend for the HAX diagrams on black: icons for developers, projects and end users, each with its role.", "diagram"],
  ["class-club-lab", "Class, club, lab", "presentation-materials/class-club-lab-pipeline.png", "Venn diagram of three overlapping circles labeled Class, Club and Lab.", "diagram"],
];
talks.forEach(([id, title, file, alt, tag]) =>
  add({
    id,
    parent: "talks",
    title,
    slug: id,
    description: alt,
    image: raw(file),
    tags: [tag],
    content: [image(file, alt), links([[raw(file), "Full-size file"], [REPO + file, "View on GitHub"]])].join("\n"),
  }),
);

// ---------- Brand ----------
add({
  id: "brand",
  parent: "media",
  title: "Brand assets",
  slug: "brand",
  description: "Wordmarks, stickers, banners, flyers and logo explorations.",
  image: raw("haxtheweb/HAX.psu Future traveler-circle.png"),
  content: [
    p("HAX wordmarks, stickers, banners and flyers. The Future Traveler's own logo, badge and helmet mark are with <a href=\"future-traveler-logo\">him</a>. The vector logo is <a href=\"" + REPO + "HAXLogo.svg\">HAXLogo.svg</a>; layered source files (.psd, .ai) live in the <a href=\"" + TREE + "haxtheweb\">haxtheweb</a> folder on GitHub."),
  ].join("\n"),
});
const brand = [
  ["hax-the-web-sticker", "HAX the Web sticker", "haxtheweb/hax-the-web-sticker_v1-2.png", "Die-cut sticker: the h-a-x THE WEB wordmark in chunky black pixel letters between pixel curly braces, with a white border.", "sticker", "Transparent version: hax-the-web-sticker-v1-2-transparent.png."],
  ["hax-wordmark", "h-a-x THE WEB wordmark", "haxtheweb/2019-08-14_13-05-52.png", "The h-a-x THE WEB wordmark in black pixel letters between pixel curly braces.", "logo"],
  ["logo-explorations", "Logo explorations", "haxtheweb/117737906-d7618480-b1c8-11eb-8971-0885bdedd853.png", "Sheet of HAX logo sketches: the letters H, A and X stacked as black pixel blocks in several arrangements, some with THE and WEB tucked in.", "logo", "Seven sheets in all, in the haxtheweb folder (the files named 117737906 to 117737916)."],
  ["pattern-banner", "Pattern banner", "haxtheweb/Asset 1.png", "Wide gray banner of hexagons scattered with small pixel icons: hats, lightning bolts, molecules and tiny characters.", "banner"],
  ["web-inar-banner", "h-a-x THE WEB-INAR banner", "haxtheweb/HAX Eventbrite.jpg", "Event banner: h-a-x THE WEB-INAR in white pixel letters between pixel braces on a dark hexagon pattern.", "banner"],
  ["hax-camp-poster", "HAX Camp poster", "haxtheweb/haxcampposter.jpg", "HAX Camp event poster with the h-a-x THE WEB wordmark over a photo of a stone university tower, followed by event details.", "poster"],
  ["contribute-flyer", "Contribute flyer", "presentation-materials/haxflyer.jpeg", "Dark flyer titled Contribute to HAX the Web, explaining what HAX is, common use cases, the project in action and how to contribute, with QR codes.", "poster"],
  ["video-thumbnails", "Video thumbnails", "haxtheweb/Creating web components.png", "Video thumbnail: HAX THE WEB ADVENTURE in bold red, white and purple letters over a black and white photo, with a red starburst badge.", "banner", "More in the haxtheweb folder: developer.png and how to use.png."],
];
brand.forEach(assetPage("brand"));

// ---------- Use the art ----------
add({
  id: "use-the-art",
  parent: "media",
  title: "Use the art",
  slug: "use-the-art",
  description: "Attribution, licensing and hotlinking.",
  image: raw("future-traveler/funny-traveler-30.jpeg"),
  content: [
    `<h2>Attribution</h2>`,
    p("HAX (haxtheweb), <a href=\"https://github.com/haxtheweb/art\">https://github.com/haxtheweb/art</a>"),
    `<h2>License</h2>`,
    p(`The proposal is CC BY 4.0 for art HAX created; see <a href="${REPO}LICENSING.md">LICENSING.md</a>. The interactive homages credit what inspired them on their own pages. A few Future Traveler variants riff closely on other creators' characters or brands; those aren't shown here and are flagged in <a href="${REPO}manifest.json">manifest.json</a> for review before promotion.`),
    `<h2>Hotlinking</h2>`,
    p("Every image on this site is a raw GitHub URL, such as <code>" + raw("future-traveler/funny-traveler-15.png") + "</code>. File names in the repo are kept stable, so these links rarely change."),
    `<h2>How this was made</h2>`,
    p("Most Future Traveler variants are AI-generated remixes of the original human-made character. The interactive pieces (F.U.T.U.R.E. Remix, Future Traveler View, RPG Glitch, the HAX the Web game, HAX of the Web, the opening titles and Episode XXVI), HAX Morph, the wanted poster, HAX in under a minute, the era icons and the poster campaign were made with an AI assistant (Claude) under HAX team direction. HAX's own writing and brand marks are not AI-generated."),
    p(`Want to add something? See <a href="make-more">Make more</a>.`),
  ].join("\n"),
});

// ---------- Make more ----------
// how to add to the collection: the rules from AGENTS.md, by kind of piece
add({
  id: "make-more",
  parent: "media",
  title: "Make more",
  slug: "make-more",
  description: "How to add a Future Traveler variant, an era, a poster or an interactive piece to the collection.",
  image: raw("future-traveler/contact-sheet.jpg"),
  content: [
    p(`Everything here lives in <a href="https://github.com/haxtheweb/art">haxtheweb/art</a>. Add to it with a pull request: a person reviews and merges every change. <a href="${REPO}AGENTS.md">AGENTS.md</a> has the full rules, for people and for AI agents.`),
    `<h2>The rules that keep it working</h2>`,
    `<ul><li><strong>Never rename or delete a file.</strong> Other sites link straight to these paths. Add new files instead.</li><li><strong>Keep him on-model.</strong> Any style, any era, but always the red helmet with HAX on it, the goggles, the lightbulb and the backpack.</li><li><strong>Be honest about how it was made.</strong> Say when a piece was made with AI, and never present generated art as hand-drawn.</li><li><strong>Credit what inspired a homage</strong>, and mark it for review before it is used in official promotion.</li><li><strong>Write alt text</strong> for every image.</li><li><strong>Link by GitHub address</strong>, never by a path on your own computer.</li></ul>`,
    `<h2>A Future Traveler variant</h2>`,
    p(`Name the style and the setting, keep the on-model features, and add the image as the next numbered file in <code>future-traveler/</code>, with an entry in <code>manifest.json</code>: its alt text, what it is best for, its styles and where it came from. The <a href="${TREE}future-traveler">character sheet</a> has a prompt to start from.`),
    `<h2>A new era</h2>`,
    p(`His eras are drawn in code in the HAX network bar, <a href="https://github.com/haxtheweb/webcomponents/blob/master/elements/hax-network-bar/lib/hax-future-traveler.js">hax-future-traveler.js</a> in haxtheweb/webcomponents. Add the era there, then export it into <code>future-traveler-eras/</code> here. Draw him the way that time would have, goggles and lamp included.`),
    `<h2>An interactive piece or a poster</h2>`,
    p(`Give it its own folder under <code>haxtheweb/</code> with a README, a still and alt text, and build it from real HAX elements where you can. If it is generated by a script, commit the script and edit that, not what it makes. Put big videos on a GitHub release instead of in git. Then add it to this site's catalog.`),
    `<h2>Add it to this site</h2>`,
    p(`This site is built from <code>tools/hax-art-items.mjs</code>. Add your piece to the right section there and run <code>tools/rebuild-hax-art.sh</code> with the HAX CLI; never edit the site's pages by hand.`),
  ].join("\n"),
});

// ---------- About, Contact, Privacy ----------
// the trust pages every HAX starter site has: About at the end of the menu,
// Contact under it, Privacy left out of the menu and linked from Contact
add({
  id: "about",
  title: "About",
  slug: "about",
  description: "What this site is and who makes it.",
  content: "<p>HAX art collects the art and media of the HAX project: its interactive pieces, the Future Traveler mascot, the rpg-character, brand assets, posters and materials from talks, browsed with HAX itself.</p><p>How you may reuse the art is described in <a href=\"https://github.com/haxtheweb/art/blob/main/LICENSING.md\">LICENSING.md</a>; some pieces reference other works, and that file says which.</p><p>It is made by the HAX project (HAXTheWeb), an open-source effort to let anyone author, remix and publish on the web without needing to learn how the web works. This site is itself a HAX site; <a href=\"https://github.com/haxtheweb/art\">its source is on GitHub</a>.</p><p>To see how every part of HAX connects, visit <a href=\"https://hax.cloud/\">hax.cloud</a>. To get in touch, use the <a href=\"contact\">Contact</a> page.</p>",
});
add({
  id: "contact",
  parent: "about",
  title: "Contact",
  slug: "contact",
  description: "How to reach the people who make HAX.",
  content: "<p>Want to use the art, or have an idea for a new piece? Here is how to reach the people who make HAX.</p><ul><li><strong>Chat:</strong> the <a href=\"https://discord.gg/aCGxmRHEJP\">HAX Discord</a> is the quickest way to reach us.</li><li><strong>Bugs and ideas:</strong> open an issue in <a href=\"https://github.com/haxtheweb/issues\">haxtheweb/issues</a>, the one queue for every part of HAX.</li><li><strong>Email:</strong> <a href=\"mailto:hax@psu.edu\">hax@psu.edu</a></li><li><strong>Security:</strong> report a vulnerability privately through <a href=\"https://github.com/haxtheweb/issues/security/advisories\">GitHub security advisories</a>.</li></ul><p><a href=\"privacy\">How we handle what you send us</a></p>",
});
add({
  id: "privacy",
  parent: "about",
  title: "Privacy",
  slug: "privacy",
  description: "What this site keeps about you, in plain words.",
  hideInMenu: true,
  content: "<p>What this site keeps about you, in plain words.</p><h2>Your choices</h2><privacy-choices></privacy-choices><h2>What this site keeps</h2><p>Your choices are kept in this browser only. This site sets no other cookies, runs no analytics and has no trackers of its own.</p><h2>Hosting</h2><p>The service that hosts this site keeps ordinary request logs, such as the address a request came from, as every web host does.</p><h2>Videos and other embeds</h2><p>Videos from YouTube or Vimeo and content from other companies wait until you allow that company. Each one asks where it appears, and you can change your answer above.</p><h2>What you send us</h2><p>When you email us, post in the HAX Discord or open a GitHub issue, we use what you send only to answer you and to improve HAX. Discord and GitHub keep what you post under their own privacy policies.</p><h2>Questions</h2><p>Ask us through the <a href=\"contact\">Contact</a> page.</p>",
});

// Future Traveler variants flagged third_party_reference in manifest.json are
// left out; the interactive homages are in, each crediting its inspiration.
// A static HAXsite serves site.json as-is, so an unpublished page would still
// be public: leave a page out rather than marking it unpublished.

if (listImages) {
  // the hero and the logo, set by tools/rebuild-hax-art.sh
  shown.add("future-traveler/funny-traveler-08.png");
  shown.add("future-traveler/funny-traveler-15.png");
  console.log([...shown].join("\n"));
  process.exit(0);
}
await writeFile(out, JSON.stringify(items, null, 2));
console.log(`wrote ${items.length} pages (${items.filter((i) => !i.metadata.published).length} unpublished) to ${out}`);

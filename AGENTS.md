# AGENTS.md: guide for LLMs and coding agents

This repo holds artwork for **HAX** (HAXtheweb, https://haxtheweb.org), an open-source ecosystem for authoring and publishing web content without needing to understand the web. Start here, then read `manifest.json` (machine-readable catalog) and `future-traveler/README.md` (the mascot's story).

## What's here

| Path | What it is |
|---|---|
| `hax-art/` | Portfolio HAXsite (glossy-portfolio-theme) that browses this repo's art by raw GitHub URL. Live at https://art.hax.cloud/ (Vercel, rooted at `hax-art/`, built by `hax-art/vercel.json`, which the rebuild keeps: Vercel runs the HAX CLI's `site:build-static` and serves `_static/`, so every page is real HTML and unknown paths get the site's 404). Generated: edit `tools/hax-art-items.mjs` and run `tools/rebuild-hax-art.sh`, never hand-edit `hax-art/site.json` or `hax-art/pages/`. Its own code is in `hax-art/custom/src/` (the goggles, and the Future Traveler era pages' playable parts; the HAX network bar comes from the platform's network-bar plugin, turned on by the site's own plugin list `hax-art/_config/plugins/enabled.json` that the rebuild writes); after changing it run `npm install && npm run build` in `hax-art/custom/` and commit `custom/build/custom.es6.js` (the rebuild keeps both). The folder follows the HAXcms site folder contract ([site-contract.json](https://github.com/haxtheweb/haxcms-nodejs/blob/main/src/boilerplate/site-contract.json)); retired paths such as `theme/` stay out. The HAX CLI commits to this repo as it runs; squash before a PR. Deployed with the rest of the repo by `.github/workflows/pages.yml`. |
| `future-traveler/` | 37 variants of the **Future Traveler**, HAX's official mascot (formerly called *World Traveler* or *World Changer*; always use Future Traveler now). Files are named `funny-traveler-NN.(png\|jpeg)`. |
| `haxtheweb/` | HAX brand assets: logos, stickers, banners, thumbnails, GIFs, how-to graphics, and layered source files (`.psd`, `.ai`). |
| `haxtheweb/rpg-glitch/` | Interactive page: the `rpg-character` glitching on an 80s CRT, with shareable rpg-me-compatible links. Its `rpg-character/` folder is a copy of the element's art from `webcomponents` main; refresh it with `tools/sync-art.sh`, don't hand-edit it. |
| `haxtheweb/future-traveler-view/` | Interactive page: the `future-traveler-ar` element (camera, hat and goggles detection, the real HAX goggles, opt-in pixel face and era scenes), loaded from the HAX CDN so it always runs the released element. Change the element in `webcomponents`, not here; this folder is only the page, its README and a still rendered from the element's scene code. |
| `haxtheweb/future-remix/` | Interactive page: F.U.T.U.R.E. Remix, the Future Traveler's backronym as six swappable words in DDD, with `future-terminal-text` glitches and his eras; a named golden ten and `?golden=` / `?era=` share links. `future-remix.js` and `vendor/` are built from `tools/future-remix.js` by `tools/build.mjs` (published `@haxtheweb` packages), and `media/` (posters, link card, GIF; alt text in `media.json`) by `tools/capture.mjs`; edit the tools, not the outputs. For promos and social posts, not product copy. |
| `haxtheweb/hax-morph/` | HAX Morph: a looping GIF where HAX glitches into Headless Authoring Experience, back to HAX, then into Human, Agent, Experience, with `rpg-character` sprites in the glitches. `media/` is built by `tools/render.py` and `sprites/` by `tools/sprites.mjs` (from `webcomponents` main); edit the tools, not the outputs. |
| `haxtheweb/hax-the-web-game/` | HAX the Web: a 16-bit attract-mode game where the `rpg-character` collects 12 pieces of HAX lore, then gets a run report. `index.html` is built from `tools/template.html` by `tools/build.mjs`; edit the template, not the built page. |
| `haxtheweb/hax-of-the-web/` | HAX of the Web: a Halloween arcade title-screen homage (parody format, review before official promotion) with the `rpg-character` zombie pirate girl, Merlin cheat codes, and a playable HAXcms site in `play/` (`haxcms-site-builder` in demo mode, nothing saves). `index.html`, `app.js`, `hax-elements.js` and both `.htaccess` files are built from `tools/template.html` by `tools/build.mjs`; edit the template, not the built files. |
| `haxtheweb/posters/` | HAX campus and social poster campaign: 34 posters (HAX across time from cave walls to a ubiquitous future, console homages, the Quest vs THE VOID, World of Tomorrow pillars, stage select) plus a bulletin board scene, as 1080×1350 stills with alt text in `posters.json`. The era posters and the contact sheet are rendered by `tools/era-posters.mjs`; edit that, not the stills. **Videos, GIFs and 11×17 print PDFs are not in git**: they are assets on the `media-2026-11` GitHub release, linked from `posters.json` and the folder README. Put new large media on a release, not in a commit. |
| `presentation-materials/` | Diagrams for talks (HAX history, legend, class-club-lab pipeline), `hax-in-a-minute/`: a one-minute doodle explainer with MP4, GIF, PPTX and stills, `episode-xxvi/`: a space-opera opening crawl (HTML) about HAX in 2026, and `hax-the-web-intro/`: a 30-second neon opening-titles homage (interactive page plus stills; parody, review before official promotion). |
| `future-traveler-icons/` | Icon concepts for the mascot (sticker, paper sticker, paper cut) in DDD colors, with a demo where his lightbulb glows on hover/focus. **Concepts, not in use.** The SVGs and `index.html` are generated by `tools/future-traveler-icons.py`; edit that, not the built files. Cataloged in `manifest.json` under `other_groups`. |
| `future-traveler-eras/` | The Future Traveler in every era of the **era contract** ([haxtheweb/issues#3462](https://github.com/haxtheweb/issues/issues/3462)): 23 eras and styles from cave walls to a ubiquitous future, plus the 1960s world of tomorrow in every pillar color, as SVG and PNG, a contact sheet, `eras.json` (alt text and each era's full record: pillar, leap, phrase, threads, sounds, cheat code) and `future-traveler-eras.pdf` (the write-up). **In use.** Exported by `future-traveler-eras/tools/export.mjs` from the network bar's code in `webcomponents` (`hax-future-traveler.js`, `hax-future-traveler-registry.js`, `haxcms-goggles-eras.js`); change those and export again, don't hand-edit the files. The art site's Across time page and one page per era (`era-<id>`, with the era to play and hear) are generated from `eras.json`; their playable parts are `hax-art/custom/src/future-traveler-era.js` and `future-traveler-eras-gallery.js`. The retired 1990s snapback keeps its files, listed as deprecated. Cataloged in `manifest.json` under `other_groups`. |
| `future-traveler-logo/` | **The logo that represents the HAX platform**: the `hax:future-traveler` icon in every size favicons, manifests and app installers need, with ready-to-copy sets for the HAXcms site boilerplate, the HAXcms platform pages and the desktop app. In use as their default icon. Generated by `tools/future-traveler-logo.py`; edit that, not the built files. |
| `web/` | **Web-sized copies** (WebP, and a JPEG for the art site's hero, which is also its social card) of every image the `hax-art` site shows, at the same paths as the originals: `web/<path>-<width>w.webp`. The site uses them for its hero, logo, cards and in-page images so pages don't download multi-megabyte originals; every page still links the full-size file. Generated by `tools/web-images.py` (the rebuild runs it); edit that, not the files. Originals are never renamed or replaced. |
| `HAXLogo.svg` | Primary vector logo. |
| `manifest.json` | Catalog of every Future Traveler image: alt text, style tags, setting, size, third-party flags. |
| `llms.txt` | Short index for LLM crawlers. |
| `LICENSING.md` | Reuse terms (proposed CC BY 4.0 for art; read the third-party caveat). |

Use `future-traveler/contact-sheet.jpg` to see the first 36 variants in one image before opening individual files.

## The one-paragraph version

The Future Traveler is HAX's official mascot: a fun, slightly silly time traveler in a red helmet with a "HAX" visor band, steampunk goggles with cyan lenses, a green backpack, and a lightbulb on a stalk. He traveled to the future to bring our ideas to life, collecting the best ideas of every era and carrying them forward so everyone can see what's possible: a world where data flows like water. He is a caricature of the creator of HAX, via the `rpg-character` lineage. His messages include **Dream it, remix it, have it, share it.** and **Dream, remix, own, share, endlessly.** In HAX terms: people should be able to author, remix and publish with a well-structured voice online without needing to learn how the web works.

## How to use this art when you help a human

- **Explaining HAX:** use the traveler as the friendly face. Pair an image with one plain sentence: *HAX lets you create, remix and publish web content without needing to understand the web.*
- **Pick by role** (the `role` field in the manifest): `badge` (circular starburst, best for avatars and social), `icon` (helmet-only, best for small sizes), `rpg`/`card`/`game` (playful, for community and events), `comic` (web metaphors), `time-travel` (era-hopping), `merch` (mockups).
- **Default look** for anything on-brand: `future-traveler/funny-traveler-15.png` (classic burst). Platform logo, app icon or favicon: `future-traveler-logo/` (start with `svg/logo.svg`).
- **Always write alt text.** Start from the manifest's `alt` field and adapt it to the page's purpose.
- **Don't invent lore.** If you're asked what something "means" and the answer isn't in `future-traveler/README.md`, say you're not sure rather than guessing.

## Rules for contributing to this repo

1. **Don't rename or delete existing files unless a maintainer asks.** External sites hotlink these paths. Add new files; deprecate in `manifest.json`. When a rename does happen, update every reference in this repo (including `manifest.json`, `llms.txt` and the generated `hax-art/` site) and in [PRAW](https://github.com/haxtheweb/praw) in the same change.
2. **New traveler variants:** use the next number (`funny-traveler-37.*`), then add a manifest entry (`id`, `file`, `url`, `alt`, `role`, `styles`, `setting`, `width`, `height`, `bytes`, `canon`, `third_party_reference`, `reuse`, `notes`).
3. **Be honest about provenance.** Most variants are AI-generated remixes of the original human-made character. Say so; never present generated art as hand-drawn. Several variants deliberately parody other works (see `third_party_reference`).
4. **Keep the on-model features** (see "Character sheet" in `future-traveler/README.md`).
5. **Open a PR, don't push to `main`.** Describe which files each change touches. A human reviews and merges.
6. **No machine-specific paths** in docs or scripts; link by GitHub URL.
7. Source files (`.psd`, `.ai`) are large binaries; don't re-export or recompress them.

## Known gaps

- `haxtheweb/` and `presentation-materials/` are not yet cataloged image by image.
- The repo `LICENSE` is still Apache-2.0; the art licensing change in `LICENSING.md` is proposed, not final.

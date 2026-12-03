# F.U.T.U.R.E. Remix

Why is he the **Future** Traveler? Remix it and see. Every letter of F.U.T.U.R.E. is a word you can swap, and every mix is still a sentence. Travel through his eras and the whole page changes with him: the Future Traveler tears into the era's drawing, and each word scrambles in with HAX's terminal glitch.

Open it: https://haxtheweb.github.io/art/haxtheweb/future-remix/

The backronym is for fun: promotional videos, slide decks and social posts. It is not what his name means (he went to the future to bring our ideas to life; see [`FUTURE-TRAVELER.md` in PRAW](https://github.com/haxtheweb/praw/blob/main/FUTURE-TRAVELER.md#future-for-fun)).

## How the words work

Each letter holds one part of speech, so any mix reads as a sentence: **F** is how, the first **U** is the doing, **T** is whose or what kind, the second **U** and **R** describe, and **E** is the things. The lists are 5, 4, 5, 4, 5 and 4 words long. They read 545454, and they make 8,000 sentences.

| Letter | Words |
| --- | --- |
| F | Fearlessly, Freely, Forever, Fondly, Fiercely |
| U | Unpacking, Unlocking, Uniting, Upcycling |
| T | Tomorrow's, Timeless, Time-Traveled, Today's, Tiny |
| U | Ultra, Ubiquitous, Universal, Unfinished |
| R | Rad, Remixable, Radiant, Rapid, Renewable |
| E | Eurekas, Education, Experiences, Extensions |

## The golden ten

The top 3, then one for each pillar. Pick them by name from **Golden set** in the toolbar, or step through them with **Next golden**. Each link opens the line in the era its poster uses.

| Golden | F.U.T.U.R.E. | Link | Poster |
| --- | --- | --- | --- |
| Top 3: The Original | Fearlessly Unpacking Tomorrow's Ultra Rad Eurekas | [1920s roaring twenties](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=the-original&era=deco) | [`golden-01-the-original.png`](media/golden-01-the-original.png) |
| Top 3: The Mission | Forever Unlocking Timeless Ubiquitous Remixable Education | [1960s world of tomorrow](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=the-mission&era=tomorrow) | [`golden-02-the-mission.png`](media/golden-02-the-mission.png) |
| Top 3: The Backpack | Forever Unpacking Time-Traveled Ubiquitous Radiant Eurekas | [1880s steam age](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=the-backpack&era=steam) | [`golden-03-the-backpack.png`](media/golden-03-the-backpack.png) |
| Pillar: Accessible | Fondly Uniting Today's Universal Radiant Experiences | [Today](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=accessible&era=now) | [`golden-04-accessible.png`](media/golden-04-accessible.png) |
| Pillar: Efficient | Fiercely Unpacking Tiny Ultra Rapid Experiences | [Handheld, four greens](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=efficient&era=handheld) | [`golden-05-efficient.png`](media/golden-05-efficient.png) |
| Pillar: Extensible | Fearlessly Unlocking Tomorrow's Unfinished Rad Extensions | [32-bit polygons](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=extensible&era=polygon) | [`golden-06-extensible.png`](media/golden-06-extensible.png) |
| Pillar: Free and open | Freely Unlocking Today's Ubiquitous Rad Education | [1990s early web](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=free-and-open&era=web) | [`golden-07-free-and-open.png`](media/golden-07-free-and-open.png) |
| Pillar: Platform agnostic | Fearlessly Uniting Timeless Ubiquitous Radiant Experiences | [1980s cyberpunk](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=platform-agnostic&era=neon) | [`golden-08-platform-agnostic.png`](media/golden-08-platform-agnostic.png) |
| Pillar: Remixable | Fearlessly Upcycling Time-Traveled Unfinished Remixable Eurekas | [1970s rainbow](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=remixable&era=rainbow) | [`golden-09-remixable.png`](media/golden-09-remixable.png) |
| Pillar: Sustainable | Forever Upcycling Tiny Ultra Renewable Experiences | [1900s modern marvel](https://haxtheweb.github.io/art/haxtheweb/future-remix/?golden=sustainable&era=nouveau) | [`golden-10-sustainable.png`](media/golden-10-sustainable.png) |

## Share links

`?golden=` takes a golden line's name in lowercase with hyphens (`the-original`, `free-and-open`), and `?era=` takes one of the Future Traveler's eras: `steam`, `nouveau`, `deco`, `wartime`, `tomorrow`, `rainbow`, `stripes`, `neon`, `handheld`, `web`, `polygon`, `flash`, `terminal`, `now`. Anything else falls back to The Original in today's look.

## For social media

Everything in `media/` is the page itself, captured with its controls hidden and its address added. [`media.json`](media.json) has the alt text for every file. Start from it when you post.

- `golden-01-the-original.png` to `golden-10-sustainable.png`: one 1080×1350 poster per golden line, each in a different era.
- `future-remix-card.png`: the 1200×630 link card, also the page's `og:image`.
- `future-remix.gif`: an 11-second loop that travels through seven eras, landing on a golden line in each.

## How it is made

The page runs real HAX web components, bundled from the published `@haxtheweb` packages: the [DDD](https://github.com/haxtheweb/webcomponents/tree/master/elements/d-d-d) design system and its fonts, [`future-terminal-text`](https://github.com/haxtheweb/webcomponents/tree/master/elements/future-terminal-text) for the glitch, the Future Traveler's eras from [`hax-future-traveler.js`](https://github.com/haxtheweb/webcomponents/blob/master/elements/hax-network-bar/lib/hax-future-traveler.js), and `simple-toolbar` and `simple-fields` for the controls. Every era's colors are DDD colors. The remixer itself is `tools/future-remix.js`, a small `DDD` element.

- `future-remix.js` and `vendor/` are built by `tools/build.mjs`; edit `tools/future-remix.js` (and `tools/future-remix-fonts.mjs` when an era's font or an icon changes), not the built files.
- `media/` is captured by `tools/capture.mjs` from the built page; edit that, not the images.

```sh
cd haxtheweb/future-remix/tools
npm install
npm run build
CHROME=/path/to/chrome npm run capture   # needs ffmpeg for the GIF
```

Checked before it was added: WCAG AA text contrast and control contrast in all 14 eras, light and dark, and every control reachable and at least 24px on 390px and 320px wide phones.

The page, its tools and its media were made with AI assistance (Claude). The Future Traveler drawings are HAX's own era icons, unchanged.

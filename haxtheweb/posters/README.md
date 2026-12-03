# HAX posters and social media

Posters for the HAX campus and social campaign: HAX across time, console homages, the Quest against THE VOID, World of Tomorrow pillar posters, a stage select screen and a bulletin board scene (34 posters plus the scene). Every poster has a 1080×1350 social still here; the original 23 also have a 5-second MP4, a GIF and an 11×17 campus print.

![All HAX posters grouped by series: HAX across time, game consoles, the Quest, World of Tomorrow pillars, stage select, and the bulletin board scene](contact-sheet.jpg)

## Where the files live

- **In this repo (git):** the social stills in [`social/`](social/), the bulletin board still, this README, the [contact sheet](contact-sheet.jpg), [`posters.json`](posters.json) (catalog with alt text, reuse flags and links) and [`tools/`](tools/) (renders the era posters and the contact sheet).
- **On the release [`media-2026-11`](https://github.com/haxtheweb/art/releases/tag/media-2026-11):** every MP4, GIF and 11×17 print PDF, the pillar stage videos, the story videos, the logo sting, the console intros and `hax_posters_source.tar.gz` (the scripts that render all of it). Release assets are stored by GitHub outside the repo's history, so cloning stays small and nothing is lost. To add a new version later, upload it to a new release rather than committing it, so links already in use keep working.

> The release starts as a **draft**: its download links work once a maintainer publishes it.

## HAX across time

The Future Traveler's eras each have a poster in this series. The original seven came first; the eleven marked still only so far were added with the [era contract](https://github.com/haxtheweb/issues/issues/3462) and are rendered by [`tools/era-posters.mjs`](tools/era-posters.mjs). Each highlights its era's pillar and carries its leap and phrase from [`eras.json`](../../future-traveler-eras/eras.json).

- **Cave walls**: [still](social/hax_cave_poster.png) (still only so far)  
  Alt text: Firelit cave wall poster in ochre and rust: rough painted HAX among red handprints and pigment dots, a pixel human with a paintbrush + the ochre Future Traveler = a lightbulb, seven rounded pillars on Ubiquity with Sustainable lit, and "The first idea that outlived its maker."
- **Egypt**: [still](social/hax_egypt_poster.png) (still only so far)  
  Alt text: Sandstone poster framed in lapis and gold bands: navy HAX over a red sun disc, a pixel builder in a hard hat + the Egyptian Future Traveler = a gold lightbulb, seven pillars on Ubiquity with Platform agnostic lit in gold, and "Ideas that travel."
- **Phoenicia**: [still](social/hax_phoenicia_poster.png) (still only so far)  
  Alt text: Cream and sea-blue poster: purple script HAX, a pixel sailor with a sack + the purple Future Traveler = a lightbulb, seven pillars on Ubiquity rising from rolling waves with Accessible lit in purple, and "Letters anyone can learn." in script.
- **Rome**: [still](social/hax_rome_poster.png) (still only so far)  
  Alt text: Marble poster with a thin red border: carved capital HAX, a pixel knight with a letter + the stone Future Traveler in a laurel wreath = a gold lightbulb, seven fluted columns on a Ubiquity base, and "All roads carry ideas."
- **Scholars and scribes**: [still](social/hax_scribes_poster.png) (still only so far)  
  Alt text: Illuminated manuscript page in a dark wooden frame: a blue and gold capital H with blackletter ax, a pixel scholar with a book + the vellum Future Traveler with a quill = a gold lightbulb, arched pillars on a blue Ubiquity band with Free and open lit in gold, and "Save it, translate it, pass it on."
- **Printing press**: [still](social/hax_press_poster.png) (still only so far)  
  Alt text: Cream broadsheet poster in black and red ink: bold HAX with a red misregistered shadow, "Extra! Read all about it", a pixel printer in a visor + the broadsheet Future Traveler = a lightbulb, seven pillars with red offset shadows on Ubiquity, Efficient lit in red, and "Set it once, share it with everyone."
- **Renaissance**: [still](social/hax_renaissance_poster.png) (still only so far)  
  Alt text: Parchment notebook poster in red chalk: italic hand-lettered HAX inside construction circles and squares, sketched wings at both sides, a pixel painter in a beret + the sketched Future Traveler = a lightbulb, dashed pillars on Ubiquity with Remixable shaded, and "Sketch it before it's possible."
- **1880s steam age**: [still](social/hax_1880s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1880s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1880s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1880s.pdf)  
  Alt text: Sepia Victorian engraving-style poster: "The Grand & Marvellous HAX, Open Source Authoring Engine" with brass gears, a human, the Future Traveler and a lightbulb forming Humans + Agents = Experience, above seven stone pillars labeled with the HAX pillars on a Ubiquity base.
- **1900s modern marvel**: [still](social/hax_1900s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1900s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1900s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1900s.pdf)  
  Alt text: Cream Art Nouveau poster: "HAX, a Modern Marvel of the New Century" with a human, the Future Traveler and a lightbulb, a Headless Authoring Experience ribbon and seven pillars on a Ubiquity base.
- **1920s roaring twenties**: [still](social/hax_1920s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1920s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1920s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1920s.pdf)  
  Alt text: Black and gold Art Deco poster: "The Cat's Pajamas presents HAX, Humans + Agents = Amazing Experience" with seven gold-lined pillars on Ubiquity and the line "Humans lead. Agents help. Ideas ship."
- **1940s home front**: [still](social/hax_wartime_poster.png) (still only so far)  
  Alt text: Cream home front poster with sunburst rays and an olive border: red stencil HAX, "Together we rebuild", a pixel helper in an olive helmet with a wrench + the steel-helmet Future Traveler with a star = a yellow lightbulb, olive pillars on a navy Ubiquity band with Sustainable lit in red, and "We saw the worst of us and chose to rebuild together."
- **1970s rainbow**: [still](social/hax_1970s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1970s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1970s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1970s.pdf)  
  Alt text: Warm 1970s poster with a rainbow arch over chunky HAX lettering, three circular badges for humans, agents and experience, and seven striped pillars on Ubiquity. Tagline: "Every era had its tools. This one's yours."
- **1980s corporate (Paul Rand homage)** homage, reviewed and kept: [still](social/hax_1980s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1980s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1980s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1980s.pdf)  
  Alt text: Striped black-and-white 1980s corporate poster riffing on Paul Rand: pixel human, Future Traveler and lightbulb above striped HAX letters, with seven striped pillars on Ubiquity.
- **1980s cyberpunk**: [still](social/hax_1980s_cyberpunk_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1980s_cyberpunk.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1980s_cyberpunk.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1980s_cyberpunk.pdf)  
  Alt text: Neon pink and cyan cyberpunk poster on a dark grid: glowing HAX, Humans + Agents = Experience in neon frames and seven neon pillars on Ubiquity.
- **1990s Gen X**: [still](social/hax_genx_poster.png) (still only so far)  
  Alt text: Photocopied show flyer on charcoal, taped at the corners: tall red HAX by a cracked-glass mark, a pixel guitarist in a ball cap + the Gen X Future Traveler in shades = a yellow lightbulb, tilted outlined pillars on Ubiquity with Remixable lit in red, and "Some things are worth saving."
- **1990s early web**: [still](social/hax_1990s_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1990s.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_1990s.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_1990s.pdf)  
  Alt text: Early-web style poster with rainbow WordArt-like HAX, a Windows-style dialog showing Humans + Agents = Experience, a Headless Authoring Experience banner, seven pillars and a "Ubiquity 100%" progress bar.
- **2000s web cartoon**: [still](social/hax_flash_poster.png) (still only so far)  
  Alt text: Bright sky-blue cartoon poster with a white starburst: chunky red HAX with a thick black outline, "New episode in the lab!", a pixel human with a phone + the cartoon Future Traveler = a lightbulb in white rounded tiles, rounded pillars on a red Ubiquity bar with Efficient lit, and "One person, one cartoon, the whole internet."
- **The future we build**: [still](social/hax_future_poster.png) (still only so far)  
  Alt text: Deep space poster with stars and red, gold and cyan streaks: glowing HAX, "Off into space to make dreams real", a pixel astronaut + the Future Traveler flying off = a yellow lightbulb, glowing cyan pillars, all lit, on a gold Ubiquity bar, and "We will build a better tomorrow."

## Game consoles

- **Game Boy** homage, reviewed and kept: [still](social/hax_gameboy_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_gameboy.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_gameboy.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_gameboy.pdf)  
  Alt text: Four-shade green handheld-console poster: HAX in pixel type, "Open Source, Est. 2017", humans + agents = experience sprites and seven pixel pillars on Ubiquity.
- **Game Boy Advance** homage, reviewed and kept: [still](social/hax_gba_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_gba.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_gba.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_gba.pdf)  
  Alt text: Bright handheld-console poster in pink, blue and green pixel type with humans + agents = experience sprites and seven colored pillars on Ubiquity.
- **PlayStation** homage, reviewed and kept: [still](social/hax_ps_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_ps.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_ps.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_ps.pdf)  
  Alt text: Pale grey 32-bit console poster: chunky 3D HAX letters in red, teal and green, a pixel explorer + the Future Traveler = a lightbulb, and seven 3D colored pillars on Ubiquity. Tagline: "Every era had its tools. This one's yours."
- **Hacker** homage, reviewed and kept: [still](social/hax_hacker_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_hacker.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_hacker.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_hacker.pdf)  
  Alt text: Black terminal-style poster with HAX built from ASCII blocks, a hooded human, the Future Traveler and a lightbulb, and glitching ASCII pillars on Ubiquity.

## The Quest

- **HAX Quest** homage, reviewed and kept: [still](social/hax_quest_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_quest.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_quest.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_quest.pdf)  
  Alt text: Green Game Boy-style RPG battle: the Future Traveler casts the seven pillars as spells at THE VOID, a dark cloud saying "Nothing matters." Menu: Learn, Build, Remix, Grow, with Run and Hide crossed out. QR code to hax.psu.edu.
- **HAX Quest comic** homage, reviewed and kept: [still](social/hax_quest_comic_poster.png) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_quest_comic.pdf)  
  Alt text: "The Quest: Future Traveler vs the Void" as four Game Boy-style battle panels, ending with "Create your future!" and a QR code.
- **You made it to the future**: [still](social/hax_now_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_now.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_now.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_now.pdf)  
  Alt text: Starry 8-bit poster: "STOP: NOW. You made it to the future." Humans + Agents = Amazing Experience, seven pillars on Ubiquity, "Start building." and a QR code.

## World of Tomorrow pillars

- **World of Tomorrow: UBIQUITY** homage, reviewed and kept: [still](social/hax_tomorrow_all_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_all.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_all.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_all.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted in all seven pillar colors. Title "UBIQUITY", tagline "The home of the future, now!", with a QR code and hax.psu.edu.
- **World of Tomorrow: ACCESSIBLE** homage, reviewed and kept: [still](social/hax_tomorrow_accessible_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_accessible.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_accessible.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_accessible.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Beaver Blue. Title "ACCESSIBLE", tagline "Built for everyone, by everyone.", with a QR code and hax.psu.edu.
- **World of Tomorrow: EFFICIENT** homage, reviewed and kept: [still](social/hax_tomorrow_efficient_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_efficient.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_efficient.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_efficient.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Invent Orange. Title "EFFICIENT", tagline "Fast for the people who make it and the people who use it.", with a QR code and hax.psu.edu.
- **World of Tomorrow: EXTENSIBLE** homage, reviewed and kept: [still](social/hax_tomorrow_extensible_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_extensible.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_extensible.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_extensible.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Creek Teal. Title "EXTENSIBLE", tagline "If it's missing, anyone can build it.", with a QR code and hax.psu.edu.
- **World of Tomorrow: FREE AND OPEN** homage, reviewed and kept: [still](social/hax_tomorrow_open_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_open.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_open.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_open.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Keystone Yellow. Title "FREE AND OPEN", tagline "Open by design: built on standards, owned by you.", with a QR code and hax.psu.edu.
- **World of Tomorrow: PLATFORM AGNOSTIC** homage, reviewed and kept: [still](social/hax_tomorrow_agnostic_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_agnostic.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_agnostic.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_agnostic.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Sky Blue. Title "PLATFORM AGNOSTIC", tagline "Any format, any screen, any browser.", with a QR code and hax.psu.edu.
- **World of Tomorrow: REMIXABLE** homage, reviewed and kept: [still](social/hax_tomorrow_remixable_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_remixable.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_remixable.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_remixable.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Original 87 Pink. Title "REMIXABLE", tagline "Break it down, mix it up, make it new.", with a QR code and hax.psu.edu.
- **World of Tomorrow: SUSTAINABLE** homage, reviewed and kept: [still](social/hax_tomorrow_sustainable_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_sustainable.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_tomorrow_sustainable.gif) · [11×17 PDF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_campus_tomorrow_sustainable.pdf)  
  Alt text: 1960s travel-poster style: a pixel Future Traveler beside a geodesic sphere, rocket and rainbow on a red planet, tinted Future Lime. Title "SUSTAINABLE", tagline "Built to last, light on the planet.", with a QR code and hax.psu.edu.

## Stage select

- **Select a Pillar** homage, reviewed and kept: [still](social/hax_stage_select_poster.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_stage_select.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_stage_select.gif)  
  Alt text: NES-style "Push start, select a pillar" grid: eight-bit heads for the seven pillars, the Future Traveler in the center and THE VOID, with a QR code to hax.psu.edu.

## Scenes

- **Bulletin board**: [still](hax_bulletin_board.png) · [MP4](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_bulletin_board.mp4) · [GIF](https://github.com/haxtheweb/art/releases/download/media-2026-11/hax_bulletin_board.gif)  
  Alt text: A campus bulletin board covered in the HAX posters, some peeling, under the banner "HAX: Take one. Skill up. Build the future." Pixel students reach up to read them; the Void looms on the left and a bright future city glows on the right, where the Future Traveler waits.

## Videos without a poster

All on the release; see `release_assets` in [`posters.json`](posters.json) for every file.

- **Pillar stages** (`hax_stage_<pillar>_full.mp4`, 42 s each, 1080×1350): an 8-bit stage select, a power card, a live demo recorded on the real haxtheweb.org, and a stage-clear card with a QR code. Each comes as four separate segment files (`_1_select`, `_2_card`, `_3_demo`, `_4_clear`) so the demo can be swapped. Pillars: accessible (auto contrast in light and dark mode), efficient (loads only the parts a page uses), extensible (every block is a web component), open (pages saved as standard HTML and web components, the site as open JSON), agnostic (any screen, and the HAX CLI pulling the live site into a folder that runs static or on a server), remixable (one interior page in four themes), sustainable (content saved as small plain HTML).
- **Stories** (1920×1080): `hax_story_generic` (three fictional students) and `hax_story_real` (Jimmy Kane, Winston White and Zach Dodson). Get each person's OK before posting the real one.
- **Logo sting:** `hax_logo_sting.mp4` (with jingle) and GIFs at full size, 480, 400 and 360 px.
- **Console intros:** `hax_intro_<gameboy|gba|playstation|wii|hacker>` MP4 and GIF. Homages: review before promoting.

## Links on the art

QR codes go to https://hax.psu.edu. Printed links: hax.psu.edu, browser.hax.cloud and hax.cloud.

## Provenance

Rendered procedurally by Claude (an AI assistant) in Python (Pillow, NumPy, ffmpeg) under HAX team direction, not hand-drawn. The eleven era posters added with the era contract are HTML pages screenshotted in Chromium by [`tools/era-posters.mjs`](tools/era-posters.mjs): their Future Travelers are the exported era drawings in [`future-traveler-eras/`](../../future-traveler-eras/), their humans are live `rpg-character` elements, and their fonts come from Fontsource (SIL OFL). Characters come from the [`rpg-character`](https://github.com/haxtheweb/webcomponents/tree/main/elements/rpg-character) element and the `hax:world-traveler` icon (the Future Traveler). Pillar icons are Material Symbols (Apache-2.0); fonts are open-licensed (SIL OFL), including Press Start 2P. Music and sound effects are synthesized in code. The pillar stage demos are real recordings of https://haxtheweb.org (and, for platform agnostic, of a local copy made with the HAX CLI), and the numbers on screen were measured from them in November 2026.

Pieces flagged ⚠️ riff on other works or brands (console start-ups, 1960s travel posters, an 8-bit boss-select screen, Paul Rand's striped logo style). They copy no specific artwork, but per [LICENSING.md](../../LICENSING.md) treat them as community art and review before official promotion.

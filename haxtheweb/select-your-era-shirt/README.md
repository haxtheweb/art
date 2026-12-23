# Select your era: a Future Traveler shirt

A fighting-game character select screen starring the [Future Traveler](../../future-traveler/README.md) in all 23 of his [eras](../../future-traveler-eras/), made to print on a **black** t-shirt. Today is the big tile in the middle with his bulb lit; the other 22 run around him in time order, from cave walls to the future. Along the bottom: "With the right future, you can build anything."

![The shirt art on black](select-your-era-shirt-on-black.jpg)

| File | Use |
|---|---|
| [`select-your-era-shirt.png`](select-your-era-shirt.png) | **Send this one to the printer.** Transparent background, 4430×3665, 300 DPI at about 14.8×12.2 inches. The gaps between tiles are see-through, so the shirt shows. |
| [`select-your-era-shirt-on-black.jpg`](select-your-era-shirt-on-black.jpg) | How it looks on black. A preview for sharing, not for printing. |

Black shirts only: the era names are white and would vanish on a light one.

## Alt text

> A pixel-lettered character select screen on black, titled "Select your era." A large center tile marked 1P shows the Future Traveler today: a red helmet with HAX in white, green goggles with cyan lenses and a lit yellow bulb over blue sunburst rays. Around him, 22 smaller tiles show him in every other era, from cave walls, Egypt, Phoenicia and Rome through the 1880s to the 1980s, handheld, Gen X, early web and terminal, ending at the future, marked 2P. Below: "With the right future, you can build anything."

## Change it

The images are generated: edit [`tools/build.py`](tools/build.py), not the files here. It reads the era art from [`future-traveler-eras/svg/`](../../future-traveler-eras/svg), so after an era is redrawn, build again. The 1960s has one version per pillar; this uses Ubiquity. Run from the repo root:

```sh
pip install playwright pillow
npm install --prefix haxtheweb/hax-morph/tools   # has the pixel font
CHROME=/path/to/chrome python3 haxtheweb/select-your-era-shirt/tools/build.py
```

## Provenance

Laid out in code by Claude, an AI, under HAX team direction, from era icons made the same way. The pixel lettering is [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (SIL Open Font License). The layout riffs on the arcade character select screen in general and copies no specific game. A few of the eras are homages; see [Reuse](../../future-traveler-eras/README.md#reuse) before selling it or using it in official promotion.

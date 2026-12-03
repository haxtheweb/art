// Build the F.U.T.U.R.E. remixer from future-remix.js and the published HAX web components:
//   ../future-remix.js  one bundle: the remixer, DDD, future-terminal-text, the Future Traveler,
//                       simple-toolbar and simple-fields
//   ../vendor/          the only files those elements fetch at runtime: the DDD fonts the eras use
//                       and the simple-icon SVGs the controls show
// index.html is hand-written and loads ../future-remix.js; it has no inline script.
import { build } from "esbuild";
import { cpSync, copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..");
const require = createRequire(import.meta.url);
const haxRoot = join(dirname(require.resolve("@haxtheweb/d-d-d/package.json")), "..");
const VENDOR = "vendor/@haxtheweb/";

// HAX elements find their fonts and icons with new URL(..., import.meta.url). Point each module's
// import.meta.url at where that module would sit under vendor/, so those files resolve there.
const vendorUrls = {
  name: "vendor-urls",
  setup(b) {
    b.onLoad({ filter: /\.js$/ }, (args) => {
      if (!args.path.startsWith(haxRoot + sep)) return null;
      let src = readFileSync(args.path, "utf8");
      if (!src.includes("import.meta.url")) return null;
      const rel = VENDOR + relative(haxRoot, args.path).split(sep).join("/");
      src = src.replaceAll("import.meta.url", `(new URL(${JSON.stringify(rel)}, document.baseURI).href)`);
      return { contents: src, loader: "js", resolveDir: dirname(args.path) };
    });
  },
};
await build({
  entryPoints: [join(here, "future-remix.js")],
  outfile: join(out, "future-remix.js"),
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [vendorUrls],
  logLevel: "warning",
});

// Fonts: DDD's own three, plus every era's. Folder names follow d-d-d/lib/fonts.
const src = await import(join(here, "future-remix-fonts.mjs"));
rmSync(join(out, "vendor"), { recursive: true, force: true });
const fontsDir = join(haxRoot, "d-d-d/lib/fonts");
for (const family of src.FONTS) {
  const folder = family.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const from = join(fontsDir, folder);
  if (!existsSync(from)) throw new Error(`d-d-d has no font folder ${folder} for ${family}; pick a font from d-d-d/lib/fonts/registry.js`);
  cpSync(from, join(out, VENDOR, "d-d-d/lib/fonts", folder), { recursive: true });
}
// Icons: the ones the controls use, and simple-fields' select arrow.
for (const icon of src.ICONS) {
  const [set, name] = icon.includes(":") ? icon.split(":") : ["icons", icon];
  const from = join(haxRoot, "simple-icon/lib/svgs", set, name + ".svg");
  if (!existsSync(from)) throw new Error(`simple-icon has no ${icon}`);
  const to = join(out, VENDOR, "simple-icon/lib/svgs", set, name + ".svg");
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}
console.log(`built future-remix.js, ${src.FONTS.length} font families, ${src.ICONS.length} icons`);

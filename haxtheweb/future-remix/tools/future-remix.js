/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */
import { DDD } from "@haxtheweb/d-d-d/d-d-d.js";
import { html, css } from "lit";
import { loadFontFamily } from "@haxtheweb/d-d-d/lib/fonts.js";
import {
  futureTraveler,
  HaxFutureTravelerStyles,
  HAX_TRAVELER_ERAS,
} from "@haxtheweb/hax-network-bar/lib/hax-future-traveler.js";
import "@haxtheweb/future-terminal-text/lib/future-terminal-text-lite.js";
import "@haxtheweb/simple-toolbar/lib/simple-toolbar-button.js";
import "@haxtheweb/simple-fields/lib/simple-fields-field.js";

/**
 * Each letter's words. Slot sizes run 5-4-5-4-5-4 (they read 545454; 8,000 combinations).
 * Every slot holds one part of speech, so any mix reads as a sentence.
 */
const SLOTS = [
  { l: "F", w: ["Fearlessly", "Freely", "Forever", "Fondly", "Fiercely"] },
  { l: "U", w: ["Unpacking", "Unlocking", "Uniting", "Upcycling"] },
  { l: "T", w: ["Tomorrow's", "Timeless", "Time-Traveled", "Today's", "Tiny"] },
  { l: "U", w: ["Ultra", "Ubiquitous", "Universal", "Unfinished"] },
  { l: "R", w: ["Rad", "Remixable", "Radiant", "Rapid", "Renewable"] },
  { l: "E", w: ["Eurekas", "Education", "Experiences", "Extensions"] },
];
/** the golden set: the top 3, then one per pillar (pillar phrases as HAX states them) */
const GOLDEN = [
  { name: "The Original", group: "Top 3", words: "Fearlessly Unpacking Tomorrow's Ultra Rad Eurekas" },
  { name: "The Mission", group: "Top 3", words: "Forever Unlocking Timeless Ubiquitous Remixable Education" },
  { name: "The Backpack", group: "Top 3", words: "Forever Unpacking Time-Traveled Ubiquitous Radiant Eurekas" },
  { name: "Accessible", group: "Pillar", phrase: "Built for everyone, by everyone.", words: "Fondly Uniting Today's Universal Radiant Experiences" },
  { name: "Efficient", group: "Pillar", phrase: "Fast for the people who make it and the people who use it.", words: "Fiercely Unpacking Tiny Ultra Rapid Experiences" },
  { name: "Extensible", group: "Pillar", phrase: "If it's missing, anyone can build it.", words: "Fearlessly Unlocking Tomorrow's Unfinished Rad Extensions" },
  { name: "Free and open", group: "Pillar", phrase: "Open by design: built on standards, owned by you.", words: "Freely Unlocking Today's Ubiquitous Rad Education" },
  { name: "Platform agnostic", group: "Pillar", phrase: "Any format, any screen, any browser.", words: "Fearlessly Uniting Timeless Ubiquitous Radiant Experiences" },
  { name: "Remixable", group: "Pillar", phrase: "Break it down, mix it up, make it new.", words: "Fearlessly Upcycling Time-Traveled Unfinished Remixable Eurekas" },
  { name: "Sustainable", group: "Pillar", phrase: "Built to last, light on the planet.", words: "Forever Upcycling Tiny Ultra Renewable Experiences" },
].map((g, n) => ({ ...g, id: `golden-${n}`, slug: g.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), idx: g.words.split(" ").map((w, i) => SLOTS[i].w.indexOf(w)) }));
const FAVES = GOLDEN.map((g) => g.idx);

/**
 * Era order on the dial (oldest first, today last), using the Future
 * Traveler's own eras and labels. Each era picks DDD colors and a font HAX serves.
 */
const ORDER = ["steam", "nouveau", "deco", "wartime", "tomorrow", "rainbow", "stripes", "neon", "handheld", "web", "polygon", "flash", "terminal", "now"];
const LOOK = {
  steam: { font: "Abril Fatface", body: "Roboto Slab" },
  nouveau: { font: "Playfair Display", body: "Playfair Display" },
  deco: { font: "Monoton", body: "Cinzel" },
  wartime: { font: "Black Ops One", body: "Oswald" },
  tomorrow: { font: "Righteous", body: "Righteous" },
  rainbow: { font: "Lobster", body: "Lobster" },
  stripes: { font: "IBM Plex Sans", body: "IBM Plex Sans" },
  neon: { font: "Orbitron", body: "Orbitron" },
  handheld: { font: "Press Start 2P", body: "Press Start 2P" },
  web: { font: "Patrick Hand", body: "Patrick Hand" },
  polygon: { font: "Russo One", body: "Russo One" },
  flash: { font: "Permanent Marker", body: "Permanent Marker" },
  terminal: { font: "VT323", body: "VT323" },
  now: { font: "", body: "" },
};
const ERAS = ORDER.map((id) => ({ ...HAX_TRAVELER_ERAS.find((e) => e.id === id), ...LOOK[id] }));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

class FutureRemix extends DDD {
  static get tag() {
    return "future-remix";
  }
  static get properties() {
    return {
      ...super.properties,
      era: { type: String, reflect: true },
      idx: { type: Array },
      _drawnEra: { type: String },
      _tearing: { type: Boolean },
    };
  }
  constructor() {
    super();
    // shareable links: ?era=deco&golden=the-mission (or #era-deco)
    const q = new URLSearchParams(globalThis.location.search);
    const g = GOLDEN.findIndex((x) => x.slug === q.get("golden"));
    this.fave = g >= 0 ? g : 0;
    this.idx = FAVES[this.fave].slice();
    const h = q.get("era") || globalThis.location.hash.replace("#era-", "");
    this.era = ERAS.some((e) => e.id === h) ? h : "now";
    this._drawnEra = this.era;
    this._tearing = false;
  }
  static get styles() {
    return [
      super.styles,
      HaxFutureTravelerStyles,
      css`
        :host {
          display: block;
          min-height: 100vh;
          min-height: 100dvh;
          background-color: var(--fr-bg);
          color: var(--fr-ink);
          font-family: var(--fr-body, var(--ddd-font-primary));
          transition: background-color 0.3s, color 0.3s;
          --future-terminal-text-color: var(--fr-ink);
          --fr-bg: light-dark(var(--ddd-theme-default-white), var(--ddd-theme-default-coalyGray));
          --fr-ink: light-dark(var(--ddd-theme-default-coalyGray), var(--ddd-theme-default-white));
          --fr-accent: light-dark(var(--ddd-theme-default-beaverBlue), var(--ddd-theme-default-pughBlue));
          --fr-line: light-dark(var(--ddd-theme-default-limestoneGray), var(--ddd-theme-default-slateGray, #666));
          --fr-bar: light-dark(var(--ddd-theme-default-slateMaxLight), var(--ddd-theme-default-potentialMidnight));
        }
        :host([era="steam"]) { --fr-bg: var(--ddd-theme-default-landgrantBrown); --fr-ink: var(--ddd-theme-default-white); --fr-accent: var(--ddd-theme-default-keystoneYellow); --fr-line: var(--ddd-theme-default-shrineTan); --fr-bar: var(--ddd-theme-default-potentialMidnight); }
        :host([era="nouveau"]) { --fr-bg: var(--ddd-theme-default-slateMaxLight); --fr-ink: var(--ddd-theme-default-wonderPurple); --fr-accent: var(--ddd-theme-default-original87Pink); --fr-line: var(--ddd-theme-default-athertonViolet); --fr-bar: var(--ddd-theme-default-white); }
        :host([era="deco"]) { --fr-bg: var(--ddd-theme-default-potentialMidnight); --fr-ink: var(--ddd-theme-default-white); --fr-accent: var(--ddd-theme-default-roarGolden); --fr-line: var(--ddd-theme-default-roarGolden); --fr-bar: var(--ddd-theme-default-nittanyNavy); }
        :host([era="wartime"]) { --fr-bg: var(--ddd-theme-default-nittanyNavy); --fr-ink: var(--ddd-theme-default-white); --fr-accent: var(--ddd-theme-default-discoveryCoral); --fr-line: var(--ddd-theme-default-limestoneGray); --fr-bar: var(--ddd-theme-default-potentialMidnight); }
        :host([era="tomorrow"]) { --fr-bg: var(--ddd-theme-default-white); --fr-ink: var(--ddd-theme-default-beaverBlue); --fr-accent: var(--ddd-theme-default-creekTeal); --fr-line: var(--ddd-theme-default-skyBlue); --fr-bar: var(--ddd-theme-default-slateMaxLight); }
        :host([era="rainbow"]) { --fr-bg: var(--ddd-theme-default-inventOrange); --fr-ink: var(--ddd-theme-default-potentialMidnight); --fr-accent: var(--ddd-theme-default-wonderPurple); --fr-line: var(--ddd-theme-default-keystoneYellow); --fr-bar: var(--ddd-theme-default-keystoneYellow); }
        :host([era="stripes"]) { --fr-bg: var(--ddd-theme-default-white); --fr-ink: var(--ddd-theme-default-coalyGray); --fr-accent: var(--ddd-theme-default-beaverBlue); --fr-line: var(--ddd-theme-default-beaverBlue); --fr-bar: var(--ddd-theme-default-slateMaxLight); }
        :host([era="neon"]) { --fr-bg: var(--ddd-theme-default-potentialMidnight); --fr-ink: var(--ddd-theme-default-white); --fr-accent: var(--ddd-theme-default-discoveryCoral); --fr-line: var(--ddd-theme-default-athertonViolet); --fr-bar: var(--ddd-theme-default-wonderPurple); }
        :host([era="handheld"]) { --fr-bg: var(--ddd-theme-default-futureLime); --fr-ink: var(--ddd-theme-default-potentialMidnight); --fr-accent: var(--ddd-theme-default-coalyGray); --fr-line: var(--ddd-theme-default-forestGreen); --fr-bar: var(--ddd-theme-default-white); }
        :host([era="web"]) { --fr-bg: var(--ddd-theme-default-nittanyNavy); --fr-ink: var(--ddd-theme-default-keystoneYellow); --fr-accent: var(--ddd-theme-default-pughBlue); --fr-line: var(--ddd-theme-default-limestoneGray); --fr-bar: var(--ddd-theme-default-potentialMidnight); }
        :host([era="polygon"]) { --fr-bg: var(--ddd-theme-default-coalyGray); --fr-ink: var(--ddd-theme-default-white); --fr-accent: var(--ddd-theme-default-skyBlue); --fr-line: var(--ddd-theme-default-limestoneGray); --fr-bar: var(--ddd-theme-default-potentialMidnight); }
        :host([era="flash"]) { --fr-bg: var(--ddd-theme-default-white); --fr-ink: var(--ddd-theme-default-coalyGray); --fr-accent: var(--ddd-theme-default-original87Pink); --fr-line: var(--ddd-theme-default-inventOrange); --fr-bar: var(--ddd-theme-default-slateMaxLight); }
        :host([era="terminal"]) { --fr-bg: var(--ddd-theme-default-potentialMidnight); --fr-ink: var(--ddd-theme-default-futureLime); --fr-accent: var(--ddd-theme-default-globalNeon); --fr-line: var(--ddd-theme-default-forestGreen); --fr-bar: var(--ddd-theme-default-potentialMidnight); }

        .bar {
          position: sticky;
          top: 0;
          z-index: 2;
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          gap: var(--ddd-spacing-2);
          padding: var(--ddd-spacing-2) max(4vw, var(--ddd-spacing-4));
          background-color: var(--fr-bar);
          border-bottom: var(--ddd-border-sm) solid var(--fr-line);
          font-family: var(--ddd-font-primary);
        }
        .bar simple-toolbar-button {
          --simple-toolbar-button-bg: var(--fr-bar);
          --simple-toolbar-button-color: var(--fr-ink);
          --simple-toolbar-button-border-color: var(--fr-ink);
          --simple-toolbar-button-hover-bg: var(--fr-bg);
          --simple-toolbar-button-hover-color: var(--fr-ink);
          --simple-toolbar-button-hover-border-color: var(--fr-accent);
          --simple-toolbar-button-hover-opacity: 1;
          --simple-toolbar-button-height: 44px;
          --simple-toolbar-button-padding: 0 var(--ddd-spacing-3);
          --simple-toolbar-button-border-width: 2px;
          --simple-toolbar-button-border-radius: var(--ddd-radius-sm);
          color: var(--fr-ink);
          font-size: var(--ddd-font-size-4xs);
          font-weight: var(--ddd-font-weight-bold);
        }
        .bar simple-fields-field {
          min-width: 220px;
          flex: 0 1 300px;
          margin: 0;
          color: var(--fr-ink);
          --simple-fields-color: var(--fr-ink);
          --simple-fields-background-color: var(--fr-bar);
          --simple-fields-accent-color: var(--fr-accent);
          --simple-fields-border-color: var(--fr-ink);
          --simple-fields-field-color: var(--fr-ink);
          --simple-fields-select-max-width: 100%;
        }
        .count {
          font-size: var(--ddd-font-size-4xs);
          align-self: center;
          margin-inline-start: auto;
        }
        main {
          max-width: 880px;
          margin: 0 auto;
          padding: var(--ddd-spacing-6) max(4vw, var(--ddd-spacing-4)) var(--ddd-spacing-10);
        }
        .top {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          gap: var(--ddd-spacing-5);
          align-items: center;
        }
        .traveler {
          --future-traveler-size: clamp(88px, 18vw, 160px);
          border-radius: var(--ddd-radius-circle);
          padding: var(--ddd-spacing-3);
          background-color: var(--fr-bar);
          border: var(--ddd-border-md) solid var(--fr-line);
        }
        .era-name {
          margin: 0;
          font-family: var(--ddd-font-primary);
          font-size: var(--ddd-font-size-3xs);
          font-weight: var(--ddd-font-weight-bold);
        }
        h1 {
          margin: var(--ddd-spacing-1) 0 0;
          font-family: var(--fr-font, var(--ddd-font-navigation));
          font-weight: var(--ddd-font-weight-regular);
          font-size: clamp(32px, 7vw, 64px);
          line-height: 1.05;
          color: var(--fr-accent);
          overflow-wrap: anywhere;
        }
        ol {
          list-style: none;
          margin: var(--ddd-spacing-6) 0 0;
          padding: 0;
          border-top: var(--ddd-border-sm) solid var(--fr-line);
        }
        li {
          display: grid;
          grid-template-columns: clamp(44px, 10vw, 84px) minmax(0, 1fr) auto;
          align-items: center;
          gap: var(--ddd-spacing-3);
          padding: var(--ddd-spacing-1) 0;
          border-bottom: var(--ddd-border-sm) solid var(--fr-line);
        }
        .init {
          font-family: var(--fr-font, var(--ddd-font-navigation));
          font-size: clamp(40px, 9vw, 76px);
          line-height: 1;
          text-align: center;
          color: var(--fr-accent);
        }
        :host([era="handheld"]) .init { font-size: clamp(28px, 6vw, 52px); }
        .word {
          all: unset;
          box-sizing: border-box;
          cursor: pointer;
          display: block;
          min-height: 44px;
          padding: var(--ddd-spacing-2);
          border-radius: var(--ddd-radius-sm);
          font-family: var(--fr-body, var(--ddd-font-primary));
          font-size: clamp(22px, 5vw, 40px);
          line-height: 1.15;
          overflow-wrap: anywhere;
        }
        :host([era="handheld"]) .word { font-size: clamp(15px, 3.4vw, 26px); }
        :host([era="terminal"]) .word { font-size: clamp(28px, 6vw, 50px); }
        .word:hover { background-color: var(--fr-bar); }
        .word:focus-visible { outline: var(--ddd-border-md) solid var(--fr-accent); outline-offset: 2px; }
        .word future-terminal-text-lite { font-weight: inherit; }
        .nav { display: flex; gap: var(--ddd-spacing-1); }
        .nav simple-toolbar-button {
          --simple-toolbar-button-bg: transparent;
          --simple-toolbar-button-color: var(--fr-ink);
          --simple-toolbar-button-border-color: var(--fr-ink);
          --simple-toolbar-button-hover-bg: var(--fr-bar);
          --simple-toolbar-button-hover-color: var(--fr-ink);
          --simple-toolbar-button-min-width: 44px;
          --simple-toolbar-button-height: 44px;
          --simple-toolbar-button-border-width: 2px;
          --simple-toolbar-button-border-radius: var(--ddd-radius-sm);
          color: var(--fr-ink);
        }
        .golden {
          margin: var(--ddd-spacing-6) 0 0;
          font-family: var(--ddd-font-primary);
          font-size: var(--ddd-font-size-4xs);
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-2);
          align-items: center;
        }
        .golden[hidden] { display: none; }
        .chip {
          font-weight: var(--ddd-font-weight-bold);
          padding: var(--ddd-spacing-1) var(--ddd-spacing-3);
          border: var(--ddd-border-sm) solid var(--fr-ink);
          border-radius: var(--ddd-radius-rounded);
          background-color: var(--fr-bar);
          color: var(--fr-ink);
        }
        .phrase { font-style: italic; }
        .golden + .readout { margin-top: var(--ddd-spacing-2); }
        .readout {
          margin: var(--ddd-spacing-6) 0 0;
          font-family: var(--fr-body, var(--ddd-font-primary));
          font-size: var(--ddd-font-size-s);
          line-height: 1.4;
          min-height: 2.8em;
        }
        .tag {
          margin: var(--ddd-spacing-6) 0 0;
          font-family: var(--ddd-font-primary);
          font-size: var(--ddd-font-size-4xs);
          font-style: italic;
        }
        .sr {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
        @media (max-width: 600px) {
          .top { grid-template-columns: minmax(0, 1fr); justify-items: start; }
          .nav { flex-direction: column; }
          .count { width: 100%; margin-inline-start: 0; }
          .bar { position: static; }
          .bar simple-fields-field { flex: 1 1 100%; max-width: none; }
        }
      `,
    ];
  }
  get _era() {
    return ERAS.find((e) => e.id === this.era) || ERAS[ERAS.length - 1];
  }
  _words() {
    return this.idx.map((n, i) => SLOTS[i].w[n]);
  }
  render() {
    const era = this._era;
    const ws = this._words();
    const f = FAVES.findIndex((c) => c.every((n, i) => n === this.idx[i]));
    const total = SLOTS.reduce((a, s) => a * s.w.length, 1);
    const g = f >= 0 ? GOLDEN[f] : null;
    return html`
      <div class="bar" role="toolbar" aria-label="Remix controls">
        <simple-toolbar-button icon="av:shuffle" label="Shuffle" show-text-label @click="${this.shuffle}"></simple-toolbar-button>
        <simple-toolbar-button icon="star" label="Next golden" show-text-label @click="${this.nextFave}"></simple-toolbar-button>
        <simple-fields-field
          type="select"
          label="Golden set"
          .value="${g ? g.id : ""}"
          .itemsList="${[{ value: "", text: "Remixed" }, ...GOLDEN.map((x) => ({ value: x.id, text: `${x.group}: ${x.name}` }))]}"
          @value-changed="${(e) => this.pickGolden(e.detail.value)}"
        ></simple-fields-field>
        <simple-toolbar-button icon="av:fast-rewind" label="Earlier era" show-text-label @click="${() => this.stepEra(-1)}"></simple-toolbar-button>
        <simple-toolbar-button icon="av:fast-forward" label="Later era" show-text-label @click="${() => this.stepEra(1)}"></simple-toolbar-button>
        <simple-fields-field
          type="select"
          label="Travel to era"
          .value="${this.era}"
          .itemsList="${ERAS.map((e) => ({ value: e.id, text: e.label }))}"
          @value-changed="${(e) => e.detail.value && this.setEra(e.detail.value)}"
        ></simple-fields-field>
        <span class="count">${g ? `Golden ${f + 1} of ${GOLDEN.length}` : `1 of ${total.toLocaleString()} (${SLOTS.map((x) => x.w.length).join("")})`}</span>
      </div>
      <main>
        <div class="top">
          <div class="traveler ft-host ${this._tearing ? "ft-glitch" : ""}" tabindex="0" role="img" aria-label="The Future Traveler, ${era.label}">
            ${futureTraveler(this._drawnEra)}
          </div>
          <div>
            <p class="era-name">${era.label}</p>
            <h1>F.U.T.U.R.E.</h1>
          </div>
        </div>
        <ol aria-label="Remix the acronym: each row changes one word">
          ${SLOTS.map(
            (s, i) => html`<li>
              <span class="init" aria-hidden="true">${s.l}</span>
              <button class="word" type="button" aria-label="${ws[i]}. Change ${s.l} word" @click="${() => this.step(i, 1)}">
                <span class="slot" data-i="${i}" aria-hidden="true"></span>
              </button>
              <span class="nav">
                <simple-toolbar-button icon="hardware:keyboard-arrow-left" label="Previous ${s.l} word" @click="${() => this.step(i, -1)}"></simple-toolbar-button>
                <simple-toolbar-button icon="hardware:keyboard-arrow-right" label="Next ${s.l} word" @click="${() => this.step(i, 1)}"></simple-toolbar-button>
              </span>
            </li>`,
          )}
        </ol>
        <p class="golden" ?hidden="${!g}">
          ${g ? html`<span class="chip">${g.group}: ${g.name}</span>${g.phrase ? html` <span class="phrase">${g.phrase}</span>` : ""}` : ""}
        </p>
        <p class="readout" aria-live="polite">${ws.map((w, i) => (i ? w.toLowerCase() : w)).join(" ")}.</p>
        <p class="tag">We will build a better tomorrow.</p>
      </main>
    `;
  }
  firstUpdated(changed) {
    if (super.firstUpdated) super.firstUpdated(changed);
    this._paintWords([0, 1, 2, 3, 4, 5], false);
    this._applyFonts();
  }
  /** a word changes by way of future-terminal-text's own glitch */
  async _paintWords(which, glitch = true) {
    await this.updateComplete;
    const ws = this._words();
    for (const i of which) {
      const slot = this.shadowRoot.querySelector(`.slot[data-i="${i}"]`);
      const t = globalThis.document.createElement("future-terminal-text-lite");
      t.textContent = ws[i];
      slot.replaceChildren(t);
      if (glitch) {
        await t.updateComplete;
        t.glitch = true;
      }
    }
  }
  step(i, d) {
    const n = SLOTS[i].w.length;
    const next = this.idx.slice();
    next[i] = (next[i] + d + n) % n;
    this.idx = next;
    this._paintWords([i]);
  }
  pickGolden(id) {
    const n = GOLDEN.findIndex((x) => x.id === id);
    if (n < 0) return;
    const same = GOLDEN[n].idx.every((v, i) => v === this.idx[i]);
    if (same) return;
    this.fave = n;
    this.idx = GOLDEN[n].idx.slice();
    this._paintWords([0, 1, 2, 3, 4, 5]);
  }
  shuffle() {
    this.idx = this.idx.map((_, i) => Math.floor(Math.random() * SLOTS[i].w.length));
    this._paintWords([0, 1, 2, 3, 4, 5]);
  }
  nextFave() {
    this.fave = (this.fave + 1) % FAVES.length;
    this.idx = FAVES[this.fave].slice();
    this._paintWords([0, 1, 2, 3, 4, 5]);
  }
  stepEra(d) {
    const i = ERAS.findIndex((e) => e.id === this.era);
    this.setEra(ERAS[(i + d + ERAS.length) % ERAS.length].id);
  }
  /** the traveler tears between eras the way the network bar does it, then every word glitches in */
  async setEra(id) {
    if (id === this.era) return;
    this.era = id;
    try {
      globalThis.history.replaceState(null, "", `#era-${id}`);
    } catch (e) {
      /* the host may refuse history changes */
    }
    this._applyFonts();
    this._tearing = true;
    await wait(160);
    this._drawnEra = id;
    await wait(160);
    this._tearing = false;
    this._paintWords([0, 1, 2, 3, 4, 5]);
  }
  _applyFonts() {
    const era = this._era;
    [era.font, era.body].filter(Boolean).forEach((f) => loadFontFamily(f));
    this.style.setProperty("--fr-font", era.font ? `"${era.font}", var(--ddd-font-navigation)` : "");
    this.style.setProperty("--fr-body", era.body ? `"${era.body}", var(--ddd-font-primary)` : "");
    if (!era.font) {
      this.style.removeProperty("--fr-font");
      this.style.removeProperty("--fr-body");
    }
  }
}
globalThis.customElements.define(FutureRemix.tag, FutureRemix);
export { FutureRemix, SLOTS, GOLDEN, ERAS };

/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */
// the site's import map resolves @haxtheweb/* for custom code, not a bare
// "lit": use the Lit HAX already serves
import {
  html,
  css,
} from "@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js";
import { DDD } from "@haxtheweb/d-d-d/d-d-d.js";

/**
 * <future-traveler-era era="egypt">: one era of the Future Traveler to play
 * with, on that era's page of the art site. Hover, focus or press him to
 * see his motion in that era; press any pad to hear that era in HAX; send
 * him there so the whole system (the network bar, the goggles, every sound)
 * is in that era too. The drawings, sounds and the era's record come from
 * the released HAX code (the era contract, haxtheweb/issues#3462); the
 * page keeps a still image of him for when they can't load.
 */
const ERA_KEY = "hax-future-traveler-era";
const ERA_EVENT = "hax-future-traveler-era-changed";
// what each pad is called, and the HAX sound name that plays it
const PADS = {
  click: ["Button push", "click"],
  success: ["Save", "success"],
  error: ["Cancel or error", "error"],
  coin: ["Coin", "coin"],
  on: ["Goggles on", "goggles-on"],
  off: ["Goggles off", "goggles-off"],
  travel: ["Arriving here", "travel"],
  open: ["Open", "open"],
  close: ["Close", "close"],
  undo: ["Undo", "undo"],
  redo: ["Redo", "redo"],
  warn: ["Warning", "warn"],
  delete: ["Delete", "delete"],
  achievement: ["Achievement", "achievement"],
};
const GROUPS = [
  ["Everyday", ["click", "success", "error", "coin"]],
  ["Goggles and travel", ["on", "off", "travel"]],
  ["Status", ["open", "close", "undo", "redo", "warn", "delete", "achievement"]],
];
// today plays HAX's recordings for the everyday sounds
const RECORDED = {
  click: "click.mp3",
  success: "success.mp3",
  error: "hit.mp3",
  coin: "coin.mp3",
};

/** the eras, their sounds and their records, loaded once for every exhibit */
let loading = null;
export function loadEras() {
  if (!loading) {
    loading = Promise.all([
      import("@haxtheweb/hax-network-bar/lib/hax-future-traveler.js"),
      import("@haxtheweb/hax-network-bar/lib/hax-future-traveler-registry.js"),
      import("@haxtheweb/haxcms-elements/lib/core/ui/haxcms-goggles-eras.js"),
    ]).then(([draw, registry, sounds]) => ({ draw, registry, sounds }));
  }
  return loading;
}

const still = () =>
  globalThis.matchMedia &&
  globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

export class FutureTravelerEra extends DDD {
  static get tag() {
    return "future-traveler-era";
  }

  static get properties() {
    return {
      /** the era, an id from HAX_TRAVELER_ERAS */
      era: { type: String, reflect: true },
      /** the world of tomorrow's pillar color */
      tint: { type: String },
      _e: { type: Object, state: true },
      _mix: { type: Array, state: true },
      _here: { type: Boolean, state: true },
      _playing: { type: String, state: true },
    };
  }

  constructor() {
    super();
    this.era = "now";
    this.tint = "ubiquity";
    this._e = null;
    this._mix = null;
    this._here = false;
    this._playing = "";
    this._timer = null;
    this._follow = this._follow.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    globalThis.addEventListener(ERA_EVENT, this._follow);
    this._follow();
    loadEras()
      .then((e) => {
        if (this.shadowRoot && e.draw.HaxFutureTravelerStyles.styleSheet) {
          this.shadowRoot.adoptedStyleSheets = [
            ...this.shadowRoot.adoptedStyleSheets,
            e.draw.HaxFutureTravelerStyles.styleSheet,
          ];
        }
        this._e = e;
      })
      .catch(() => {});
  }

  disconnectedCallback() {
    globalThis.removeEventListener(ERA_EVENT, this._follow);
    globalThis.clearTimeout(this._timer);
    super.disconnectedCallback();
  }

  _follow() {
    let kept = "now";
    try {
      kept = globalThis.localStorage.getItem(ERA_KEY) || "now";
    } catch {
      kept = "now";
    }
    this._here = kept === this.era;
  }

  static get styles() {
    return [
      super.styles,
      css`
      :host {
        display: block;
        margin-block: var(--ddd-spacing-6);
        font-family: var(--ddd-font-primary, sans-serif);
      }
      :host([hidden]) {
        display: none;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
        gap: var(--ddd-spacing-6);
        align-items: start;
      }
      @media (max-width: 720px) {
        .wrap {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .stage {
        display: grid;
        place-items: center;
        width: 100%;
        aspect-ratio: 1;
        padding: 0;
        border: var(--ddd-border-size-sm) solid currentColor;
        border-radius: var(--ddd-radius-md, 12px);
        cursor: pointer;
        --future-traveler-size: 62%;
      }
      .stage:focus-visible,
      button:focus-visible {
        outline: var(--ddd-border-size-md) solid var(--ddd-theme-default-keystoneYellow, #ffd100);
        outline-offset: 2px;
      }
      .hint {
        margin: var(--ddd-spacing-2) 0 0;
        font-size: var(--ddd-font-size-4xs, 14px);
      }
      .row {
        display: flex;
        flex-wrap: wrap;
        gap: var(--ddd-spacing-2);
        margin-top: var(--ddd-spacing-3);
      }
      .tint {
        width: 32px;
        height: 32px;
        padding: 0;
        border: var(--ddd-border-size-sm) solid currentColor;
        border-radius: 50%;
        cursor: pointer;
      }
      .tint[aria-pressed="true"] {
        box-shadow: 0 0 0 3px currentColor;
      }
      .action {
        display: inline-flex;
        align-items: center;
        gap: var(--ddd-spacing-2);
        min-height: 40px;
        padding: var(--ddd-spacing-2) var(--ddd-spacing-4);
        border: var(--ddd-border-size-sm) solid currentColor;
        border-radius: var(--ddd-radius-sm, 6px);
        background: transparent;
        color: inherit;
        font: inherit;
        font-weight: var(--ddd-font-weight-bold, 700);
        cursor: pointer;
      }
      .action svg {
        width: 18px;
        height: 18px;
        flex: none;
      }
      h3 {
        margin: var(--ddd-spacing-4) 0 var(--ddd-spacing-2);
        font-size: var(--ddd-font-size-xs, 18px);
      }
      h3:first-child {
        margin-top: 0;
      }
      ul {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: var(--ddd-spacing-2);
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .pad {
        display: flex;
        flex-direction: column;
        gap: var(--ddd-spacing-1);
        width: 100%;
        height: 100%;
        padding: var(--ddd-spacing-2) var(--ddd-spacing-3);
        border: none;
        border-radius: var(--ddd-radius-sm, 6px);
        background: var(--pad, #262626);
        color: var(--pad-ink, #ffffff);
        font: inherit;
        text-align: start;
        cursor: pointer;
        box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.3);
      }
      .pad[data-playing] {
        box-shadow:
          inset 0 -3px 0 rgb(0 0 0 / 0.3),
          0 0 0 3px var(--lens, #2fd3e0);
      }
      .pad strong {
        font-size: var(--ddd-font-size-4xs, 15px);
      }
      .pad span {
        font-size: var(--ddd-font-size-4xs, 14px);
      }
      .note {
        margin: var(--ddd-spacing-3) 0 0;
        font-size: var(--ddd-font-size-4xs, 14px);
      }
      @media (prefers-reduced-motion: no-preference) {
        .stage:active {
          transform: translateY(1px);
        }
      }
    `,
    ];
  }

  render() {
    const e = this._e;
    if (!e) {
      return html``;
    }
    const rec = e.registry.HAX_TRAVELER_REGISTRY[this.era];
    const feel = e.sounds.HAX_GOGGLES_ERA_FEEL[this.era];
    const about = e.sounds.HAX_GOGGLES_ERA_SOUND_ABOUT[this.era];
    if (!rec || !feel || !about) {
      return html``;
    }
    const tints = Object.keys(e.draw.HAX_TRAVELER_PILLAR_TINTS);
    const name = this.era === "now" ? "Today" : rec.label;
    return html`<div
      class="wrap"
      style="--pad:${feel.button};--pad-ink:${feel.ink};--lens:${feel.lens}"
    >
      <div>
        <button
          class="stage ft-host"
          type="button"
          style="background:${rec.palette.bg};color:${rec.palette.ink}"
          data-name="${name}"
          @mouseenter="${this._go}"
          @focus="${this._go}"
          @click="${this._go}"
          @mouseleave="${this._stop}"
          @blur="${this._stop}"
        >
          ${this._mix
            ? e.draw.futureTravelerMix(this._mix)
            : e.draw.futureTraveler(this.era, this.tint)}
        </button>
        <p class="hint">${rec.traveler.motion}</p>
        ${this.era === "tomorrow"
          ? html`<div class="row" role="group" aria-label="Pillar color">
              ${tints.map(
                (t) =>
                  html`<button
                    class="tint"
                    type="button"
                    style="background:${e.draw.HAX_TRAVELER_PILLAR_TINTS[t]}"
                    aria-pressed="${this.tint === t ? "true" : "false"}"
                    aria-label="${e.registry.HAX_TRAVELER_PILLARS[t].label}"
                    title="${e.registry.HAX_TRAVELER_PILLARS[t].label}"
                    @click="${() => {
                      this.tint = t;
                    }}"
                  ></button>`,
              )}
            </div>`
          : ""}
        <div class="row">
          <button
            class="action"
            type="button"
            aria-pressed="${this._here ? "true" : "false"}"
            @click="${this._travel}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 3v3M5.6 5.6l2.1 2.1M18.4 5.6l-2.1 2.1M12 9a5 5 0 0 1 3 9v2H9v-2a5 5 0 0 1 3-9z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            ${this._here ? `HAX is in ${name}` : `Travel HAX to ${name}`}
          </button>
          <button class="action" type="button" @click="${this._playAll}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
            Play every sound
          </button>
        </div>
        <p class="note">
          Traveling sends the Future Traveler there across HAX: the network
          bar, the goggles and the system's sounds follow. Sound only plays
          when you press a pad.
        </p>
      </div>
      <div>
        ${GROUPS.map(
          ([label, kinds]) =>
            html`<h3>${label}</h3>
              <ul>
                ${kinds.map(
                  (k) =>
                    html`<li>
                      <button
                        class="pad"
                        type="button"
                        ?data-playing="${this._playing === k}"
                        @click="${() => this._play(k)}"
                      >
                        <strong>${PADS[k][0]}</strong>
                        <span>${about[k]}</span>
                      </button>
                    </li>`,
                )}
              </ul>`,
        )}
      </div>
    </div>`;
  }

  /**
   * The button's name, with any lettering the drawing shows (HAX, Hax, a
   * monogram) first, so what you see is what a voice user says to press it
   */
  updated(changed) {
    if (super.updated) {
      super.updated(changed);
    }
    const stage = this.renderRoot && this.renderRoot.querySelector(".stage");
    if (!stage) {
      return;
    }
    const svg = stage.querySelector("svg");
    const seen = svg ? svg.textContent.replace(/\s+/g, " ").trim() : "";
    const name = stage.dataset.name;
    stage.setAttribute(
      "aria-label",
      seen
        ? `${seen}: the Future Traveler, ${name}. Play his motion`
        : `The Future Traveler, ${name}: play his motion`,
    );
  }

  /** hover, focus or press: today remixes the eras a block at a time */
  _go() {
    if (this.era !== "now" || this._timer || still() || !this._e) {
      return;
    }
    const draw = this._e.draw;
    const n = draw.HAX_TRAVELER_REMIX_GRID;
    const ids = draw.HAX_TRAVELER_ERAS.map((x) => x.id).filter(
      (id) => id !== "now",
    );
    const cells = Array.from({ length: n * n }, (_, i) => i);
    const order = [0, 4, 8, 2, 6, 1, 5, 3, 7];
    let k = 0;
    this._mix = cells.map(() => "now");
    const tick = () => {
      const mix = [...this._mix];
      if (k < order.length) {
        mix[order[k]] = ids[(k * 5 + 3 + Math.floor(Date.now() / 997)) % ids.length];
        this._mix = mix;
        k++;
        this._timer = globalThis.setTimeout(tick, 380);
      } else if (k < order.length + n) {
        const row = k - order.length;
        cells
          .filter((i) => Math.floor(i / n) === row)
          .forEach((i) => {
            mix[i] = "now";
          });
        this._mix = mix;
        k++;
        this._timer = globalThis.setTimeout(tick, 340);
      } else {
        this._mix = null;
        this._timer = null;
      }
    };
    this._timer = globalThis.setTimeout(tick, 250);
  }

  _stop() {
    globalThis.clearTimeout(this._timer);
    this._timer = null;
    this._mix = null;
  }

  _travel() {
    try {
      if (this.era === "now") {
        globalThis.localStorage.removeItem(ERA_KEY);
      } else {
        globalThis.localStorage.setItem(ERA_KEY, this.era);
      }
    } catch {
      // storage off: the event still moves everything on this page
    }
    globalThis.dispatchEvent(
      new CustomEvent(ERA_EVENT, { detail: { era: this.era, source: this } }),
    );
    // the site's store plays arriving; where there is none, play it here
    if (!globalThis.HAXCMS) {
      this._play("travel");
    }
  }

  _play(kind) {
    if (!this._e) {
      return 0;
    }
    let ms = 0;
    if (this.era === "now" && RECORDED[kind]) {
      const at = globalThis.WCGlobalBasePath;
      if (at) {
        const a = new Audio(
          `${at}@haxtheweb/app-hax/lib/assets/sounds/${RECORDED[kind]}`,
        );
        a.volume = 0.3;
        a.play().catch(() => {});
        ms = 400;
      }
    } else {
      ms = this._e.sounds.playEraSound(this.era, PADS[kind][1]);
    }
    this._playing = kind;
    globalThis.setTimeout(
      () => {
        if (this._playing === kind) {
          this._playing = "";
        }
      },
      Math.max(ms, 250),
    );
    return ms;
  }

  async _playAll() {
    for (const [, kinds] of GROUPS) {
      for (const k of kinds) {
        const ms = this._play(k);
        await new Promise((r) => {
          globalThis.setTimeout(r, Math.max(ms, 400) + 250);
        });
      }
    }
  }
}
globalThis.customElements.define(FutureTravelerEra.tag, FutureTravelerEra);

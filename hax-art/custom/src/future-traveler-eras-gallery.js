/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */
import {
  html,
  css,
} from "@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js";
import { DDD } from "@haxtheweb/d-d-d/d-d-d.js";
import { loadEras } from "./future-traveler-era.js";

/**
 * <future-traveler-eras-gallery>: every era of the Future Traveler, to
 * browse as a timeline, by the HAX pillar it stands on, by its leap in how
 * people share ideas, or one thread (technology, gathering, music,
 * entertainment) through all of them. Every era links to its own page.
 * Its records come from the released HAX code (the era contract,
 * haxtheweb/issues#3462).
 */
const VIEWS = [
  ["timeline", "Timeline", "M3 12h18M6 8v8M12 6v12M18 8v8"],
  ["pillars", "Pillars", "M4 20h16M4 5h16M7 5v15M12 5v15M17 5v15"],
  ["leaps", "Leaps", "M4 18c2-8 5-8 7-3s5 3 9-9M16 6h4v4"],
  ["threads", "Threads", "M3 7c6 0 6 10 18 10M3 17c6 0 6-10 18-10"],
];
const THREADS = [
  ["tech", "Technology", "The technical innovation that reshaped society"],
  ["gathering", "Gathering", "Where people came together"],
  ["music", "Music", "What they sang and played"],
  ["play", "Entertainment", "What they watched and played together"],
  ["bulb", "Eureka! light", "How his bulb is lit in that era"],
  ["medium", "Medium", "The format the era's knowledge traveled in"],
  ["cheat", "Cheat code", "The developer cheat code that travels there"],
];

export class FutureTravelerErasGallery extends DDD {
  static get tag() {
    return "future-traveler-eras-gallery";
  }

  static get properties() {
    return {
      view: { type: String, reflect: true },
      thread: { type: String },
      _e: { type: Object, state: true },
    };
  }

  constructor() {
    super();
    this.view = "timeline";
    this.thread = "gathering";
    this._e = null;
  }

  connectedCallback() {
    super.connectedCallback();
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

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          margin-block: var(--ddd-spacing-6);
          font-family: var(--ddd-font-primary, sans-serif);
        }
        .views {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-2);
          margin-bottom: var(--ddd-spacing-4);
        }
        .views button {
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
        .views button[aria-pressed="true"] {
          box-shadow: inset 0 -4px 0 currentColor;
        }
        .views svg {
          width: 18px;
          height: 18px;
        }
        button:focus-visible,
        a:focus-visible {
          outline: var(--ddd-border-size-md) solid var(--ddd-theme-default-keystoneYellow, #ffd100);
          outline-offset: 2px;
        }
        .hint {
          margin: 0 0 var(--ddd-spacing-3);
          font-size: var(--ddd-font-size-4xs, 15px);
        }
        .rail {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: var(--ddd-spacing-3);
        }
        a.card {
          display: flex;
          flex-direction: column;
          gap: var(--ddd-spacing-1);
          padding: var(--ddd-spacing-2);
          border: var(--ddd-border-size-sm) solid currentColor;
          border-radius: var(--ddd-radius-md, 10px);
          color: inherit;
          text-decoration: none;
        }
        a.card:hover strong {
          text-decoration: underline;
        }
        .tile {
          display: grid;
          place-items: center;
          aspect-ratio: 1;
          border-radius: var(--ddd-radius-sm, 6px);
          --future-traveler-size: 64%;
        }
        .card small {
          font-size: var(--ddd-font-size-4xs, 14px);
        }
        .dots {
          display: inline-flex;
          gap: 3px;
          vertical-align: middle;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid currentColor;
        }
        .group {
          margin-bottom: var(--ddd-spacing-5);
        }
        .group h3 {
          display: flex;
          align-items: center;
          gap: var(--ddd-spacing-2);
          margin: 0 0 var(--ddd-spacing-1);
          font-size: var(--ddd-font-size-xs, 18px);
        }
        .group p {
          margin: 0 0 var(--ddd-spacing-2);
          font-size: var(--ddd-font-size-4xs, 15px);
        }
        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-2);
        }
        a.chip {
          display: inline-flex;
          align-items: center;
          gap: var(--ddd-spacing-2);
          padding: 3px var(--ddd-spacing-3) 3px 3px;
          border: var(--ddd-border-size-sm) solid currentColor;
          border-radius: 999px;
          color: inherit;
          text-decoration: none;
          font-size: var(--ddd-font-size-4xs, 15px);
        }
        a.chip .tile {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          --future-traveler-size: 24px;
          overflow: hidden;
        }
        .row {
          display: grid;
          grid-template-columns: 8rem minmax(0, 14rem) minmax(0, 1fr);
          gap: var(--ddd-spacing-3);
          align-items: center;
          padding-block: var(--ddd-spacing-2);
          border-top: var(--ddd-border-size-xs) solid currentColor;
        }
        @media (max-width: 640px) {
          .row {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .row .when {
          font-size: var(--ddd-font-size-4xs, 14px);
        }
        code {
          font-weight: var(--ddd-font-weight-bold, 700);
        }
      `,
    ];
  }

  get _order() {
    // oldest first: the future comes after today
    const ids = this._e.draw.HAX_TRAVELER_ERAS.map((x) => x.id).filter(
      (id) => id !== "now",
    );
    const at = ids.indexOf("future");
    return [...ids.slice(0, at), "now", ...ids.slice(at)];
  }

  _rec(id) {
    return this._e.registry.HAX_TRAVELER_REGISTRY[id];
  }

  _name(id) {
    return id === "now" ? "Today" : this._rec(id).label;
  }

  _dots(r) {
    const P = this._e.registry.HAX_TRAVELER_PILLARS;
    return html`<span class="dots" aria-hidden="true"
      >${(r.pillar === "all" ? Object.keys(P) : [r.pillar]).map(
        (p) =>
          html`<span class="dot" style="background:${P[p].color}"></span>`,
      )}</span
    >`;
  }

  _pillar(r) {
    return r.pillar === "all"
      ? "All pillars"
      : this._e.registry.HAX_TRAVELER_PILLARS[r.pillar].label;
  }

  _leap(id) {
    return (this._e.registry.HAX_TRAVELER_LEAPS.find((l) => l[0] === id) || [
      id,
      id,
    ])[1];
  }

  _tile(id) {
    return html`<span
      class="tile"
      style="background:${this._rec(id).palette.bg}"
      aria-hidden="true"
      >${this._e.draw.futureTraveler(id)}</span
    >`;
  }

  _chip(id) {
    return html`<a class="chip ft-host" href="era-${id}"
      >${this._tile(id)}<span>${this._name(id)}</span></a
    >`;
  }

  render() {
    if (!this._e) {
      return html``;
    }
    return html`<div class="views" role="group" aria-label="Browse the eras">
        ${VIEWS.map(
          ([id, label, d]) =>
            html`<button
              type="button"
              aria-pressed="${this.view === id ? "true" : "false"}"
              @click="${() => {
                this.view = id;
              }}"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="${d}"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              ${label}
            </button>`,
        )}
      </div>
      ${this.view === "pillars"
        ? this._pillars()
        : this.view === "leaps"
          ? this._leaps()
          : this.view === "threads"
            ? this._threads()
            : this._timeline()}`;
  }

  _timeline() {
    return html`<p class="hint">
        Every era in time order. Hover one to see its motion; open it to play
        and hear it.
      </p>
      <div class="rail">
        ${this._order.map((id) => {
          const r = this._rec(id);
          return html`<a class="card ft-host" href="era-${id}"
            >${this._tile(id)}<strong>${this._name(id)}</strong>
            <small>${r.when}</small>
            <small>${this._dots(r)} ${this._pillar(r)}</small>
            <small>Leap: ${this._leap(r.leap)}</small></a
          >`;
        })}
      </div>`;
  }

  _pillars() {
    const P = this._e.registry.HAX_TRAVELER_PILLARS;
    return html`<p class="hint">
        Every era stands on a HAX pillar. These are the ideas from history
        that hold up each one.
      </p>
      ${[...Object.keys(P), "all"].map((p) => {
        const ids = this._order.filter((id) => this._rec(id).pillar === p);
        return html`<div class="group">
          <h3>
            ${p === "all"
              ? html`${this._dots({ pillar: "all" })} All pillars`
              : html`${this._dots({ pillar: p })} ${P[p].label}`}
          </h3>
          <div class="chips">${ids.map((id) => this._chip(id))}</div>
        </div>`;
      })}`;
  }

  _leaps() {
    return html`<p class="hint">
        A leap is a change in how people share ideas. Read down the list and it
        ends at what HAX is for.
      </p>
      ${this._e.registry.HAX_TRAVELER_LEAPS.map(
        ([id, label, what], i) =>
          html`<div class="group">
            <h3>${i + 1}. ${label}</h3>
            <p>${what}</p>
            <div class="chips">
              ${this._order
                .filter((x) => this._rec(x).leap === id)
                .map((x) => this._chip(x))}
            </div>
          </div>`,
      )}`;
  }

  _threads() {
    const t = THREADS.find((x) => x[0] === this.thread) || THREADS[0];
    const value = (r) =>
      t[0] === "cheat"
        ? html`<code>${r.cheat.code}</code> ${r.cheat.effect}`
        : t[0] === "bulb"
          ? r.traveler.bulb
          : t[0] === "medium"
            ? r.medium
            : r.threads[t[0]];
    return html`<div class="views" role="group" aria-label="Pick a thread">
        ${THREADS.map(
          ([id, label]) =>
            html`<button
              type="button"
              aria-pressed="${this.thread === id ? "true" : "false"}"
              @click="${() => {
                this.thread = id;
              }}"
            >
              ${label}
            </button>`,
        )}
      </div>
      <p class="hint">${t[2]}.</p>
      ${this._order.map((id) => {
        const r = this._rec(id);
        return html`<div class="row">
          <span class="when">${r.when}</span>${this._chip(id)}<span
            >${value(r)}</span
          >
        </div>`;
      })}`;
  }
}
globalThis.customElements.define(
  FutureTravelerErasGallery.tag,
  FutureTravelerErasGallery,
);

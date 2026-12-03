import{css as v,html as a}from"@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js";import{DDD as f}from"@haxtheweb/d-d-d/d-d-d.js";/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */import("@haxtheweb/haxcms-elements/lib/core/ui/haxcms-goggles-site.js").then(h=>{h&&typeof h.siteGoggles=="function"&&h.siteGoggles()}).catch(()=>{});const c="hax-future-traveler-era",u="hax-future-traveler-era-changed",_={click:["Button push","click"],success:["Save","success"],error:["Cancel or error","error"],coin:["Coin","coin"],on:["Goggles on","goggles-on"],off:["Goggles off","goggles-off"],travel:["Arriving here","travel"],open:["Open","open"],close:["Close","close"],undo:["Undo","undo"],redo:["Redo","redo"],warn:["Warning","warn"],delete:["Delete","delete"],achievement:["Achievement","achievement"]},b=[["Everyday",["click","success","error","coin"]],["Goggles and travel",["on","off","travel"]],["Status",["open","close","undo","redo","warn","delete","achievement"]]],y={click:"click.mp3",success:"success.mp3",error:"hit.mp3",coin:"coin.mp3"};let g=null;function x(){return g||(g=Promise.all([import("@haxtheweb/hax-network-bar/lib/hax-future-traveler.js"),import("@haxtheweb/hax-network-bar/lib/hax-future-traveler-registry.js"),import("@haxtheweb/haxcms-elements/lib/core/ui/haxcms-goggles-eras.js")]).then(([h,e,t])=>({draw:h,registry:e,sounds:t}))),g}const T=()=>globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;class w extends f{static get tag(){return"future-traveler-era"}static get properties(){return{era:{type:String,reflect:!0},tint:{type:String},_e:{type:Object,state:!0},_mix:{type:Array,state:!0},_here:{type:Boolean,state:!0},_playing:{type:String,state:!0}}}constructor(){super(),this.era="now",this.tint="ubiquity",this._e=null,this._mix=null,this._here=!1,this._playing="",this._timer=null,this._follow=this._follow.bind(this)}connectedCallback(){super.connectedCallback(),globalThis.addEventListener(u,this._follow),this._follow(),x().then(e=>{this.shadowRoot&&e.draw.HaxFutureTravelerStyles.styleSheet&&(this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,e.draw.HaxFutureTravelerStyles.styleSheet]),this._e=e}).catch(()=>{})}disconnectedCallback(){globalThis.removeEventListener(u,this._follow),globalThis.clearTimeout(this._timer),super.disconnectedCallback()}_follow(){let e="now";try{e=globalThis.localStorage.getItem(c)||"now"}catch{e="now"}this._here=e===this.era}static get styles(){return[super.styles,v`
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
    `]}render(){const e=this._e;if(!e)return a``;const t=e.registry.HAX_TRAVELER_REGISTRY[this.era],r=e.sounds.HAX_GOGGLES_ERA_FEEL[this.era],i=e.sounds.HAX_GOGGLES_ERA_SOUND_ABOUT[this.era];if(!t||!r||!i)return a``;const s=Object.keys(e.draw.HAX_TRAVELER_PILLAR_TINTS),o=this.era==="now"?"Today":t.label;return a`<div
      class="wrap"
      style="--pad:${r.button};--pad-ink:${r.ink};--lens:${r.lens}"
    >
      <div>
        <button
          class="stage ft-host"
          type="button"
          style="background:${t.palette.bg};color:${t.palette.ink}"
          data-name="${o}"
          @mouseenter="${this._go}"
          @focus="${this._go}"
          @click="${this._go}"
          @mouseleave="${this._stop}"
          @blur="${this._stop}"
        >
          ${this._mix?e.draw.futureTravelerMix(this._mix):e.draw.futureTraveler(this.era,this.tint)}
        </button>
        <p class="hint">${t.traveler.motion}</p>
        ${this.era==="tomorrow"?a`<div class="row" role="group" aria-label="Pillar color">
              ${s.map(d=>a`<button
                    class="tint"
                    type="button"
                    style="background:${e.draw.HAX_TRAVELER_PILLAR_TINTS[d]}"
                    aria-pressed="${this.tint===d?"true":"false"}"
                    aria-label="${e.registry.HAX_TRAVELER_PILLARS[d].label}"
                    title="${e.registry.HAX_TRAVELER_PILLARS[d].label}"
                    @click="${()=>{this.tint=d}}"
                  ></button>`)}
            </div>`:""}
        <div class="row">
          <button
            class="action"
            type="button"
            aria-pressed="${this._here?"true":"false"}"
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
            ${this._here?`HAX is in ${o}`:`Travel HAX to ${o}`}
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
        ${b.map(([d,l])=>a`<h3>${d}</h3>
              <ul>
                ${l.map(n=>a`<li>
                      <button
                        class="pad"
                        type="button"
                        ?data-playing="${this._playing===n}"
                        @click="${()=>this._play(n)}"
                      >
                        <strong>${_[n][0]}</strong>
                        <span>${i[n]}</span>
                      </button>
                    </li>`)}
              </ul>`)}
      </div>
    </div>`}updated(e){super.updated&&super.updated(e);const t=this.renderRoot&&this.renderRoot.querySelector(".stage");if(!t)return;const r=t.querySelector("svg"),i=r?r.textContent.replace(/\s+/g," ").trim():"",s=t.dataset.name;t.setAttribute("aria-label",i?`${i}: the Future Traveler, ${s}. Play his motion`:`The Future Traveler, ${s}: play his motion`)}_go(){if(this.era!=="now"||this._timer||T()||!this._e)return;const e=this._e.draw,t=e.HAX_TRAVELER_REMIX_GRID,r=e.HAX_TRAVELER_ERAS.map(l=>l.id).filter(l=>l!=="now"),i=Array.from({length:t*t},(l,n)=>n),s=[0,4,8,2,6,1,5,3,7];let o=0;this._mix=i.map(()=>"now");const d=()=>{const l=[...this._mix];if(o<s.length)l[s[o]]=r[(o*5+3+Math.floor(Date.now()/997))%r.length],this._mix=l,o++,this._timer=globalThis.setTimeout(d,380);else if(o<s.length+t){const n=o-s.length;i.filter(p=>Math.floor(p/t)===n).forEach(p=>{l[p]="now"}),this._mix=l,o++,this._timer=globalThis.setTimeout(d,340)}else this._mix=null,this._timer=null};this._timer=globalThis.setTimeout(d,250)}_stop(){globalThis.clearTimeout(this._timer),this._timer=null,this._mix=null}_travel(){try{this.era==="now"?globalThis.localStorage.removeItem(c):globalThis.localStorage.setItem(c,this.era)}catch{}globalThis.dispatchEvent(new CustomEvent(u,{detail:{era:this.era,source:this}})),globalThis.HAXCMS||this._play("travel")}_play(e){if(!this._e)return 0;let t=0;if(this.era==="now"&&y[e]){const r=globalThis.WCGlobalBasePath;if(r){const i=new Audio(`${r}@haxtheweb/app-hax/lib/assets/sounds/${y[e]}`);i.volume=.3,i.play().catch(()=>{}),t=400}}else t=this._e.sounds.playEraSound(this.era,_[e][1]);return this._playing=e,globalThis.setTimeout(()=>{this._playing===e&&(this._playing="")},Math.max(t,250)),t}async _playAll(){for(const[,e]of b)for(const t of e){const r=this._play(t);await new Promise(i=>{globalThis.setTimeout(i,Math.max(r,400)+250)})}}}globalThis.customElements.define(w.tag,w);const A=[["timeline","Timeline","M3 12h18M6 8v8M12 6v12M18 8v8"],["pillars","Pillars","M4 20h16M4 5h16M7 5v15M12 5v15M17 5v15"],["leaps","Leaps","M4 18c2-8 5-8 7-3s5 3 9-9M16 6h4v4"],["threads","Threads","M3 7c6 0 6 10 18 10M3 17c6 0 6-10 18-10"]],m=[["tech","Technology","The technical innovation that reshaped society"],["gathering","Gathering","Where people came together"],["music","Music","What they sang and played"],["play","Entertainment","What they watched and played together"],["bulb","Eureka! light","How his bulb is lit in that era"],["medium","Medium","The format the era's knowledge traveled in"],["cheat","Cheat code","The developer cheat code that travels there"]];class $ extends f{static get tag(){return"future-traveler-eras-gallery"}static get properties(){return{view:{type:String,reflect:!0},thread:{type:String},_e:{type:Object,state:!0}}}constructor(){super(),this.view="timeline",this.thread="gathering",this._e=null}connectedCallback(){super.connectedCallback(),x().then(e=>{this.shadowRoot&&e.draw.HaxFutureTravelerStyles.styleSheet&&(this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,e.draw.HaxFutureTravelerStyles.styleSheet]),this._e=e}).catch(()=>{})}static get styles(){return[super.styles,v`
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
      `]}get _order(){const e=this._e.draw.HAX_TRAVELER_ERAS.map(r=>r.id).filter(r=>r!=="now"),t=e.indexOf("future");return[...e.slice(0,t),"now",...e.slice(t)]}_rec(e){return this._e.registry.HAX_TRAVELER_REGISTRY[e]}_name(e){return e==="now"?"Today":this._rec(e).label}_dots(e){const t=this._e.registry.HAX_TRAVELER_PILLARS;return a`<span class="dots" aria-hidden="true"
      >${(e.pillar==="all"?Object.keys(t):[e.pillar]).map(r=>a`<span class="dot" style="background:${t[r].color}"></span>`)}</span
    >`}_pillar(e){return e.pillar==="all"?"All pillars":this._e.registry.HAX_TRAVELER_PILLARS[e.pillar].label}_leap(e){return(this._e.registry.HAX_TRAVELER_LEAPS.find(t=>t[0]===e)||[e,e])[1]}_tile(e){return a`<span
      class="tile"
      style="background:${this._rec(e).palette.bg}"
      aria-hidden="true"
      >${this._e.draw.futureTraveler(e)}</span
    >`}_chip(e){return a`<a class="chip ft-host" href="era-${e}"
      >${this._tile(e)}<span>${this._name(e)}</span></a
    >`}render(){return this._e?a`<div class="views" role="group" aria-label="Browse the eras">
        ${A.map(([e,t,r])=>a`<button
              type="button"
              aria-pressed="${this.view===e?"true":"false"}"
              @click="${()=>{this.view=e}}"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="${r}"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              ${t}
            </button>`)}
      </div>
      ${this.view==="pillars"?this._pillars():this.view==="leaps"?this._leaps():this.view==="threads"?this._threads():this._timeline()}`:a``}_timeline(){return a`<p class="hint">
        Every era in time order. Hover one to see its motion; open it to play
        and hear it.
      </p>
      <div class="rail">
        ${this._order.map(e=>{const t=this._rec(e);return a`<a class="card ft-host" href="era-${e}"
            >${this._tile(e)}<strong>${this._name(e)}</strong>
            <small>${t.when}</small>
            <small>${this._dots(t)} ${this._pillar(t)}</small>
            <small>Leap: ${this._leap(t.leap)}</small></a
          >`})}
      </div>`}_pillars(){const e=this._e.registry.HAX_TRAVELER_PILLARS;return a`<p class="hint">
        Every era stands on a HAX pillar. These are the ideas from history
        that hold up each one.
      </p>
      ${[...Object.keys(e),"all"].map(t=>{const r=this._order.filter(i=>this._rec(i).pillar===t);return a`<div class="group">
          <h3>
            ${t==="all"?a`${this._dots({pillar:"all"})} All pillars`:a`${this._dots({pillar:t})} ${e[t].label}`}
          </h3>
          <div class="chips">${r.map(i=>this._chip(i))}</div>
        </div>`})}`}_leaps(){return a`<p class="hint">
        A leap is a change in how people share ideas. Read down the list and it
        ends at what HAX is for.
      </p>
      ${this._e.registry.HAX_TRAVELER_LEAPS.map(([e,t,r],i)=>a`<div class="group">
            <h3>${i+1}. ${t}</h3>
            <p>${r}</p>
            <div class="chips">
              ${this._order.filter(s=>this._rec(s).leap===e).map(s=>this._chip(s))}
            </div>
          </div>`)}`}_threads(){const e=m.find(r=>r[0]===this.thread)||m[0],t=r=>e[0]==="cheat"?a`<code>${r.cheat.code}</code> ${r.cheat.effect}`:e[0]==="bulb"?r.traveler.bulb:e[0]==="medium"?r.medium:r.threads[e[0]];return a`<div class="views" role="group" aria-label="Pick a thread">
        ${m.map(([r,i])=>a`<button
              type="button"
              aria-pressed="${this.thread===r?"true":"false"}"
              @click="${()=>{this.thread=r}}"
            >
              ${i}
            </button>`)}
      </div>
      <p class="hint">${e[2]}.</p>
      ${this._order.map(r=>{const i=this._rec(r);return a`<div class="row">
          <span class="when">${i.when}</span>${this._chip(r)}<span
            >${t(i)}</span
          >
        </div>`})}`}}globalThis.customElements.define($.tag,$);

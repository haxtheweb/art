var $a=Object.defineProperty;var b=(o,e)=>()=>(o&&(e=o(o=0)),e);var Ta=(o,e)=>{for(var t in e)$a(o,t,{get:e[t],enumerable:!0})};var ne,ce,ze,nt,V,v,n,ct,De,Me=b(()=>{ne=globalThis,ce=ne.ShadowRoot&&(ne.ShadyCSS===void 0||ne.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ze=Symbol(),nt=new WeakMap,V=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==ze)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ce&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=nt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&nt.set(t,e))}return e}toString(){return this.cssText}},v=o=>new V(typeof o=="string"?o:o+"",void 0,ze),n=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((a,d,i)=>a+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(d)+o[i+1],o[0]);return new V(t,o,ze)},ct=(o,e)=>{if(ce)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),d=ne.litNonce;d!==void 0&&a.setAttribute("nonce",d),a.textContent=t.cssText,o.appendChild(a)}},De=ce?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return v(t)})(o):o});var Ca,La,Ea,Aa,za,Da,me,mt,Ma,Ra,W,Re,ht,pt,C,pe=b(()=>{Me();Me();({is:Ca,defineProperty:La,getOwnPropertyDescriptor:Ea,getOwnPropertyNames:Aa,getOwnPropertySymbols:za,getPrototypeOf:Da}=Object),me=globalThis,mt=me.trustedTypes,Ma=mt?mt.emptyScript:"",Ra=me.reactiveElementPolyfillSupport,W=(o,e)=>o,Re={toAttribute(o,e){switch(e){case Boolean:o=o?Ma:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ht=(o,e)=>!Ca(o,e),pt={attribute:!0,type:String,converter:Re,reflect:!1,useDefault:!1,hasChanged:ht};Symbol.metadata??=Symbol("metadata"),me.litPropertyMetadata??=new WeakMap;C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=pt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),d=this.getPropertyDescriptor(e,a,t);d!==void 0&&La(this.prototype,e,d)}}static getPropertyDescriptor(e,t,a){let{get:d,set:i}=Ea(this.prototype,e)??{get(){return this[t]},set(l){this[t]=l}};return{get:d,set(l){let r=d?.call(this);i?.call(this,l),this.requestUpdate(e,r,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??pt}static _$Ei(){if(this.hasOwnProperty(W("elementProperties")))return;let e=Da(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(W("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(W("properties"))){let t=this.properties,a=[...Aa(t),...za(t)];for(let d of a)this.createProperty(d,t[d])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,d]of t)this.elementProperties.set(a,d)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let d=this._$Eu(t,a);d!==void 0&&this._$Eh.set(d,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let d of a)t.unshift(De(d))}else e!==void 0&&t.push(De(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ct(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),d=this.constructor._$Eu(e,a);if(d!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:Re).toAttribute(t,a.type);this._$Em=e,i==null?this.removeAttribute(d):this.setAttribute(d,i),this._$Em=null}}_$AK(e,t){let a=this.constructor,d=a._$Eh.get(e);if(d!==void 0&&this._$Em!==d){let i=a.getPropertyOptions(d),l=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Re;this._$Em=d;let r=l.fromAttribute(t,i.type);this[d]=r??this._$Ej?.get(d)??r,this._$Em=null}}requestUpdate(e,t,a,d=!1,i){if(e!==void 0){let l=this.constructor;if(d===!1&&(i=this[e]),a??=l.getPropertyOptions(e),!((a.hasChanged??ht)(i,t)||a.useDefault&&a.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(l._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:d,wrapped:i},l){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,l??t??this[e]),i!==!0||l!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),d===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[d,i]of this._$Ep)this[d]=i;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[d,i]of a){let{wrapped:l}=i,r=this[d];l!==!0||this._$AL.has(d)||r===void 0||this.C(d,void 0,i,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[W("elementProperties")]=new Map,C[W("finalized")]=new Map,Ra?.({ReactiveElement:C}),(me.reactiveElementVersions??=[]).push("2.1.2")});function _t(o,e){if(!qe(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return ut!==void 0?ut.createHTML(e):e}function I(o,e,t=o,a){if(e===F)return e;let d=a!==void 0?t._$Co?.[a]:t._$Cl,i=K(e)?void 0:e._$litDirective$;return d?.constructor!==i&&(d?._$AO?.(!1),i===void 0?d=void 0:(d=new i(o),d._$AT(o,t,a)),a!==void 0?(t._$Co??=[])[a]=d:t._$Cl=d),d!==void 0&&(e=I(o,d._$AS(o,e.values),d,a)),e}var Ue,ft,he,ut,wt,E,kt,Fa,R,X,K,qe,Oa,Fe,Y,gt,bt,D,vt,yt,St,He,c,g,Td,F,u,xt,M,Pa,J,Oe,Z,G,Pe,Ie,Ge,Be,Ia,$t,fe=b(()=>{Ue=globalThis,ft=o=>o,he=Ue.trustedTypes,ut=he?he.createPolicy("lit-html",{createHTML:o=>o}):void 0,wt="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,kt="?"+E,Fa=`<${kt}>`,R=document,X=()=>R.createComment(""),K=o=>o===null||typeof o!="object"&&typeof o!="function",qe=Array.isArray,Oa=o=>qe(o)||typeof o?.[Symbol.iterator]=="function",Fe=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,gt=/-->/g,bt=/>/g,D=RegExp(`>|${Fe}(?:([^\\s"'>=/]+)(${Fe}*=${Fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vt=/'/g,yt=/"/g,St=/^(?:script|style|textarea|title)$/i,He=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),c=He(1),g=He(2),Td=He(3),F=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),xt=new WeakMap,M=R.createTreeWalker(R,129);Pa=(o,e)=>{let t=o.length-1,a=[],d,i=e===2?"<svg>":e===3?"<math>":"",l=Y;for(let r=0;r<t;r++){let s=o[r],m,p,h=-1,x=0;for(;x<s.length&&(l.lastIndex=x,p=l.exec(s),p!==null);)x=l.lastIndex,l===Y?p[1]==="!--"?l=gt:p[1]!==void 0?l=bt:p[2]!==void 0?(St.test(p[2])&&(d=RegExp("</"+p[2],"g")),l=D):p[3]!==void 0&&(l=D):l===D?p[0]===">"?(l=d??Y,h=-1):p[1]===void 0?h=-2:(h=l.lastIndex-p[2].length,m=p[1],l=p[3]===void 0?D:p[3]==='"'?yt:vt):l===yt||l===vt?l=D:l===gt||l===bt?l=Y:(l=D,d=void 0);let w=l===D&&o[r+1].startsWith("/>")?" ":"";i+=l===Y?s+Fa:h>=0?(a.push(m),s.slice(0,h)+wt+s.slice(h)+E+w):s+E+(h===-2?r:w)}return[_t(o,i+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},J=class o{constructor({strings:e,_$litType$:t},a){let d;this.parts=[];let i=0,l=0,r=e.length-1,s=this.parts,[m,p]=Pa(e,t);if(this.el=o.createElement(m,a),M.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(d=M.nextNode())!==null&&s.length<r;){if(d.nodeType===1){if(d.hasAttributes())for(let h of d.getAttributeNames())if(h.endsWith(wt)){let x=p[l++],w=d.getAttribute(h).split(E),S=/([.?@])?(.*)/.exec(x);s.push({type:1,index:i,name:S[2],strings:w,ctor:S[1]==="."?Pe:S[1]==="?"?Ie:S[1]==="@"?Ge:G}),d.removeAttribute(h)}else h.startsWith(E)&&(s.push({type:6,index:i}),d.removeAttribute(h));if(St.test(d.tagName)){let h=d.textContent.split(E),x=h.length-1;if(x>0){d.textContent=he?he.emptyScript:"";for(let w=0;w<x;w++)d.append(h[w],X()),M.nextNode(),s.push({type:2,index:++i});d.append(h[x],X())}}}else if(d.nodeType===8)if(d.data===kt)s.push({type:2,index:i});else{let h=-1;for(;(h=d.data.indexOf(E,h+1))!==-1;)s.push({type:7,index:i}),h+=E.length-1}i++}}static createElement(e,t){let a=R.createElement("template");return a.innerHTML=e,a}};Oe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,d=(e?.creationScope??R).importNode(t,!0);M.currentNode=d;let i=M.nextNode(),l=0,r=0,s=a[0];for(;s!==void 0;){if(l===s.index){let m;s.type===2?m=new Z(i,i.nextSibling,this,e):s.type===1?m=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(m=new Be(i,this,e)),this._$AV.push(m),s=a[++r]}l!==s?.index&&(i=M.nextNode(),l++)}return M.currentNode=R,d}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},Z=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,d){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=d,this._$Cv=d?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=I(this,e,t),K(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==F&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Oa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&K(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:a}=e,d=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=J.createElement(_t(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===d)this._$AH.p(t);else{let i=new Oe(d,this),l=i.u(this.options);i.p(t),this.T(l),this._$AH=i}}_$AC(e){let t=xt.get(e.strings);return t===void 0&&xt.set(e.strings,t=new J(e)),t}k(e){qe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,d=0;for(let i of e)d===t.length?t.push(a=new o(this.O(X()),this.O(X()),this,this.options)):a=t[d],a._$AI(i),d++;d<t.length&&(this._$AR(a&&a._$AB.nextSibling,d),t.length=d)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=ft(e).nextSibling;ft(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,d,i){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=d,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=u}_$AI(e,t=this,a,d){let i=this.strings,l=!1;if(i===void 0)e=I(this,e,t,0),l=!K(e)||e!==this._$AH&&e!==F,l&&(this._$AH=e);else{let r=e,s,m;for(e=i[0],s=0;s<i.length-1;s++)m=I(this,r[a+s],t,s),m===F&&(m=this._$AH[s]),l||=!K(m)||m!==this._$AH[s],m===u?e=u:e!==u&&(e+=(m??"")+i[s+1]),this._$AH[s]=m}l&&!d&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Pe=class extends G{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},Ie=class extends G{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},Ge=class extends G{constructor(e,t,a,d,i){super(e,t,a,d,i),this.type=5}_$AI(e,t=this){if((e=I(this,e,t,0)??u)===F)return;let a=this._$AH,d=e===u&&a!==u||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,i=e!==u&&(a===u||d);d&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Be=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){I(this,e)}},Ia=Ue.litHtmlPolyfillSupport;Ia?.(J,Z),(Ue.litHtmlVersions??=[]).push("3.3.3");$t=(o,e,t)=>{let a=t?.renderBefore??e,d=a._$litPart$;if(d===void 0){let i=t?.renderBefore??null;a._$litPart$=d=new Z(e.insertBefore(X(),i),i,void 0,t??{})}return d._$AI(o),d}});var Ne,f,Ga,Tt=b(()=>{pe();pe();fe();fe();Ne=globalThis,f=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$t(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};f._$litElement$=!0,f.finalized=!0,Ne.litElementHydrateSupport?.({LitElement:f});Ga=Ne.litElementPolyfillSupport;Ga?.({LitElement:f});(Ne.litElementVersions??=[]).push("4.2.2")});var Ct=b(()=>{});var y=b(()=>{pe();fe();Tt();Ct()});var O,A,Lt=b(()=>{y();globalThis.SimpleColorsSharedStyles=globalThis.SimpleColorsSharedStyles||{};globalThis.SimpleColorsSharedStyles.instance=globalThis.SimpleColorsSharedStyles.instance||null;O=class extends f{static get styles(){return[n`
        html {
          --simple-colors-default-theme-accent-1: #ffffff;
          --simple-colors-default-theme-accent-2: #eeeeee;
          --simple-colors-default-theme-accent-3: #dddddd;
          --simple-colors-default-theme-accent-4: #cccccc;
          --simple-colors-default-theme-accent-5: #bbbbbb;
          --simple-colors-default-theme-accent-6: #999999;
          --simple-colors-default-theme-accent-7: #666666;
          --simple-colors-default-theme-accent-8: #444444;
          --simple-colors-default-theme-accent-9: #333333;
          --simple-colors-default-theme-accent-10: #222222;
          --simple-colors-default-theme-accent-11: #111111;
          --simple-colors-default-theme-accent-12: #000000;

          --simple-colors-default-theme-grey-1: #ffffff;
          --simple-colors-default-theme-grey-2: #eeeeee;
          --simple-colors-default-theme-grey-3: #dddddd;
          --simple-colors-default-theme-grey-4: #cccccc;
          --simple-colors-default-theme-grey-5: #bbbbbb;
          --simple-colors-default-theme-grey-6: #999999;
          --simple-colors-default-theme-grey-7: #666666;
          --simple-colors-default-theme-grey-8: #444444;
          --simple-colors-default-theme-grey-9: #333333;
          --simple-colors-default-theme-grey-10: #222222;
          --simple-colors-default-theme-grey-11: #111111;
          --simple-colors-default-theme-grey-12: #000000;

          --simple-colors-default-theme-red-1: #ffdddd;
          --simple-colors-default-theme-red-2: #ffaeae;
          --simple-colors-default-theme-red-3: #ff8f8f;
          --simple-colors-default-theme-red-4: #ff7474;
          --simple-colors-default-theme-red-5: #fd5151;
          --simple-colors-default-theme-red-6: #ff2222;
          --simple-colors-default-theme-red-7: #ee0000;
          --simple-colors-default-theme-red-8: #ac0000;
          --simple-colors-default-theme-red-9: #850000;
          --simple-colors-default-theme-red-10: #670000;
          --simple-colors-default-theme-red-11: #520000;
          --simple-colors-default-theme-red-12: #3f0000;

          --simple-colors-default-theme-pink-1: #ffe6f1;
          --simple-colors-default-theme-pink-2: #ffa5cf;
          --simple-colors-default-theme-pink-3: #ff87c0;
          --simple-colors-default-theme-pink-4: #ff73b5;
          --simple-colors-default-theme-pink-5: #fd60aa;
          --simple-colors-default-theme-pink-6: #ff3996;
          --simple-colors-default-theme-pink-7: #da004e;
          --simple-colors-default-theme-pink-8: #b80042;
          --simple-colors-default-theme-pink-9: #980036;
          --simple-colors-default-theme-pink-10: #78002b;
          --simple-colors-default-theme-pink-11: #5a0020;
          --simple-colors-default-theme-pink-12: #440019;

          --simple-colors-default-theme-purple-1: #fce6ff;
          --simple-colors-default-theme-purple-2: #f4affd;
          --simple-colors-default-theme-purple-3: #f394ff;
          --simple-colors-default-theme-purple-4: #f07cff;
          --simple-colors-default-theme-purple-5: #ed61ff;
          --simple-colors-default-theme-purple-6: #e200ff;
          --simple-colors-default-theme-purple-7: #a500ba;
          --simple-colors-default-theme-purple-8: #8a009b;
          --simple-colors-default-theme-purple-9: #6c0079;
          --simple-colors-default-theme-purple-10: #490052;
          --simple-colors-default-theme-purple-11: #33003a;
          --simple-colors-default-theme-purple-12: #200025;

          --simple-colors-default-theme-deep-purple-1: #f3e4ff;
          --simple-colors-default-theme-deep-purple-2: #ddacff;
          --simple-colors-default-theme-deep-purple-3: #c97eff;
          --simple-colors-default-theme-deep-purple-4: #bb63f9;
          --simple-colors-default-theme-deep-purple-5: #b44aff;
          --simple-colors-default-theme-deep-purple-6: #a931ff;
          --simple-colors-default-theme-deep-purple-7: #7e00d8;
          --simple-colors-default-theme-deep-purple-8: #5d009f;
          --simple-colors-default-theme-deep-purple-9: #4c0081;
          --simple-colors-default-theme-deep-purple-10: #3a0063;
          --simple-colors-default-theme-deep-purple-11: #2a0049;
          --simple-colors-default-theme-deep-purple-12: #1d0033;

          --simple-colors-default-theme-indigo-1: #e5ddff;
          --simple-colors-default-theme-indigo-2: #c3b2ff;
          --simple-colors-default-theme-indigo-3: #af97ff;
          --simple-colors-default-theme-indigo-4: #9e82ff;
          --simple-colors-default-theme-indigo-5: #9373ff;
          --simple-colors-default-theme-indigo-6: #835fff;
          --simple-colors-default-theme-indigo-7: #3a00ff;
          --simple-colors-default-theme-indigo-8: #2801b0;
          --simple-colors-default-theme-indigo-9: #20008c;
          --simple-colors-default-theme-indigo-10: #160063;
          --simple-colors-default-theme-indigo-11: #100049;
          --simple-colors-default-theme-indigo-12: #0a0030;

          --simple-colors-default-theme-blue-1: #e2ecff;
          --simple-colors-default-theme-blue-2: #acc9ff;
          --simple-colors-default-theme-blue-3: #95baff;
          --simple-colors-default-theme-blue-4: #74a5ff;
          --simple-colors-default-theme-blue-5: #5892fd;
          --simple-colors-default-theme-blue-6: #4083ff;
          --simple-colors-default-theme-blue-7: #0059ff;
          --simple-colors-default-theme-blue-8: #0041bb;
          --simple-colors-default-theme-blue-9: #003494;
          --simple-colors-default-theme-blue-10: #002569;
          --simple-colors-default-theme-blue-11: #001947;
          --simple-colors-default-theme-blue-12: #001333;

          --simple-colors-default-theme-light-blue-1: #cde8ff;
          --simple-colors-default-theme-light-blue-2: #a1d1ff;
          --simple-colors-default-theme-light-blue-3: #92c9ff;
          --simple-colors-default-theme-light-blue-4: #65b3ff;
          --simple-colors-default-theme-light-blue-5: #58adff;
          --simple-colors-default-theme-light-blue-6: #41a1ff;
          --simple-colors-default-theme-light-blue-7: #007ffc;
          --simple-colors-default-theme-light-blue-8: #0066ca;
          --simple-colors-default-theme-light-blue-9: #0055a8;
          --simple-colors-default-theme-light-blue-10: #003f7d;
          --simple-colors-default-theme-light-blue-11: #002850;
          --simple-colors-default-theme-light-blue-12: #001b36;

          --simple-colors-default-theme-cyan-1: #ddf8ff;
          --simple-colors-default-theme-cyan-2: #9beaff;
          --simple-colors-default-theme-cyan-3: #77e2ff;
          --simple-colors-default-theme-cyan-4: #33d4ff;
          --simple-colors-default-theme-cyan-5: #1ccfff;
          --simple-colors-default-theme-cyan-6: #00c9ff;
          --simple-colors-default-theme-cyan-7: #009dc7;
          --simple-colors-default-theme-cyan-8: #007999;
          --simple-colors-default-theme-cyan-9: #005970;
          --simple-colors-default-theme-cyan-10: #003f50;
          --simple-colors-default-theme-cyan-11: #002c38;
          --simple-colors-default-theme-cyan-12: #001a20;

          --simple-colors-default-theme-teal-1: #d9fff0;
          --simple-colors-default-theme-teal-2: #98ffd7;
          --simple-colors-default-theme-teal-3: #79ffcb;
          --simple-colors-default-theme-teal-4: #56ffbd;
          --simple-colors-default-theme-teal-5: #29ffac;
          --simple-colors-default-theme-teal-6: #00ff9c;
          --simple-colors-default-theme-teal-7: #009d75;
          --simple-colors-default-theme-teal-8: #007658;
          --simple-colors-default-theme-teal-9: #004e3a;
          --simple-colors-default-theme-teal-10: #003829;
          --simple-colors-default-theme-teal-11: #002a20;
          --simple-colors-default-theme-teal-12: #001b14;

          --simple-colors-default-theme-green-1: #e1ffeb;
          --simple-colors-default-theme-green-2: #acffc9;
          --simple-colors-default-theme-green-3: #79ffa7;
          --simple-colors-default-theme-green-4: #49ff88;
          --simple-colors-default-theme-green-5: #24ff70;
          --simple-colors-default-theme-green-6: #00f961;
          --simple-colors-default-theme-green-7: #008c37;
          --simple-colors-default-theme-green-8: #00762e;
          --simple-colors-default-theme-green-9: #005a23;
          --simple-colors-default-theme-green-10: #003d18;
          --simple-colors-default-theme-green-11: #002a11;
          --simple-colors-default-theme-green-12: #001d0c;

          --simple-colors-default-theme-light-green-1: #ebffdb;
          --simple-colors-default-theme-light-green-2: #c7ff9b;
          --simple-colors-default-theme-light-green-3: #b1ff75;
          --simple-colors-default-theme-light-green-4: #a1fd5a;
          --simple-colors-default-theme-light-green-5: #8efd38;
          --simple-colors-default-theme-light-green-6: #6fff00;
          --simple-colors-default-theme-light-green-7: #429d00;
          --simple-colors-default-theme-light-green-8: #357f00;
          --simple-colors-default-theme-light-green-9: #296100;
          --simple-colors-default-theme-light-green-10: #1b3f00;
          --simple-colors-default-theme-light-green-11: #143000;
          --simple-colors-default-theme-light-green-12: #0d2000;

          --simple-colors-default-theme-lime-1: #f1ffd2;
          --simple-colors-default-theme-lime-2: #dfff9b;
          --simple-colors-default-theme-lime-3: #d4ff77;
          --simple-colors-default-theme-lime-4: #caff58;
          --simple-colors-default-theme-lime-5: #bdff2d;
          --simple-colors-default-theme-lime-6: #aeff00;
          --simple-colors-default-theme-lime-7: #649900;
          --simple-colors-default-theme-lime-8: #4d7600;
          --simple-colors-default-theme-lime-9: #3b5a00;
          --simple-colors-default-theme-lime-10: #293f00;
          --simple-colors-default-theme-lime-11: #223400;
          --simple-colors-default-theme-lime-12: #182400;

          --simple-colors-default-theme-yellow-1: #ffffd5;
          --simple-colors-default-theme-yellow-2: #ffffac;
          --simple-colors-default-theme-yellow-3: #ffff90;
          --simple-colors-default-theme-yellow-4: #ffff7c;
          --simple-colors-default-theme-yellow-5: #ffff3a;
          --simple-colors-default-theme-yellow-6: #f6f600;
          --simple-colors-default-theme-yellow-7: #929100;
          --simple-colors-default-theme-yellow-8: #787700;
          --simple-colors-default-theme-yellow-9: #585700;
          --simple-colors-default-theme-yellow-10: #454400;
          --simple-colors-default-theme-yellow-11: #303000;
          --simple-colors-default-theme-yellow-12: #242400;

          --simple-colors-default-theme-amber-1: #fff2d4;
          --simple-colors-default-theme-amber-2: #ffdf92;
          --simple-colors-default-theme-amber-3: #ffd677;
          --simple-colors-default-theme-amber-4: #ffcf5e;
          --simple-colors-default-theme-amber-5: #ffc235;
          --simple-colors-default-theme-amber-6: #ffc500;
          --simple-colors-default-theme-amber-7: #b28900;
          --simple-colors-default-theme-amber-8: #876800;
          --simple-colors-default-theme-amber-9: #614b00;
          --simple-colors-default-theme-amber-10: #413200;
          --simple-colors-default-theme-amber-11: #302500;
          --simple-colors-default-theme-amber-12: #221a00;

          --simple-colors-default-theme-orange-1: #ffebd7;
          --simple-colors-default-theme-orange-2: #ffca92;
          --simple-colors-default-theme-orange-3: #ffbd75;
          --simple-colors-default-theme-orange-4: #ffb05c;
          --simple-colors-default-theme-orange-5: #ff9e36;
          --simple-colors-default-theme-orange-6: #ff9625;
          --simple-colors-default-theme-orange-7: #e56a00;
          --simple-colors-default-theme-orange-8: #ae5100;
          --simple-colors-default-theme-orange-9: #833d00;
          --simple-colors-default-theme-orange-10: #612d00;
          --simple-colors-default-theme-orange-11: #3d1c00;
          --simple-colors-default-theme-orange-12: #2c1400;

          --simple-colors-default-theme-deep-orange-1: #ffe7e0;
          --simple-colors-default-theme-deep-orange-2: #ffb299;
          --simple-colors-default-theme-deep-orange-3: #ffa588;
          --simple-colors-default-theme-deep-orange-4: #ff8a64;
          --simple-colors-default-theme-deep-orange-5: #ff7649;
          --simple-colors-default-theme-deep-orange-6: #ff6c3c;
          --simple-colors-default-theme-deep-orange-7: #f53100;
          --simple-colors-default-theme-deep-orange-8: #b92500;
          --simple-colors-default-theme-deep-orange-9: #8a1c00;
          --simple-colors-default-theme-deep-orange-10: #561100;
          --simple-colors-default-theme-deep-orange-11: #3a0c00;
          --simple-colors-default-theme-deep-orange-12: #240700;

          --simple-colors-default-theme-brown-1: #f0e2de;
          --simple-colors-default-theme-brown-2: #e5b8aa;
          --simple-colors-default-theme-brown-3: #c59485;
          --simple-colors-default-theme-brown-4: #b68373;
          --simple-colors-default-theme-brown-5: #ac7868;
          --simple-colors-default-theme-brown-6: #a47060;
          --simple-colors-default-theme-brown-7: #85574a;
          --simple-colors-default-theme-brown-8: #724539;
          --simple-colors-default-theme-brown-9: #5b3328;
          --simple-colors-default-theme-brown-10: #3b1e15;
          --simple-colors-default-theme-brown-11: #2c140e;
          --simple-colors-default-theme-brown-12: #200e09;

          --simple-colors-default-theme-blue-grey-1: #e7eff1;
          --simple-colors-default-theme-blue-grey-2: #b1c5ce;
          --simple-colors-default-theme-blue-grey-3: #9badb6;
          --simple-colors-default-theme-blue-grey-4: #8d9fa7;
          --simple-colors-default-theme-blue-grey-5: #7a8f98;
          --simple-colors-default-theme-blue-grey-6: #718892;
          --simple-colors-default-theme-blue-grey-7: #56707c;
          --simple-colors-default-theme-blue-grey-8: #40535b;
          --simple-colors-default-theme-blue-grey-9: #2f3e45;
          --simple-colors-default-theme-blue-grey-10: #1e282c;
          --simple-colors-default-theme-blue-grey-11: #182023;
          --simple-colors-default-theme-blue-grey-12: #0f1518;
          --simple-colors-fixed-theme-accent-1: #ffffff;
          --simple-colors-fixed-theme-accent-2: #eeeeee;
          --simple-colors-fixed-theme-accent-3: #dddddd;
          --simple-colors-fixed-theme-accent-4: #cccccc;
          --simple-colors-fixed-theme-accent-5: #bbbbbb;
          --simple-colors-fixed-theme-accent-6: #999999;
          --simple-colors-fixed-theme-accent-7: #666666;
          --simple-colors-fixed-theme-accent-8: #444444;
          --simple-colors-fixed-theme-accent-9: #333333;
          --simple-colors-fixed-theme-accent-10: #222222;
          --simple-colors-fixed-theme-accent-11: #111111;
          --simple-colors-fixed-theme-accent-12: #000000;

          --simple-colors-fixed-theme-grey-1: #ffffff;
          --simple-colors-fixed-theme-grey-2: #eeeeee;
          --simple-colors-fixed-theme-grey-3: #dddddd;
          --simple-colors-fixed-theme-grey-4: #cccccc;
          --simple-colors-fixed-theme-grey-5: #bbbbbb;
          --simple-colors-fixed-theme-grey-6: #999999;
          --simple-colors-fixed-theme-grey-7: #666666;
          --simple-colors-fixed-theme-grey-8: #444444;
          --simple-colors-fixed-theme-grey-9: #333333;
          --simple-colors-fixed-theme-grey-10: #222222;
          --simple-colors-fixed-theme-grey-11: #111111;
          --simple-colors-fixed-theme-grey-12: #000000;

          --simple-colors-fixed-theme-red-1: #ffdddd;
          --simple-colors-fixed-theme-red-2: #ffaeae;
          --simple-colors-fixed-theme-red-3: #ff8f8f;
          --simple-colors-fixed-theme-red-4: #ff7474;
          --simple-colors-fixed-theme-red-5: #fd5151;
          --simple-colors-fixed-theme-red-6: #ff2222;
          --simple-colors-fixed-theme-red-7: #ee0000;
          --simple-colors-fixed-theme-red-8: #ac0000;
          --simple-colors-fixed-theme-red-9: #850000;
          --simple-colors-fixed-theme-red-10: #670000;
          --simple-colors-fixed-theme-red-11: #520000;
          --simple-colors-fixed-theme-red-12: #3f0000;

          --simple-colors-fixed-theme-pink-1: #ffe6f1;
          --simple-colors-fixed-theme-pink-2: #ffa5cf;
          --simple-colors-fixed-theme-pink-3: #ff87c0;
          --simple-colors-fixed-theme-pink-4: #ff73b5;
          --simple-colors-fixed-theme-pink-5: #fd60aa;
          --simple-colors-fixed-theme-pink-6: #ff3996;
          --simple-colors-fixed-theme-pink-7: #da004e;
          --simple-colors-fixed-theme-pink-8: #b80042;
          --simple-colors-fixed-theme-pink-9: #980036;
          --simple-colors-fixed-theme-pink-10: #78002b;
          --simple-colors-fixed-theme-pink-11: #5a0020;
          --simple-colors-fixed-theme-pink-12: #440019;

          --simple-colors-fixed-theme-purple-1: #fce6ff;
          --simple-colors-fixed-theme-purple-2: #f4affd;
          --simple-colors-fixed-theme-purple-3: #f394ff;
          --simple-colors-fixed-theme-purple-4: #f07cff;
          --simple-colors-fixed-theme-purple-5: #ed61ff;
          --simple-colors-fixed-theme-purple-6: #e200ff;
          --simple-colors-fixed-theme-purple-7: #a500ba;
          --simple-colors-fixed-theme-purple-8: #8a009b;
          --simple-colors-fixed-theme-purple-9: #6c0079;
          --simple-colors-fixed-theme-purple-10: #490052;
          --simple-colors-fixed-theme-purple-11: #33003a;
          --simple-colors-fixed-theme-purple-12: #200025;

          --simple-colors-fixed-theme-deep-purple-1: #f3e4ff;
          --simple-colors-fixed-theme-deep-purple-2: #ddacff;
          --simple-colors-fixed-theme-deep-purple-3: #c97eff;
          --simple-colors-fixed-theme-deep-purple-4: #bb63f9;
          --simple-colors-fixed-theme-deep-purple-5: #b44aff;
          --simple-colors-fixed-theme-deep-purple-6: #a931ff;
          --simple-colors-fixed-theme-deep-purple-7: #7e00d8;
          --simple-colors-fixed-theme-deep-purple-8: #5d009f;
          --simple-colors-fixed-theme-deep-purple-9: #4c0081;
          --simple-colors-fixed-theme-deep-purple-10: #3a0063;
          --simple-colors-fixed-theme-deep-purple-11: #2a0049;
          --simple-colors-fixed-theme-deep-purple-12: #1d0033;

          --simple-colors-fixed-theme-indigo-1: #e5ddff;
          --simple-colors-fixed-theme-indigo-2: #c3b2ff;
          --simple-colors-fixed-theme-indigo-3: #af97ff;
          --simple-colors-fixed-theme-indigo-4: #9e82ff;
          --simple-colors-fixed-theme-indigo-5: #9373ff;
          --simple-colors-fixed-theme-indigo-6: #835fff;
          --simple-colors-fixed-theme-indigo-7: #3a00ff;
          --simple-colors-fixed-theme-indigo-8: #2801b0;
          --simple-colors-fixed-theme-indigo-9: #20008c;
          --simple-colors-fixed-theme-indigo-10: #160063;
          --simple-colors-fixed-theme-indigo-11: #100049;
          --simple-colors-fixed-theme-indigo-12: #0a0030;

          --simple-colors-fixed-theme-blue-1: #e2ecff;
          --simple-colors-fixed-theme-blue-2: #acc9ff;
          --simple-colors-fixed-theme-blue-3: #95baff;
          --simple-colors-fixed-theme-blue-4: #74a5ff;
          --simple-colors-fixed-theme-blue-5: #5892fd;
          --simple-colors-fixed-theme-blue-6: #4083ff;
          --simple-colors-fixed-theme-blue-7: #0059ff;
          --simple-colors-fixed-theme-blue-8: #0041bb;
          --simple-colors-fixed-theme-blue-9: #003494;
          --simple-colors-fixed-theme-blue-10: #002569;
          --simple-colors-fixed-theme-blue-11: #001947;
          --simple-colors-fixed-theme-blue-12: #001333;

          --simple-colors-fixed-theme-light-blue-1: #cde8ff;
          --simple-colors-fixed-theme-light-blue-2: #a1d1ff;
          --simple-colors-fixed-theme-light-blue-3: #92c9ff;
          --simple-colors-fixed-theme-light-blue-4: #65b3ff;
          --simple-colors-fixed-theme-light-blue-5: #58adff;
          --simple-colors-fixed-theme-light-blue-6: #41a1ff;
          --simple-colors-fixed-theme-light-blue-7: #007ffc;
          --simple-colors-fixed-theme-light-blue-8: #0066ca;
          --simple-colors-fixed-theme-light-blue-9: #0055a8;
          --simple-colors-fixed-theme-light-blue-10: #003f7d;
          --simple-colors-fixed-theme-light-blue-11: #002850;
          --simple-colors-fixed-theme-light-blue-12: #001b36;

          --simple-colors-fixed-theme-cyan-1: #ddf8ff;
          --simple-colors-fixed-theme-cyan-2: #9beaff;
          --simple-colors-fixed-theme-cyan-3: #77e2ff;
          --simple-colors-fixed-theme-cyan-4: #33d4ff;
          --simple-colors-fixed-theme-cyan-5: #1ccfff;
          --simple-colors-fixed-theme-cyan-6: #00c9ff;
          --simple-colors-fixed-theme-cyan-7: #009dc7;
          --simple-colors-fixed-theme-cyan-8: #007999;
          --simple-colors-fixed-theme-cyan-9: #005970;
          --simple-colors-fixed-theme-cyan-10: #003f50;
          --simple-colors-fixed-theme-cyan-11: #002c38;
          --simple-colors-fixed-theme-cyan-12: #001a20;

          --simple-colors-fixed-theme-teal-1: #d9fff0;
          --simple-colors-fixed-theme-teal-2: #98ffd7;
          --simple-colors-fixed-theme-teal-3: #79ffcb;
          --simple-colors-fixed-theme-teal-4: #56ffbd;
          --simple-colors-fixed-theme-teal-5: #29ffac;
          --simple-colors-fixed-theme-teal-6: #00ff9c;
          --simple-colors-fixed-theme-teal-7: #009d75;
          --simple-colors-fixed-theme-teal-8: #007658;
          --simple-colors-fixed-theme-teal-9: #004e3a;
          --simple-colors-fixed-theme-teal-10: #003829;
          --simple-colors-fixed-theme-teal-11: #002a20;
          --simple-colors-fixed-theme-teal-12: #001b14;

          --simple-colors-fixed-theme-green-1: #e1ffeb;
          --simple-colors-fixed-theme-green-2: #acffc9;
          --simple-colors-fixed-theme-green-3: #79ffa7;
          --simple-colors-fixed-theme-green-4: #49ff88;
          --simple-colors-fixed-theme-green-5: #24ff70;
          --simple-colors-fixed-theme-green-6: #00f961;
          --simple-colors-fixed-theme-green-7: #008c37;
          --simple-colors-fixed-theme-green-8: #00762e;
          --simple-colors-fixed-theme-green-9: #005a23;
          --simple-colors-fixed-theme-green-10: #003d18;
          --simple-colors-fixed-theme-green-11: #002a11;
          --simple-colors-fixed-theme-green-12: #001d0c;

          --simple-colors-fixed-theme-light-green-1: #ebffdb;
          --simple-colors-fixed-theme-light-green-2: #c7ff9b;
          --simple-colors-fixed-theme-light-green-3: #b1ff75;
          --simple-colors-fixed-theme-light-green-4: #a1fd5a;
          --simple-colors-fixed-theme-light-green-5: #8efd38;
          --simple-colors-fixed-theme-light-green-6: #6fff00;
          --simple-colors-fixed-theme-light-green-7: #429d00;
          --simple-colors-fixed-theme-light-green-8: #357f00;
          --simple-colors-fixed-theme-light-green-9: #296100;
          --simple-colors-fixed-theme-light-green-10: #1b3f00;
          --simple-colors-fixed-theme-light-green-11: #143000;
          --simple-colors-fixed-theme-light-green-12: #0d2000;

          --simple-colors-fixed-theme-lime-1: #f1ffd2;
          --simple-colors-fixed-theme-lime-2: #dfff9b;
          --simple-colors-fixed-theme-lime-3: #d4ff77;
          --simple-colors-fixed-theme-lime-4: #caff58;
          --simple-colors-fixed-theme-lime-5: #bdff2d;
          --simple-colors-fixed-theme-lime-6: #aeff00;
          --simple-colors-fixed-theme-lime-7: #649900;
          --simple-colors-fixed-theme-lime-8: #4d7600;
          --simple-colors-fixed-theme-lime-9: #3b5a00;
          --simple-colors-fixed-theme-lime-10: #293f00;
          --simple-colors-fixed-theme-lime-11: #223400;
          --simple-colors-fixed-theme-lime-12: #182400;

          --simple-colors-fixed-theme-yellow-1: #ffffd5;
          --simple-colors-fixed-theme-yellow-2: #ffffac;
          --simple-colors-fixed-theme-yellow-3: #ffff90;
          --simple-colors-fixed-theme-yellow-4: #ffff7c;
          --simple-colors-fixed-theme-yellow-5: #ffff3a;
          --simple-colors-fixed-theme-yellow-6: #f6f600;
          --simple-colors-fixed-theme-yellow-7: #929100;
          --simple-colors-fixed-theme-yellow-8: #787700;
          --simple-colors-fixed-theme-yellow-9: #585700;
          --simple-colors-fixed-theme-yellow-10: #454400;
          --simple-colors-fixed-theme-yellow-11: #303000;
          --simple-colors-fixed-theme-yellow-12: #242400;

          --simple-colors-fixed-theme-amber-1: #fff2d4;
          --simple-colors-fixed-theme-amber-2: #ffdf92;
          --simple-colors-fixed-theme-amber-3: #ffd677;
          --simple-colors-fixed-theme-amber-4: #ffcf5e;
          --simple-colors-fixed-theme-amber-5: #ffc235;
          --simple-colors-fixed-theme-amber-6: #ffc500;
          --simple-colors-fixed-theme-amber-7: #b28900;
          --simple-colors-fixed-theme-amber-8: #876800;
          --simple-colors-fixed-theme-amber-9: #614b00;
          --simple-colors-fixed-theme-amber-10: #413200;
          --simple-colors-fixed-theme-amber-11: #302500;
          --simple-colors-fixed-theme-amber-12: #221a00;

          --simple-colors-fixed-theme-orange-1: #ffebd7;
          --simple-colors-fixed-theme-orange-2: #ffca92;
          --simple-colors-fixed-theme-orange-3: #ffbd75;
          --simple-colors-fixed-theme-orange-4: #ffb05c;
          --simple-colors-fixed-theme-orange-5: #ff9e36;
          --simple-colors-fixed-theme-orange-6: #ff9625;
          --simple-colors-fixed-theme-orange-7: #e56a00;
          --simple-colors-fixed-theme-orange-8: #ae5100;
          --simple-colors-fixed-theme-orange-9: #833d00;
          --simple-colors-fixed-theme-orange-10: #612d00;
          --simple-colors-fixed-theme-orange-11: #3d1c00;
          --simple-colors-fixed-theme-orange-12: #2c1400;

          --simple-colors-fixed-theme-deep-orange-1: #ffe7e0;
          --simple-colors-fixed-theme-deep-orange-2: #ffb299;
          --simple-colors-fixed-theme-deep-orange-3: #ffa588;
          --simple-colors-fixed-theme-deep-orange-4: #ff8a64;
          --simple-colors-fixed-theme-deep-orange-5: #ff7649;
          --simple-colors-fixed-theme-deep-orange-6: #ff6c3c;
          --simple-colors-fixed-theme-deep-orange-7: #f53100;
          --simple-colors-fixed-theme-deep-orange-8: #b92500;
          --simple-colors-fixed-theme-deep-orange-9: #8a1c00;
          --simple-colors-fixed-theme-deep-orange-10: #561100;
          --simple-colors-fixed-theme-deep-orange-11: #3a0c00;
          --simple-colors-fixed-theme-deep-orange-12: #240700;

          --simple-colors-fixed-theme-brown-1: #f0e2de;
          --simple-colors-fixed-theme-brown-2: #e5b8aa;
          --simple-colors-fixed-theme-brown-3: #c59485;
          --simple-colors-fixed-theme-brown-4: #b68373;
          --simple-colors-fixed-theme-brown-5: #ac7868;
          --simple-colors-fixed-theme-brown-6: #a47060;
          --simple-colors-fixed-theme-brown-7: #85574a;
          --simple-colors-fixed-theme-brown-8: #724539;
          --simple-colors-fixed-theme-brown-9: #5b3328;
          --simple-colors-fixed-theme-brown-10: #3b1e15;
          --simple-colors-fixed-theme-brown-11: #2c140e;
          --simple-colors-fixed-theme-brown-12: #200e09;

          --simple-colors-fixed-theme-blue-grey-1: #e7eff1;
          --simple-colors-fixed-theme-blue-grey-2: #b1c5ce;
          --simple-colors-fixed-theme-blue-grey-3: #9badb6;
          --simple-colors-fixed-theme-blue-grey-4: #8d9fa7;
          --simple-colors-fixed-theme-blue-grey-5: #7a8f98;
          --simple-colors-fixed-theme-blue-grey-6: #718892;
          --simple-colors-fixed-theme-blue-grey-7: #56707c;
          --simple-colors-fixed-theme-blue-grey-8: #40535b;
          --simple-colors-fixed-theme-blue-grey-9: #2f3e45;
          --simple-colors-fixed-theme-blue-grey-10: #1e282c;
          --simple-colors-fixed-theme-blue-grey-11: #182023;
          --simple-colors-fixed-theme-blue-grey-12: #0f1518;
        }
      `]}render(){return c``}static get properties(){return{...super.properties,colors:{attribute:"colors",type:Object},contrasts:{attribute:"contrasts",type:Object}}}constructor(){super(),this.colors={grey:["#ffffff","#eeeeee","#dddddd","#cccccc","#bbbbbb","#999999","#666666","#444444","#333333","#222222","#111111","#000000"],red:["#ffdddd","#ffaeae","#ff8f8f","#ff7474","#fd5151","#ff2222","#ee0000","#ac0000","#850000","#670000","#520000","#3f0000"],pink:["#ffe6f1","#ffa5cf","#ff87c0","#ff73b5","#fd60aa","#ff3996","#da004e","#b80042","#980036","#78002b","#5a0020","#440019"],purple:["#fce6ff","#f4affd","#f394ff","#f07cff","#ed61ff","#e200ff","#a500ba","#8a009b","#6c0079","#490052","#33003a","#200025"],"deep-purple":["#f3e4ff","#ddacff","#c97eff","#bb63f9","#b44aff","#a931ff","#7e00d8","#5d009f","#4c0081","#3a0063","#2a0049","#1d0033"],indigo:["#e5ddff","#c3b2ff","#af97ff","#9e82ff","#9373ff","#835fff","#3a00ff","#2801b0","#20008c","#160063","#100049","#0a0030"],blue:["#e2ecff","#acc9ff","#95baff","#74a5ff","#5892fd","#4083ff","#0059ff","#0041bb","#003494","#002569","#001947","#001333"],"light-blue":["#cde8ff","#a1d1ff","#92c9ff","#65b3ff","#58adff","#41a1ff","#007ffc","#0066ca","#0055a8","#003f7d","#002850","#001b36"],cyan:["#ddf8ff","#9beaff","#77e2ff","#33d4ff","#1ccfff","#00c9ff","#009dc7","#007999","#005970","#003f50","#002c38","#001a20"],teal:["#d9fff0","#98ffd7","#79ffcb","#56ffbd","#29ffac","#00ff9c","#009d75","#007658","#004e3a","#003829","#002a20","#001b14"],green:["#e1ffeb","#acffc9","#79ffa7","#49ff88","#24ff70","#00f961","#008c37","#00762e","#005a23","#003d18","#002a11","#001d0c"],"light-green":["#ebffdb","#c7ff9b","#b1ff75","#a1fd5a","#8efd38","#6fff00","#429d00","#357f00","#296100","#1b3f00","#143000","#0d2000"],lime:["#f1ffd2","#dfff9b","#d4ff77","#caff58","#bdff2d","#aeff00","#649900","#4d7600","#3b5a00","#293f00","#223400","#182400"],yellow:["#ffffd5","#ffffac","#ffff90","#ffff7c","#ffff3a","#f6f600","#929100","#787700","#585700","#454400","#303000","#242400"],amber:["#fff2d4","#ffdf92","#ffd677","#ffcf5e","#ffc235","#ffc500","#b28900","#876800","#614b00","#413200","#302500","#221a00"],orange:["#ffebd7","#ffca92","#ffbd75","#ffb05c","#ff9e36","#ff9625","#e56a00","#ae5100","#833d00","#612d00","#3d1c00","#2c1400"],"deep-orange":["#ffe7e0","#ffb299","#ffa588","#ff8a64","#ff7649","#ff6c3c","#f53100","#b92500","#8a1c00","#561100","#3a0c00","#240700"],brown:["#f0e2de","#e5b8aa","#c59485","#b68373","#ac7868","#a47060","#85574a","#724539","#5b3328","#3b1e15","#2c140e","#200e09"],"blue-grey":["#e7eff1","#b1c5ce","#9badb6","#8d9fa7","#7a8f98","#718892","#56707c","#40535b","#2f3e45","#1e282c","#182023","#0f1518"]},this.contrasts={greyColor:{aaLarge:[{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:10,max:12},{min:1,max:3},{min:1,max:5},{min:1,max:6},{min:1,max:6},{min:1,max:6},{min:1,max:6}],aa:[{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:8,max:12},{min:11,max:12},{min:1,max:2},{min:1,max:7},{min:1,max:7},{min:1,max:6},{min:1,max:6},{min:1,max:6}]},colorColor:{aaLarge:[{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:9,max:12},{min:10,max:12},{min:11,max:12},{min:1,max:2},{min:1,max:3},{min:1,max:4},{min:1,max:5},{min:1,max:6},{min:1,max:6}],aa:[{min:8,max:12},{min:8,max:12},{min:9,max:12},{min:9,max:12},{min:11,max:12},{min:12,max:12},{min:1,max:1},{min:1,max:2},{min:1,max:4},{min:1,max:4},{min:1,max:5},{min:1,max:5}]}}}static get tag(){return"simple-colors-shared-styles"}getColorInfo(e){let t=e.replace(/(simple-colors-)?(-text)?(-border)?/g,"").split("-theme-"),a=t.length>1?t[0].replace(/^[.-]+/,""):"default",d=(t.length>1?t[1]:t[0]).split("-"),i=d.length>1?d.slice(0,d.length-1).join("-"):"grey",l=d.length>1?d[d.length-1]:"1";return{theme:a,color:i,shade:l}}makeVariable(e="grey",t=1,a="default"){return["--simple-colors",a,"theme",e,t].join("-")}getContrastingShades(e,t,a,d){let i=t==="grey"||d==="grey"?"greyColor":"colorColor",l=e?"aaLarge":"aa",r=this.shadeToIndex(a),s=this.contrasts&&this.contrasts[i][l][r];return s?Array(s.max-s.min+1).fill().map((m,p)=>s.min+p):[]}getContrastingColors(e,t,a){let d={};return Object.keys(this.colors).forEach(i=>{d[i]=this.getContrastingShades(a,e,t,i)}),d}isContrastCompliant(e,t,a,d,i){let l=t==="grey"||d==="grey"?"greyColor":"colorColor",r=e?"aaLarge":"aa",s=this.shadeToIndex(a),m=this.contrasts&&this.contrasts[l][r][s];return!!m&&i>=m.min&&i<=m.max}indexToShade(e){return parseInt(e)+1}shadeToIndex(e){return parseInt(e)-1}invertShade(e){return 13-parseInt(e)}};globalThis.customElements.get(O.tag)||globalThis.customElements.define(O.tag,O);globalThis.SimpleColorsSharedStyles.requestAvailability=()=>(globalThis.SimpleColorsSharedStyles.instance==null&&(globalThis.SimpleColorsSharedStyles.instance=globalThis.document.createElement("simple-colors-shared-styles"),globalThis.SimpleColorsSharedStyles.colors=globalThis.SimpleColorsSharedStyles.instance.colors,globalThis.SimpleColorsSharedStyles.contrasts=globalThis.SimpleColorsSharedStyles.instance.contrasts,globalThis.SimpleColorsSharedStyles.stylesheet=globalThis.document.createElement("style"),globalThis.SimpleColorsSharedStyles.stylesheet.innerHTML=`${O.styles[0].cssText}`,globalThis.document&&globalThis.document.head&&globalThis.document.head.appendChild(globalThis.SimpleColorsSharedStyles.stylesheet)),globalThis.SimpleColorsSharedStyles.instance);A=typeof global<"u"?new O:globalThis.SimpleColorsSharedStyles.requestAvailability()});var je,B,Ve=b(()=>{y();Lt();je=function(o){return class extends o{static get styles(){let e=n("");return super.styles&&(e=super.styles),[e,n`
          :host([dark]) {
            --simple-colors-default-theme-accent-1: #000000;
            --simple-colors-default-theme-accent-2: #111111;
            --simple-colors-default-theme-accent-3: #222222;
            --simple-colors-default-theme-accent-4: #333333;
            --simple-colors-default-theme-accent-5: #444444;
            --simple-colors-default-theme-accent-6: #666666;
            --simple-colors-default-theme-accent-7: #999999;
            --simple-colors-default-theme-accent-8: #bbbbbb;
            --simple-colors-default-theme-accent-9: #cccccc;
            --simple-colors-default-theme-accent-10: #dddddd;
            --simple-colors-default-theme-accent-11: #eeeeee;
            --simple-colors-default-theme-accent-12: #ffffff;

            --simple-colors-default-theme-grey-1: #000000;
            --simple-colors-default-theme-grey-2: #111111;
            --simple-colors-default-theme-grey-3: #222222;
            --simple-colors-default-theme-grey-4: #333333;
            --simple-colors-default-theme-grey-5: #444444;
            --simple-colors-default-theme-grey-6: #666666;
            --simple-colors-default-theme-grey-7: #999999;
            --simple-colors-default-theme-grey-8: #bbbbbb;
            --simple-colors-default-theme-grey-9: #cccccc;
            --simple-colors-default-theme-grey-10: #dddddd;
            --simple-colors-default-theme-grey-11: #eeeeee;
            --simple-colors-default-theme-grey-12: #ffffff;

            --simple-colors-default-theme-red-1: #3f0000;
            --simple-colors-default-theme-red-2: #520000;
            --simple-colors-default-theme-red-3: #670000;
            --simple-colors-default-theme-red-4: #850000;
            --simple-colors-default-theme-red-5: #ac0000;
            --simple-colors-default-theme-red-6: #ee0000;
            --simple-colors-default-theme-red-7: #ff2222;
            --simple-colors-default-theme-red-8: #fd5151;
            --simple-colors-default-theme-red-9: #ff7474;
            --simple-colors-default-theme-red-10: #ff8f8f;
            --simple-colors-default-theme-red-11: #ffaeae;
            --simple-colors-default-theme-red-12: #ffdddd;

            --simple-colors-default-theme-pink-1: #440019;
            --simple-colors-default-theme-pink-2: #5a0020;
            --simple-colors-default-theme-pink-3: #78002b;
            --simple-colors-default-theme-pink-4: #980036;
            --simple-colors-default-theme-pink-5: #b80042;
            --simple-colors-default-theme-pink-6: #da004e;
            --simple-colors-default-theme-pink-7: #ff3996;
            --simple-colors-default-theme-pink-8: #fd60aa;
            --simple-colors-default-theme-pink-9: #ff73b5;
            --simple-colors-default-theme-pink-10: #ff87c0;
            --simple-colors-default-theme-pink-11: #ffa5cf;
            --simple-colors-default-theme-pink-12: #ffe6f1;

            --simple-colors-default-theme-purple-1: #200025;
            --simple-colors-default-theme-purple-2: #33003a;
            --simple-colors-default-theme-purple-3: #490052;
            --simple-colors-default-theme-purple-4: #6c0079;
            --simple-colors-default-theme-purple-5: #8a009b;
            --simple-colors-default-theme-purple-6: #a500ba;
            --simple-colors-default-theme-purple-7: #e200ff;
            --simple-colors-default-theme-purple-8: #ed61ff;
            --simple-colors-default-theme-purple-9: #f07cff;
            --simple-colors-default-theme-purple-10: #f394ff;
            --simple-colors-default-theme-purple-11: #f4affd;
            --simple-colors-default-theme-purple-12: #fce6ff;

            --simple-colors-default-theme-deep-purple-1: #1d0033;
            --simple-colors-default-theme-deep-purple-2: #2a0049;
            --simple-colors-default-theme-deep-purple-3: #3a0063;
            --simple-colors-default-theme-deep-purple-4: #4c0081;
            --simple-colors-default-theme-deep-purple-5: #5d009f;
            --simple-colors-default-theme-deep-purple-6: #7e00d8;
            --simple-colors-default-theme-deep-purple-7: #a931ff;
            --simple-colors-default-theme-deep-purple-8: #b44aff;
            --simple-colors-default-theme-deep-purple-9: #bb63f9;
            --simple-colors-default-theme-deep-purple-10: #c97eff;
            --simple-colors-default-theme-deep-purple-11: #ddacff;
            --simple-colors-default-theme-deep-purple-12: #f3e4ff;

            --simple-colors-default-theme-indigo-1: #0a0030;
            --simple-colors-default-theme-indigo-2: #100049;
            --simple-colors-default-theme-indigo-3: #160063;
            --simple-colors-default-theme-indigo-4: #20008c;
            --simple-colors-default-theme-indigo-5: #2801b0;
            --simple-colors-default-theme-indigo-6: #3a00ff;
            --simple-colors-default-theme-indigo-7: #835fff;
            --simple-colors-default-theme-indigo-8: #9373ff;
            --simple-colors-default-theme-indigo-9: #9e82ff;
            --simple-colors-default-theme-indigo-10: #af97ff;
            --simple-colors-default-theme-indigo-11: #c3b2ff;
            --simple-colors-default-theme-indigo-12: #e5ddff;

            --simple-colors-default-theme-blue-1: #001333;
            --simple-colors-default-theme-blue-2: #001947;
            --simple-colors-default-theme-blue-3: #002569;
            --simple-colors-default-theme-blue-4: #003494;
            --simple-colors-default-theme-blue-5: #0041bb;
            --simple-colors-default-theme-blue-6: #0059ff;
            --simple-colors-default-theme-blue-7: #4083ff;
            --simple-colors-default-theme-blue-8: #5892fd;
            --simple-colors-default-theme-blue-9: #74a5ff;
            --simple-colors-default-theme-blue-10: #95baff;
            --simple-colors-default-theme-blue-11: #acc9ff;
            --simple-colors-default-theme-blue-12: #e2ecff;

            --simple-colors-default-theme-light-blue-1: #001b36;
            --simple-colors-default-theme-light-blue-2: #002850;
            --simple-colors-default-theme-light-blue-3: #003f7d;
            --simple-colors-default-theme-light-blue-4: #0055a8;
            --simple-colors-default-theme-light-blue-5: #0066ca;
            --simple-colors-default-theme-light-blue-6: #007ffc;
            --simple-colors-default-theme-light-blue-7: #41a1ff;
            --simple-colors-default-theme-light-blue-8: #58adff;
            --simple-colors-default-theme-light-blue-9: #65b3ff;
            --simple-colors-default-theme-light-blue-10: #92c9ff;
            --simple-colors-default-theme-light-blue-11: #a1d1ff;
            --simple-colors-default-theme-light-blue-12: #cde8ff;

            --simple-colors-default-theme-cyan-1: #001a20;
            --simple-colors-default-theme-cyan-2: #002c38;
            --simple-colors-default-theme-cyan-3: #003f50;
            --simple-colors-default-theme-cyan-4: #005970;
            --simple-colors-default-theme-cyan-5: #007999;
            --simple-colors-default-theme-cyan-6: #009dc7;
            --simple-colors-default-theme-cyan-7: #00c9ff;
            --simple-colors-default-theme-cyan-8: #1ccfff;
            --simple-colors-default-theme-cyan-9: #33d4ff;
            --simple-colors-default-theme-cyan-10: #77e2ff;
            --simple-colors-default-theme-cyan-11: #9beaff;
            --simple-colors-default-theme-cyan-12: #ddf8ff;

            --simple-colors-default-theme-teal-1: #001b14;
            --simple-colors-default-theme-teal-2: #002a20;
            --simple-colors-default-theme-teal-3: #003829;
            --simple-colors-default-theme-teal-4: #004e3a;
            --simple-colors-default-theme-teal-5: #007658;
            --simple-colors-default-theme-teal-6: #009d75;
            --simple-colors-default-theme-teal-7: #00ff9c;
            --simple-colors-default-theme-teal-8: #29ffac;
            --simple-colors-default-theme-teal-9: #56ffbd;
            --simple-colors-default-theme-teal-10: #79ffcb;
            --simple-colors-default-theme-teal-11: #98ffd7;
            --simple-colors-default-theme-teal-12: #d9fff0;

            --simple-colors-default-theme-green-1: #001d0c;
            --simple-colors-default-theme-green-2: #002a11;
            --simple-colors-default-theme-green-3: #003d18;
            --simple-colors-default-theme-green-4: #005a23;
            --simple-colors-default-theme-green-5: #00762e;
            --simple-colors-default-theme-green-6: #008c37;
            --simple-colors-default-theme-green-7: #00f961;
            --simple-colors-default-theme-green-8: #24ff70;
            --simple-colors-default-theme-green-9: #49ff88;
            --simple-colors-default-theme-green-10: #79ffa7;
            --simple-colors-default-theme-green-11: #acffc9;
            --simple-colors-default-theme-green-12: #e1ffeb;

            --simple-colors-default-theme-light-green-1: #0d2000;
            --simple-colors-default-theme-light-green-2: #143000;
            --simple-colors-default-theme-light-green-3: #1b3f00;
            --simple-colors-default-theme-light-green-4: #296100;
            --simple-colors-default-theme-light-green-5: #357f00;
            --simple-colors-default-theme-light-green-6: #429d00;
            --simple-colors-default-theme-light-green-7: #6fff00;
            --simple-colors-default-theme-light-green-8: #8efd38;
            --simple-colors-default-theme-light-green-9: #a1fd5a;
            --simple-colors-default-theme-light-green-10: #b1ff75;
            --simple-colors-default-theme-light-green-11: #c7ff9b;
            --simple-colors-default-theme-light-green-12: #ebffdb;

            --simple-colors-default-theme-lime-1: #182400;
            --simple-colors-default-theme-lime-2: #223400;
            --simple-colors-default-theme-lime-3: #293f00;
            --simple-colors-default-theme-lime-4: #3b5a00;
            --simple-colors-default-theme-lime-5: #4d7600;
            --simple-colors-default-theme-lime-6: #649900;
            --simple-colors-default-theme-lime-7: #aeff00;
            --simple-colors-default-theme-lime-8: #bdff2d;
            --simple-colors-default-theme-lime-9: #caff58;
            --simple-colors-default-theme-lime-10: #d4ff77;
            --simple-colors-default-theme-lime-11: #dfff9b;
            --simple-colors-default-theme-lime-12: #f1ffd2;

            --simple-colors-default-theme-yellow-1: #242400;
            --simple-colors-default-theme-yellow-2: #303000;
            --simple-colors-default-theme-yellow-3: #454400;
            --simple-colors-default-theme-yellow-4: #585700;
            --simple-colors-default-theme-yellow-5: #787700;
            --simple-colors-default-theme-yellow-6: #929100;
            --simple-colors-default-theme-yellow-7: #f6f600;
            --simple-colors-default-theme-yellow-8: #ffff3a;
            --simple-colors-default-theme-yellow-9: #ffff7c;
            --simple-colors-default-theme-yellow-10: #ffff90;
            --simple-colors-default-theme-yellow-11: #ffffac;
            --simple-colors-default-theme-yellow-12: #ffffd5;

            --simple-colors-default-theme-amber-1: #221a00;
            --simple-colors-default-theme-amber-2: #302500;
            --simple-colors-default-theme-amber-3: #413200;
            --simple-colors-default-theme-amber-4: #614b00;
            --simple-colors-default-theme-amber-5: #876800;
            --simple-colors-default-theme-amber-6: #b28900;
            --simple-colors-default-theme-amber-7: #ffc500;
            --simple-colors-default-theme-amber-8: #ffc235;
            --simple-colors-default-theme-amber-9: #ffcf5e;
            --simple-colors-default-theme-amber-10: #ffd677;
            --simple-colors-default-theme-amber-11: #ffdf92;
            --simple-colors-default-theme-amber-12: #fff2d4;

            --simple-colors-default-theme-orange-1: #2c1400;
            --simple-colors-default-theme-orange-2: #3d1c00;
            --simple-colors-default-theme-orange-3: #612d00;
            --simple-colors-default-theme-orange-4: #833d00;
            --simple-colors-default-theme-orange-5: #ae5100;
            --simple-colors-default-theme-orange-6: #e56a00;
            --simple-colors-default-theme-orange-7: #ff9625;
            --simple-colors-default-theme-orange-8: #ff9e36;
            --simple-colors-default-theme-orange-9: #ffb05c;
            --simple-colors-default-theme-orange-10: #ffbd75;
            --simple-colors-default-theme-orange-11: #ffca92;
            --simple-colors-default-theme-orange-12: #ffebd7;

            --simple-colors-default-theme-deep-orange-1: #240700;
            --simple-colors-default-theme-deep-orange-2: #3a0c00;
            --simple-colors-default-theme-deep-orange-3: #561100;
            --simple-colors-default-theme-deep-orange-4: #8a1c00;
            --simple-colors-default-theme-deep-orange-5: #b92500;
            --simple-colors-default-theme-deep-orange-6: #f53100;
            --simple-colors-default-theme-deep-orange-7: #ff6c3c;
            --simple-colors-default-theme-deep-orange-8: #ff7649;
            --simple-colors-default-theme-deep-orange-9: #ff8a64;
            --simple-colors-default-theme-deep-orange-10: #ffa588;
            --simple-colors-default-theme-deep-orange-11: #ffb299;
            --simple-colors-default-theme-deep-orange-12: #ffe7e0;

            --simple-colors-default-theme-brown-1: #200e09;
            --simple-colors-default-theme-brown-2: #2c140e;
            --simple-colors-default-theme-brown-3: #3b1e15;
            --simple-colors-default-theme-brown-4: #5b3328;
            --simple-colors-default-theme-brown-5: #724539;
            --simple-colors-default-theme-brown-6: #85574a;
            --simple-colors-default-theme-brown-7: #a47060;
            --simple-colors-default-theme-brown-8: #ac7868;
            --simple-colors-default-theme-brown-9: #b68373;
            --simple-colors-default-theme-brown-10: #c59485;
            --simple-colors-default-theme-brown-11: #e5b8aa;
            --simple-colors-default-theme-brown-12: #f0e2de;

            --simple-colors-default-theme-blue-grey-1: #0f1518;
            --simple-colors-default-theme-blue-grey-2: #182023;
            --simple-colors-default-theme-blue-grey-3: #1e282c;
            --simple-colors-default-theme-blue-grey-4: #2f3e45;
            --simple-colors-default-theme-blue-grey-5: #40535b;
            --simple-colors-default-theme-blue-grey-6: #56707c;
            --simple-colors-default-theme-blue-grey-7: #718892;
            --simple-colors-default-theme-blue-grey-8: #7a8f98;
            --simple-colors-default-theme-blue-grey-9: #8d9fa7;
            --simple-colors-default-theme-blue-grey-10: #9badb6;
            --simple-colors-default-theme-blue-grey-11: #b1c5ce;
            --simple-colors-default-theme-blue-grey-12: #e7eff1;
          }

          :host {
            accent-color: var(--simple-colors-default-theme-accent-7);
          }

          :host([accent-color="grey"]) {
            --simple-colors-default-theme-accent-1: #ffffff;
            --simple-colors-default-theme-accent-2: #eeeeee;
            --simple-colors-default-theme-accent-3: #dddddd;
            --simple-colors-default-theme-accent-4: #cccccc;
            --simple-colors-default-theme-accent-5: #bbbbbb;
            --simple-colors-default-theme-accent-6: #999999;
            --simple-colors-default-theme-accent-7: #666666;
            --simple-colors-default-theme-accent-8: #444444;
            --simple-colors-default-theme-accent-9: #333333;
            --simple-colors-default-theme-accent-10: #222222;
            --simple-colors-default-theme-accent-11: #111111;
            --simple-colors-default-theme-accent-12: #000000;
            --simple-colors-fixed-theme-accent-1: #ffffff;
            --simple-colors-fixed-theme-accent-2: #eeeeee;
            --simple-colors-fixed-theme-accent-3: #dddddd;
            --simple-colors-fixed-theme-accent-4: #cccccc;
            --simple-colors-fixed-theme-accent-5: #bbbbbb;
            --simple-colors-fixed-theme-accent-6: #999999;
            --simple-colors-fixed-theme-accent-7: #666666;
            --simple-colors-fixed-theme-accent-8: #444444;
            --simple-colors-fixed-theme-accent-9: #333333;
            --simple-colors-fixed-theme-accent-10: #222222;
            --simple-colors-fixed-theme-accent-11: #111111;
            --simple-colors-fixed-theme-accent-12: #000000;
          }

          :host([dark][accent-color="grey"]) {
            --simple-colors-default-theme-accent-1: #000000;
            --simple-colors-default-theme-accent-2: #111111;
            --simple-colors-default-theme-accent-3: #222222;
            --simple-colors-default-theme-accent-4: #333333;
            --simple-colors-default-theme-accent-5: #444444;
            --simple-colors-default-theme-accent-6: #666666;
            --simple-colors-default-theme-accent-7: #999999;
            --simple-colors-default-theme-accent-8: #bbbbbb;
            --simple-colors-default-theme-accent-9: #cccccc;
            --simple-colors-default-theme-accent-10: #dddddd;
            --simple-colors-default-theme-accent-11: #eeeeee;
            --simple-colors-default-theme-accent-12: #ffffff;
          }

          :host([accent-color="red"]) {
            --simple-colors-default-theme-accent-1: #ffdddd;
            --simple-colors-default-theme-accent-2: #ffaeae;
            --simple-colors-default-theme-accent-3: #ff8f8f;
            --simple-colors-default-theme-accent-4: #ff7474;
            --simple-colors-default-theme-accent-5: #fd5151;
            --simple-colors-default-theme-accent-6: #ff2222;
            --simple-colors-default-theme-accent-7: #ee0000;
            --simple-colors-default-theme-accent-8: #ac0000;
            --simple-colors-default-theme-accent-9: #850000;
            --simple-colors-default-theme-accent-10: #670000;
            --simple-colors-default-theme-accent-11: #520000;
            --simple-colors-default-theme-accent-12: #3f0000;
            --simple-colors-fixed-theme-accent-1: #ffdddd;
            --simple-colors-fixed-theme-accent-2: #ffaeae;
            --simple-colors-fixed-theme-accent-3: #ff8f8f;
            --simple-colors-fixed-theme-accent-4: #ff7474;
            --simple-colors-fixed-theme-accent-5: #fd5151;
            --simple-colors-fixed-theme-accent-6: #ff2222;
            --simple-colors-fixed-theme-accent-7: #ee0000;
            --simple-colors-fixed-theme-accent-8: #ac0000;
            --simple-colors-fixed-theme-accent-9: #850000;
            --simple-colors-fixed-theme-accent-10: #670000;
            --simple-colors-fixed-theme-accent-11: #520000;
            --simple-colors-fixed-theme-accent-12: #3f0000;
          }

          :host([dark][accent-color="red"]) {
            --simple-colors-default-theme-accent-1: #3f0000;
            --simple-colors-default-theme-accent-2: #520000;
            --simple-colors-default-theme-accent-3: #670000;
            --simple-colors-default-theme-accent-4: #850000;
            --simple-colors-default-theme-accent-5: #ac0000;
            --simple-colors-default-theme-accent-6: #ee0000;
            --simple-colors-default-theme-accent-7: #ff2222;
            --simple-colors-default-theme-accent-8: #fd5151;
            --simple-colors-default-theme-accent-9: #ff7474;
            --simple-colors-default-theme-accent-10: #ff8f8f;
            --simple-colors-default-theme-accent-11: #ffaeae;
            --simple-colors-default-theme-accent-12: #ffdddd;
          }

          :host([accent-color="pink"]) {
            --simple-colors-default-theme-accent-1: #ffe6f1;
            --simple-colors-default-theme-accent-2: #ffa5cf;
            --simple-colors-default-theme-accent-3: #ff87c0;
            --simple-colors-default-theme-accent-4: #ff73b5;
            --simple-colors-default-theme-accent-5: #fd60aa;
            --simple-colors-default-theme-accent-6: #ff3996;
            --simple-colors-default-theme-accent-7: #da004e;
            --simple-colors-default-theme-accent-8: #b80042;
            --simple-colors-default-theme-accent-9: #980036;
            --simple-colors-default-theme-accent-10: #78002b;
            --simple-colors-default-theme-accent-11: #5a0020;
            --simple-colors-default-theme-accent-12: #440019;
            --simple-colors-fixed-theme-accent-1: #ffe6f1;
            --simple-colors-fixed-theme-accent-2: #ffa5cf;
            --simple-colors-fixed-theme-accent-3: #ff87c0;
            --simple-colors-fixed-theme-accent-4: #ff73b5;
            --simple-colors-fixed-theme-accent-5: #fd60aa;
            --simple-colors-fixed-theme-accent-6: #ff3996;
            --simple-colors-fixed-theme-accent-7: #da004e;
            --simple-colors-fixed-theme-accent-8: #b80042;
            --simple-colors-fixed-theme-accent-9: #980036;
            --simple-colors-fixed-theme-accent-10: #78002b;
            --simple-colors-fixed-theme-accent-11: #5a0020;
            --simple-colors-fixed-theme-accent-12: #440019;
          }

          :host([dark][accent-color="pink"]) {
            --simple-colors-default-theme-accent-1: #440019;
            --simple-colors-default-theme-accent-2: #5a0020;
            --simple-colors-default-theme-accent-3: #78002b;
            --simple-colors-default-theme-accent-4: #980036;
            --simple-colors-default-theme-accent-5: #b80042;
            --simple-colors-default-theme-accent-6: #da004e;
            --simple-colors-default-theme-accent-7: #ff3996;
            --simple-colors-default-theme-accent-8: #fd60aa;
            --simple-colors-default-theme-accent-9: #ff73b5;
            --simple-colors-default-theme-accent-10: #ff87c0;
            --simple-colors-default-theme-accent-11: #ffa5cf;
            --simple-colors-default-theme-accent-12: #ffe6f1;
          }

          :host([accent-color="purple"]) {
            --simple-colors-default-theme-accent-1: #fce6ff;
            --simple-colors-default-theme-accent-2: #f4affd;
            --simple-colors-default-theme-accent-3: #f394ff;
            --simple-colors-default-theme-accent-4: #f07cff;
            --simple-colors-default-theme-accent-5: #ed61ff;
            --simple-colors-default-theme-accent-6: #e200ff;
            --simple-colors-default-theme-accent-7: #a500ba;
            --simple-colors-default-theme-accent-8: #8a009b;
            --simple-colors-default-theme-accent-9: #6c0079;
            --simple-colors-default-theme-accent-10: #490052;
            --simple-colors-default-theme-accent-11: #33003a;
            --simple-colors-default-theme-accent-12: #200025;
            --simple-colors-fixed-theme-accent-1: #fce6ff;
            --simple-colors-fixed-theme-accent-2: #f4affd;
            --simple-colors-fixed-theme-accent-3: #f394ff;
            --simple-colors-fixed-theme-accent-4: #f07cff;
            --simple-colors-fixed-theme-accent-5: #ed61ff;
            --simple-colors-fixed-theme-accent-6: #e200ff;
            --simple-colors-fixed-theme-accent-7: #a500ba;
            --simple-colors-fixed-theme-accent-8: #8a009b;
            --simple-colors-fixed-theme-accent-9: #6c0079;
            --simple-colors-fixed-theme-accent-10: #490052;
            --simple-colors-fixed-theme-accent-11: #33003a;
            --simple-colors-fixed-theme-accent-12: #200025;
          }

          :host([dark][accent-color="purple"]) {
            --simple-colors-default-theme-accent-1: #200025;
            --simple-colors-default-theme-accent-2: #33003a;
            --simple-colors-default-theme-accent-3: #490052;
            --simple-colors-default-theme-accent-4: #6c0079;
            --simple-colors-default-theme-accent-5: #8a009b;
            --simple-colors-default-theme-accent-6: #a500ba;
            --simple-colors-default-theme-accent-7: #e200ff;
            --simple-colors-default-theme-accent-8: #ed61ff;
            --simple-colors-default-theme-accent-9: #f07cff;
            --simple-colors-default-theme-accent-10: #f394ff;
            --simple-colors-default-theme-accent-11: #f4affd;
            --simple-colors-default-theme-accent-12: #fce6ff;
          }

          :host([accent-color="deep-purple"]) {
            --simple-colors-default-theme-accent-1: #f3e4ff;
            --simple-colors-default-theme-accent-2: #ddacff;
            --simple-colors-default-theme-accent-3: #c97eff;
            --simple-colors-default-theme-accent-4: #bb63f9;
            --simple-colors-default-theme-accent-5: #b44aff;
            --simple-colors-default-theme-accent-6: #a931ff;
            --simple-colors-default-theme-accent-7: #7e00d8;
            --simple-colors-default-theme-accent-8: #5d009f;
            --simple-colors-default-theme-accent-9: #4c0081;
            --simple-colors-default-theme-accent-10: #3a0063;
            --simple-colors-default-theme-accent-11: #2a0049;
            --simple-colors-default-theme-accent-12: #1d0033;
            --simple-colors-fixed-theme-accent-1: #f3e4ff;
            --simple-colors-fixed-theme-accent-2: #ddacff;
            --simple-colors-fixed-theme-accent-3: #c97eff;
            --simple-colors-fixed-theme-accent-4: #bb63f9;
            --simple-colors-fixed-theme-accent-5: #b44aff;
            --simple-colors-fixed-theme-accent-6: #a931ff;
            --simple-colors-fixed-theme-accent-7: #7e00d8;
            --simple-colors-fixed-theme-accent-8: #5d009f;
            --simple-colors-fixed-theme-accent-9: #4c0081;
            --simple-colors-fixed-theme-accent-10: #3a0063;
            --simple-colors-fixed-theme-accent-11: #2a0049;
            --simple-colors-fixed-theme-accent-12: #1d0033;
          }

          :host([dark][accent-color="deep-purple"]) {
            --simple-colors-default-theme-accent-1: #1d0033;
            --simple-colors-default-theme-accent-2: #2a0049;
            --simple-colors-default-theme-accent-3: #3a0063;
            --simple-colors-default-theme-accent-4: #4c0081;
            --simple-colors-default-theme-accent-5: #5d009f;
            --simple-colors-default-theme-accent-6: #7e00d8;
            --simple-colors-default-theme-accent-7: #a931ff;
            --simple-colors-default-theme-accent-8: #b44aff;
            --simple-colors-default-theme-accent-9: #bb63f9;
            --simple-colors-default-theme-accent-10: #c97eff;
            --simple-colors-default-theme-accent-11: #ddacff;
            --simple-colors-default-theme-accent-12: #f3e4ff;
          }

          :host([accent-color="indigo"]) {
            --simple-colors-default-theme-accent-1: #e5ddff;
            --simple-colors-default-theme-accent-2: #c3b2ff;
            --simple-colors-default-theme-accent-3: #af97ff;
            --simple-colors-default-theme-accent-4: #9e82ff;
            --simple-colors-default-theme-accent-5: #9373ff;
            --simple-colors-default-theme-accent-6: #835fff;
            --simple-colors-default-theme-accent-7: #3a00ff;
            --simple-colors-default-theme-accent-8: #2801b0;
            --simple-colors-default-theme-accent-9: #20008c;
            --simple-colors-default-theme-accent-10: #160063;
            --simple-colors-default-theme-accent-11: #100049;
            --simple-colors-default-theme-accent-12: #0a0030;
            --simple-colors-fixed-theme-accent-1: #e5ddff;
            --simple-colors-fixed-theme-accent-2: #c3b2ff;
            --simple-colors-fixed-theme-accent-3: #af97ff;
            --simple-colors-fixed-theme-accent-4: #9e82ff;
            --simple-colors-fixed-theme-accent-5: #9373ff;
            --simple-colors-fixed-theme-accent-6: #835fff;
            --simple-colors-fixed-theme-accent-7: #3a00ff;
            --simple-colors-fixed-theme-accent-8: #2801b0;
            --simple-colors-fixed-theme-accent-9: #20008c;
            --simple-colors-fixed-theme-accent-10: #160063;
            --simple-colors-fixed-theme-accent-11: #100049;
            --simple-colors-fixed-theme-accent-12: #0a0030;
          }

          :host([dark][accent-color="indigo"]) {
            --simple-colors-default-theme-accent-1: #0a0030;
            --simple-colors-default-theme-accent-2: #100049;
            --simple-colors-default-theme-accent-3: #160063;
            --simple-colors-default-theme-accent-4: #20008c;
            --simple-colors-default-theme-accent-5: #2801b0;
            --simple-colors-default-theme-accent-6: #3a00ff;
            --simple-colors-default-theme-accent-7: #835fff;
            --simple-colors-default-theme-accent-8: #9373ff;
            --simple-colors-default-theme-accent-9: #9e82ff;
            --simple-colors-default-theme-accent-10: #af97ff;
            --simple-colors-default-theme-accent-11: #c3b2ff;
            --simple-colors-default-theme-accent-12: #e5ddff;
          }

          :host([accent-color="blue"]) {
            --simple-colors-default-theme-accent-1: #e2ecff;
            --simple-colors-default-theme-accent-2: #acc9ff;
            --simple-colors-default-theme-accent-3: #95baff;
            --simple-colors-default-theme-accent-4: #74a5ff;
            --simple-colors-default-theme-accent-5: #5892fd;
            --simple-colors-default-theme-accent-6: #4083ff;
            --simple-colors-default-theme-accent-7: #0059ff;
            --simple-colors-default-theme-accent-8: #0041bb;
            --simple-colors-default-theme-accent-9: #003494;
            --simple-colors-default-theme-accent-10: #002569;
            --simple-colors-default-theme-accent-11: #001947;
            --simple-colors-default-theme-accent-12: #001333;
            --simple-colors-fixed-theme-accent-1: #e2ecff;
            --simple-colors-fixed-theme-accent-2: #acc9ff;
            --simple-colors-fixed-theme-accent-3: #95baff;
            --simple-colors-fixed-theme-accent-4: #74a5ff;
            --simple-colors-fixed-theme-accent-5: #5892fd;
            --simple-colors-fixed-theme-accent-6: #4083ff;
            --simple-colors-fixed-theme-accent-7: #0059ff;
            --simple-colors-fixed-theme-accent-8: #0041bb;
            --simple-colors-fixed-theme-accent-9: #003494;
            --simple-colors-fixed-theme-accent-10: #002569;
            --simple-colors-fixed-theme-accent-11: #001947;
            --simple-colors-fixed-theme-accent-12: #001333;
          }

          :host([dark][accent-color="blue"]) {
            --simple-colors-default-theme-accent-1: #001333;
            --simple-colors-default-theme-accent-2: #001947;
            --simple-colors-default-theme-accent-3: #002569;
            --simple-colors-default-theme-accent-4: #003494;
            --simple-colors-default-theme-accent-5: #0041bb;
            --simple-colors-default-theme-accent-6: #0059ff;
            --simple-colors-default-theme-accent-7: #4083ff;
            --simple-colors-default-theme-accent-8: #5892fd;
            --simple-colors-default-theme-accent-9: #74a5ff;
            --simple-colors-default-theme-accent-10: #95baff;
            --simple-colors-default-theme-accent-11: #acc9ff;
            --simple-colors-default-theme-accent-12: #e2ecff;
          }

          :host([accent-color="light-blue"]) {
            --simple-colors-default-theme-accent-1: #cde8ff;
            --simple-colors-default-theme-accent-2: #a1d1ff;
            --simple-colors-default-theme-accent-3: #92c9ff;
            --simple-colors-default-theme-accent-4: #65b3ff;
            --simple-colors-default-theme-accent-5: #58adff;
            --simple-colors-default-theme-accent-6: #41a1ff;
            --simple-colors-default-theme-accent-7: #007ffc;
            --simple-colors-default-theme-accent-8: #0066ca;
            --simple-colors-default-theme-accent-9: #0055a8;
            --simple-colors-default-theme-accent-10: #003f7d;
            --simple-colors-default-theme-accent-11: #002850;
            --simple-colors-default-theme-accent-12: #001b36;
            --simple-colors-fixed-theme-accent-1: #cde8ff;
            --simple-colors-fixed-theme-accent-2: #a1d1ff;
            --simple-colors-fixed-theme-accent-3: #92c9ff;
            --simple-colors-fixed-theme-accent-4: #65b3ff;
            --simple-colors-fixed-theme-accent-5: #58adff;
            --simple-colors-fixed-theme-accent-6: #41a1ff;
            --simple-colors-fixed-theme-accent-7: #007ffc;
            --simple-colors-fixed-theme-accent-8: #0066ca;
            --simple-colors-fixed-theme-accent-9: #0055a8;
            --simple-colors-fixed-theme-accent-10: #003f7d;
            --simple-colors-fixed-theme-accent-11: #002850;
            --simple-colors-fixed-theme-accent-12: #001b36;
          }

          :host([dark][accent-color="light-blue"]) {
            --simple-colors-default-theme-accent-1: #001b36;
            --simple-colors-default-theme-accent-2: #002850;
            --simple-colors-default-theme-accent-3: #003f7d;
            --simple-colors-default-theme-accent-4: #0055a8;
            --simple-colors-default-theme-accent-5: #0066ca;
            --simple-colors-default-theme-accent-6: #007ffc;
            --simple-colors-default-theme-accent-7: #41a1ff;
            --simple-colors-default-theme-accent-8: #58adff;
            --simple-colors-default-theme-accent-9: #65b3ff;
            --simple-colors-default-theme-accent-10: #92c9ff;
            --simple-colors-default-theme-accent-11: #a1d1ff;
            --simple-colors-default-theme-accent-12: #cde8ff;
          }

          :host([accent-color="cyan"]) {
            --simple-colors-default-theme-accent-1: #ddf8ff;
            --simple-colors-default-theme-accent-2: #9beaff;
            --simple-colors-default-theme-accent-3: #77e2ff;
            --simple-colors-default-theme-accent-4: #33d4ff;
            --simple-colors-default-theme-accent-5: #1ccfff;
            --simple-colors-default-theme-accent-6: #00c9ff;
            --simple-colors-default-theme-accent-7: #009dc7;
            --simple-colors-default-theme-accent-8: #007999;
            --simple-colors-default-theme-accent-9: #005970;
            --simple-colors-default-theme-accent-10: #003f50;
            --simple-colors-default-theme-accent-11: #002c38;
            --simple-colors-default-theme-accent-12: #001a20;
            --simple-colors-fixed-theme-accent-1: #ddf8ff;
            --simple-colors-fixed-theme-accent-2: #9beaff;
            --simple-colors-fixed-theme-accent-3: #77e2ff;
            --simple-colors-fixed-theme-accent-4: #33d4ff;
            --simple-colors-fixed-theme-accent-5: #1ccfff;
            --simple-colors-fixed-theme-accent-6: #00c9ff;
            --simple-colors-fixed-theme-accent-7: #009dc7;
            --simple-colors-fixed-theme-accent-8: #007999;
            --simple-colors-fixed-theme-accent-9: #005970;
            --simple-colors-fixed-theme-accent-10: #003f50;
            --simple-colors-fixed-theme-accent-11: #002c38;
            --simple-colors-fixed-theme-accent-12: #001a20;
          }

          :host([dark][accent-color="cyan"]) {
            --simple-colors-default-theme-accent-1: #001a20;
            --simple-colors-default-theme-accent-2: #002c38;
            --simple-colors-default-theme-accent-3: #003f50;
            --simple-colors-default-theme-accent-4: #005970;
            --simple-colors-default-theme-accent-5: #007999;
            --simple-colors-default-theme-accent-6: #009dc7;
            --simple-colors-default-theme-accent-7: #00c9ff;
            --simple-colors-default-theme-accent-8: #1ccfff;
            --simple-colors-default-theme-accent-9: #33d4ff;
            --simple-colors-default-theme-accent-10: #77e2ff;
            --simple-colors-default-theme-accent-11: #9beaff;
            --simple-colors-default-theme-accent-12: #ddf8ff;
          }

          :host([accent-color="teal"]) {
            --simple-colors-default-theme-accent-1: #d9fff0;
            --simple-colors-default-theme-accent-2: #98ffd7;
            --simple-colors-default-theme-accent-3: #79ffcb;
            --simple-colors-default-theme-accent-4: #56ffbd;
            --simple-colors-default-theme-accent-5: #29ffac;
            --simple-colors-default-theme-accent-6: #00ff9c;
            --simple-colors-default-theme-accent-7: #009d75;
            --simple-colors-default-theme-accent-8: #007658;
            --simple-colors-default-theme-accent-9: #004e3a;
            --simple-colors-default-theme-accent-10: #003829;
            --simple-colors-default-theme-accent-11: #002a20;
            --simple-colors-default-theme-accent-12: #001b14;
            --simple-colors-fixed-theme-accent-1: #d9fff0;
            --simple-colors-fixed-theme-accent-2: #98ffd7;
            --simple-colors-fixed-theme-accent-3: #79ffcb;
            --simple-colors-fixed-theme-accent-4: #56ffbd;
            --simple-colors-fixed-theme-accent-5: #29ffac;
            --simple-colors-fixed-theme-accent-6: #00ff9c;
            --simple-colors-fixed-theme-accent-7: #009d75;
            --simple-colors-fixed-theme-accent-8: #007658;
            --simple-colors-fixed-theme-accent-9: #004e3a;
            --simple-colors-fixed-theme-accent-10: #003829;
            --simple-colors-fixed-theme-accent-11: #002a20;
            --simple-colors-fixed-theme-accent-12: #001b14;
          }

          :host([dark][accent-color="teal"]) {
            --simple-colors-default-theme-accent-1: #001b14;
            --simple-colors-default-theme-accent-2: #002a20;
            --simple-colors-default-theme-accent-3: #003829;
            --simple-colors-default-theme-accent-4: #004e3a;
            --simple-colors-default-theme-accent-5: #007658;
            --simple-colors-default-theme-accent-6: #009d75;
            --simple-colors-default-theme-accent-7: #00ff9c;
            --simple-colors-default-theme-accent-8: #29ffac;
            --simple-colors-default-theme-accent-9: #56ffbd;
            --simple-colors-default-theme-accent-10: #79ffcb;
            --simple-colors-default-theme-accent-11: #98ffd7;
            --simple-colors-default-theme-accent-12: #d9fff0;
          }

          :host([accent-color="green"]) {
            --simple-colors-default-theme-accent-1: #e1ffeb;
            --simple-colors-default-theme-accent-2: #acffc9;
            --simple-colors-default-theme-accent-3: #79ffa7;
            --simple-colors-default-theme-accent-4: #49ff88;
            --simple-colors-default-theme-accent-5: #24ff70;
            --simple-colors-default-theme-accent-6: #00f961;
            --simple-colors-default-theme-accent-7: #008c37;
            --simple-colors-default-theme-accent-8: #00762e;
            --simple-colors-default-theme-accent-9: #005a23;
            --simple-colors-default-theme-accent-10: #003d18;
            --simple-colors-default-theme-accent-11: #002a11;
            --simple-colors-default-theme-accent-12: #001d0c;
            --simple-colors-fixed-theme-accent-1: #e1ffeb;
            --simple-colors-fixed-theme-accent-2: #acffc9;
            --simple-colors-fixed-theme-accent-3: #79ffa7;
            --simple-colors-fixed-theme-accent-4: #49ff88;
            --simple-colors-fixed-theme-accent-5: #24ff70;
            --simple-colors-fixed-theme-accent-6: #00f961;
            --simple-colors-fixed-theme-accent-7: #008c37;
            --simple-colors-fixed-theme-accent-8: #00762e;
            --simple-colors-fixed-theme-accent-9: #005a23;
            --simple-colors-fixed-theme-accent-10: #003d18;
            --simple-colors-fixed-theme-accent-11: #002a11;
            --simple-colors-fixed-theme-accent-12: #001d0c;
          }

          :host([dark][accent-color="green"]) {
            --simple-colors-default-theme-accent-1: #001d0c;
            --simple-colors-default-theme-accent-2: #002a11;
            --simple-colors-default-theme-accent-3: #003d18;
            --simple-colors-default-theme-accent-4: #005a23;
            --simple-colors-default-theme-accent-5: #00762e;
            --simple-colors-default-theme-accent-6: #008c37;
            --simple-colors-default-theme-accent-7: #00f961;
            --simple-colors-default-theme-accent-8: #24ff70;
            --simple-colors-default-theme-accent-9: #49ff88;
            --simple-colors-default-theme-accent-10: #79ffa7;
            --simple-colors-default-theme-accent-11: #acffc9;
            --simple-colors-default-theme-accent-12: #e1ffeb;
          }

          :host([accent-color="light-green"]) {
            --simple-colors-default-theme-accent-1: #ebffdb;
            --simple-colors-default-theme-accent-2: #c7ff9b;
            --simple-colors-default-theme-accent-3: #b1ff75;
            --simple-colors-default-theme-accent-4: #a1fd5a;
            --simple-colors-default-theme-accent-5: #8efd38;
            --simple-colors-default-theme-accent-6: #6fff00;
            --simple-colors-default-theme-accent-7: #429d00;
            --simple-colors-default-theme-accent-8: #357f00;
            --simple-colors-default-theme-accent-9: #296100;
            --simple-colors-default-theme-accent-10: #1b3f00;
            --simple-colors-default-theme-accent-11: #143000;
            --simple-colors-default-theme-accent-12: #0d2000;
            --simple-colors-fixed-theme-accent-1: #ebffdb;
            --simple-colors-fixed-theme-accent-2: #c7ff9b;
            --simple-colors-fixed-theme-accent-3: #b1ff75;
            --simple-colors-fixed-theme-accent-4: #a1fd5a;
            --simple-colors-fixed-theme-accent-5: #8efd38;
            --simple-colors-fixed-theme-accent-6: #6fff00;
            --simple-colors-fixed-theme-accent-7: #429d00;
            --simple-colors-fixed-theme-accent-8: #357f00;
            --simple-colors-fixed-theme-accent-9: #296100;
            --simple-colors-fixed-theme-accent-10: #1b3f00;
            --simple-colors-fixed-theme-accent-11: #143000;
            --simple-colors-fixed-theme-accent-12: #0d2000;
          }

          :host([dark][accent-color="light-green"]) {
            --simple-colors-default-theme-accent-1: #0d2000;
            --simple-colors-default-theme-accent-2: #143000;
            --simple-colors-default-theme-accent-3: #1b3f00;
            --simple-colors-default-theme-accent-4: #296100;
            --simple-colors-default-theme-accent-5: #357f00;
            --simple-colors-default-theme-accent-6: #429d00;
            --simple-colors-default-theme-accent-7: #6fff00;
            --simple-colors-default-theme-accent-8: #8efd38;
            --simple-colors-default-theme-accent-9: #a1fd5a;
            --simple-colors-default-theme-accent-10: #b1ff75;
            --simple-colors-default-theme-accent-11: #c7ff9b;
            --simple-colors-default-theme-accent-12: #ebffdb;
          }

          :host([accent-color="lime"]) {
            --simple-colors-default-theme-accent-1: #f1ffd2;
            --simple-colors-default-theme-accent-2: #dfff9b;
            --simple-colors-default-theme-accent-3: #d4ff77;
            --simple-colors-default-theme-accent-4: #caff58;
            --simple-colors-default-theme-accent-5: #bdff2d;
            --simple-colors-default-theme-accent-6: #aeff00;
            --simple-colors-default-theme-accent-7: #649900;
            --simple-colors-default-theme-accent-8: #4d7600;
            --simple-colors-default-theme-accent-9: #3b5a00;
            --simple-colors-default-theme-accent-10: #293f00;
            --simple-colors-default-theme-accent-11: #223400;
            --simple-colors-default-theme-accent-12: #182400;
            --simple-colors-fixed-theme-accent-1: #f1ffd2;
            --simple-colors-fixed-theme-accent-2: #dfff9b;
            --simple-colors-fixed-theme-accent-3: #d4ff77;
            --simple-colors-fixed-theme-accent-4: #caff58;
            --simple-colors-fixed-theme-accent-5: #bdff2d;
            --simple-colors-fixed-theme-accent-6: #aeff00;
            --simple-colors-fixed-theme-accent-7: #649900;
            --simple-colors-fixed-theme-accent-8: #4d7600;
            --simple-colors-fixed-theme-accent-9: #3b5a00;
            --simple-colors-fixed-theme-accent-10: #293f00;
            --simple-colors-fixed-theme-accent-11: #223400;
            --simple-colors-fixed-theme-accent-12: #182400;
          }

          :host([dark][accent-color="lime"]) {
            --simple-colors-default-theme-accent-1: #182400;
            --simple-colors-default-theme-accent-2: #223400;
            --simple-colors-default-theme-accent-3: #293f00;
            --simple-colors-default-theme-accent-4: #3b5a00;
            --simple-colors-default-theme-accent-5: #4d7600;
            --simple-colors-default-theme-accent-6: #649900;
            --simple-colors-default-theme-accent-7: #aeff00;
            --simple-colors-default-theme-accent-8: #bdff2d;
            --simple-colors-default-theme-accent-9: #caff58;
            --simple-colors-default-theme-accent-10: #d4ff77;
            --simple-colors-default-theme-accent-11: #dfff9b;
            --simple-colors-default-theme-accent-12: #f1ffd2;
          }

          :host([accent-color="yellow"]) {
            --simple-colors-default-theme-accent-1: #ffffd5;
            --simple-colors-default-theme-accent-2: #ffffac;
            --simple-colors-default-theme-accent-3: #ffff90;
            --simple-colors-default-theme-accent-4: #ffff7c;
            --simple-colors-default-theme-accent-5: #ffff3a;
            --simple-colors-default-theme-accent-6: #f6f600;
            --simple-colors-default-theme-accent-7: #929100;
            --simple-colors-default-theme-accent-8: #787700;
            --simple-colors-default-theme-accent-9: #585700;
            --simple-colors-default-theme-accent-10: #454400;
            --simple-colors-default-theme-accent-11: #303000;
            --simple-colors-default-theme-accent-12: #242400;
            --simple-colors-fixed-theme-accent-1: #ffffd5;
            --simple-colors-fixed-theme-accent-2: #ffffac;
            --simple-colors-fixed-theme-accent-3: #ffff90;
            --simple-colors-fixed-theme-accent-4: #ffff7c;
            --simple-colors-fixed-theme-accent-5: #ffff3a;
            --simple-colors-fixed-theme-accent-6: #f6f600;
            --simple-colors-fixed-theme-accent-7: #929100;
            --simple-colors-fixed-theme-accent-8: #787700;
            --simple-colors-fixed-theme-accent-9: #585700;
            --simple-colors-fixed-theme-accent-10: #454400;
            --simple-colors-fixed-theme-accent-11: #303000;
            --simple-colors-fixed-theme-accent-12: #242400;
          }

          :host([dark][accent-color="yellow"]) {
            --simple-colors-default-theme-accent-1: #242400;
            --simple-colors-default-theme-accent-2: #303000;
            --simple-colors-default-theme-accent-3: #454400;
            --simple-colors-default-theme-accent-4: #585700;
            --simple-colors-default-theme-accent-5: #787700;
            --simple-colors-default-theme-accent-6: #929100;
            --simple-colors-default-theme-accent-7: #f6f600;
            --simple-colors-default-theme-accent-8: #ffff3a;
            --simple-colors-default-theme-accent-9: #ffff7c;
            --simple-colors-default-theme-accent-10: #ffff90;
            --simple-colors-default-theme-accent-11: #ffffac;
            --simple-colors-default-theme-accent-12: #ffffd5;
          }

          :host([accent-color="amber"]) {
            --simple-colors-default-theme-accent-1: #fff2d4;
            --simple-colors-default-theme-accent-2: #ffdf92;
            --simple-colors-default-theme-accent-3: #ffd677;
            --simple-colors-default-theme-accent-4: #ffcf5e;
            --simple-colors-default-theme-accent-5: #ffc235;
            --simple-colors-default-theme-accent-6: #ffc500;
            --simple-colors-default-theme-accent-7: #b28900;
            --simple-colors-default-theme-accent-8: #876800;
            --simple-colors-default-theme-accent-9: #614b00;
            --simple-colors-default-theme-accent-10: #413200;
            --simple-colors-default-theme-accent-11: #302500;
            --simple-colors-default-theme-accent-12: #221a00;
            --simple-colors-fixed-theme-accent-1: #fff2d4;
            --simple-colors-fixed-theme-accent-2: #ffdf92;
            --simple-colors-fixed-theme-accent-3: #ffd677;
            --simple-colors-fixed-theme-accent-4: #ffcf5e;
            --simple-colors-fixed-theme-accent-5: #ffc235;
            --simple-colors-fixed-theme-accent-6: #ffc500;
            --simple-colors-fixed-theme-accent-7: #b28900;
            --simple-colors-fixed-theme-accent-8: #876800;
            --simple-colors-fixed-theme-accent-9: #614b00;
            --simple-colors-fixed-theme-accent-10: #413200;
            --simple-colors-fixed-theme-accent-11: #302500;
            --simple-colors-fixed-theme-accent-12: #221a00;
          }

          :host([dark][accent-color="amber"]) {
            --simple-colors-default-theme-accent-1: #221a00;
            --simple-colors-default-theme-accent-2: #302500;
            --simple-colors-default-theme-accent-3: #413200;
            --simple-colors-default-theme-accent-4: #614b00;
            --simple-colors-default-theme-accent-5: #876800;
            --simple-colors-default-theme-accent-6: #b28900;
            --simple-colors-default-theme-accent-7: #ffc500;
            --simple-colors-default-theme-accent-8: #ffc235;
            --simple-colors-default-theme-accent-9: #ffcf5e;
            --simple-colors-default-theme-accent-10: #ffd677;
            --simple-colors-default-theme-accent-11: #ffdf92;
            --simple-colors-default-theme-accent-12: #fff2d4;
          }

          :host([accent-color="orange"]) {
            --simple-colors-default-theme-accent-1: #ffebd7;
            --simple-colors-default-theme-accent-2: #ffca92;
            --simple-colors-default-theme-accent-3: #ffbd75;
            --simple-colors-default-theme-accent-4: #ffb05c;
            --simple-colors-default-theme-accent-5: #ff9e36;
            --simple-colors-default-theme-accent-6: #ff9625;
            --simple-colors-default-theme-accent-7: #e56a00;
            --simple-colors-default-theme-accent-8: #ae5100;
            --simple-colors-default-theme-accent-9: #833d00;
            --simple-colors-default-theme-accent-10: #612d00;
            --simple-colors-default-theme-accent-11: #3d1c00;
            --simple-colors-default-theme-accent-12: #2c1400;
            --simple-colors-fixed-theme-accent-1: #ffebd7;
            --simple-colors-fixed-theme-accent-2: #ffca92;
            --simple-colors-fixed-theme-accent-3: #ffbd75;
            --simple-colors-fixed-theme-accent-4: #ffb05c;
            --simple-colors-fixed-theme-accent-5: #ff9e36;
            --simple-colors-fixed-theme-accent-6: #ff9625;
            --simple-colors-fixed-theme-accent-7: #e56a00;
            --simple-colors-fixed-theme-accent-8: #ae5100;
            --simple-colors-fixed-theme-accent-9: #833d00;
            --simple-colors-fixed-theme-accent-10: #612d00;
            --simple-colors-fixed-theme-accent-11: #3d1c00;
            --simple-colors-fixed-theme-accent-12: #2c1400;
          }

          :host([dark][accent-color="orange"]) {
            --simple-colors-default-theme-accent-1: #2c1400;
            --simple-colors-default-theme-accent-2: #3d1c00;
            --simple-colors-default-theme-accent-3: #612d00;
            --simple-colors-default-theme-accent-4: #833d00;
            --simple-colors-default-theme-accent-5: #ae5100;
            --simple-colors-default-theme-accent-6: #e56a00;
            --simple-colors-default-theme-accent-7: #ff9625;
            --simple-colors-default-theme-accent-8: #ff9e36;
            --simple-colors-default-theme-accent-9: #ffb05c;
            --simple-colors-default-theme-accent-10: #ffbd75;
            --simple-colors-default-theme-accent-11: #ffca92;
            --simple-colors-default-theme-accent-12: #ffebd7;
          }

          :host([accent-color="deep-orange"]) {
            --simple-colors-default-theme-accent-1: #ffe7e0;
            --simple-colors-default-theme-accent-2: #ffb299;
            --simple-colors-default-theme-accent-3: #ffa588;
            --simple-colors-default-theme-accent-4: #ff8a64;
            --simple-colors-default-theme-accent-5: #ff7649;
            --simple-colors-default-theme-accent-6: #ff6c3c;
            --simple-colors-default-theme-accent-7: #f53100;
            --simple-colors-default-theme-accent-8: #b92500;
            --simple-colors-default-theme-accent-9: #8a1c00;
            --simple-colors-default-theme-accent-10: #561100;
            --simple-colors-default-theme-accent-11: #3a0c00;
            --simple-colors-default-theme-accent-12: #240700;
            --simple-colors-fixed-theme-accent-1: #ffe7e0;
            --simple-colors-fixed-theme-accent-2: #ffb299;
            --simple-colors-fixed-theme-accent-3: #ffa588;
            --simple-colors-fixed-theme-accent-4: #ff8a64;
            --simple-colors-fixed-theme-accent-5: #ff7649;
            --simple-colors-fixed-theme-accent-6: #ff6c3c;
            --simple-colors-fixed-theme-accent-7: #f53100;
            --simple-colors-fixed-theme-accent-8: #b92500;
            --simple-colors-fixed-theme-accent-9: #8a1c00;
            --simple-colors-fixed-theme-accent-10: #561100;
            --simple-colors-fixed-theme-accent-11: #3a0c00;
            --simple-colors-fixed-theme-accent-12: #240700;
          }

          :host([dark][accent-color="deep-orange"]) {
            --simple-colors-default-theme-accent-1: #240700;
            --simple-colors-default-theme-accent-2: #3a0c00;
            --simple-colors-default-theme-accent-3: #561100;
            --simple-colors-default-theme-accent-4: #8a1c00;
            --simple-colors-default-theme-accent-5: #b92500;
            --simple-colors-default-theme-accent-6: #f53100;
            --simple-colors-default-theme-accent-7: #ff6c3c;
            --simple-colors-default-theme-accent-8: #ff7649;
            --simple-colors-default-theme-accent-9: #ff8a64;
            --simple-colors-default-theme-accent-10: #ffa588;
            --simple-colors-default-theme-accent-11: #ffb299;
            --simple-colors-default-theme-accent-12: #ffe7e0;
          }

          :host([accent-color="brown"]) {
            --simple-colors-default-theme-accent-1: #f0e2de;
            --simple-colors-default-theme-accent-2: #e5b8aa;
            --simple-colors-default-theme-accent-3: #c59485;
            --simple-colors-default-theme-accent-4: #b68373;
            --simple-colors-default-theme-accent-5: #ac7868;
            --simple-colors-default-theme-accent-6: #a47060;
            --simple-colors-default-theme-accent-7: #85574a;
            --simple-colors-default-theme-accent-8: #724539;
            --simple-colors-default-theme-accent-9: #5b3328;
            --simple-colors-default-theme-accent-10: #3b1e15;
            --simple-colors-default-theme-accent-11: #2c140e;
            --simple-colors-default-theme-accent-12: #200e09;
            --simple-colors-fixed-theme-accent-1: #f0e2de;
            --simple-colors-fixed-theme-accent-2: #e5b8aa;
            --simple-colors-fixed-theme-accent-3: #c59485;
            --simple-colors-fixed-theme-accent-4: #b68373;
            --simple-colors-fixed-theme-accent-5: #ac7868;
            --simple-colors-fixed-theme-accent-6: #a47060;
            --simple-colors-fixed-theme-accent-7: #85574a;
            --simple-colors-fixed-theme-accent-8: #724539;
            --simple-colors-fixed-theme-accent-9: #5b3328;
            --simple-colors-fixed-theme-accent-10: #3b1e15;
            --simple-colors-fixed-theme-accent-11: #2c140e;
            --simple-colors-fixed-theme-accent-12: #200e09;
          }

          :host([dark][accent-color="brown"]) {
            --simple-colors-default-theme-accent-1: #200e09;
            --simple-colors-default-theme-accent-2: #2c140e;
            --simple-colors-default-theme-accent-3: #3b1e15;
            --simple-colors-default-theme-accent-4: #5b3328;
            --simple-colors-default-theme-accent-5: #724539;
            --simple-colors-default-theme-accent-6: #85574a;
            --simple-colors-default-theme-accent-7: #a47060;
            --simple-colors-default-theme-accent-8: #ac7868;
            --simple-colors-default-theme-accent-9: #b68373;
            --simple-colors-default-theme-accent-10: #c59485;
            --simple-colors-default-theme-accent-11: #e5b8aa;
            --simple-colors-default-theme-accent-12: #f0e2de;
          }

          :host([accent-color="blue-grey"]) {
            --simple-colors-default-theme-accent-1: #e7eff1;
            --simple-colors-default-theme-accent-2: #b1c5ce;
            --simple-colors-default-theme-accent-3: #9badb6;
            --simple-colors-default-theme-accent-4: #8d9fa7;
            --simple-colors-default-theme-accent-5: #7a8f98;
            --simple-colors-default-theme-accent-6: #718892;
            --simple-colors-default-theme-accent-7: #56707c;
            --simple-colors-default-theme-accent-8: #40535b;
            --simple-colors-default-theme-accent-9: #2f3e45;
            --simple-colors-default-theme-accent-10: #1e282c;
            --simple-colors-default-theme-accent-11: #182023;
            --simple-colors-default-theme-accent-12: #0f1518;
            --simple-colors-fixed-theme-accent-1: #e7eff1;
            --simple-colors-fixed-theme-accent-2: #b1c5ce;
            --simple-colors-fixed-theme-accent-3: #9badb6;
            --simple-colors-fixed-theme-accent-4: #8d9fa7;
            --simple-colors-fixed-theme-accent-5: #7a8f98;
            --simple-colors-fixed-theme-accent-6: #718892;
            --simple-colors-fixed-theme-accent-7: #56707c;
            --simple-colors-fixed-theme-accent-8: #40535b;
            --simple-colors-fixed-theme-accent-9: #2f3e45;
            --simple-colors-fixed-theme-accent-10: #1e282c;
            --simple-colors-fixed-theme-accent-11: #182023;
            --simple-colors-fixed-theme-accent-12: #0f1518;
          }

          :host([dark][accent-color="blue-grey"]) {
            --simple-colors-default-theme-accent-1: #0f1518;
            --simple-colors-default-theme-accent-2: #182023;
            --simple-colors-default-theme-accent-3: #1e282c;
            --simple-colors-default-theme-accent-4: #2f3e45;
            --simple-colors-default-theme-accent-5: #40535b;
            --simple-colors-default-theme-accent-6: #56707c;
            --simple-colors-default-theme-accent-7: #718892;
            --simple-colors-default-theme-accent-8: #7a8f98;
            --simple-colors-default-theme-accent-9: #8d9fa7;
            --simple-colors-default-theme-accent-10: #9badb6;
            --simple-colors-default-theme-accent-11: #b1c5ce;
            --simple-colors-default-theme-accent-12: #e7eff1;
          }

          /* visually hidden, still read by screen readers */
          .sr-only {
            position: absolute;
            left: -10000px;
            top: auto;
            width: 1px;
            height: 1px;
            overflow: hidden;
          }
        `]}render(){return c` <slot></slot>`}static get properties(){return{...super.properties,accentColor:{attribute:"accent-color",type:String,reflect:!0},dark:{name:"dark",type:Boolean,reflect:!0}}}constructor(){super(),this.accentColor="grey",this.dark=!1,this.colors=A.colors}static get tag(){return"simple-colors"}invertShade(e){return A.invertShade(e)}getColorInfo(e){return A.getColorInfo(e)}makeVariable(e="grey",t=1,a="default"){return A.makeVariable(e,t,a)}getContrastingColors(e,t,a){return A.getContrastingColors(e,t,a)}getContrastingShades(e,t,a,d){return A.getContrastingShades(e,t,a,d)}isContrastCompliant(e,t,a,d,i){return A.isContrastCompliant(e,t,a,d,i)}}},B=class extends je(f){};globalThis.customElements.define(B.tag,B)});var U,k,Q=b(()=>{y();U=class extends f{static get tag(){return"simple-iconset"}constructor(){super(),this.iconsets={},this.iconlist=[],this.manifest={},this.needsHydrated=[],this.aliases={}}setAliases(e={}){this.aliases=e&&typeof e=="object"?{...e}:{},globalThis.dispatchEvent(new CustomEvent("simple-iconset-aliases"))}registerManifest(e){(e||[]).forEach(t=>{this.manifest[t.name]||(this.manifest[t.name]=t.icons||[],this.manifest[t.name].forEach(a=>{this.iconlist.push(`${t.name}:${a}`)}))})}registerIconset(e,t={}){if(typeof t=="object"?this.iconsets[e]={...t}:typeof t=="string"&&(this.iconsets[e]=t),this.needsHydrated.length>0){let a=[];this.needsHydrated.forEach((d,i)=>{typeof d.setSrcByIcon=="function"&&d.setSrcByIcon(this)&&a.push(i)}),a.reverse().forEach(d=>{this.needsHydrated.splice(d,1)})}}getIcon(e,t){let a=e.replaceAll("/","-").split(":");a.length===1&&(a=["icons",e]);let d=a.length===2?this.aliases[`${a[0]}:${a[1]}`]:null;if(typeof d=="string"){let i=d.split(":"),l=i.length===2?this.iconsets[i[0]]:null;if(typeof l=="string")return`${l}${i[1]}.svg`;if(l&&typeof l[i[1]]=="string")return l[i[1]]}if(a.length===2&&this.iconsets[a[0]]){if(typeof this.iconsets[a[0]]!="string"&&this.iconsets[a[0]][a[1]]&&typeof this.iconsets[a[0]][a[1]]!="function")return this.iconsets[a[0]][a[1]];if(a[1])return`${this.iconsets[a[0]]}${a[1]}.svg`}return t!==this&&t&&!this.needsHydrated.includes(t)&&this.needsHydrated.push(t),null}cancelHydration(e){for(let t=this.needsHydrated.length-1;t>=0;t--)this.needsHydrated[t]===e&&this.needsHydrated.splice(t,1)}};globalThis.customElements.define(U.tag,U);globalThis.SimpleIconset=globalThis.SimpleIconset||{};globalThis.SimpleIconset.requestAvailability=()=>(globalThis.SimpleIconset.instance==null&&globalThis.document&&globalThis.document.body?(globalThis.SimpleIconset.instance=globalThis.document.createElement("simple-iconset"),globalThis.document&&globalThis.document.body&&globalThis.document.body.appendChild(globalThis.SimpleIconset.instance)):!globalThis.SimpleIconset.instance&&globalThis.document&&(globalThis.SimpleIconset.instance=new U),globalThis.SimpleIconset.instance);k=typeof global<"u"?new U:globalThis.SimpleIconset.requestAvailability()});var Et=b(()=>{Q();["courseicons","hax","lrn","mdextra","mdi-social","editable-table","drawing","paper-audio-icons"].forEach(o=>{k.registerIconset(o,`${new URL("./simple-hax-iconset.js",new URL("vendor/@haxtheweb/hax-iconset/lib/simple-hax-iconset.js",document.baseURI).href).href}/../svgs/${o}/`)})});var We,ee=b(()=>{Q();We=new URL("./simple-icons.js",new URL("vendor/@haxtheweb/simple-icon/lib/simple-icons.js",document.baseURI).href).href+"/../";["av","communication","device","editor","elmsln-custom","hardware","icons","image","maps","notification","places","social","loading"].forEach(o=>{k.registerIconset(o,`${We}svgs/${o}/`)});k.registerIconset("flags",`${We}../../../node_modules/flag-icons/flags/4x3/`);k.registerIconset("flags1x1",`${We}../../../node_modules/flag-icons/flags/1x1/`)});var q,te,ae,ue,Xd,Ye=b(()=>{q=Object.freeze({sm:600,md:900,lg:1200,xl:1440}),te=Object.freeze({sm:640,md:840,lg:960}),ae=Object.freeze({rail:56,sm:240,md:300,lg:360}),ue=Object.freeze({md:1200,lg:1440}),Xd=Object.freeze({breakpoint:q,contentWidth:te,sidebarWidth:ae,containerWidth:ue})});var Ba,At=b(()=>{y();Ba=n`
  :root,
  :host {
    /* ===========================================
       FORM STATUS
       State of an answer or field in learning content and forms.
       Each state names a signal colour (border and icon), an ink colour
       (the status word), a background and a line style, so states read
       apart by line, icon and word as well as by colour. Correct and
       incorrect pair green with purple, which stays distinct for
       red-green colour blindness and differs in lightness.
       Usage: border: 2px var(--ddd-status-correct-line)
                var(--ddd-status-correct-signal);
       =========================================== */
    --ddd-status-default-signal: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
    --ddd-status-default-ink: light-dark(
      var(--ddd-theme-default-coalyGray),
      var(--ddd-theme-default-white)
    );
    --ddd-status-default-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-default-line: solid;
    --ddd-status-answered-signal: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-answered-ink: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-answered-bg: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-answered-line: solid;
    --ddd-status-correct-signal: light-dark(
      var(--ddd-theme-default-opportunityGreen),
      var(--ddd-theme-default-futureLime)
    );
    --ddd-status-correct-ink: light-dark(
      var(--ddd-theme-default-success),
      var(--ddd-theme-default-futureLime)
    );
    --ddd-status-correct-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-correct-line: solid;
    --ddd-status-incorrect-signal: light-dark(
      var(--ddd-theme-default-wonderPurple),
      var(--ddd-theme-default-athertonViolet)
    );
    --ddd-status-incorrect-ink: light-dark(
      var(--ddd-theme-default-wonderPurple),
      var(--ddd-theme-default-athertonViolet)
    );
    --ddd-status-incorrect-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-incorrect-line: dotted;
    --ddd-status-revealed-signal: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-revealed-ink: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-revealed-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-revealed-line: dashed;
    --ddd-status-required-ink: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-missing-signal: light-dark(
      var(--ddd-theme-default-error),
      var(--ddd-theme-default-errorLight)
    );
    --ddd-status-missing-ink: light-dark(
      var(--ddd-theme-default-error),
      var(--ddd-theme-default-errorLight)
    );
    --ddd-status-missing-bg: light-dark(
      var(--ddd-theme-default-errorLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-missing-line: solid;
    --ddd-status-disabled-signal: var(--ddd-theme-default-limestoneGray);
    --ddd-status-disabled-ink: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-limestoneGray)
    );
    --ddd-status-disabled-bg: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-disabled-line: dashed;
  }
`});function Na(o){switch(o){case"content":return"lrn:page";case"assessment":return"lrn:assessment";case"quiz":return"lrn:quiz";case"submission":return"icons:move-to-inbox";case"lesson":return"hax:lesson";case"module":return"hax:module";case"unit":return"hax:unit";case"task":return"hax:task";case"activity":return"hax:ticket";case"project":return"hax:bulletin-board";case"practice":return"hax:shovel";case"connection":return"courseicons:chem-connection";case"knowledge":return"courseicons:knowledge";case"strategy":return"courseicons:strategy";case"discuss":return"courseicons:strategy";case"listen":return"courseicons:listen";case"make":return"courseicons:strategy";case"observe":return"courseicons:strategy";case"present":return"courseicons:strategy";case"read":return"courseicons:strategy";case"reflect":return"courseicons:strategy";case"research":return"courseicons:strategy";case"watch":return"courseicons:strategy";case"write":return"lrn:write";case"takeaways":return"editor:format-list-bulleted"}return"courseicons:learning-objectives"}function Mt(o,e){let t=de[o],a=t&&t[e]!=null?t[e]:"";if(!a||!Dt[o])return a;let d=globalThis.DesignSystemManager&&globalThis.DesignSystemManager.instance,i=d&&typeof d.activeColorNames=="function"?d.activeColorNames():null;return i?i[o]&&i[o][e]?i[o][e]:Dt[o].includes(String(e))?a:`${o==="primary"?"Primary":"Accent"} ${e}`:a}function Rt(o){return Object.keys(de[o]).map(e=>({value:e,html:["primary","accent"].includes(o)?c`<d-d-d-sample
            @click="${ja}"
            type="${o}"
            option="${e}"
            tooltip
          ></d-d-d-sample>`:c`<d-d-d-sample type="${o}" option="${e}"></d-d-d-sample>`}))}function ja(o){let e=o.target;globalThis.document.body.style.setProperty(`--ddd-sample-theme-${e.type}`,`var(--ddd-${e.type}-${e.option})`)}var Ua,qa,Ha,zt,de,Dt,Ft,Ot,Va,Wa,Pt,Ya,It,Gt,Bt,Xe,Ut,qt,io,Ht,Ke,Xa,Nt,Je=b(()=>{Et();ee();Q();y();Ye();Ye();At();Ua={content:"Content",assessment:"Assessment",quiz:"Quiz",submission:"Submission",lesson:"Lesson",module:"Module",task:"Task",activity:"Activity",project:"Project",practice:"Practice",unit:"Unit",objectives:"Learning Objectives",takeaways:"Key Takeaways"},qa={connection:"Connection",knowledge:"Did You Know?",strategy:"Learning Strategy",discuss:"Discuss",listen:"Listen",make:"Make",observe:"Observe",present:"Present",read:"Read",reflect:"Reflect",research:"Research",watch:"Watch",write:"Write"},Ha={...qa,...Ua},zt={content:"blue-grey",assessment:"red",quiz:"blue",submission:"deep-purple",lesson:"purple",module:"red",task:"blue-grey",activity:"orange",project:"deep-orange",practice:"brown",unit:"light-green",objectives:"indigo",takeaways:"blue",connection:"green",knowledge:"cyan",strategy:"teal",discuss:"blue",listen:"purple",make:"orange",observe:"yellow",present:"light-blue",read:"lime",reflect:"amber",research:"deep-orange",watch:"pink",write:"deep-purple"};de={primary:{0:"Pugh blue",1:"Beaver blue",2:"Nittany navy",3:"Potential midnight",4:"Coaly gray",5:"Limestone gray",6:"Slate gray",7:"Creek teal",8:"Sky blue",9:"Shrine tan",10:"Roar golden",11:"Original 87 pink",12:"Discovery coral",13:"Wonder purple",14:"Artherton violet",15:"Invent orange",16:"Keystone yellow",17:"Opportunity green",18:"Future lime",19:"Forest green",20:"Landgrant brown",21:"Global Neon",22:"Error",23:"Warning",24:"Info",25:"Success"},accent:{0:"Sky Max",1:"Slate Max",2:"Limestone Max",3:"Shrine Max",4:"Roar Max",5:"Creek Max",6:"White",7:"Error Light",8:"Warning Light",9:"Info Light",10:"Success Light",11:"Alert Immediate",12:"Alert Urgent",13:"Alert All Clear",14:"Alert Non Emergency"},margin:{center:"Center",xs:"X-Small",s:"Small",m:"Medium",l:"Large",xl:"X-Large"},padding:{xs:"X-Small",s:"Small",m:"Medium",l:"Large",xl:"X-Large"},border:{xs:"X-Small",sm:"Small",md:"Medium",lg:"Large"},"border-radius":{xs:"Rounded",md:"Rounder",xl:"Roundest"},"box-shadow":{sm:"Drop shadow"},"design-treatment":{vert:"Vertical line","horz-10p":"Horizontal line 10%","horz-25p":"Horizontal line 25%","horz-50p":"Horizontal line 50%","horz-full":"Horizontal line 100%","horz-md":"Horizontal line Medium","horz-lg":"Horizontal line Large",bg:"Background color","dropCap-sm":"Drop Cap - Small","dropCap-md":"Drop Cap - Medium","dropCap-lg":"Drop Cap - Large"},"font-family":{primary:"Roboto",secondary:"Roboto Slab",navigation:"Roboto Condensed"},"font-weight":{light:"Light",medium:"Medium",bold:"Bold"},"font-size":{"3xs":"Smaller",s:"Large",m:"Larger",l:"Largest"},"instructional-action":Ha},Dt={primary:["22","23","24","25"],accent:["6","7","8","9","10","11","12","13","14"]};Ft=Object.keys(zt).map(o=>{let e=zt[o];return n`
      [data-instructional-action="${v(o)}"] {
        --instructional-action-color: var(
          --simple-colors-default-theme-${v(e)}-8,
          ${v(e)}
        );
      }

      [data-instructional-action="${v(o)}"]::before {
        -webkit-mask-image: url("${v(k.getIcon(Na(o)))}");
      }
    `}),Ot=["Roboto","Roboto Slab","Roboto Condensed"],Va=n`
  :root,
  :host {
    /* base colors */
    --ddd-theme-default-beaverBlue: #1e407c;
    --ddd-theme-default-beaver70: rgba(30, 64, 124, 0.7);
    --ddd-theme-default-beaver80: rgba(30, 64, 124, 0.8);
    --ddd-theme-default-landgrantBrown: #6a3028;
    --ddd-theme-default-nittanyNavy: #001e44;
    --ddd-theme-default-navy40: rgba(0, 30, 68, 0.4);
    --ddd-theme-default-navy60: rgba(0, 30, 68, 0.6);
    --ddd-theme-default-navy65: rgba(0, 30, 68, 0.65);
    --ddd-theme-default-navy70: rgba(0, 30, 68, 0.7);
    --ddd-theme-default-navy80: rgba(0, 30, 68, 0.8);
    --ddd-theme-default-black: #000000;
    --ddd-theme-default-potentialMidnight: #000321;
    --ddd-theme-default-potential0: rgba(0, 3, 33, 0);
    --ddd-theme-default-potential50: rgba(0, 3, 33, 0.5);
    --ddd-theme-default-potential70: rgba(0, 3, 33, 0.7);
    --ddd-theme-default-potential75: rgba(0, 3, 33, 0.75);
    --ddd-theme-default-pughBlue: #96bee6;
    --ddd-theme-default-coalyGray: #262626;
    --ddd-theme-default-keystoneYellow: #ffd100;
    --ddd-theme-default-slateGray: #314d64;
    --ddd-theme-default-slateLight: #ccdae6;
    --ddd-theme-default-slateMaxLight: #eef3f7;
    --ddd-theme-default-skyBlue: #009cde;
    --ddd-theme-default-skyLight: #ccf0ff;
    --ddd-theme-default-skyMaxLight: #e6f7ff;
    --ddd-theme-default-limestoneGray: #a2aaad;
    --ddd-theme-default-limestoneLight: #e4e5e7;
    --ddd-theme-default-limestoneMaxLight: #f2f2f4;
    --ddd-theme-default-white: #ffffff;
    --ddd-theme-default-shrineLight: #f7f2ee;
    --ddd-theme-default-shrineMaxLight: #fdfbf5;
    --ddd-theme-default-creekTeal: #3ea39e;
    --ddd-theme-default-creekLight: #cfeceb;
    --ddd-theme-default-creekMaxLight: #edf8f7;
    --ddd-theme-default-shrineTan: #b88965;
    --ddd-theme-default-roarGolden: #bf8226;
    --ddd-theme-default-roarLight: #f9eddc;
    --ddd-theme-default-roarMaxlight: #fffaf2;
    --ddd-theme-default-forestGreen: #4a7729;
    --ddd-theme-default-athertonViolet: #ac8dce;
    --ddd-theme-default-original87Pink: #bc204b;
    --ddd-theme-default-discoveryCoral: #f2665e;
    --ddd-theme-default-futureLime: #99cc00;
    --ddd-theme-default-wonderPurple: #491d70;
    --ddd-theme-default-inventOrange: #e98300;
    --ddd-theme-default-opportunityGreen: #008755;
    --ddd-theme-default-globalNeon: #ebff00;
    --ddd-theme-default-accent: #96bee6;
    --ddd-theme-default-white85: rgba(255, 255, 255, 0.85);
    --ddd-theme-default-white65: rgba(255, 255, 255, 0.65);

    /* 
  base colors, cannot be modified by user; SimpleColors hijacks this
  
  Theme level color, components pick up hues of theme color
  
  User can override these colors with their own theme colors
  */

    /* functional colors */
    --ddd-theme-default-link: #005fa9;
    --ddd-theme-default-link80: rgba(0, 95, 169, 0.8);
    --ddd-theme-default-linkLight: #cce9ff;
    --ddd-theme-default-disabled: #f4f4f4;
    --ddd-theme-default-error: #5f2120;
    --ddd-theme-default-errorLight: #fdeded;
    --ddd-theme-default-warning: #663c00;
    --ddd-theme-default-warningLight: #fff4e5;
    --ddd-theme-default-info: #014361;
    --ddd-theme-default-infoLight: #e5f6fd;
    --ddd-theme-default-success: #1e4620;
    --ddd-theme-default-successLight: #edf7ed;
    --ddd-theme-default-alertImmediate: #f8d3de;
    --ddd-theme-default-alertUrgent: #fff6cc;
    --ddd-theme-default-alertAllClear: #f2ffcc;
    --ddd-theme-default-alertNonEmergency: #e6f7ff;
    --ddd-theme-default-background: #eff2f5;

    /* DDDSpecific: Define primary colors in RGB for use in rgba() */
    --ddd-primary-0-rgb: 150, 190, 230, 0.7; /* Pugh Blue */
    --ddd-primary-1-rgb: 30, 64, 124; /* Beaver Blue */
    --ddd-primary-2-rgb: 0, 30, 68; /* Nittany Navy */
    --ddd-primary-3-rgb: 0, 3, 33; /* Potential Midnight */
    --ddd-primary-4-rgb: 38, 38, 38; /* Coaly Gray */
    --ddd-primary-5-rgb: 162, 170, 173; /* Limestone Gray */
    --ddd-primary-6-rgb: 49, 77, 100; /* Slate Gray */
    --ddd-primary-7-rgb: 62, 163, 158; /* Creek Teal */
    --ddd-primary-8-rgb: 0, 156, 222; /* Sky Blue */
    --ddd-primary-9-rgb: 184, 137, 101; /* Shrine Tan */
    --ddd-primary-10-rgb: 191, 130, 38; /* Roar Golden */
    --ddd-primary-11-rgb: 188, 32, 75, 0.7; /* Original 87 Pink */
    --ddd-primary-12-rgb: 242, 102, 94; /* Discovery Coral */
    --ddd-primary-13-rgb: 73, 29, 112; /* Wonder Purple */
    --ddd-primary-14-rgb: 172, 141, 206; /* Atherton Violet */
    --ddd-primary-15-rgb: 233, 131, 0; /* Invent Orange */
    --ddd-primary-16-rgb: 255, 209, 0; /* Keystone Yellow */
    --ddd-primary-17-rgb: 0, 135, 85; /* Opportunity Green */
    --ddd-primary-18-rgb: 153, 204, 0; /* Future Lime */
    --ddd-primary-19-rgb: 74, 119, 41; /* Forest Green */
    --ddd-primary-20-rgb: 106, 48, 40; /* Landgrant Brown */
    --ddd-primary-21-rgb: 235, 255, 0; /* Global Neon */
    --ddd-primary-22-rgb: 95, 33, 32; /* Error */
    --ddd-primary-23-rgb: 102, 60, 0; /* Warning */
    --ddd-primary-24-rgb: 1, 67, 97; /* Info */
    --ddd-primary-25-rgb: 30, 70, 32; /* Success */

    /* primary colors */
    --ddd-primary-0: var(
      --ddd-theme-default-pughBlue
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-1: var(
      --ddd-theme-default-beaverBlue
    ); /* not enough contrast to black */
    --ddd-primary-2: var(
      --ddd-theme-default-nittanyNavy
    ); /* not enough contrast to black */
    --ddd-primary-3: var(
      --ddd-theme-default-potentialMidnight
    ); /* not enough contrast to black */
    --ddd-primary-4: var(
      --ddd-theme-default-coalyGray
    ); /* not enough contrast to black */
    --ddd-primary-5: var(
      --ddd-theme-default-limestoneGray
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-6: var(
      --ddd-theme-default-slateGray
    ); /* not enough contrast to black */
    --ddd-primary-7: var(
      --ddd-theme-default-creekTeal
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-8: var(
      --ddd-theme-default-skyBlue
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-9: var(
      --ddd-theme-default-shrineTan
    ); /* not enough contrast to accent-5 3, 1*/
    --ddd-primary-10: var(
      --ddd-theme-default-roarGolden
    ); /* not enough contrast to accent-0, accent-1, accent-2 */
    --ddd-primary-11: var(--ddd-theme-default-original87Pink);
    --ddd-primary-12: var(
      --ddd-theme-default-discoveryCoral
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-13: var(
      --ddd-theme-default-wonderPurple
    ); /* not enough contrast to black */
    --ddd-primary-14: var(
      --ddd-theme-default-athertonViolet
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-15: var(
      --ddd-theme-default-inventOrange
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-16: var(
      --ddd-theme-default-keystoneYellow
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-17: var(--ddd-theme-default-opportunityGreen);
    --ddd-primary-18: var(
      --ddd-theme-default-futureLime
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-19: var(--ddd-theme-default-forestGreen);
    --ddd-primary-20: var(
      --ddd-theme-default-landgrantBrown
    ); /* not enough contrast to black */
    --ddd-primary-21: var(
      --ddd-theme-default-globalNeon
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-22: var(--ddd-theme-default-error);
    --ddd-primary-23: var(--ddd-theme-default-warning);
    --ddd-primary-24: var(--ddd-theme-default-info);
    --ddd-primary-25: var(--ddd-theme-default-success);

    /* the text color paired with each primary: what reads on that color as
       a background. A design system bridge may remap a primary to a lighter
       or darker color, so the pair travels with it (--ddd-primary-N-on). */
    --ddd-primary-0-on: black;
    --ddd-primary-1-on: white;
    --ddd-primary-2-on: white;
    --ddd-primary-3-on: white;
    --ddd-primary-4-on: white;
    --ddd-primary-5-on: black;
    --ddd-primary-6-on: white;
    --ddd-primary-7-on: black;
    --ddd-primary-8-on: black;
    --ddd-primary-9-on: black;
    --ddd-primary-10-on: black;
    --ddd-primary-11-on: white;
    --ddd-primary-12-on: black;
    --ddd-primary-13-on: white;
    --ddd-primary-14-on: black;
    --ddd-primary-15-on: black;
    --ddd-primary-16-on: black;
    --ddd-primary-17-on: black;
    --ddd-primary-18-on: black;
    --ddd-primary-19-on: white;
    --ddd-primary-20-on: white;
    --ddd-primary-21-on: black;
    --ddd-primary-22-on: white;
    --ddd-primary-23-on: white;
    --ddd-primary-24-on: white;
    --ddd-primary-25-on: white;

    /* accent colors */

    --ddd-accent-0: var(--ddd-theme-default-skyMaxLight);
    --ddd-accent-1: var(--ddd-theme-default-slateMaxLight);
    --ddd-accent-2: var(--ddd-theme-default-limestoneMaxLight);
    --ddd-accent-3: var(--ddd-theme-default-shrineMaxLight);
    --ddd-accent-4: var(--ddd-theme-default-roarMaxlight);
    --ddd-accent-5: var(--ddd-theme-default-creekMaxLight);
    --ddd-accent-6: var(--ddd-theme-default-white);
    --ddd-accent-7: var(--ddd-theme-default-errorLight);
    --ddd-accent-8: var(--ddd-theme-default-warningLight);
    --ddd-accent-9: var(--ddd-theme-default-infoLight);
    --ddd-accent-10: var(--ddd-theme-default-successLight);
    --ddd-accent-11: var(--ddd-theme-default-alertImmediate);
    --ddd-accent-12: var(--ddd-theme-default-alertUrgent);
    --ddd-accent-13: var(--ddd-theme-default-alertAllClear);
    --ddd-accent-14: var(--ddd-theme-default-alertNonEmergency);

    /*fonts*/
    --ddd-font-primary: "Roboto", "Franklin Gothic Medium", Tahoma, sans-serif;
    --ddd-font-secondary: "Roboto Slab", serif;
    --ddd-font-navigation: "Roboto Condensed", sans-serif; /* navigation font */
    --ddd-font-mono:
      ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono",
      "Courier New", monospace; /* code, keyboard input, tabular data */
    --ddd-font-heading: var(
      --ddd-font-primary
    ); /* headings and block titles; a design system may give them their own face */

    /* font weights - generalized */
    --ddd-font-weight-light: 300;
    --ddd-font-weight-regular: 400; /* default weight for body */
    --ddd-font-weight-medium: 500;
    --ddd-font-weight-bold: 700; /* default weight for headers */
    --ddd-font-weight-black: 900;

    /* font sizes */
    --ddd-font-size-6xs: 12px;
    --ddd-font-size-5xs: 14px;
    --ddd-font-size-4xs: 16px;
    --ddd-font-size-3xs: 18px;
    --ddd-font-size-xxs: 20px; /* h6; body default via --ddd-theme-body-font-size */
    --ddd-font-size-xs: 22px; /* h5 */
    --ddd-font-size-s: 24px; /* h4 */
    --ddd-font-size-ms: 28px; /* h3 */
    --ddd-font-size-m: 32px; /* h2 */
    --ddd-font-size-ml: 36px;
    --ddd-font-size-l: 40px; /* h1 */
    --ddd-font-size-xl: 48px;
    --ddd-font-size-xxl: 56px;
    --ddd-font-size-3xl: 64px;
    --ddd-font-size-4xl: 72px;
    /* a mark set inside another glyph's box (a number in a grid cell, a
       count on a badge): relative, so it scales with the text it sits in */
    --ddd-font-size-annotation: 0.6em;

    --ddd-font-size-type1-s: 80px;
    --ddd-font-size-type1-m: 150px;
    --ddd-font-size-type1-l: 200px;

    /* global override font styles for light-dom content */
    --ddd-theme-h1-font-size: var(--ddd-font-size-l);
    --ddd-theme-h2-font-size: var(--ddd-font-size-m);
    --ddd-theme-h3-font-size: var(--ddd-font-size-ms);
    --ddd-theme-h4-font-size: var(--ddd-font-size-s);
    --ddd-theme-h5-font-size: var(--ddd-font-size-xs);
    --ddd-theme-h6-font-size: var(--ddd-font-size-xxs);
    --ddd-theme-body-font-size: var(--ddd-font-size-xxs);

    /* letter spacing */
    --ddd-ls-16-sm: 0.08px;
    --ddd-ls-18-sm: 0.09px;
    --ddd-ls-20-sm: 0.1px;
    --ddd-ls-22-sm: 0.11px;
    --ddd-ls-24-sm: 0.12px;
    --ddd-ls-28-sm: 0.14px;
    --ddd-ls-32-sm: 0.16px;
    --ddd-ls-36-sm: 0.18px;
    --ddd-ls-40-sm: 0.2px;
    --ddd-ls-48-sm: 0.24px;
    --ddd-ls-56-sm: 0.28px;
    --ddd-ls-64-sm: 0.32px;
    --ddd-ls-72-sm: 0.36px;
    --ddd-ls-16-lg: 0.24px;
    --ddd-ls-18-lg: 0.27px;
    --ddd-ls-20-lg: 0.3px;
    --ddd-ls-22-lg: 0.33px;
    --ddd-ls-24-lg: 0.36px;
    --ddd-ls-28-lg: 0.42px;
    --ddd-ls-32-lg: 0.48px;
    --ddd-ls-36-lg: 0.54px;
    --ddd-ls-40-lg: 0.6px;
    --ddd-ls-48-lg: 0.72px;
    --ddd-ls-56-lg: 0.84px;
    --ddd-ls-64-lg: 0.96px;
    --ddd-ls-72-lg: 1.08px;

    /* line height */
    --ddd-lh-120: 120%;
    --ddd-lh-140: 140%;
    --ddd-lh-150: 150%;
    --ddd-lh-170: 170%; /* long-form reading body copy */
    /* single-line UI: icon buttons, chips, badges, grid cells. Unitless so
       each child keeps the same ratio to its own font size */
    --ddd-lh-100: 1;

    /* spacing */
    --ddd-spacing-0: 0px;
    --ddd-spacing-1: 4px; /*  body default */
    --ddd-spacing-2: 8px;
    --ddd-spacing-3: 12px; /* h6 */
    --ddd-spacing-4: 16px; /* h5 */
    --ddd-spacing-5: 20px; /* h4 */
    --ddd-spacing-6: 24px; /* h3 */
    --ddd-spacing-7: 28px; /* h2 */
    --ddd-spacing-8: 32px; /* h1 */
    --ddd-spacing-9: 36px;
    --ddd-spacing-10: 40px;
    --ddd-spacing-11: 44px;
    --ddd-spacing-12: 48px;
    --ddd-spacing-13: 52px;
    --ddd-spacing-14: 56px;
    --ddd-spacing-15: 60px;
    --ddd-spacing-16: 64px;
    --ddd-spacing-17: 68px;
    --ddd-spacing-18: 72px;
    --ddd-spacing-19: 76px;
    --ddd-spacing-20: 80px;
    --ddd-spacing-21: 84px;
    --ddd-spacing-22: 88px;
    --ddd-spacing-23: 92px;
    --ddd-spacing-24: 96px;
    --ddd-spacing-25: 100px;
    --ddd-spacing-26: 104px;
    --ddd-spacing-27: 108px;
    --ddd-spacing-28: 112px;
    --ddd-spacing-29: 116px;
    --ddd-spacing-30: 120px;
    /* insets inside a grid cell that is a size container (crossword
       squares, game boards): a share of the cell's width, so marks and
       numbers stay in place as the cell grows or shrinks */
    --ddd-cell-inset-xs: 4cqi;
    --ddd-cell-inset-sm: 6cqi;
    --ddd-cell-inset-md: 10cqi;

    /* borders */
    --ddd-border-xs: 1px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-sm: 2px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-md: 3px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-lg: 4px solid var(--ddd-theme-default-limestoneLight);

    --ddd-border-size-xs: 1px;
    --ddd-border-size-sm: 2px;
    --ddd-border-size-md: 3px;
    --ddd-border-size-lg: 4px;

    --ddd-theme-header-border-thickness-0: 0px;
    --ddd-theme-header-border-thickness-xs: 1px;
    --ddd-theme-header-border-thickness-sm: 2px;
    --ddd-theme-header-border-thickness-md: 3px;
    --ddd-theme-header-border-thickness-lg: 4px;

    --ddd-theme-header-border-treatment-0: 0px;
    --ddd-theme-header-border-treatment-10p: 10%; /* good */
    --ddd-theme-header-border-treatment-25p: 25%; /* good */
    --ddd-theme-header-border-treatment-50p: 50%; /* good */
    --ddd-theme-header-border-treatment-75p: 75%;
    --ddd-theme-header-border-treatment-full: 100%; /* good */
    --ddd-theme-header-border-treatment-sm: 28px;
    --ddd-theme-header-border-treatment-md: 56px; /* good */
    --ddd-theme-header-border-treatment-lg: 84px; /* good */

    --ddd-theme-header-border-thickness: var(
      --ddd-theme-header-border-thickness-lg
    );
    --ddd-theme-header-border-color: var(--ddd-theme-primary);
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-lg
    );

    /* ===========================================
       DROP ZONES
       Consistent drag-and-drop visual feedback
       =========================================== */
    --ddd-drop-zone-outline-color: var(--ddd-theme-default-skyBlue, #009dc7);
    --ddd-drop-zone-outline-width: 2px;
    --ddd-drop-zone-outline-style: dashed;
    --ddd-drop-zone-outline-offset: 4px;
    --ddd-drop-zone-background-color: var(
      --ddd-theme-default-skyLight,
      #ccf0ff
    );
    --ddd-drop-zone-radius: var(--ddd-radius-xs);

    /* ===========================================
       BOX SHADOWS
       Elevation system for depth and hierarchy
       Usage: box-shadow: var(--ddd-boxShadow-md);
       =========================================== */
    --ddd-boxShadow-0: 0px 0px 0px 0px rgba(0, 0, 0, 0); /* No shadow */
    --ddd-boxShadow-sm: light-dark(
        rgba(0, 3, 33, 0.1),
        rgba(150, 190, 230, 0.08)
      )
      0px 4px 8px 0px; /* Subtle elevation */
    --ddd-boxShadow-md: light-dark(
        rgba(0, 3, 33, 0.15),
        rgba(150, 190, 230, 0.1)
      )
      0px 8px 16px 0px; /* Standard elevation */
    --ddd-boxShadow-lg: light-dark(
        rgba(0, 3, 33, 0.2),
        rgba(150, 190, 230, 0.12)
      )
      0px 12px 24px 0px; /* High elevation */
    --ddd-boxShadow-xl: light-dark(
        rgba(0, 3, 33, 0.25),
        rgba(150, 190, 230, 0.14)
      )
      0px 16px 32px 0px; /* Maximum elevation */

    /* ===========================================
       BREAKPOINTS
       Generated from DDDBreakpoints in lib/DDDLayout.js (the source of truth).
       CSS custom properties do NOT work inside media queries, so these
       properties are for reading from JS (getComputedStyle) and documentation.
       In media queries, import DDDBreakpoints and interpolate the number with
       unsafeCSS. Sizes are named by width, not device, so the same scale
       works for the viewport (themes) or an element's own width (grid-plate).
       =========================================== */
    --ddd-breakpoint-sm: ${v(q.sm)}px; /* narrow, phones */
    --ddd-breakpoint-md: ${v(q.md)}px; /* tablets, sidebar collapses below this */
    --ddd-breakpoint-lg: ${v(q.lg)}px; /* sidebar + content column + gutters fit */
    --ddd-breakpoint-xl: ${v(q.xl)}px; /* wide desktop */

    /* ===========================================
       LAYOUT
       Shared vocabulary for constructing themes and layout elements.
       Primitives are scales; the --ddd-theme-* aliases are what a theme
       sets (or overrides) to describe its regions, matching the
       --ddd-theme-header-border-* pattern.
       Usage: max-width: var(--ddd-theme-content-width);
              width: var(--ddd-theme-sidebar-width);
       =========================================== */
    --ddd-content-width-sm: ${v(te.sm)}px;
    --ddd-content-width-md: ${v(te.md)}px; /* de-facto theme default */
    --ddd-content-width-lg: ${v(te.lg)}px;

    --ddd-sidebar-width-rail: var(--ddd-spacing-14); /* collapsed, icons only */
    --ddd-sidebar-width-sm: ${v(ae.sm)}px;
    --ddd-sidebar-width-md: ${v(ae.md)}px; /* de-facto theme default */
    --ddd-sidebar-width-lg: ${v(ae.lg)}px;

    --ddd-container-width-md: ${v(ue.md)}px;
    --ddd-container-width-lg: ${v(ue.lg)}px;

    --ddd-theme-content-width: var(--ddd-content-width-md);
    --ddd-theme-sidebar-width: var(--ddd-sidebar-width-md);
    --ddd-theme-container-width: var(--ddd-container-width-md);
    --ddd-theme-layout-gutter: var(--ddd-spacing-6);

    /* grid: column gap and per-item spacing for grid-plate and card grids */
    --ddd-grid-gap: var(--ddd-spacing-4);
    --ddd-grid-item-spacing: var(--ddd-spacing-4);

    /* ===========================================
       BORDER RADIUS
       Corner rounding for consistent shape language
       Usage: border-radius: var(--ddd-radius-md);
       =========================================== */
    --ddd-radius-0: 0px; /* Sharp corners */
    --ddd-radius-xs: 4px; /* Subtle rounding */
    --ddd-radius-sm: 8px; /* Small rounding */
    --ddd-radius-md: 12px; /* Medium rounding */
    --ddd-radius-lg: 16px; /* Large rounding */
    --ddd-radius-xl: 20px; /* Extra large rounding */
    --ddd-radius-rounded: 100px; /* Pill shape */
    --ddd-radius-circle: 100%; /* Perfect circle */

    /* ===========================================
       GRADIENTS
       Pre-defined gradient patterns for consistent theming
       Usage: background: var(--ddd-theme-default-gradient-navBar);
       =========================================== */
    --ddd-theme-default-gradient-navBar: linear-gradient(
      90deg,
      rgb(0, 30, 68) 0%,
      rgb(0, 30, 68) 31%,
      rgb(30, 64, 124) 76%,
      rgb(0, 3, 33) 100%
    );
    --ddd-theme-default-gradient-footer: linear-gradient(
      rgb(30, 64, 124) 0%,
      rgb(0, 30, 68) 65%,
      rgb(0, 30, 68) 100%
    );
    --ddd-theme-default-gradient-newsFeature: linear-gradient(
      360deg,
      rgb(30, 64, 124) 20%,
      rgb(0, 156, 222) 100%
    );
    --ddd-theme-default-gradient-buttons: linear-gradient(
      rgb(0, 156, 222) 0%,
      rgb(30, 64, 124) 85%
    );
    --ddd-theme-default-gradient-hero: linear-gradient(
      360deg,
      rgba(0, 30, 68, 0.8) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-hero2: linear-gradient(
      360deg,
      rgb(0, 30, 68) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-antihero: linear-gradient(
      180deg,
      rgba(0, 30, 68, 0.8) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-antihero2: linear-gradient(
      180deg,
      rgb(0, 30, 68) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );

    /* ===========================================
       ICON SIZING
       Standard icon dimensions for consistent UI
       Usage: width: var(--ddd-icon-md); height: var(--ddd-icon-md);
       =========================================== */
    --ddd-icon-4xs: 16px; /* Ultra-tiny icons (micro indicators, status dots) */
    --ddd-icon-3xs: 20px; /* Tiny icons (badges, indicators) */
    --ddd-icon-xxs: 24px; /* Small inline icons */
    --ddd-icon-xs: 32px; /* Default inline icons */
    --ddd-icon-sm: 40px; /* Button icons */
    --ddd-icon-md: 48px; /* Navigation icons */
    --ddd-icon-lg: 56px; /* Header icons */
    --ddd-icon-xl: 64px; /* Feature icons */
    --ddd-icon-2xl: 72px; /* Hero icons */
    --ddd-icon-3xl: 84px; /* Large decorative icons */
    --ddd-icon-4xl: 96px; /* Massive hero icons */

    /* ===========================================
       Z-INDEX SCALE
       Layering system for proper element stacking, lowest to highest.
       Each layer must sit above the one before it: a tooltip or popover
       opened from inside a modal has to render on top of that modal.
       Pick the token by what the element is, not by its number, and keep
       a deliberate order inside a layer with calc(var(--ddd-z-toast) + n).
       Role by role: docs/stacking-order.md
       Usage: z-index: var(--ddd-z-modal);
       =========================================== */
    --ddd-z-base: 0; /* Base layer */
    --ddd-z-dropdown: 100; /* Dropdown menus */
    --ddd-z-sticky: 200; /* Sticky positioned elements */
    --ddd-z-overlay: 300; /* Background overlays */
    --ddd-z-modal: 10000; /* Modal dialogs and critical UI */
    --ddd-z-tooltip: 10100; /* Tooltips and popovers, above modals */
    --ddd-z-toast: 100000000; /* Always on top: toasts and the system UI beside them */

    /* ===========================================
       OPACITY SCALE
       Standardized transparency values (base 4)
       Usage: opacity: var(--ddd-opacity-60);
       =========================================== */
    --ddd-opacity-0: 0; /* Fully transparent */
    --ddd-opacity-20: 0.2; /* Very light */
    --ddd-opacity-40: 0.4; /* Light */
    --ddd-opacity-60: 0.6; /* Medium */
    --ddd-opacity-80: 0.8; /* Strong */
    --ddd-opacity-100: 1; /* Fully opaque */

    /* ===========================================
       ANIMATION TIMING
       Standard animation and transition durations
       Usage: transition: all var(--ddd-duration-normal) var(--ddd-timing-ease);
       =========================================== */
    --ddd-duration-fast: 150ms; /* Quick interactions (2x speed) */
    --ddd-duration-normal: 300ms; /* Standard transitions */
    --ddd-duration-slow: 600ms; /* Slow transitions (1/2 speed) */
    --ddd-timing-ease: cubic-bezier(
      0.4,
      0,
      0.2,
      1
    ); /* Material design easing */
    /* easing by intent: things arriving decelerate, things leaving
       accelerate, emphasized is for larger moves that should feel deliberate */
    --ddd-timing-enter: cubic-bezier(
      0,
      0,
      0.2,
      1
    ); /* decelerate, elements entering */
    --ddd-timing-exit: cubic-bezier(
      0.4,
      0,
      1,
      1
    ); /* accelerate, elements leaving */
    --ddd-timing-emphasized: cubic-bezier(
      0.2,
      0,
      0,
      1
    ); /* large or deliberate moves */
    --ddd-timing-linear: linear; /* progress, spinners, continuous loops */
    /* for prefers-reduced-motion: near-zero rather than 0ms so transitionend
       still fires for code that waits on it */
    --ddd-duration-reduced: 0.01ms;

    /* ===========================================
       FOCUS SYSTEM
       Standardized focus indicators for accessibility
       Usage: outline: var(--ddd-focus-ring); outline-offset: var(--ddd-focus-offset);
       =========================================== */
    /* link blue on light surfaces, linkLight on dark ones: the dark blue
       ring is under 3:1 against dark pages (WCAG 1.4.11) */
    --ddd-focus-ring: 2px solid
      light-dark(
        var(--ddd-theme-default-link),
        var(--ddd-theme-default-linkLight)
      ); /* Focus ring style */
    --ddd-focus-offset: 2px; /* Focus ring offset distance */

    /* ===========================================
       TEXT FIELD HEIGHTS
       Standard heights for single-line inputs and selects;
       use as minimums for multi-line textareas
       Usage: height: var(--ddd-textfield-height-md);
       =========================================== */
    --ddd-textfield-height-sm: 40px; /* compact - clears the WCAG 2.5.8 AA 24px minimum */
    --ddd-textfield-height-md: 48px; /* default - 48px tap target, clears the WCAG 2.5.5 AAA 44px minimum */
    --ddd-textfield-height-lg: 56px; /* large - Material standard field height */

    /* ===========================================
       CONTROL SIZES AND TOUCH TARGETS
       Heights for buttons and other single-line controls. sm/md/lg match the
       text field heights so a button lines up with the field beside it.
       Interactive targets should never be smaller than --ddd-target-min.
       A control built to the touch target (a mobile menu button, a round
       footer button) takes --ddd-target-comfortable for its height, and for
       its width too when it is a square or a circle: 44px sits between sm
       and md, so it is named for what it is instead of a size letter.
       Usage: min-height: var(--ddd-control-height-md);
              min-width: var(--ddd-target-min);
              height: var(--ddd-target-comfortable, 44px);
       =========================================== */
    --ddd-control-height-xs: 32px; /* dense toolbars only */
    --ddd-control-height-sm: 40px; /* matches --ddd-textfield-height-sm */
    --ddd-control-height-md: 48px; /* default, matches --ddd-textfield-height-md */
    --ddd-control-height-lg: 56px; /* matches --ddd-textfield-height-lg */
    --ddd-target-min: 24px; /* WCAG 2.5.8 AA minimum target size */
    --ddd-target-comfortable: 44px; /* WCAG 2.5.5 AAA, preferred for touch; also the height of a control sized to the touch target */

    /* component tokens: a design system can say cards are square while
       buttons are pills. Each defaults to what the element used before the
       token existed, so nothing changes until a bridge maps one. Blocks
       with a deliberate design of their own (stop-note) have none. */
    --ddd-card-radius: var(--ddd-radius-xl);
    --ddd-card-padding: var(--ddd-surface-padding, var(--ddd-spacing-4));
    --ddd-card-border-width: var(--ddd-border-size-sm);
    --ddd-card-shadow: var(--ddd-boxShadow-sm);
    --ddd-card-background: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-control-radius: var(--ddd-radius-xs);
    /* control height has no DDD value: buttons size themselves by padding,
       as they always have. initial leaves it unset so var() fallbacks
       apply; a bridge sets it when its system fixes button height. */
    --ddd-control-height: initial;
    --ddd-tag-radius: var(--ddd-radius-rounded);

    /* ===========================================
       DENSITY (semantic spacing)
       Named roles for the spacing a design system tunes: surface padding,
       the gap between stacked blocks, inline gaps, control padding. Each
       defaults to the DDD scale step blocks already use, so nothing moves
       until a design system bridge answers it; the scales stay fixed.
       Usage: padding: var(--ddd-surface-padding);
              margin-block: var(--ddd-stack-gap);
       =========================================== */
    --ddd-surface-padding: var(
      --ddd-spacing-4
    ); /* cards, callouts, collapse bodies */
    --ddd-surface-padding-lg: var(
      --ddd-spacing-6
    ); /* hero and feature surfaces */
    --ddd-stack-gap: var(--ddd-spacing-4); /* space between stacked blocks */
    --ddd-inline-gap: var(
      --ddd-spacing-2
    ); /* icon and label, button groups, chips */
    --ddd-control-padding-inline: var(--ddd-spacing-4); /* buttons and inputs */

    /* ===========================================
       MEDIA CONTROL
       The round play / pause button laid over decorative background
       motion, such as a hero video. Motion that plays on its own for more
       than five seconds needs a visible way to stop it (WCAG 2.2.2).
       Usage: inline-size: var(--ddd-media-control-size);
              inset-inline-end: var(--ddd-media-control-inset);
       =========================================== */
    --ddd-media-control-size: var(--ddd-control-height-md);
    --ddd-media-control-bg: var(--ddd-theme-default-navy80);
    --ddd-media-control-bg-hover: var(--ddd-theme-default-nittanyNavy);
    --ddd-media-control-color: var(--ddd-theme-default-white);
    --ddd-media-control-border: 2px solid var(--ddd-theme-default-white65);
    --ddd-media-control-focus-ring: 3px solid
      var(--ddd-theme-default-keystoneYellow);
    --ddd-media-control-inset: var(--ddd-spacing-4);
    --ddd-media-control-radius: var(--ddd-radius-circle);

    /* ===========================================
       INTERACTION STATES
       Opacity of a state layer drawn over a control (usually currentColor)
       for hover / focus / pressed / selected, plus the disabled opacity.
       Disabled matches the 0.5 the monorepo already uses.
       Usage: opacity: var(--ddd-state-disabled-opacity);
       =========================================== */
    --ddd-state-hover-opacity: 0.08;
    --ddd-state-focus-opacity: 0.12;
    --ddd-state-pressed-opacity: 0.12;
    --ddd-state-selected-opacity: 0.16;
    --ddd-state-disabled-opacity: 0.5;

    /* ===========================================
       READING MEASURE
       Comfortable line lengths for running text, in characters.
       Usage: max-width: var(--ddd-theme-measure);
       Opt-in for authored content: data-measure (or data-measure="sm|md|lg")
       on a block of running text or on the container around it.
       =========================================== */
    --ddd-measure-sm: 45ch;
    --ddd-measure-md: 65ch; /* default for body copy */
    --ddd-measure-lg: 80ch;
    --ddd-theme-measure: var(--ddd-measure-md);

    /* ===========================================
       EYEBROW
       A short label above a heading (kicker). Mark it up as a p with
       data-eyebrow inside an hgroup with the heading, so it stays out of
       the document outline. Letter spacing is its own value because the
       --ddd-ls-* steps are tuned for mixed case and read tight in uppercase.
       On a dark surface, set --ddd-eyebrow-color to
       var(--ddd-eyebrow-color-on-dark).
       Usage: <p data-eyebrow>For the glory</p>
       =========================================== */
    --ddd-eyebrow-font-family: var(--ddd-font-navigation);
    --ddd-eyebrow-font-size: var(--ddd-font-size-4xs);
    --ddd-eyebrow-font-weight: var(--ddd-font-weight-bold);
    --ddd-eyebrow-letter-spacing: 0.12em;
    /* small uppercase labels (block type labels, chips, tags): half the
       eyebrow's tracking, for text that sits inside a component */
    --ddd-label-letter-spacing: 0.06em;
    --ddd-eyebrow-line-height: var(--ddd-lh-120);
    --ddd-eyebrow-text-transform: uppercase;
    --ddd-eyebrow-color: light-dark(
      var(--ddd-theme-default-beaverBlue),
      var(--ddd-theme-default-pughBlue)
    );
    --ddd-eyebrow-color-on-dark: var(--ddd-theme-default-pughBlue);
    --ddd-eyebrow-gap: var(--ddd-spacing-2);

    /* ===========================================
       ASPECT RATIOS
       Usage: aspect-ratio: var(--ddd-aspect-video);
       =========================================== */
    --ddd-aspect-video: 16 / 9;
    --ddd-aspect-standard: 4 / 3;
    --ddd-aspect-square: 1 / 1;

    /* ===========================================
       LOADING / SKELETON
       Placeholders shown while content loads, so the layout holds its shape
       and nothing jumps when the real content arrives. Put aria-busy="true"
       on the region and one role="status" line that says what is loading;
       the skeleton blocks themselves are presentational.
       Usage: <span data-skeleton="text"></span>
              <span data-skeleton="media"></span>
       =========================================== */
    --ddd-skeleton-base: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-slateGray)
    );
    --ddd-skeleton-shine: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      rgba(150, 190, 230, 0.25)
    );
    --ddd-skeleton-radius: var(--ddd-radius-xs);
    --ddd-skeleton-duration: 1.4s;
    --ddd-skeleton-text-height: 0.8em;

    /* ===========================================
       RANGE PIN LIFT
       The track of a scrubber bends up into a bump under its pin while
       the pin is grabbed (pointer down or keyboard focus), so you can see
       where you are and that you have hold of it, and on touch the bump
       shows above the fingertip. Space for the bump is always reserved so
       nothing jumps. For long-track scrubbers only (media seek bars), not
       short sliders, settings, or read-only progress.
       Usage: <simple-range-input lift></simple-range-input>
       A design system without a lift sets --ddd-range-lift-height and
       --ddd-range-lift-height-coarse to 0px.
       =========================================== */
    --ddd-range-lift-height: var(--ddd-spacing-3); /* fine pointers */
    --ddd-range-lift-height-coarse: var(
      --ddd-spacing-6
    ); /* touch: clears a fingertip */
    --ddd-range-lift-width: var(--ddd-spacing-16); /* width of the bump */
    --ddd-range-lift-rest: 0; /* share of the lift shown at rest, 0 to 1 */
    --ddd-range-lift-duration: var(--ddd-duration-fast); /* rise and settle */

    --simple-modal-content-container-color: light-dark(
      var(--ddd-primary-4),
      var(--ddd-accent-6)
    );
    --simple-modal-content-container-background: light-dark(
      var(--ddd-accent-6),
      var(--ddd-primary-4)
    );

    --simple-tooltip-opacity: 1;
    --simple-tooltip-delay-in: 0;
    --simple-tooltip-duration-in: 300ms;
    --simple-tooltip-duration-out: 0;
    --simple-tooltip-border-radius: 0;
    --simple-tooltip-font-size: var(--ddd-font-size-4xs);
  }
`,Wa=n`
  :root {
    color-scheme: light dark;
    scroll-behavior: smooth;
    font-family: var(--ddd-font-primary);
    font-size: var(--ddd-theme-body-font-size);
    font-weight: var(--ddd-font-weight-regular);
    letter-spacing: normal;
  }
  body.dark-mode .haxcms-theme-element,
  body.dark-mode {
    color-scheme: only dark;
  }
  /* a footnote whose element has not loaded (or never will) still reads as
     a note where it was written, instead of running into the sentence */
  a11y-footnote:not(:defined) {
    font-size: 0.85em;
  }
  a11y-footnote:not(:defined)::before {
    content: " [";
  }
  a11y-footnote:not(:defined)::after {
    content: "]";
  }
`,Pt=n`
  /* basic width operation, not great but not terrible */
  @media (min-width: 600px) {
    [data-width="25"] {
      width: 25%;
    }
    [data-width="50"] {
      width: 50%;
    }
    [data-width="75"] {
      width: 75%;
    }
    [data-width="100"] {
      width: 100%;
    }
  }

  /* Float positioning for larger devices */
  @media (min-width: 1440px) {
    [data-float-position="left"] {
      float: left;
      margin: var(--ddd-spacing-8) var(--ddd-spacing-8) 0 var(--ddd-spacing-4);
    }
    [data-float-position="right"] {
      float: right;
      margin: var(--ddd-spacing-8) var(--ddd-spacing-4) 0 var(--ddd-spacing-8);
    }
    [data-hax-ray][data-float-position]:focus-within::after,
    [data-hax-ray][data-float-position]:hover::after {
      content: "Floating item";
      position: absolute;
      white-space: nowrap;
      font-style: normal;
      position: absolute;
      padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
      color: var(--ddd-theme-font-color, var(--ddd-theme-default-white, #fff));
      background-color: var(--ddd-theme-default-info, rgba(175, 184, 193, 0.2));
      font-size: var(--ddd-theme-body-font-size);
      font-weight: var(--ddd-font-weight-regular);
      border-radius: var(--ddd-radius-xs);
      right: var(--ddd-spacing-4);
      left: unset;
      margin-top: -16px;
    }
    [data-hax-ray][data-float-position="left"]:focus-within::after,
    [data-hax-ray][data-float-position="left"]:hover::after {
      left: var(--ddd-spacing-4);
      right: unset;
    }
  }

  /* basic text operations, not DDD specific persay */
  [data-text-align="left"] {
    text-align: left;
  }
  [data-text-align="center"] {
    text-align: center;
  }
  [data-text-align="right"] {
    text-align: right;
  }
  [data-text-align="justify"] {
    text-align: justify;
  }
`,Ya=n`
  /* skeleton placeholders while content loads, see LOADING tokens */
  [data-skeleton] {
    display: block;
    background-color: var(--ddd-skeleton-base);
    background-image: linear-gradient(
      90deg,
      transparent 0%,
      var(--ddd-skeleton-shine) 50%,
      transparent 100%
    );
    background-size: 200% 100%;
    background-repeat: no-repeat;
    border-radius: var(--ddd-skeleton-radius);
    color: transparent;
    animation: ddd-skeleton var(--ddd-skeleton-duration) var(--ddd-timing-ease)
      infinite;
  }
  [data-skeleton="text"] {
    height: var(--ddd-skeleton-text-height);
    margin-block: calc((1lh - var(--ddd-skeleton-text-height)) / 2);
  }
  [data-skeleton="media"] {
    aspect-ratio: var(--ddd-aspect-video);
    max-width: 100%;
  }
  [data-skeleton="circle"] {
    aspect-ratio: var(--ddd-aspect-square);
    border-radius: var(--ddd-radius-circle);
  }
  @keyframes ddd-skeleton {
    from {
      background-position: 150% 0;
    }
    to {
      background-position: -50% 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-skeleton] {
      animation: none;
      background-image: none;
    }
  }
`,It=n`
  /* eyebrow: short uppercase label above a heading, see EYEBROW tokens */
  [data-eyebrow] {
    font-family: var(--ddd-eyebrow-font-family);
    font-size: var(--ddd-eyebrow-font-size);
    font-weight: var(--ddd-eyebrow-font-weight);
    letter-spacing: var(--ddd-eyebrow-letter-spacing);
    line-height: var(--ddd-eyebrow-line-height);
    text-transform: var(--ddd-eyebrow-text-transform);
    color: var(--ddd-eyebrow-color);
    margin: 0 0 var(--ddd-eyebrow-gap);
  }
  [data-eyebrow="slash"]::after {
    content: " //";
    opacity: var(--ddd-opacity-80);
  }
  [data-eyebrow] + :is(h1, h2, h3, h4, h5, h6) {
    margin-top: 0;
  }

  /* reading measure: opt-in cap on line length, see READING MEASURE tokens.
     On a block of running text it caps that block. On a container it caps
     the running text directly inside it; media, tables and grids keep the
     full width. Nothing is capped unless the attribute is set. */
  :is(p, ul, ol, dl, blockquote, h1, h2, h3, h4, h5, h6)[data-measure],
  [data-measure] > :is(p, ul, ol, dl, blockquote, h1, h2, h3, h4, h5, h6) {
    max-width: var(--ddd-theme-measure);
  }
  [data-measure="sm"] {
    --ddd-theme-measure: var(--ddd-measure-sm);
  }
  [data-measure="md"] {
    --ddd-theme-measure: var(--ddd-measure-md);
  }
  [data-measure="lg"] {
    --ddd-theme-measure: var(--ddd-measure-lg);
  }

  [data-primary] {
    --lowContrast-override: unset;
    --ddd-theme-bgContrast: unset;
    --ddd-theme-primary: var(--ddd-primary-0);
  }
  [data-primary="0"] {
    --ddd-theme-primary: var(--ddd-primary-0);
    --ddd-theme-on-primary: var(--ddd-primary-0-on);
    --lowContrast-override: var(--ddd-primary-0-on);
  }
  [data-primary="1"] {
    --ddd-theme-primary: var(--ddd-primary-1);
    --ddd-theme-on-primary: var(--ddd-primary-1-on);
    --ddd-theme-bgContrast: var(--ddd-primary-1-on);
  }
  [data-primary="2"] {
    --ddd-theme-primary: var(--ddd-primary-2);
    --ddd-theme-on-primary: var(--ddd-primary-2-on);
    --ddd-theme-bgContrast: var(--ddd-primary-2-on);
  }
  [data-primary="3"] {
    --ddd-theme-primary: var(--ddd-primary-3);
    --ddd-theme-on-primary: var(--ddd-primary-3-on);
    --ddd-theme-bgContrast: var(--ddd-primary-3-on);
  }
  [data-primary="4"] {
    --ddd-theme-primary: var(--ddd-primary-4);
    --ddd-theme-on-primary: var(--ddd-primary-4-on);
    --ddd-theme-bgContrast: var(--ddd-primary-4-on);
  }
  [data-primary="5"] {
    --ddd-theme-primary: var(--ddd-primary-5);
    --ddd-theme-on-primary: var(--ddd-primary-5-on);
    --lowContrast-override: var(--ddd-primary-5-on);
  }
  [data-primary="6"] {
    --ddd-theme-primary: var(--ddd-primary-6);
    --ddd-theme-on-primary: var(--ddd-primary-6-on);
    --ddd-theme-bgContrast: var(--ddd-primary-6-on);
  }
  [data-primary="7"] {
    --ddd-theme-primary: var(--ddd-primary-7);
    --ddd-theme-on-primary: var(--ddd-primary-7-on);
    --lowContrast-override: var(--ddd-primary-7-on);
  }
  [data-primary="8"] {
    --ddd-theme-primary: var(--ddd-primary-8);
    --ddd-theme-on-primary: var(--ddd-primary-8-on);
    --lowContrast-override: var(--ddd-primary-8-on);
  }
  [data-primary="9"] {
    --ddd-theme-primary: var(--ddd-primary-9);
    --ddd-theme-on-primary: var(--ddd-primary-9-on);
    --lowContrast-override: var(--ddd-primary-9-on);
  }
  [data-primary="10"] {
    --ddd-theme-primary: var(--ddd-primary-10);
    --ddd-theme-on-primary: var(--ddd-primary-10-on);
    --lowContrast-override: var(--ddd-primary-10-on);
  }
  [data-primary="11"] {
    --ddd-theme-primary: var(--ddd-primary-11);
    --ddd-theme-on-primary: var(--ddd-primary-11-on);
    --ddd-theme-bgContrast: var(--ddd-primary-11-on);
  }
  [data-primary="12"] {
    --ddd-theme-primary: var(--ddd-primary-12);
    --ddd-theme-on-primary: var(--ddd-primary-12-on);
    --lowContrast-override: var(--ddd-primary-12-on);
  }
  [data-primary="13"] {
    --ddd-theme-primary: var(--ddd-primary-13);
    --ddd-theme-on-primary: var(--ddd-primary-13-on);
    --ddd-theme-bgContrast: var(--ddd-primary-13-on);
  }
  [data-primary="14"] {
    --ddd-theme-primary: var(--ddd-primary-14);
    --ddd-theme-on-primary: var(--ddd-primary-14-on);
    --lowContrast-override: var(--ddd-primary-14-on);
  }
  [data-primary="15"] {
    --ddd-theme-primary: var(--ddd-primary-15);
    --ddd-theme-on-primary: var(--ddd-primary-15-on);
    --lowContrast-override: var(--ddd-primary-15-on);
  }
  [data-primary="16"] {
    --ddd-theme-primary: var(--ddd-primary-16);
    --ddd-theme-on-primary: var(--ddd-primary-16-on);
    --lowContrast-override: var(--ddd-primary-16-on);
  }
  [data-primary="17"] {
    --ddd-theme-primary: var(--ddd-primary-17);
    --ddd-theme-on-primary: var(--ddd-primary-17-on);
    --lowContrast-override: var(--ddd-primary-17-on);
  }
  [data-primary="18"] {
    --ddd-theme-primary: var(--ddd-primary-18);
    --ddd-theme-on-primary: var(--ddd-primary-18-on);
    --lowContrast-override: var(--ddd-primary-18-on);
  }
  [data-primary="19"] {
    --ddd-theme-primary: var(--ddd-primary-19);
    --ddd-theme-on-primary: var(--ddd-primary-19-on);
    --ddd-theme-bgContrast: var(--ddd-primary-19-on);
  }
  [data-primary="20"] {
    --ddd-theme-primary: var(--ddd-primary-20);
    --ddd-theme-on-primary: var(--ddd-primary-20-on);
    --ddd-theme-bgContrast: var(--ddd-primary-20-on);
  }
  [data-primary="21"] {
    --ddd-theme-primary: var(--ddd-primary-21);
    --ddd-theme-on-primary: var(--ddd-primary-21-on);
    --lowContrast-override: var(--ddd-primary-21-on);
  }
  [data-primary="22"] {
    --ddd-theme-primary: var(--ddd-primary-22);
    --ddd-theme-on-primary: var(--ddd-primary-22-on);
    --ddd-theme-bgContrast: var(--ddd-primary-22-on);
  }
  [data-primary="23"] {
    --ddd-theme-primary: var(--ddd-primary-23);
    --ddd-theme-on-primary: var(--ddd-primary-23-on);
    --ddd-theme-bgContrast: var(--ddd-primary-23-on);
  }
  [data-primary="24"] {
    --ddd-theme-primary: var(--ddd-primary-24);
    --ddd-theme-on-primary: var(--ddd-primary-24-on);
    --ddd-theme-bgContrast: var(--ddd-primary-24-on);
  }
  [data-primary="25"] {
    --ddd-theme-primary: var(--ddd-primary-25);
    --ddd-theme-on-primary: var(--ddd-primary-25-on);
    --ddd-theme-bgContrast: var(--ddd-primary-25-on);
  }

  /* accent color */
  [data-accent] {
    --ddd-theme-colorContrast: black;
  }
  [data-accent="0"] {
    --ddd-theme-accent: var(--ddd-accent-0);
  }
  [data-accent="1"] {
    --ddd-theme-accent: var(--ddd-accent-1);
  }
  [data-accent="2"] {
    --ddd-theme-accent: var(--ddd-accent-2);
  }
  [data-accent="3"] {
    --ddd-theme-accent: var(--ddd-accent-3);
  }
  [data-accent="4"] {
    --ddd-theme-accent: var(--ddd-accent-4);
  }
  [data-accent="5"] {
    --ddd-theme-accent: var(--ddd-accent-5);
  }
  [data-accent="6"] {
    --ddd-theme-accent: var(--ddd-accent-6);
  }
  [data-accent="7"] {
    --ddd-theme-accent: var(--ddd-accent-7);
  }
  [data-accent="8"] {
    --ddd-theme-accent: var(--ddd-accent-8);
  }
  [data-accent="9"] {
    --ddd-theme-accent: var(--ddd-accent-9);
  }
  [data-accent="10"] {
    --ddd-theme-accent: var(--ddd-accent-10);
  }
  [data-accent="11"] {
    --ddd-theme-accent: var(--ddd-accent-11);
  }
  [data-accent="12"] {
    --ddd-theme-accent: var(--ddd-accent-12);
  }
  [data-accent="13"] {
    --ddd-theme-accent: var(--ddd-accent-13);
  }
  [data-accent="14"] {
    --ddd-theme-accent: var(--ddd-accent-14);
  }

  [data-primary="19"][data-accent="11"],
  [data-primary="11"][data-accent="11"] {
    --lowContrast-override: black;
  }

  /* font family */

  [data-font-family="primary"] {
    font-family: var(--ddd-font-primary);
  }
  [data-font-family="secondary"] {
    font-family: var(--ddd-font-secondary);
  }
  [data-font-family="navigation"] {
    font-family: var(--ddd-font-navigation);
  }

  /* font weight */

  [data-font-weight="light"] {
    font-weight: var(--ddd-font-weight-light);
  }
  [data-font-weight="regular"] {
    font-weight: var(--ddd-font-weight-regular);
  }
  [data-font-weight="medium"] {
    font-weight: var(--ddd-font-weight-medium);
  }
  [data-font-weight="bold"] {
    font-weight: var(--ddd-font-weight-bold);
  }
  [data-font-weight="black"] {
    font-weight: var(--ddd-font-weight-black);
  }

  /* font size */
  /* normal line height if we are letting use mess w/ font size */
  [data-font-size] {
    line-height: normal;
  }
  [data-font-size="6xs"] {
    font-size: var(--ddd-font-size-6xs);
  }
  [data-font-size="5xs"] {
    font-size: var(--ddd-font-size-5xs);
  }
  [data-font-size="4xs"] {
    font-size: var(--ddd-font-size-4xs);
  }
  [data-font-size="3xs"] {
    font-size: var(--ddd-font-size-3xs);
  }
  [data-font-size="xxs"] {
    font-size: var(--ddd-font-size-xxs);
  }
  [data-font-size="xs"] {
    font-size: var(--ddd-font-size-xs);
  }
  [data-font-size="s"] {
    font-size: var(--ddd-font-size-s);
  }
  [data-font-size="ms"] {
    font-size: var(--ddd-font-size-ms);
  }
  [data-font-size="m"] {
    font-size: var(--ddd-font-size-m);
  }
  [data-font-size="ml"] {
    font-size: var(--ddd-font-size-ml);
  }
  [data-font-size="l"] {
    font-size: var(--ddd-font-size-l);
  }
  [data-font-size="xl"] {
    font-size: var(--ddd-font-size-xl);
  }
  [data-font-size="xxl"] {
    font-size: var(--ddd-font-size-xxl);
  }
  [data-font-size="3xl"] {
    font-size: var(--ddd-font-size-3xl);
  }
  [data-font-size="4xl"] {
    font-size: var(--ddd-font-size-4xl);
  }
  [data-font-size="type1-s"] {
    font-size: var(--ddd-font-size-type1-s);
  }
  [data-font-size="type1-m"] {
    font-size: var(--ddd-font-size-type1-m);
  }
  [data-font-size="type1-l"] {
    font-size: var(--ddd-font-size-type1-l);
  }
  /* padding spacing in content, only apply above small screens */
  @media (min-width: 600px) {
    [data-design-treatment="bg"][data-padding="xs"],
    [data-accent][data-padding="xs"],
    [data-padding="xs"] {
      padding: var(--ddd-spacing-2);
    }
    [data-design-treatment="bg"][data-padding="s"],
    [data-accent][data-padding="s"],
    [data-padding="s"] {
      padding: var(--ddd-spacing-4);
    }
    [data-design-treatment="bg"][data-padding="m"],
    [data-accent][data-padding="m"],
    [data-padding="m"] {
      padding: var(--ddd-spacing-8);
    }
    [data-design-treatment="bg"][data-padding="l"],
    [data-accent][data-padding="l"],
    [data-padding="l"] {
      padding: var(--ddd-spacing-12);
    }
    [data-design-treatment="bg"][data-padding="xl"],
    [data-accent][data-padding="xl"],
    [data-padding="xl"] {
      padding: var(--ddd-spacing-16);
    }
    /* margin spacing */
    [data-margin="center"] {
      margin-left: auto;
      margin-right: auto;
    }
    [data-margin="xs"] {
      margin: var(--ddd-spacing-2);
    }
    [data-margin="s"] {
      margin: var(--ddd-spacing-4);
    }
    [data-margin="m"] {
      margin: var(--ddd-spacing-8);
    }
    [data-margin="l"] {
      margin: var(--ddd-spacing-12);
    }
    [data-margin="xl"] {
      margin: var(--ddd-spacing-16);
    }
  }

  /* border width */
  p[data-border],
  blockquote[data-border],
  ol[data-border],
  ul[data-border],
  div[data-border] [data-border] {
    border-color: var(--ddd-theme-primary);
  }
  [data-border="xs"] {
    border: var(--ddd-border-xs);
    --ddd-theme-border-size: var(--ddd-border-size-xs);
  }
  [data-border="sm"] {
    border: var(--ddd-border-sm);
    --ddd-theme-border-size: var(--ddd-border-size-sm);
  }
  [data-border="md"] {
    border: var(--ddd-border-md);
    --ddd-theme-border-size: var(--ddd-border-size-md);
  }
  [data-border="lg"] {
    border: var(--ddd-border-lg);
    --ddd-theme-border-size: var(--ddd-border-size-lg);
  }

  /* border-radius */
  [data-border-radius="xs"] {
    border-radius: var(--ddd-radius-xs);
  }
  [data-border-radius="sm"] {
    border-radius: var(--ddd-radius-sm);
  }
  [data-border-radius="md"] {
    border-radius: var(--ddd-radius-md);
  }
  [data-border-radius="lg"] {
    border-radius: var(--ddd-radius-lg);
  }
  [data-border-radius="xl"] {
    border-radius: var(--ddd-radius-xl);
  }

  /* box-shadow */
  [data-box-shadow="sm"] {
    box-shadow: var(--ddd-boxShadow-sm);
  }
  [data-box-shadow="md"] {
    box-shadow: var(--ddd-boxShadow-md);
  }
  [data-box-shadow="lg"] {
    box-shadow: var(--ddd-boxShadow-lg);
  }
  [data-box-shadow="xl"] {
    box-shadow: var(--ddd-boxShadow-xl);
  }
`,Gt=[n`
    ${Pt}${It}
  `,...Ft],Bt=n`
  /* helper class for accessibility of screen reader only content;
     lives here so every DDDSuper-based element ships it through
     super.styles without a separate styles-package import */
  .sr-only {
    position: absolute;
    left: -10000px;
    inset-inline-start: -10000px;
    inset-inline-end: initial;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--ddd-font-heading, var(--ddd-font-primary));
    font-weight: var(--ddd-font-weight-bold);
    line-height: normal;
    letter-spacing: normal;
  }

  h1 {
    margin: var(--ddd-spacing-12) 0 var(--ddd-spacing-8);
  }
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: var(--ddd-spacing-8) 0 var(--ddd-spacing-4);
    padding: 0;
  }
  h1 + h2,
  h1 + h3,
  h1 + h4,
  h1 + h5,
  h1 + h6,
  h2 + h3,
  h2 + h4,
  h2 + h5,
  h2 + h6,
  h3 + h4,
  h3 + h5,
  h3 + h6,
  h4 + h5,
  h4 + h6,
  h5 + h6 {
    margin-top: 0;
  }
  h1 {
    font-size: var(--ddd-theme-h1-font-size);
  }
  h2 {
    font-size: var(--ddd-theme-h2-font-size);
  }
  h3 {
    font-size: var(--ddd-theme-h3-font-size);
  }
  h4 {
    font-size: var(--ddd-theme-h4-font-size);
  }
  h5 {
    font-size: var(--ddd-theme-h5-font-size);
  }
  h6 {
    font-size: var(--ddd-theme-h6-font-size);
  }
  h1 + p,
  h2 + p,
  h3 + p,
  h4 + p,
  h5 + p,
  h6 + p {
    margin-top: 0;
  }
  p {
    margin: var(--ddd-spacing-6) 0;
  }
  dl {
    padding: var(--ddd-spacing-6);
    margin: 0;
    border: var(--ddd-border-sm);
    display: block;
    min-height: inherit;
  }
  dt {
    font-weight: var(--ddd-font-weight-bold);
    font-size: var(--ddd-theme-h6-font-size);
    display: block;
    min-height: inherit;
    padding: var(--ddd-spacing-1);
  }
  dd {
    margin-bottom: var(--ddd-spacing-4);
    margin-inline-start: var(--ddd-spacing-8);
    display: block;
    min-height: inherit;
    padding: var(--ddd-spacing-1);
  }

  p[data-accent],
  blockquote[data-accent],
  ol[data-accent],
  ul[data-accent],
  div[data-accent] {
    color: light-dark(currentcolor, var(--ddd-theme-colorContrast));
    border: var(--ddd-border-sm);
    border-color: var(--ddd-theme-primary);
    border-width: var(--ddd-theme-border-size);
    background-color: var(--ddd-theme-accent);
  }
  p[data-accent]:not([data-padding]),
  blockquote[data-accent]:not([data-padding]),
  ol[data-accent]:not([data-padding]),
  ul[data-accent]:not([data-padding]),
  div[data-accent]:not([data-padding]),
  p[data-border]:not([data-padding]),
  blockquote[data-border]:not([data-padding]),
  ol[data-border]:not([data-padding]),
  ul[data-border]:not([data-padding]),
  div[data-border]:not([data-padding]) {
    padding: var(--ddd-surface-padding-lg, var(--ddd-spacing-6));
  }
  /* room for the markers inside an accent box; the :is() matches the
     specificity of the surface padding rules above so this wins whether or
     not the list sets data-padding */
  ol[data-accent]:is([data-padding], :not([data-padding])),
  ul[data-accent]:is([data-padding], :not([data-padding])) {
    padding-inline-start: var(--ddd-spacing-9);
  }
  /* p uniformity but ignore if either is in a slot */
  p:not([slot]) + p:not([slot]) {
    margin-top: 0;
  }

  /* heading presets */
  h1.type1 {
    font-size: var(--ddd-font-size-type1-s);
    font-weight: var(--ddd-font-weight-black);
    display: flex;
    text-align: center;
    justify-content: center;
    width: 100%;
    color: var(--ddd-theme-default-white);
    flex-wrap: nowrap;
    overflow-wrap: normal;
    text-wrap: wrap;
  }
  @media (min-width: 768px) {
    h1.type1 {
      font-size: var(--ddd-font-size-type1-m);
    }
  }
  @media (min-width: 1080px) {
    h1.type1 {
      font-size: var(--ddd-font-size-type1-l);
    }
  }

  h2.type2 {
    font-size: var(--ddd-font-size-4xl);
    color: var(--ddd-theme-default-beaverBlue);
  }
  .h2 > hr {
    width: 84px;
    border-width: 4px;
    margin-top: var(--ddd-spacing-6);
  }
  h2.type3 {
    font-size: var(--ddd-font-size-xxl);
    color: var(--ddd-theme-default-nittanyNavy);
  }

  a,
  a:any-link,
  a:-webkit-any-link {
    line-break: auto;
    font-weight: var(--ddd-font-weight-bold);
    text-decoration: none;
    background-color: var(--ddd-theme-accent);
  }
  body a,
  body a:any-link,
  body a:-webkit-any-link {
    color: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-colorContrast, var(--ddd-theme-default-linkLight))
    );
  }
  @media (prefers-color-scheme: dark) {
    body a,
    body a:any-link,
    body a:-webkit-any-link {
      text-decoration: underline;
    }
  }
  body.dark-mode a,
  body.dark-mode a:any-link,
  body.dark-mode a:-webkit-any-link {
    text-decoration: underline;
  }
  a:hover {
    text-decoration: underline;
    cursor: pointer;
  }

  thead[data-primary] tr th {
    background-color: var(--ddd-theme-primary);
    color: var(--lowContrast-override, var(--ddd-theme-bgContrast, inherit));
    border-color: inherit;
  }

  table[data-primary] tbody > tr:nth-child(odd),
  table[data-primary] > tr:nth-child(odd) {
    background-color: var(--ddd-theme-primary);
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, inherit));
  }

  thead,
  tbody,
  tfoot,
  tr,
  td,
  th {
    padding: inherit;
    border-color: inherit !important;
  }

  thead,
  tbody,
  tfoot,
  tr,
  td,
  th {
    font-size: var(--ddd-theme-body-font-size);
    font-family: var(--ddd-font-primary);
    border: 1px solid;
  }
  table {
    border-collapse: collapse;
  }
  ul,
  ol {
    font-size: var(--ddd-theme-body-font-size);
    display: flex;
    flex-flow: column;
    gap: var(--ddd-spacing-3);
    font-family: var(--ddd-font-primary);
    margin: 0 0 var(--ddd-spacing-6) 0;
  }
  /** can't override margin requirements when in a more specific context **/
  grid-plate ul,
  grid-plate ol {
    margin: var(--grid-plate-item-padding, 16px);
    padding: var(--grid-plate-item-padding, 16px);
  }
  ul.link-list {
    list-style: none;
  }
  ul.link-list li::after {
    content: url('data:image/svg+xml; utf8, <svg style="width:32px;height:32px;" fill="%23005fa9" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="%23005fa9" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>');
    height: calc(var(--ddd-theme-body-font-size) + 2px);
    width: calc(var(--ddd-theme-body-font-size) + 2px);
    display: inline-block;
    position: relative;
    bottom: calc(-1 * var(--ddd-spacing-1));
    left: 0px;
  }
`,Xe=n`
  /* Reading list: a framed list with numbered circles (ol), dots (ul) and
     a PDF tag on links to PDF files. Two ways to apply it, sharing the
     same rules:
     1. a list placed right after a heading marked with the Read
        instructional action (original authoring pattern, no list markup)
     2. data-design-treatment="reading-required" or "reading-optional"
        on the ul / ol itself (style guide presets of the same names).
     The visible label is the authored heading before the list, so it is
     real, translatable text and not CSS generated content.
     Optional reading is told apart from required by a dashed frame and
     outlined markers, not by colour. */
  [data-instructional-action="read"] + ol,
  [data-instructional-action="read"] + ul,
  ol[data-design-treatment="reading-required"],
  ul[data-design-treatment="reading-required"],
  ol[data-design-treatment="reading-optional"],
  ul[data-design-treatment="reading-optional"] {
    list-style: none;
    counter-reset: ddd-reading;
    gap: 0;
    padding-block: var(--ddd-spacing-1);
    padding-inline: var(--ddd-spacing-4);
    border: var(--ddd-border-xs);
    border-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
    border-radius: var(--ddd-radius-md);
  }
  [data-instructional-action="read"] + ol > li,
  [data-instructional-action="read"] + ul > li,
  ol[data-design-treatment="reading-required"] > li,
  ul[data-design-treatment="reading-required"] > li,
  ol[data-design-treatment="reading-optional"] > li,
  ul[data-design-treatment="reading-optional"] > li {
    counter-increment: ddd-reading;
    position: relative;
    padding-block: var(--ddd-spacing-3);
    padding-inline-start: var(--ddd-spacing-10);
    border-bottom: var(--ddd-border-xs);
    border-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
  }
  [data-instructional-action="read"] + ol > li:last-child,
  [data-instructional-action="read"] + ul > li:last-child,
  ol[data-design-treatment="reading-required"] > li:last-child,
  ul[data-design-treatment="reading-required"] > li:last-child,
  ol[data-design-treatment="reading-optional"] > li:last-child,
  ul[data-design-treatment="reading-optional"] > li:last-child {
    border-bottom: none;
  }
  [data-instructional-action="read"] + ol > li::before,
  [data-instructional-action="read"] + ul > li::before,
  ol[data-design-treatment="reading-required"] > li::before,
  ul[data-design-treatment="reading-required"] > li::before,
  ol[data-design-treatment="reading-optional"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    content: counter(ddd-reading);
    position: absolute;
    inset-inline-start: 0;
    top: var(--ddd-spacing-3);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--ddd-icon-xxs);
    height: var(--ddd-icon-xxs);
    border-radius: var(--ddd-radius-circle);
    font-family: var(--ddd-font-navigation);
    font-size: var(--ddd-font-size-4xs);
    font-weight: var(--ddd-font-weight-bold);
    background-color: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    color: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-potentialMidnight)
    );
  }
  [data-instructional-action="read"] + ul > li::before,
  ul[data-design-treatment="reading-required"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    content: "";
    width: var(--ddd-spacing-2);
    height: var(--ddd-spacing-2);
    top: calc(var(--ddd-spacing-3) + 0.6em);
    inset-inline-start: var(--ddd-spacing-2);
  }
  /* optional reading: dashed frame and outlined (not filled) markers */
  ol[data-design-treatment="reading-optional"],
  ul[data-design-treatment="reading-optional"] {
    border-style: dashed;
    border-color: var(--ddd-theme-default-limestoneGray);
  }
  ol[data-design-treatment="reading-optional"] > li,
  ul[data-design-treatment="reading-optional"] > li {
    border-bottom-style: dashed;
  }
  ol[data-design-treatment="reading-optional"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    background-color: transparent;
    border: var(--ddd-border-sm);
    border-color: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-slateLight)
    );
    color: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-slateLight)
    );
  }
  ul[data-design-treatment="reading-optional"] > li::before {
    width: var(--ddd-spacing-3);
    height: var(--ddd-spacing-3);
    top: calc(var(--ddd-spacing-3) + 0.5em);
  }
  [data-instructional-action="read"] + ol a[href$=".pdf" i]::after,
  [data-instructional-action="read"] + ul a[href$=".pdf" i]::after,
  ol[data-design-treatment^="reading-"] a[href$=".pdf" i]::after,
  ul[data-design-treatment^="reading-"] a[href$=".pdf" i]::after {
    content: "PDF";
    display: inline-block;
    margin-inline-start: var(--ddd-spacing-2);
    padding: 0 var(--ddd-spacing-1);
    border: var(--ddd-border-xs);
    border-radius: var(--ddd-radius-xs);
    font-family: var(--ddd-font-navigation);
    font-size: var(--ddd-font-size-4xs);
    font-weight: var(--ddd-font-weight-bold);
    vertical-align: middle;
  }
`,Ut=n`
  /* embedded media never pushes past the content column */
  iframe {
    max-width: 100%;
  }
  ul li,
  ol li {
    font-size: var(--ddd-theme-body-font-size);
  }
  ul li::marker,
  ol li::marker {
    unicode-bidi: isolate;
    font-variant-numeric: tabular-nums;
    text-transform: none;
    text-indent: 0px;
    text-align: start;
    text-align-last: start;
  }
  ul {
    list-style-type: square;
  }
  ol {
    list-style-type: decimal;
  }
  ul[data-design-treatment="disc"],
  ul[data-design-treatment="list-disc"],
  ul[type="disc"] {
    list-style-type: disc;
  }
  ul[data-design-treatment="circle"],
  ul[data-design-treatment="list-circle"],
  ul[type="circle"] {
    list-style-type: circle;
  }
  ul[data-design-treatment="square"],
  ul[data-design-treatment="list-square"],
  ul[type="square"] {
    list-style-type: square;
  }
  ol[data-design-treatment="decimal"],
  ol[data-design-treatment="list-decimal"],
  ol[type="1"] {
    list-style-type: decimal;
  }
  ol[data-design-treatment="decimal-leading-zero"],
  ol[data-design-treatment="list-decimal-leading-zero"],
  ol[type="01"] {
    list-style-type: decimal-leading-zero;
  }
  ol[data-design-treatment="lower-alpha"],
  ol[data-design-treatment="list-lower-alpha"],
  ol[type="a"] {
    list-style-type: lower-alpha;
  }
  ol[data-design-treatment="upper-alpha"],
  ol[data-design-treatment="list-upper-alpha"],
  ol[type="A"] {
    list-style-type: upper-alpha;
  }
  ol[data-design-treatment="lower-roman"],
  ol[data-design-treatment="list-lower-roman"],
  ol[type="i"] {
    list-style-type: lower-roman;
  }
  ol[data-design-treatment="upper-roman"],
  ol[data-design-treatment="list-upper-roman"],
  ol[type="I"] {
    list-style-type: upper-roman;
  }
  /* wider markers (iii., VIII., 01.) need more room than the default
     indent so they stay inside the list's box */
  ol[data-design-treatment="lower-roman"],
  ol[data-design-treatment="list-lower-roman"],
  ol[type="i"],
  ol[data-design-treatment="decimal-leading-zero"],
  ol[data-design-treatment="list-decimal-leading-zero"],
  ol[type="01"] {
    padding-inline-start: var(--ddd-spacing-14);
  }
  ol[data-design-treatment="upper-roman"],
  ol[data-design-treatment="list-upper-roman"],
  ol[type="I"] {
    padding-inline-start: var(--ddd-spacing-16);
  }
  /* markers: palette, then theme primary; a list that picks its own
     data-primary keeps it */
  ul li::marker {
    color: var(
      --lowContrast-override,
      var(
        --ddd-palette-marker,
        var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
      )
    );
  }
  ol li::marker {
    color: var(--lowContrast-override, var(--ddd-palette-marker, inherit));
  }
  ul li li::marker,
  ol li li::marker {
    color: var(
      --lowContrast-override,
      var(
        --ddd-palette-secondary,
        var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
      )
    );
  }
  ul[data-primary] li::marker,
  ol[data-primary] li::marker {
    color: var(
      --lowContrast-override,
      var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
    );
  }
  blockquote {
    font-family: var(--ddd-font-primary);
    font-size: var(--ddd-theme-body-font-size);
    font-style: italic;
    border-left: var(--ddd-spacing-1) solid
      var(--ddd-palette-accent, var(--ddd-theme-primary));
    padding-left: var(--ddd-spacing-6);
    padding-bottom: var(--ddd-spacing-2);
    margin: var(--ddd-spacing-9) 0 var(--ddd-spacing-9) var(--ddd-spacing-10);
    line-height: var(--ddd-lh-150);
  }
  blockquote[data-primary] {
    border-left-color: var(--ddd-theme-primary);
  }
  hr {
    display: block;
    border: none;
    border-color: var(--ddd-theme-primary);
    border-top-width: var(--ddd-theme-header-border-thickness);
    border-top-style: solid;
    margin: 0 auto;
    padding: 0;
  }

  .h-invert {
    background-color: var(--ddd-theme-primary);
    color: var(--ddd-theme-bgContrast);
  }

  /** smooth transitions in hax when applying these design system attributes */
  [data-hax-ray][data-design-treatment],
  [data-hax-ray][data-accent],
  [data-hax-ray][data-primary],
  [data-hax-ray][data-padding],
  [data-hax-ray][data-margin],
  [data-hax-ray][data-width] {
    transition:
      padding var(--ddd-duration-normal, 0.3s) ease-in-out,
      margin var(--ddd-duration-normal, 0.3s) ease-in-out,
      border var(--ddd-duration-normal, 0.3s) ease-in-out,
      color var(--ddd-duration-normal, 0.3s) ease-in-out,
      width var(--ddd-duration-normal, 0.3s) ease-in-out,
      box-shadow var(--ddd-duration-normal, 0.3s) ease-in-out,
      border-radius var(--ddd-duration-normal, 0.3s) ease-in-out,
      background-color var(--ddd-duration-normal, 0.3s) ease-in-out;
  }

  /* treatment lines and instructional icons: palette, then theme primary;
     an element that picks its own data-primary keeps it */
  [data-design-treatment],
  [data-instructional-action] {
    --ddd-treatment-accent: var(
      --ddd-palette-accent,
      var(--ddd-theme-primary, var(--ddd-primary-0))
    );
  }
  [data-design-treatment][data-primary],
  [data-instructional-action][data-primary] {
    --ddd-treatment-accent: var(--ddd-theme-primary, var(--ddd-primary-0));
  }
  /* the action icon: palette chip, then theme primary, then the colour of
     the action type */
  [data-instructional-action] {
    --ddd-instructional-icon: var(
      --ddd-palette-chip,
      var(--ddd-theme-primary, var(--instructional-action-color, blue))
    );
  }
  [data-instructional-action][data-primary] {
    --ddd-instructional-icon: var(
      --ddd-theme-primary,
      var(--instructional-action-color, blue)
    );
  }
  [data-design-treatment="vert"] {
    border-bottom: none;
    border-left: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    padding-left: var(--ddd-spacing-3);
  }

  [data-design-treatment="horz-10p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-10p
    );
  }
  [data-design-treatment="horz-25p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-25p
    );
  }
  [data-design-treatment="horz-50p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-50p
    );
  }
  [data-design-treatment="horz-full"] {
    --ddd-theme-header-border-treatment: calc(
      var(--ddd-theme-header-border-treatment-full) - 32px
    );
  }
  [data-instructional-action][data-design-treatment="horz-full"] {
    --ddd-theme-header-border-treatment: calc(
      var(--ddd-theme-header-border-treatment-full) - 32px - 40px
    );
  }
  [data-design-treatment="horz-md"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-md
    );
  }
  [data-design-treatment="horz-lg"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-lg
    );
  }

  [data-design-treatment^="horz"]::after {
    content: "";
    transition: width var(--ddd-duration-normal, 0.3s) ease-in-out;
    width: var(--ddd-theme-header-border-treatment);
    border-bottom: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    height: 0;
    display: block;
    padding-top: var(--ddd-spacing-2);
  }
  /** hack for compatibility with .haxcms-copyable */
  .haxcms-copyable[data-design-treatment^="horz"]::after {
    float: none;
  }

  [data-instructional-action][data-design-treatment^="horz"]::after {
    content: "";
    width: var(--ddd-theme-header-border-treatment);
    border-bottom: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    height: 0;
    display: block;
    position: relative;
    bottom: 12px;
    left: 32px;
    margin-left: var(--ddd-spacing-3);
  }

  [data-design-treatment="bg"] {
    background-color: var(--ddd-theme-primary, var(--ddd-primary-0));
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, black));
    padding: var(--ddd-spacing-3);
  }

  [data-instructional-action][data-design-treatment="bg"] {
    padding: var(--ddd-spacing-2);
  }

  [data-instructional-action][data-design-treatment="bg"]::before {
    background-color: var(--ddd-theme-bgContrast, black);
    margin-right: var(--ddd-spacing-3);
    margin-left: var(--ddd-spacing-1);
  }

  [data-instructional-action]::before {
    content: "";
    display: inline-flex;
    position: relative;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px 0 0;
    margin: 8px 4px 0 0;
    z-index: 2;
    background-color: var(
      --lowContrast-override,
      var(--ddd-instructional-icon)
    );
    mask-repeat: no-repeat;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-size: contain;
    height: var(--ddd-icon-sm);
    width: var(--ddd-icon-sm);
  }

  [data-design-treatment] {
    transition:
      var(--ddd-duration-normal, 0.3s) ease-in-out margin,
      var(--ddd-duration-normal, 0.3s) ease-in-out background-color,
      var(--ddd-duration-normal, 0.3s) ease-in-out padding,
      var(--ddd-duration-normal, 0.3s) ease-in-out border;
  }

  [data-accent] [data-design-treatment^="dropCap"] {
    min-height: calc(
      (var(--initialLetter) * var(--ddd-theme-body-font-size) + 20px)
    );
  }

  /* A drop cap sinks --initialLetter lines into its block, so the block is
     at least that many lines tall (1lh is one line of the block's own
     line-height) and contains the letter even when the text is shorter.
     flow-root also contains the floated letter browsers without
     initial-letter get from .dropCap-noSupport below. */
  [data-design-treatment^="dropCap"] {
    --initialLetter: 6;
    display: flow-root;
    min-height: calc(
      var(--initialLetter) * var(--ddd-theme-body-font-size) * 1.5
    );
    min-height: calc(var(--initialLetter) * 1lh);
  }

  [data-design-treatment^="dropCap"]::first-letter {
    -webkit-initial-letter: var(--initialLetter);
    text-transform: uppercase;
    initial-letter: var(--initialLetter);
    color: var(--ddd-theme-primary, currentColor);
    font-weight: var(--ddd-font-weight-bold);
    margin-right: var(--ddd-spacing-3);
    padding: 0 var(--ddd-spacing-1);
  }
  [data-design-treatment="dropCap-xs"] {
    --initialLetter: 2;
  }

  [data-design-treatment="dropCap-sm"] {
    --initialLetter: 4;
  }

  [data-design-treatment="dropCap-md"] {
    --initialLetter: 6;
  }

  [data-design-treatment="dropCap-lg"] {
    --initialLetter: 8;
  }

  [data-design-treatment="dropCap-xl"] {
    --initialLetter: 10;
  }

  [data-design-treatment="dropCap-xs"]::first-letter {
    margin-right: var(--ddd-spacing-1);
  }

  [data-design-treatment="dropCap-sm"]::first-letter {
    margin-right: var(--ddd-spacing-2);
  }

  [data-design-treatment="dropCap-md"]::first-letter {
    margin-right: var(--ddd-spacing-3);
  }

  [data-design-treatment="dropCap-lg"]::first-letter {
    margin-right: var(--ddd-spacing-4);
  }

  [data-design-treatment="dropCap-xl"]::first-letter {
    margin-right: var(--ddd-spacing-5);
  }

  /* dropCap outline for low contrasting colors 
  [data-design-treatment^="dropCap"][data-primary="0"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="5"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="7"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="8"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="9"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="10"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="12"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="14"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="15"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="16"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="18"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="21"]::first-letter
  */

  /** These are for Firefox / browsers not supporting dropcap in order to fake support */

  .dropCap-noSupport [data-design-treatment^="dropCap"]::first-letter {
    font-size: 180px;
    float: left;
    padding: 8px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-xs"]::first-letter {
    font-size: 56px;
    float: left;
    padding: 4px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-sm"]::first-letter {
    font-size: 112px;
    float: left;
    padding: 4px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-md"]::first-letter {
    font-size: 168px;
    float: left;
    padding: 8px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-lg"]::first-letter {
    font-size: 230px;
    float: left;
    padding: 12px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-xl"]::first-letter {
    font-size: 300px;
    float: left;
    padding: 12px 0px 0px 0px;
  }

  /*
    h2 > hr {
      margin-top: var(--ddd-spacing-4);
    }
  */

  summary {
    display: flex;
    font-size: var(--ddd-theme-h4-font-size);
    font-weight: var(--ddd-font-weight-bold);
    color: light-dark(
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-nittanyNavy))
      ),
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-linkLight))
      )
    );
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    cursor: pointer;
    text-wrap: wrap;
    align-items: center;
    padding: var(--ddd-spacing-5) var(--ddd-spacing-4);
    user-select: none;
    transition: all var(--ddd-duration-normal, 0.3s) ease-in-out;
  }
  summary::marker {
    content: "";
  }
  summary::after {
    content: "+";
    margin-left: auto;
    text-align: right;
    font-weight: var(--ddd-font-weight-regular);
    font-size: var(--ddd-font-size-m);
    line-height: var(--ddd-lh-100, 1);
  }
  details {
    overflow: hidden;
    display: block;
    position: relative;
    max-width: 650px;
    padding: 0;
    margin: 0;
  }
  details[disabled] {
    cursor: not-allowed;
    pointer-events: none;
    opacity: var(--ddd-state-disabled-opacity, 0.5);
  }
  details[open] > summary::after {
    content: "-";
  }
  details[open] > summary {
    color: light-dark(
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-nittanyNavy))
      ),
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-linkLight))
      )
    );
    filter: saturate(1.5);
  }
  details[open] > summary {
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
  }
  details summary:focus,
  details summary:hover {
    background-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-nittanyNavy)
    );
  }

  code {
    user-select: all;
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    display: inline-block;
    padding: 2px var(--ddd-spacing-1); /* breaking DDD spacing sys on purpose for code */
    margin: 0 var(--ddd-spacing-1);
    font-size: calc(var(--ddd-theme-body-font-size) - var(--ddd-spacing-1));
    background-color: var(
      --ddd-theme-code-background-color,
      light-dark(var(--ddd-theme-default-limestoneLight), black)
    );
    color: var(
      --ddd-theme-code-color,
      light-dark(black, var(--ddd-theme-default-limestoneLight))
    );
    line-height: var(--ddd-lh-100, 1);
    border-radius: var(--ddd-radius-xs);
    border: var(--ddd-border-md);
    border-style: groove;
    border-color: light-dark(var(--ddd-theme-default-limestoneMaxLight), black);
    font-family: var(--ddd-font-mono, monospace);
    letter-spacing: var(--ddd-ls-16-lg);
    pointer-events: auto;
  }
  code.block-code {
    padding: var(--ddd-spacing-2);
    margin: var(--ddd-spacing-5) 0;
  }
  code::-moz-selection {
    /* Code for Firefox */
    background: var(--ddd-theme-default-keystoneYellow);
  }
  code::selection {
    background: var(--ddd-theme-default-keystoneYellow);
  }

  pre {
    display: inline-block;
    padding: var(--ddd-spacing-4);
    overflow: auto;
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight, rgba(175, 184, 193, 0.8)),
      var(--ddd-theme-default-coalyGray, rgba(175, 184, 193, 0.2))
    );
    color: inherit;
    border-radius: var(--ddd-radius-sm);
    margin: var(--ddd-spacing-1) 0;
    white-space: pre-wrap;
    font-size: var(--ddd-theme-body-font-size);
  }

  /* a keyboard key: Save with <kbd>Ctrl</kbd> + <kbd>S</kbd> */
  kbd {
    display: inline-block;
    padding: var(--ddd-spacing-0) var(--ddd-spacing-1);
    font-family: var(--ddd-font-mono, monospace);
    font-size: calc(var(--ddd-theme-body-font-size) - var(--ddd-spacing-1));
    line-height: var(--ddd-lh-120);
    white-space: nowrap;
    color: light-dark(
      var(--ddd-theme-default-coalyGray),
      var(--ddd-theme-default-white)
    );
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    border: var(--ddd-border-size-xs) solid
      light-dark(
        var(--ddd-theme-default-limestoneGray),
        var(--ddd-theme-default-slateLight)
      );
    border-bottom-width: var(--ddd-border-size-md);
    border-radius: var(--ddd-radius-xs);
  }

  mark {
    font-weight: var(--ddd-font-weight-medium);
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    border-radius: var(--ddd-radius-xs);
    background-color: light-dark(
      var(--ddd-theme-primary, var(--ddd-theme-default-keystoneYellow)),
      var(--ddd-theme-primary, var(--ddd-theme-default-roarGolden))
    );
    color: var(--ddd-theme-bgContrast, black);
    box-decoration-break: clone;
  }
  abbr {
    background-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    font-style: italic;
    text-decoration: underline;
    pointer-events: auto;
    cursor: pointer;
    outline-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, white));
    position: relative;
  }
  abbr:focus,
  abbr:active,
  abbr:hover {
    text-decoration: none;
    background-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    outline-offset: 2px;
    outline-style: dotted;
    outline-width: 2px;
  }
  abbr:focus::after,
  abbr:active::after,
  abbr:hover::after {
    content: attr(title);
    position: absolute;
    white-space: nowrap;
    font-style: normal;
    position: absolute;
    bottom: 100%;
    left: 0;
    width: fit-content;
    height: fit-content;
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    color: var(--ddd-theme-font-color, var(--ddd-theme-default-white, #fff));
    background-color: var(--ddd-theme-default-info, rgba(175, 184, 193, 0.2));
    font-size: var(--ddd-theme-body-font-size);
    font-weight: var(--ddd-font-weight-regular);
    border-radius: var(--ddd-radius-xs);
  }
  div[slot="citation"] {
    font-size: var(--ddd-font-size-4xs);
  }
  *::selection {
    background-color: var(--ddd-theme-default-linkLight);
    color: black;
  }
  select {
    display: flex;
    box-sizing: border-box;
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    cursor: pointer;
    color: var(--ddd-theme-default-coalyGray);
    width: fit-content;
    border: var(--ddd-border-xs);
    background-color: var(--ddd-theme-default-white);
    font-family: var(--ddd-font-primary);
    font-weight: var(--ddd-font-weight-regular);
    font-size: var(--ddd-theme-body-font-size);
    line-height: 150%;
    letter-spacing: normal;
    padding: var(--ddd-spacing-2);
    border-radius: var(--ddd-radius-xs);
    border-color: var(--ddd-theme-default-potential50);
  }
  hax-body,
  .haxcms-theme-element {
    line-height: var(--ddd-lh-150);
    font-size: var(--ddd-theme-body-font-size);
    font-family: var(--ddd-font-primary);
    letter-spacing: normal;
    text-align: start;
  }
  @media (max-width: 900px) {
    hax-body,
    .haxcms-theme-element {
      text-align: start;
    }
  }
`,qt=n`
  ${Bt}${Ut}
`,io=n`
  .breadcrumb {
    font-weight: var(--ddd-font-weight-light);
    margin: var(--ddd-spacing-6) 0;
    padding: 0;
    pointer-events: auto;
    list-style: "/";
    gap: var(--ddd-spacing-2);
    display: flex;
    flex-flow: row;
    color: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    line-height: normal;
    text-align: start;
  }
  .breadcrumb li::marker {
    color: light-dark(black, white);
    font-weight: var(--ddd-font-weight-bold);
  }
  .breadcrumb li:first-child {
    list-style: none;
  }
  .breadcrumb li:last-child a {
    color: light-dark(black, white);
    pointer-events: none;
  }
  .breadcrumb li a {
    vertical-align: text-top;
    display: inline-block;
    padding: 0 var(--ddd-spacing-2);
    font-family: var(--ddd-font-navigation);
    font-weight: var(--ddd-font-weight-regular);
    text-decoration: none;
  }
  .breadcrumb li a:hover {
    text-decoration: underline;
    pointer-events: auto;
  }
`,Ht=n`
  /* Apply primary color as pulse effect using CSS variable */
  :host([data-primary="0"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-0-rgb);
  }
  :host([data-primary="1"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-1-rgb);
  }
  :host([data-primary="2"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-2-rgb);
  }
  :host([data-primary="3"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-3-rgb);
  }
  :host([data-primary="4"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-4-rgb);
  }
  :host([data-primary="5"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-5-rgb);
  }
  :host([data-primary="6"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-6-rgb);
  }
  :host([data-primary="7"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-7-rgb);
  }
  :host([data-primary="8"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-8-rgb);
  }
  :host([data-primary="9"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-9-rgb);
  }
  :host([data-primary="10"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-10-rgb);
  }
  :host([data-primary="11"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-11-rgb);
  }
  :host([data-primary="12"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-12-rgb);
  }
  :host([data-primary="13"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-13-rgb);
  }
  :host([data-primary="14"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-14-rgb);
  }
  :host([data-primary="15"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-15-rgb);
  }
  :host([data-primary="16"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-16-rgb);
  }
  :host([data-primary="17"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-17-rgb);
  }
  :host([data-primary="18"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-18-rgb);
  }
  :host([data-primary="19"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-19-rgb);
  }
  :host([data-primary="20"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-20-rgb);
  }
  :host([data-primary="21"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-21-rgb);
  }
  :host([data-primary="22"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-22-rgb);
  }
  :host([data-primary="23"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-23-rgb);
  }
  :host([data-primary="24"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-24-rgb);
  }
  :host([data-primary="25"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-25-rgb);
  }

  /* two pulses, then it rests: an animated box-shadow repaints every frame,
     so an endless pulse kept the main thread busy for as long as the page
     was open, and motion that starts on its own must stop within five
     seconds (WCAG 2.2.2) */
  :host([data-pulse]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-4);
    animation-delay: 2.8s;
    animation-name: pulse;
    animation-duration: 2s;
    animation-iteration-count: 2;
    z-index: 10000;
  }
  @media (prefers-reduced-motion: reduce) {
    :host([data-pulse]) {
      animation: none;
    }
  }
  :host([data-pulse="1"]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-6);
  }
  :host([data-pulse="2"]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-10);
  }
  :host([data-pulse]:not([data-primary])) {
    --ddd-animation-pulse-color: var(--ddd-primary-1-rgb);
  }
`,Ke=n`
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(var(--ddd-animation-pulse-color));
    }
    70% {
      box-shadow: 0 0 0 var(--ddd-animation-pulse-size) rgba(0, 0, 0, 0); /* Use a transparent color derived from the original color */
    }
    100% {
      box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); /* Same here */
    }
  }
`,Xa=n`
  /** Default Palette */
  html,
  :root {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-default-theme-grey-9);
    --ddd-palette-color-3: var(--simple-colors-default-theme-grey-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-grey-5);
    --ddd-palette-color-5: var(--simple-colors-default-theme-grey-3);
    --ddd-palette-color-6: var(--simple-colors-default-theme-grey-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-6);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    --ddd-palette-text-color-1: var(--ddd-theme-default-white);
    --ddd-palette-text-color-2: var(--simple-colors-default-theme-grey-4);
    --ddd-palette-text-color-3: var(--simple-colors-default-theme-grey-2);
    --ddd-palette-text-color-4: var(--simple-colors-default-theme-grey-10);
    --ddd-palette-text-color-5: var(--simple-colors-default-theme-grey-9);
    --ddd-palette-text-color-6: var(--simple-colors-default-theme-grey-4);
    --ddd-palette-text-color-7: var(--simple-colors-default-theme-grey-10);
  }

  /** Wisdom Walk Green */
  [data-palette="wisdom-walk-green"],
  [data-palette="0"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-green-10);
    --ddd-palette-color-2: var(--simple-colors-default-theme-lime-8);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-lime-7);
    --ddd-palette-color-4: var(--ddd-theme-default-futureLime);
    --ddd-palette-color-5: var(--simple-colors-default-theme-lime-5);
    --ddd-palette-color-6: var(--ddd-theme-default-inventOrange);
    --ddd-palette-color-7: var(--simple-colors-default-theme-orange-3);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    --ddd-palette-text-color-1: var(
      --ddd-palette-0-text-color-1,
      var(--simple-colors-fixed-theme-green-3)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-0-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-0-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-0-text-color-4,
      var(--simple-colors-fixed-theme-teal-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-0-text-color-5,
      var(--simple-colors-default-theme-lime-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-0-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-0-text-color-7,
      var(--simple-colors-default-theme-deep-orange-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-1),
      var(--ddd-palette-color-6)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Very Violent Red */
  [data-palette="very-violent-red"],
  [data-palette="1"] {
    --ddd-palette-color-1: var(--simple-colors-fixed-theme-red-12);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-deep-orange-8);
    --ddd-palette-color-3: var(--simple-colors-default-theme-deep-orange-7);
    --ddd-palette-color-4: var(--ddd-theme-default-discoveryCoral);
    --ddd-palette-color-5: var(--simple-colors-default-theme-red-2);
    --ddd-palette-color-6: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-7: var(--ddd-theme-default-pughBlue);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-1-text-color-1,
      var(--simple-colors-fixed-theme-red-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-1-text-color-2,
      var(--simple-colors-fixed-theme-red-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-1-text-color-3,
      var(--simple-colors-default-theme-deep-orange-12)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-1-text-color-4,
      var(--simple-colors-default-theme-red-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-1-text-color-5,
      var(--simple-colors-default-theme-red-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-1-text-color-6,
      var(--ddd-theme-default-skyLight)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-1-text-color-7,
      var(--simple-colors-default-theme-blue-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-2);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Beetles Yellow */
  [data-palette="beetles-yellow"],
  [data-palette="2"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-orange-9);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-orange-7);
    --ddd-palette-color-3: var(--simple-colors-default-theme-orange-6);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-amber-6);
    --ddd-palette-color-5: var(--ddd-theme-default-keystoneYellow);
    --ddd-palette-color-6: var(--ddd-theme-default-creekTeal);
    --ddd-palette-color-7: var(--simple-colors-default-theme-cyan-1);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-2-text-color-1,
      var(--simple-colors-fixed-theme-yellow-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-2-text-color-2,
      var(--simple-colors-fixed-theme-orange-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-2-text-color-3,
      var(--simple-colors-fixed-theme-orange-11)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-2-text-color-4,
      var(--simple-colors-fixed-theme-orange-10)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-2-text-color-5,
      var(--simple-colors-fixed-theme-deep-orange-11)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-2-text-color-6,
      var(--simple-colors-fixed-theme-cyan-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-2-text-color-7,
      var(--simple-colors-fixed-theme-light-blue-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Offbrand Blue */
  [data-palette="offbrand-nittany-blue"],
  [data-palette="3"] {
    --ddd-palette-color-1: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-light-blue-10);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-light-blue-8);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-light-blue-6);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-cyan-2);
    --ddd-palette-color-6: var(--simple-colors-fixed-theme-orange-7);
    --ddd-palette-color-7: var(--ddd-theme-default-keystoneYellow);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-3-text-color-1,
      var(--simple-colors-default-theme-light-blue-4)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-3-text-color-2,
      var(--simple-colors-fixed-theme-cyan-2)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-3-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-3-text-color-4,
      var(--simple-colors-fixed-theme-blue-11)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-3-text-color-5,
      var(--simple-colors-fixed-theme-light-blue-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-3-text-color-6,
      var(--simple-colors-fixed-theme-orange-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-3-text-color-7,
      var(--simple-colors-fixed-theme-orange-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Boring Blue Gray */
  [data-palette="boring-blue-gray"],
  [data-palette="4"] {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-blue-grey-9);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-blue-grey-8);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-blue-grey-6);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-blue-grey-4);
    --ddd-palette-color-6: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-7: var(--simple-colors-fixed-theme-blue-grey-2);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-4-text-color-1,
      var(--simple-colors-fixed-theme-blue-grey-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-4-text-color-2,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-4-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-4-text-color-4,
      var(--simple-colors-fixed-theme-blue-grey-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-4-text-color-5,
      var(--simple-colors-fixed-theme-blue-grey-11)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-4-text-color-6,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-4-text-color-7,
      var(--simple-colors-fixed-theme-blue-grey-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Monotone Gray */
  [data-palette="monotone"],
  [data-palette="5"] {
    --ddd-palette-color-1: var(--simple-colors-fixed-theme-grey-12);
    --ddd-palette-color-2: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-grey-9);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-grey-7);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-grey-5);
    --ddd-palette-color-6: var(--simple-colors-fixed-theme-grey-3);
    --ddd-palette-color-7: var(--ddd-theme-default-white);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-5-text-color-1,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-5-text-color-2,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-5-text-color-3,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-5-text-color-4,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-5-text-color-5,
      var(--simple-colors-fixed-theme-grey-12)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-5-text-color-6,
      var(--simple-colors-fixed-theme-grey-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-5-text-color-7,
      var(--simple-colors-fixed-theme-orange-12)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-5)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-4);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-5)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-5) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Salmon Season */
  [data-palette="salmon-season"],
  [data-palette="6"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-pink-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-pink-4);
    --ddd-palette-color-3: var(--ddd-theme-default-original87Pink);
    --ddd-palette-color-4: var(--ddd-theme-default-discoveryCoral);
    --ddd-palette-color-5: var(--simple-colors-default-theme-red-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-lime-9);
    --ddd-palette-color-7: var(--simple-colors-default-theme-lime-5);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);
    --ddd-palette-video-player-caption-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-6-text-color-1,
      var(--simple-colors-default-theme-pink-11)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-6-text-color-2,
      var(--simple-colors-default-theme-pink-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-6-text-color-3,
      var(--simple-colors-default-theme-pink-1)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-6-text-color-4,
      var(--simple-colors-default-theme-red-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-6-text-color-5,
      var(--simple-colors-default-theme-pink-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-6-text-color-6,
      var(--simple-colors-default-theme-lime-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-6-text-color-7,
      var(--simple-colors-default-theme-light-green-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Tweedle Dee */
  [data-palette="tweedle-dee"],
  [data-palette="7"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-indigo-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-5);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-blue-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-cyan-9);
    --ddd-palette-color-5: var(--simple-colors-default-theme-teal-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-purple-8);
    --ddd-palette-color-7: var(--simple-colors-default-theme-pink-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-7-text-color-1,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-7-text-color-2,
      var(--simple-colors-default-theme-light-blue-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-7-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-7-text-color-4,
      var(--simple-colors-default-theme-cyan-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-7-text-color-5,
      var(--simple-colors-default-theme-teal-1)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-7-text-color-6,
      var(--simple-colors-default-theme-purple-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-7-text-color-7,
      var(--ddd-theme-default-white)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Sky and Ember */
  [data-palette="polaris-invent"],
  [data-palette="8"] {
    /* Derived from colors in polaris-invent-theme */
    --ddd-palette-color-1: var(--ddd-theme-default-skyBlue);
    --ddd-palette-color-2: var(--ddd-theme-default-beaver80);
    --ddd-palette-color-3: var(--ddd-theme-default-beaverBlue);
    --ddd-palette-color-4: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-5: var(--ddd-theme-default-limestoneLight);
    --ddd-palette-color-6: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-7: var(--ddd-theme-default-inventOrange);

    --ddd-palette-video-player-color: var(--ddd-theme-default-white);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-8-text-color-1,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-8-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-8-text-color-3,
      var(--simple-colors-default-theme-cyan-2)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-8-text-color-4,
      var(--simple-colors-default-theme-cyan-4)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-8-text-color-5,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-8-text-color-6,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-8-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-1);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-1);
    --ddd-palette-marker: var(--ddd-palette-color-1);
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: var(--ddd-palette-color-1);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-1);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-1) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-1) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="positively-purple"],
  [data-palette="9"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-purple-2);
    --ddd-palette-color-2: var(--ddd-theme-default-wonderPurple);
    --ddd-palette-color-3: var(--ddd-theme-default-athertonViolet);
    --ddd-palette-color-4: var(--simple-colors-default-theme-deep-purple-11);
    --ddd-palette-color-5: var(--simple-colors-default-theme-deep-purple-12);
    --ddd-palette-color-6: var(--ddd-theme-default-shrineTan);
    --ddd-palette-color-7: var(--simple-colors-default-theme-brown-2);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-9-text-color-1,
      var(--simple-colors-default-theme-deep-purple-11)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-9-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-9-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-9-text-color-4,
      var(--simple-colors-default-theme-deep-purple-2)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-9-text-color-5,
      var(--simple-colors-default-theme-deep-purple-5)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-9-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-9-text-color-7,
      var(--simple-colors-default-theme-brown-11)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="honey-bear"],
  [data-palette="10"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-orange-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-deep-orange-3);
    --ddd-palette-color-3: var(--ddd-theme-default-landgrantBrown);
    --ddd-palette-color-4: var(--simple-colors-default-theme-brown-8);
    --ddd-palette-color-5: var(--simple-colors-default-theme-brown-11);
    --ddd-palette-color-6: var(--simple-colors-default-theme-amber-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-12);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-10-text-color-1,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-10-text-color-2,
      var(--simple-colors-default-theme-orange-10)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-10-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-10-text-color-4,
      var(--simple-colors-default-theme-brown-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-10-text-color-5,
      var(--simple-colors-default-theme-brown-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-10-text-color-6,
      var(--simple-colors-default-theme-orange-3)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-10-text-color-7,
      var(--simple-colors-default-theme-orange-4)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-2)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-1)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-2)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="boldly-lion"],
  [data-palette="11"] {
    --ddd-palette-color-1: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-2: var(--ddd-theme-default-beaverBlue);
    --ddd-palette-color-3: var(--ddd-theme-default-pughBlue);
    --ddd-palette-color-4: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-5: var(--ddd-theme-default-limestoneLight);
    --ddd-palette-color-6: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-7: var(--ddd-theme-default-keystoneYellow);

    --ddd-palette-video-player-color: var(--ddd-theme-default-white);
    --ddd-palette-video-player-caption-color: var(--ddd-theme-default-white);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-11-text-color-1,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-11-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-11-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-11-text-color-4,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-11-text-color-5,
      var(--ddd-theme-default-nittanyNavy)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-11-text-color-6,
      var(--ddd-theme-default-limestoneLight)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-11-text-color-7,
      var(--ddd-theme-default-nittanyNavy)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-1),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Ocean Current */
  [data-palette="ocean-current"],
  [data-palette="12"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-indigo-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-3);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-blue-6);
    --ddd-palette-color-4: var(--simple-colors-default-theme-cyan-7);
    --ddd-palette-color-5: var(--simple-colors-default-theme-teal-7);
    --ddd-palette-color-6: var(--simple-colors-default-theme-blue-grey-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-12-text-color-1,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-12-text-color-2,
      var(--simple-colors-default-theme-light-blue-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-12-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-12-text-color-4,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-12-text-color-5,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-12-text-color-6,
      var(--simple-colors-default-theme-blue-grey-2)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-12-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-4);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-4);
    --ddd-palette-marker: var(--ddd-palette-color-4);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-4);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-4);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Twilight Indigo */
  [data-palette="twilight-indigo"],
  [data-palette="13"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-purple-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-indigo-3);
    --ddd-palette-color-3: var(--simple-colors-default-theme-indigo-6);
    --ddd-palette-color-4: var(--simple-colors-default-theme-deep-purple-8);
    --ddd-palette-color-5: var(--simple-colors-default-theme-purple-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-blue-grey-10);
    --ddd-palette-color-7: var(--simple-colors-default-theme-blue-grey-12);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-13-text-color-1,
      var(--simple-colors-default-theme-deep-purple-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-13-text-color-2,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-13-text-color-3,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-13-text-color-4,
      var(--simple-colors-default-theme-deep-purple-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-13-text-color-5,
      var(--simple-colors-default-theme-purple-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-13-text-color-6,
      var(--simple-colors-default-theme-blue-grey-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-13-text-color-7,
      var(--simple-colors-default-theme-blue-grey-2)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-4),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-4),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Evergreen Earth */
  [data-palette="evergreen-earth"],
  [data-palette="14"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-green-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-green-5);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-green-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-lime-9);
    --ddd-palette-color-5: var(--simple-colors-default-theme-brown-7);
    --ddd-palette-color-6: var(--simple-colors-default-theme-amber-8);
    --ddd-palette-color-7: var(--simple-colors-default-theme-brown-11);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-14-text-color-1,
      var(--simple-colors-default-theme-green-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-14-text-color-2,
      var(--simple-colors-default-theme-green-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-14-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-14-text-color-4,
      var(--simple-colors-default-theme-lime-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-14-text-color-5,
      var(--simple-colors-default-theme-brown-1)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-14-text-color-6,
      var(--simple-colors-default-theme-amber-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-14-text-color-7,
      var(--simple-colors-default-theme-brown-2)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Graphite Contrast */
  [data-palette="graphite-contrast"],
  [data-palette="15"] {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-grey-9);
    --ddd-palette-color-3: var(--simple-colors-default-theme-grey-8);
    --ddd-palette-color-4: var(--simple-colors-default-theme-grey-5);
    --ddd-palette-color-5: var(--simple-colors-default-theme-blue-grey-3);
    --ddd-palette-color-6: var(--simple-colors-default-theme-cyan-7);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-15-text-color-1,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-15-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-15-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-15-text-color-4,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-15-text-color-5,
      var(--simple-colors-default-theme-blue-grey-12)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-15-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-15-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-6);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-6);
    --ddd-palette-marker: var(--ddd-palette-color-6);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-6);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-6);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-6) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-6) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Tidepool Teal: teal and aqua with coral and sand accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="tidepool-teal"],
  [data-palette="16"] {
    --ddd-palette-color-1: #00302c;
    --ddd-palette-color-2: #00594f;
    --ddd-palette-color-3: #00897b;
    --ddd-palette-color-4: #2ec4b6;
    --ddd-palette-color-5: #b2f2ea;
    --ddd-palette-color-6: #ff7f61;
    --ddd-palette-color-7: #ffe29a;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-16-text-color-1, #0bcbbb);
    --ddd-palette-text-color-2: var(--ddd-palette-16-text-color-2, #adfbf2);
    --ddd-palette-text-color-3: var(--ddd-palette-16-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-16-text-color-4, #0a2926);
    --ddd-palette-text-color-5: var(--ddd-palette-16-text-color-5, #0e534a);
    --ddd-palette-text-color-6: var(--ddd-palette-16-text-color-6, #300b03);
    --ddd-palette-text-color-7: var(--ddd-palette-16-text-color-7, #5c4305);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-6)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Desert Dune: umber, clay, terracotta and sand with sage and dusty teal accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="desert-dune"],
  [data-palette="17"] {
    --ddd-palette-color-1: #3b2416;
    --ddd-palette-color-2: #7a4a2a;
    --ddd-palette-color-3: #b5713e;
    --ddd-palette-color-4: #d9a066;
    --ddd-palette-color-5: #f1dfc4;
    --ddd-palette-color-6: #6e8b6b;
    --ddd-palette-color-7: #2f5d6b;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-17-text-color-1, #d7ad93);
    --ddd-palette-text-color-2: var(--ddd-palette-17-text-color-2, #fcf9f7);
    --ddd-palette-text-color-3: var(--ddd-palette-17-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-17-text-color-4, #2d1c0b);
    --ddd-palette-text-color-5: var(--ddd-palette-17-text-color-5, #5f4216);
    --ddd-palette-text-color-6: var(--ddd-palette-17-text-color-6, #000000);
    --ddd-palette-text-color-7: var(--ddd-palette-17-text-color-7, #fbfdfd);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-7),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Berry Bramble: berry and magenta with leaf green and gold accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="berry-bramble"],
  [data-palette="18"] {
    --ddd-palette-color-1: #2e0624;
    --ddd-palette-color-2: #6b0f4f;
    --ddd-palette-color-3: #a3176f;
    --ddd-palette-color-4: #d94e9b;
    --ddd-palette-color-5: #f7c6e2;
    --ddd-palette-color-6: #3f7d3a;
    --ddd-palette-color-7: #f2b33d;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-18-text-color-1, #ed78d0);
    --ddd-palette-text-color-2: var(--ddd-palette-18-text-color-2, #f5b7e2);
    --ddd-palette-text-color-3: var(--ddd-palette-18-text-color-3, #fefbfd);
    --ddd-palette-text-color-4: var(--ddd-palette-18-text-color-4, #000000);
    --ddd-palette-text-color-5: var(--ddd-palette-18-text-color-5, #79114c);
    --ddd-palette-text-color-6: var(--ddd-palette-18-text-color-6, #ffffff);
    --ddd-palette-text-color-7: var(--ddd-palette-18-text-color-7, #3e2a04);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Clear Sight: the Okabe-Ito colorblind-safe set. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="clear-sight"],
  [data-palette="19"] {
    --ddd-palette-color-1: #000000;
    --ddd-palette-color-2: #0072b2;
    --ddd-palette-color-3: #009e73;
    --ddd-palette-color-4: #56b4e9;
    --ddd-palette-color-5: #f0e442;
    --ddd-palette-color-6: #d55e00;
    --ddd-palette-color-7: #cc79a7;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-19-text-color-1, #ffffff);
    --ddd-palette-text-color-2: var(--ddd-palette-19-text-color-2, #ffffff);
    --ddd-palette-text-color-3: var(--ddd-palette-19-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-19-text-color-4, #062232);
    --ddd-palette-text-color-5: var(--ddd-palette-19-text-color-5, #4c4706);
    --ddd-palette-text-color-6: var(--ddd-palette-19-text-color-6, #000000);
    --ddd-palette-text-color-7: var(--ddd-palette-19-text-color-7, #000000);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /**
   * Link role: text color for links (and other palette-colored text) sitting
   * on the page surface. Invariant: it reads at 4.5:1 or better on the light
   * page surface in light mode and on the dark page surface in dark mode, in
   * every palette and under every bridged design system, whatever order a
   * palette's color slots run in. It keeps the palette's own accent hue: the
   * accent slots are clamped in OKLCH lightness (at most the light maximum in
   * light mode, at least the dark minimum in dark mode), so a bridge that
   * remaps the underlying colors cannot push it out of range. Browsers
   * without relative color syntax use DDD's link colors instead.
   * Themes and elements use this, never a palette slot by number, for text
   * on the page surface. Its two halves serve a surface that keeps one
   * lightness in both schemes (a white button in dark mode, say):
   * --ddd-palette-link-on-light reads on white and limestone max light,
   * --ddd-palette-link-on-dark on coaly gray and potential midnight.
   */
  html,
  :root,
  [data-palette] {
    --ddd-palette-link-light-max: 0.5;
    --ddd-palette-link-dark-min: 0.8;
  }
  [data-palette] {
    --ddd-palette-link-on-light: var(--ddd-theme-default-link);
    --ddd-palette-link-on-dark: var(--ddd-theme-default-linkLight);
    --ddd-palette-link: light-dark(
      var(--ddd-palette-link-on-light),
      var(--ddd-palette-link-on-dark)
    );
  }
  @supports (color: oklch(from red l c h)) {
    [data-palette="wisdom-walk-green"],
    [data-palette="0"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="very-violent-red"],
    [data-palette="1"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="beetles-yellow"],
    [data-palette="2"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="offbrand-nittany-blue"],
    [data-palette="3"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="boring-blue-gray"],
    [data-palette="4"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="monotone"],
    [data-palette="5"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-5) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="salmon-season"],
    [data-palette="6"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="tweedle-dee"],
    [data-palette="7"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="polaris-invent"],
    [data-palette="8"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-1)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-1) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="positively-purple"],
    [data-palette="9"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="honey-bear"],
    [data-palette="10"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-2) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="boldly-lion"],
    [data-palette="11"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="ocean-current"],
    [data-palette="12"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-4)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="twilight-indigo"],
    [data-palette="13"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-4)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="evergreen-earth"],
    [data-palette="14"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="graphite-contrast"],
    [data-palette="15"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-6)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-6) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="tidepool-teal"],
    [data-palette="16"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="desert-dune"],
    [data-palette="17"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="berry-bramble"],
    [data-palette="18"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="clear-sight"],
    [data-palette="19"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
  }
`,Nt=[Wa,Va,Xa,Pt,Ya,It,...Ft,Bt,Xe,Ut,Ke]});var Ze,jt=b(()=>{Ze={"Abril Fatface":{css:"abril-fatface/abril-fatface.css",license:"OFL-1.1"},Anton:{css:"anton/anton.css",license:"OFL-1.1"},Archivo:{css:"archivo/archivo.css",license:"OFL-1.1"},"Archivo Black":{css:"archivo-black/archivo-black.css",license:"OFL-1.1"},"Archivo Narrow":{css:"archivo-narrow/archivo-narrow.css",license:"OFL-1.1"},"Bebas Neue":{css:"bebas-neue/bebas-neue.css",license:"OFL-1.1"},"Black Ops One":{css:"black-ops-one/black-ops-one.css",license:"OFL-1.1"},Bungee:{css:"bungee/bungee.css",license:"OFL-1.1"},Caveat:{css:"caveat/caveat.css",license:"OFL-1.1"},Cinzel:{css:"cinzel/cinzel.css",license:"OFL-1.1"},Geist:{css:"geist/geist.css",license:"OFL-1.1"},"Geist Mono":{css:"geist-mono/geist-mono.css",license:"OFL-1.1"},"IBM Plex Mono":{css:"ibm-plex-mono/ibm-plex-mono.css",license:"OFL-1.1"},"IBM Plex Sans":{css:"ibm-plex-sans/ibm-plex-sans.css",license:"OFL-1.1"},Inter:{css:"inter/inter.css",license:"OFL-1.1"},Lobster:{css:"lobster/lobster.css",license:"OFL-1.1"},Manrope:{css:"manrope/manrope.css",license:"OFL-1.1"},Merriweather:{css:"merriweather/merriweather.css",license:"OFL-1.1"},"Mona Sans":{css:"mona-sans/mona-sans.css",license:"OFL-1.1"},Monoton:{css:"monoton/monoton.css",license:"OFL-1.1"},"Open Sans":{css:"open-sans/open-sans.css",license:"OFL-1.1"},Orbitron:{css:"orbitron/orbitron.css",license:"OFL-1.1"},Oswald:{css:"oswald/oswald.css",license:"OFL-1.1"},"Patrick Hand":{css:"patrick-hand/patrick-hand.css",license:"OFL-1.1"},"Permanent Marker":{css:"permanent-marker/permanent-marker.css",license:"Apache-2.0"},"Playfair Display":{css:"playfair-display/playfair-display.css",license:"OFL-1.1"},"Press Start 2P":{css:"press-start-2p/press-start-2p.css",license:"OFL-1.1"},"Red Hat Display":{css:"red-hat-display/red-hat-display.css",license:"OFL-1.1"},"Red Hat Mono":{css:"red-hat-mono/red-hat-mono.css",license:"OFL-1.1"},"Red Hat Text":{css:"red-hat-text/red-hat-text.css",license:"OFL-1.1"},Righteous:{css:"righteous/righteous.css",license:"OFL-1.1"},Roboto:{css:"roboto/roboto.css",license:"OFL-1.1"},"Roboto Condensed":{css:"roboto-condensed/roboto-condensed.css",license:"OFL-1.1"},"Roboto Mono":{css:"roboto-mono/roboto-mono.css",license:"OFL-1.1"},"Roboto Slab":{css:"roboto-slab/roboto-slab.css",license:"Apache-2.0"},"Russo One":{css:"russo-one/russo-one.css",license:"OFL-1.1"},"Source Code Pro":{css:"source-code-pro/source-code-pro.css",license:"OFL-1.1"},"Source Sans 3":{css:"source-sans-3/source-sans-3.css",license:"OFL-1.1"},"Special Elite":{css:"special-elite/special-elite.css",license:"Apache-2.0"},Staatliches:{css:"staatliches/staatliches.css",license:"OFL-1.1"},VT323:{css:"vt323/vt323.css",license:"OFL-1.1"},"Work Sans":{css:"work-sans/work-sans.css",license:"OFL-1.1"}}});function Vt(o){let e=String(o||"").trim(),t=Object.prototype.hasOwnProperty.call(Ze,e)?Ze[e]:null;return t?new URL(`./fonts/${t.css}`,new URL("vendor/@haxtheweb/d-d-d/lib/fonts.js",document.baseURI).href).href:null}function Wt(o,e){let t=Vt(o);if(t)return t;let a=String(o||"").trim().replace(/ /g,"+");return`https://${Qe}/css2?family=${a}${e?`:${e}`:""}&display=swap`}function Ka(o){let e=[];return o.searchParams.getAll("family").forEach(t=>{(o.pathname==="/css"?t.split("|"):[t]).forEach(d=>{let i=d.indexOf(":"),l=(i===-1?d:d.slice(0,i)).trim();l&&e.push([l,i===-1?"":d.slice(i+1)])})}),e}function Yt(o){let e=Array.isArray(o)?o:[],t=[],a=d=>{d&&!t.includes(d)&&t.push(d)};return e.forEach(d=>{if(typeof d=="string"&&d.indexOf("://")===-1){a(Wt(d));return}let i=null;try{i=new URL(d)}catch{i=null}if(!i||i.hostname!==Qe||i.pathname!=="/css2"&&i.pathname!=="/css"){a(d);return}let l=[];if(Ka(i).forEach(([r,s])=>{let m=Vt(r);m?a(m):l.push([r,s])}),l.length){let r=l.map(([m,p])=>`family=${m.replace(/ /g,"+")}${p?`:${p}`:""}`),s=i.searchParams.get("display");s&&r.push(`display=${s}`),a(`https://${Qe}/css2?${r.join("&")}`)}}),t}function Xt(o,e){let t=e||{},a=t.document||globalThis.document;if(!a||!a.head||!o)return null;let d=Wt(o,t.spec),i=Array.from(a.head.querySelectorAll('link[rel="stylesheet"]')).find(r=>r.href===d);if(i)return i;let l=a.createElement("link");return l.rel="stylesheet",l.href=d,l.setAttribute("data-hax-font",o),t.priority&&l.setAttribute("fetchpriority",t.priority),a.head.appendChild(l),l}var Qe,et=b(()=>{jt();Qe="fonts.googleapis.com"});function Ja(o){let e=Array.isArray(o)?o:[],t={},a=[];e.forEach(i=>{let l=null;try{l=new URL(i)}catch{l=null}if(l&&l.protocol==="https:"&&l.hostname==="fonts.googleapis.com"&&l.pathname==="/css2"&&l.searchParams.getAll("family").length>0&&Array.from(l.searchParams.keys()).every(r=>r==="family"||r==="display")){let r=l.searchParams.get("display")||"";t[r]||(t[r]={families:[],index:a.length},a.push(null)),l.searchParams.getAll("family").forEach(s=>{t[r].families.includes(s)||t[r].families.push(s)})}else a.push(i)});let d=i=>encodeURIComponent(i).replace(/%20/g,"+").replace(/%3A/gi,":").replace(/%3B/gi,";").replace(/%2C/gi,",").replace(/%40/gi,"@");return Object.keys(t).forEach(i=>{let l=t[i].families.map(r=>`family=${d(r)}`);i&&l.push(`display=${d(i)}`),a[t[i].index]="https://fonts.googleapis.com/css2?"+l.join("&")}),a}var oe,le,Kt=b(()=>{y();et();oe=class extends f{constructor(){super(),this.active=null,this.systems=[],this.__loadedIntegrations={},this.__pendingIntegrations={}}static get tag(){return"design-system"}static get properties(){return{active:{type:String},systems:{type:Object}}}updated(e){super.updated&&super.updated(e),e.forEach((t,a)=>{if(a==="active"&&this[a]&&this.systems[this.active]&&globalThis.document&&globalThis.document.head){this.applyDesignSystem(t?this.resolvedSystem(t):null,this.resolvedSystem(this.active));let d=this._integrationContextFromRuntime();Promise.resolve(this.loadActiveSystemIntegrations(d)).catch(i=>{console.warn(i)}).finally(()=>{this._rehydrateHAXElementList(),globalThis.dispatchEvent(new CustomEvent("design-system-active-changed",{bubbles:!0,cancelable:!1,composed:!0,detail:{active:this.active,previous:t||null,context:d}}))})}})}addDesignSystem(e){e.name&&e.styles&&e.fonts&&(this.systems[e.name]=e)}systemChain(e){let t=[],a=this.systems[e];for(;a&&!t.includes(a);)t.unshift(a),a=a.extends?this.systems[a.extends]:null;return t}isActiveCompatible(e){return this.active?this.systemChain(this.active).some(t=>t.name===e):!1}resolvedSystem(e){let t=this.systemChain(e);if(t.length===0)return null;let a={...t[t.length-1]};return a.styles=[],t.forEach(d=>{a.styles=[...a.styles,...d.styles||[]],d.fonts&&d.fonts.length>0&&(a.fonts=d.fonts),["hax","onload","icons","colorNames"].forEach(i=>{d[i]!==void 0&&(a[i]=d[i])})}),a.fonts||(a.fonts=[]),a}activeColorNames(){if(!this.active)return null;let e=this.systemChain(this.active);for(let t=e.length-1;t>=0;t--)if(e[t].colorNames)return e[t].colorNames;return null}_integrationContextFromRuntime(){let e=!1,t=!0;return globalThis.HaxStore&&typeof globalThis.HaxStore.requestAvailability=="function"&&(e=!!globalThis.HaxStore.requestAvailability().editMode),globalThis.HAXCMS&&globalThis.HAXCMS.instance&&globalThis.HAXCMS.instance.store&&typeof globalThis.HAXCMS.instance.store.isLoggedIn<"u"&&(t=!!globalThis.HAXCMS.instance.store.isLoggedIn),{editMode:e,isAuthenticated:t}}_integrationCacheKey(e,t){return`${e}::${t}`}async loadSystemIntegration(e,t="hax",a={}){let d=this.systems[e];if(!d||!d.integrations||!d.integrations[t])return;let i=d.integrations[t];if(!i||!i.module&&typeof i.importer!="function"||i.shouldLoad&&typeof i.shouldLoad=="function"&&!i.shouldLoad(a))return;let l=this._integrationCacheKey(e,t);if(!this.__loadedIntegrations[l]){if(this.__pendingIntegrations[l])return this.__pendingIntegrations[l];this.__pendingIntegrations[l]=this._runSystemIntegration(d,e,t,i,a,l);try{await this.__pendingIntegrations[l]}finally{delete this.__pendingIntegrations[l]}}}async _runSystemIntegration(e,t,a,d,i,l){try{let r=typeof d.importer=="function"?await d.importer():await import(d.module),s={manager:this,systemName:t,system:e,integrationName:a,integration:d,context:i,options:d.options||{}};d.exportName&&typeof r[d.exportName]=="function"?await r[d.exportName](s):typeof r.default=="function"&&await r.default(s),this.__loadedIntegrations[l]=!0}catch(r){console.warn(r)}}async loadActiveSystemIntegrations(e={},t="hax"){if(!this.active)return;let a=this.systemChain(this.active);for(let d of a)await this.loadSystemIntegration(d.name,t,e)}_rehydrateHAXElementList(){if(!globalThis.HaxStore||typeof globalThis.HaxStore.requestAvailability!="function")return;let e=globalThis.HaxStore.requestAvailability();!e||typeof e.designSystemHAXProperties!="function"||Object.keys(e.elementList||{}).forEach(t=>{e.elementList[t]&&(e.elementList[t]=e.designSystemHAXProperties(e.elementList[t],t))})}applyDesignSystem(e,t){if(e){try{globalThis.document.adoptedStyleSheets&&globalThis.document.adoptedStyleSheets.map((a,d)=>{a.ds&&globalThis.document.adoptedStyleSheets.splice(d,1)})}catch{globalThis.document.querySelectorAll('style[data-ds="style"]').forEach(a=>{a.remove()})}e.fonts&&globalThis.document.head.querySelectorAll("[data-ds]").forEach(a=>{a.remove()}),e.onload&&(globalThis.document.onload=null)}if(t){let a=t.styles.map(d=>d.cssText?d.cssText:"").join("");try{let d=new CSSStyleSheet;d.ds=!0,d.replaceSync(a),t.hax&&(d.hax=!0),globalThis.document.adoptedStyleSheets=[...globalThis.document.adoptedStyleSheets,d]}catch{let d=globalThis.document.createElement("style");d.setAttribute("data-ds","style"),d.innerHTML=a,globalThis.document.head.appendChild(d)}t.fonts&&Ja(Yt(t.fonts)).forEach(d=>{let i=globalThis.document.createElement("link");i.setAttribute("href",d),i.setAttribute("rel","stylesheet"),i.setAttribute("fetchpriority","low"),i.setAttribute("data-ds","font"),globalThis.document.head.appendChild(i)}),t.onload&&(globalThis.document.onload=t.onload())}this.applyDesignSystemIcons(t)}applyDesignSystemIcons(e){let t=globalThis.SimpleIconset&&typeof globalThis.SimpleIconset.requestAvailability=="function"?globalThis.SimpleIconset.requestAvailability():null;if(!t||typeof t.setAliases!="function")return;let a=e&&e.icons?e.icons:null;a&&a.set&&a.basePath&&a.aliases?(t.registerIconset(a.set,a.basePath),t.setAliases(a.aliases)):Object.keys(t.aliases||{}).length&&t.setAliases({})}};globalThis.customElements.define(oe.tag,oe);globalThis.DesignSystemManager=globalThis.DesignSystemManager||{};globalThis.DesignSystemManager.requestAvailability=()=>{if(!globalThis.DesignSystemManager.instance&&globalThis.document&&globalThis.document.body){let o=globalThis.document.createElement("design-system");globalThis.document.body.appendChild(o),globalThis.DesignSystemManager.instance=o}else!globalThis.DesignSystemManager.instance&&globalThis.document&&(globalThis.DesignSystemManager.instance=new oe);return globalThis.DesignSystemManager.instance};le=globalThis.DesignSystemManager.requestAvailability()});function dd(o){let e=ad.styleSheet;return!o||!e||!o.adoptedStyleSheets?!1:(o.adoptedStyleSheets.indexOf(e)===-1&&(o.adoptedStyleSheets=[...o.adoptedStyleSheets,e]),!0)}var Za,go,Jt,Zt,Qa,ed,td,Qt,ea,ad,ta=b(()=>{y();Za=n`
  :host {
    --ddd-motion-draw-in-duration: var(--ddd-duration-slow, 600ms);
    --ddd-motion-draw-in-timing: var(--ddd-timing-enter, ease-out);
    --ddd-motion-draw-in-delay: 0ms;
    --ddd-motion-flow-duration: calc(var(--ddd-duration-slow, 600ms) * 2);
    --ddd-motion-flow-timing: var(--ddd-timing-linear, linear);
    --ddd-motion-flow-iterations: 4;
    --ddd-motion-flow-dash: 0 10;
    --ddd-motion-flow-period: 10;
  }
`,go=[Za,n`
    @keyframes ddd-motion-draw-in {
      from {
        stroke-dasharray: var(--ddd-connector-length, 1);
        stroke-dashoffset: var(--ddd-connector-length, 1);
      }
      to {
        stroke-dasharray: var(--ddd-connector-length, 1);
        stroke-dashoffset: 0;
      }
    }
    @keyframes ddd-motion-flow {
      from {
        stroke-dashoffset: 0;
      }
      to {
        stroke-dashoffset: calc(-1 * var(--ddd-connector-period, 10));
      }
    }
    .ddd-motion-draw-in {
      animation-name: ddd-motion-draw-in;
      animation-duration: var(--ddd-motion-draw-in-duration);
      animation-timing-function: var(--ddd-motion-draw-in-timing);
      animation-delay: var(--ddd-motion-draw-in-delay);
      animation-iteration-count: 1;
      animation-fill-mode: backwards;
    }
    .ddd-motion-flow {
      animation-name: ddd-motion-flow;
      animation-duration: var(--ddd-motion-flow-duration);
      animation-timing-function: var(--ddd-motion-flow-timing);
      animation-iteration-count: var(--ddd-motion-flow-iterations);
    }
    .ddd-motion-paused,
    [data-motion-paused] .ddd-motion-flow,
    [data-motion-paused].ddd-motion-flow {
      animation-play-state: paused;
    }
    @media (prefers-reduced-motion: reduce) {
      .ddd-motion-draw-in,
      .ddd-motion-flow {
        animation: none;
      }
    }
  `],Jt=["pop","wiggle","tilt","beat","lift","spin","nudge","strike","glow"],Zt=n`
  @keyframes ddd-motion-pop {
    0%,
    100% {
      scale: 1;
    }
    45% {
      scale: 1.25;
    }
  }
  @keyframes ddd-motion-wiggle {
    0%,
    100% {
      rotate: 0deg;
    }
    20% {
      rotate: -11deg;
    }
    45% {
      rotate: 10deg;
    }
    70% {
      rotate: -6deg;
    }
  }
  @keyframes ddd-motion-tilt {
    0%,
    100% {
      rotate: 0deg;
    }
    50% {
      rotate: -16deg;
    }
  }
  @keyframes ddd-motion-beat {
    0%,
    100% {
      scale: 1;
    }
    30% {
      scale: 1.14;
    }
    55% {
      scale: 0.97;
    }
    80% {
      scale: 1.07;
    }
  }
  @keyframes ddd-motion-lift {
    0%,
    100% {
      translate: 0 0;
    }
    45% {
      translate: 0
        calc(-1.5 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px)));
    }
  }
  @keyframes ddd-motion-spin {
    0% {
      rotate: 0deg;
    }
    100% {
      rotate: 360deg;
    }
  }
  @keyframes ddd-motion-nudge {
    0%,
    100% {
      translate: 0 0;
    }
    40% {
      translate: calc(
          1.25 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
        )
        0;
    }
    70% {
      translate: calc(
          -0.25 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
        )
        0;
    }
  }
  @keyframes ddd-motion-strike {
    0%,
    80%,
    100% {
      rotate: 0deg;
    }
    35% {
      rotate: -24deg;
    }
    60% {
      rotate: 8deg;
    }
  }
  @keyframes ddd-motion-glow {
    0%,
    100% {
      filter: drop-shadow(0 0 0 currentColor) brightness(1);
    }
    50% {
      filter: drop-shadow(
          0 0 var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
            currentColor
        )
        brightness(1.2);
    }
  }
`,Qa=o=>`animation: ddd-motion-${o} var(--ddd-motion-icon-duration, var(--ddd-duration-slow, 600ms)) var(--ddd-motion-icon-timing, var(--ddd-timing-ease, ease-in-out)) 1;`,ed=o=>{let e=[`.ddd-motion-${o}`,`[motion="${o}"]`],t=[`.ddd-motion-${o}:hover`,`.ddd-motion-${o}:focus-visible`,`.ddd-motion-${o}.ddd-motion-play`];return e.forEach(a=>{["hover","focus-within"].forEach(d=>{t.push(`.ddd-motion-trigger:${d} ${a}`),t.push(`:host(.ddd-motion-trigger:${d}) ${a}`),t.push(`:host(.ddd-motion-trigger:${d}) ::slotted(${a})`)})}),t.join(`,
`)},td=o=>[`:host([motion="${o}"]:hover)`,`:host([motion="${o}"]:focus-visible)`,`:host([motion="${o}"][motion-active])`].join(`,
`),Qt=o=>Jt.map(e=>`${o(e)} {
${Qa(e)}
}`).join(`
`),ea=n`
  /* the defaults, for the page; a shadow root reads them by inheritance
     and every use carries the same fallback for where DDD is not loaded */
  html {
    --ddd-motion-icon-duration: var(--ddd-duration-slow, 600ms);
    --ddd-motion-icon-timing: var(--ddd-timing-ease, ease-in-out);
    --ddd-motion-icon-distance: var(--ddd-spacing-1, 4px);
  }
  @media (prefers-reduced-motion: no-preference) {
    ${Zt}
    ${v(Qt(ed))}
  }
`,ad=n`
  @media (prefers-reduced-motion: no-preference) {
    ${Zt}
    ${v(Qt(td))}
  }
`;globalThis.document&&globalThis.dispatchEvent&&(globalThis.DDDMotion=globalThis.DDDMotion||{},globalThis.DDDMotion.names=Jt,globalThis.DDDMotion.adoptHost=dd,globalThis.dispatchEvent(new CustomEvent("ddd-motion-ready")))});var aa,da=b(()=>{y();aa=n`
  @media (prefers-reduced-motion: reduce) {
    :host,
    *,
    *::before,
    *::after {
      animation-duration: var(--ddd-duration-reduced, 0.01ms) !important;
      animation-iteration-count: 1 !important;
      transition-duration: var(--ddd-duration-reduced, 0.01ms) !important;
      transition-delay: 0ms !important;
      scroll-behavior: auto !important;
    }
  }
`});var ge,be=b(()=>{y();ge=class o extends f{static get styles(){return[n`
        :host {
          display: block;
          position: absolute;
          outline: none;
          z-index: var(--ddd-z-tooltip, 10100);
          -moz-user-select: none;
          -ms-user-select: none;
          -webkit-user-select: none;
          user-select: none;
          cursor: default;
          pointer-events: none;
        }
        /* a shown tooltip can be hovered without disappearing (WCAG 1.4.13) */
        :host([data-showing]) {
          pointer-events: auto;
        }

        #tooltip {
          display: block;
          outline: none;
          font-size: var(--simple-tooltip-font-size, 10px);
          line-height: var(--ddd-lh-100, 1);
          background-color: var(--simple-tooltip-background, #616161);
          color: var(--simple-tooltip-text-color, white);
          padding: var(--simple-tooltip-padding, 8px);
          margin: var(--simple-tooltip-margin, 0px);
          border-radius: var(--simple-tooltip-border-radius, 2px);
          width: var(--simple-tooltip-width);
        }

        @keyframes keyFrameScaleUp {
          0% {
            transform: scale(0);
          }

          100% {
            transform: scale(1);
          }
        }

        @keyframes keyFrameScaleDown {
          0% {
            transform: scale(1);
          }

          100% {
            transform: scale(0);
          }
        }

        @keyframes keyFrameFadeInOpacity {
          0% {
            opacity: 0;
          }

          100% {
            opacity: var(--simple-tooltip-opacity, 0.9);
          }
        }

        @keyframes keyFrameFadeOutOpacity {
          0% {
            opacity: var(--simple-tooltip-opacity, 0.9);
          }

          100% {
            opacity: 0;
          }
        }

        @keyframes keyFrameSlideDownIn {
          0% {
            transform: translateY(-2000px);
            opacity: 0;
          }

          10% {
            opacity: var(--ddd-opacity-20, 0.2);
          }

          100% {
            transform: translateY(0);
            opacity: var(--simple-tooltip-opacity, 0.9);
          }
        }

        @keyframes keyFrameSlideDownOut {
          0% {
            transform: translateY(0);
            opacity: var(--simple-tooltip-opacity, 0.9);
          }

          10% {
            opacity: var(--ddd-opacity-20, 0.2);
          }

          100% {
            transform: translateY(-2000px);
            opacity: 0;
          }
        }

        .fade-in-animation {
          opacity: 0;
          animation-delay: var(--simple-tooltip-delay-in, 500ms);
          animation-name: keyFrameFadeInOpacity;
          animation-iteration-count: 1;
          animation-timing-function: ease-in;
          animation-duration: var(--simple-tooltip-duration-in, 500ms);
          animation-fill-mode: forwards;
        }

        .fade-out-animation {
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 0ms);
          animation-name: keyFrameFadeOutOpacity;
          animation-iteration-count: 1;
          animation-timing-function: var(--ddd-timing-exit, ease-in);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .scale-up-animation {
          transform: scale(0);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-in, 500ms);
          animation-name: keyFrameScaleUp;
          animation-iteration-count: 1;
          animation-timing-function: ease-in;
          animation-duration: var(--simple-tooltip-duration-in, 500ms);
          animation-fill-mode: forwards;
        }

        .scale-down-animation {
          transform: scale(1);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameScaleDown;
          animation-iteration-count: 1;
          animation-timing-function: var(--ddd-timing-exit, ease-in);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .slide-down-animation {
          transform: translateY(-2000px);
          opacity: 0;
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameSlideDownIn;
          animation-iteration-count: 1;
          animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .slide-down-animation-out {
          transform: translateY(0);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameSlideDownOut;
          animation-iteration-count: 1;
          animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .cancel-animation {
          animation-delay: -30s !important;
        }

        /* reduced motion: near-zero duration, not none, because show and
           hide finish on animationend. The delay before showing is timing,
           not motion, and stays. */
        @media (prefers-reduced-motion: reduce) {
          .fade-in-animation,
          .fade-out-animation,
          .scale-up-animation,
          .scale-down-animation,
          .slide-down-animation,
          .slide-down-animation-out {
            animation-duration: var(--ddd-duration-reduced, 0.01ms);
          }
        }

        /* #tooltip.hidden (not .hidden) so the id-level width/padding/margin
           on #tooltip above cannot override the 1px visually-hidden box */
        #tooltip.hidden {
          position: absolute;
          left: -10000px;
          inset-inline-start: -10000px;
          inset-inline-end: initial;
          top: auto;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: 0;
          overflow: hidden;
        }
      `]}render(){return c` <div
      id="tooltip"
      class="hidden"
      @animationend="${this._onAnimationEnd}"
    >
      <slot></slot>
    </div>`}static get properties(){return{...super.properties,for:{type:String},manualMode:{type:Boolean,attribute:"manual-mode"},position:{type:String},fitToVisibleBounds:{type:Boolean,attribute:"fit-to-visible-bounds"},offset:{type:Number},marginTop:{type:Number,attribute:"margin-top"},animationDelay:{type:Number,attribute:"animation-delay"},animationEntry:{type:String,attribute:"animation-entry"},animationExit:{type:String,attribute:"animation-exit"},_showing:{type:Boolean}}}static get tag(){return"simple-tooltip"}constructor(){super(),this.manualMode=!1,this.position="bottom",this.fitToVisibleBounds=!1,this.offset=14,this.marginTop=14,this.animationEntry="",this.animationExit="",this.animationConfig={entry:[{name:"fade-in-animation",node:this,timing:{delay:0}}],exit:[{name:"fade-out-animation",node:this}]},this.__boundAnimationEnd=this._onAnimationEnd.bind(this),this.__boundHostMouseEnter=()=>clearTimeout(this.__hideTimer),this.__boundHostMouseLeave=()=>this._hideSoon(),this.__boundShow=()=>{clearTimeout(this.__hideTimer),this.show()},this.__boundHide=this.hide.bind(this),this.__boundHideSoon=()=>this._hideSoon(),this.__boundEscape=e=>{e.key==="Escape"&&this._showing&&this.hide()}}get target(){let e=this.parentNode,t=this.getRootNode(),a;return this.for?a=t.querySelector("#"+CSS.escape(this.for)):a=e.nodeType==Node.DOCUMENT_FRAGMENT_NODE?t.host:e,a}connectedCallback(){super.connectedCallback(),this.addEventListener("webkitAnimationEnd",this.__boundAnimationEnd),this.addEventListener("mouseenter",this.__boundHostMouseEnter),this.addEventListener("mouseleave",this.__boundHostMouseLeave),this.manualMode||this._findTarget()}disconnectedCallback(){globalThis.removeEventListener("keydown",this.__boundEscape,!0),clearTimeout(this.__hideTimer),this._removeListeners(),this._unlinkTarget(),this.removeEventListener("webkitAnimationEnd",this.__boundAnimationEnd),this.removeEventListener("mouseenter",this.__boundHostMouseEnter),this.removeEventListener("mouseleave",this.__boundHostMouseLeave),super.disconnectedCallback()}playAnimation(e){e==="entry"?this.show():e==="exit"&&this.hide()}cancelAnimation(){this.shadowRoot.querySelector("#tooltip").classList.add("cancel-animation")}show(){if(!this._showing){if(this.textContent.trim()===""){let e=!0,t=this.children;for(let a=0;a<t.length;a++)if(t[a].textContent.trim()!==""){e=!1;break}if(e)return}this._showing=!0,this.setAttribute("data-showing",""),this._linkTarget(),globalThis.addEventListener("keydown",this.__boundEscape,!0),this.shadowRoot.querySelector("#tooltip").classList.remove("hidden"),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.updatePosition(),this._animationPlaying=!0,this.shadowRoot.querySelector("#tooltip").classList.add(this._getAnimationType("entry"))}}_timeToMs(e){if(typeof e!="string")return 0;let t=e.trim();if(t.endsWith("ms")){let d=parseFloat(t.replace("ms",""));return Number.isNaN(d)?0:d}if(t.endsWith("s")){let d=parseFloat(t.replace("s",""));return Number.isNaN(d)?0:d*1e3}let a=parseFloat(t);return Number.isNaN(a)?0:a}_getExitAnimationTiming(){let e=this.shadowRoot&&this.shadowRoot.querySelector?this.shadowRoot.querySelector("#tooltip"):null;if(!e||!globalThis.getComputedStyle)return{delay:0,duration:0};let t=globalThis.getComputedStyle(e),a=(t.animationDuration||"0s").split(",")[0].trim(),d=(t.animationDelay||"0s").split(",")[0].trim();return{delay:this._timeToMs(d),duration:this._timeToMs(a)}}hide(){if(clearTimeout(this.__hideTimer),!this._showing)return;if(this.removeAttribute("data-showing"),globalThis.removeEventListener("keydown",this.__boundEscape,!0),this._animationPlaying){this._showing=!1,this._cancelAnimation();return}else this._onAnimationFinish();this._showing=!1,this._animationPlaying=!0;let e=this._getExitAnimationTiming(),t=e.delay+e.duration;clearTimeout(this.__debounceCancel),this.__debounceCancel=setTimeout(()=>{this._cancelAnimation()},Math.max(0,t+50)),t===0&&globalThis.requestAnimationFrame(()=>this._onAnimationEnd())}updatePosition(){if(!this._target||!this.offsetParent)return;let e=this.offset;this.marginTop!=14&&this.offset==14&&(e=this.marginTop);let t=this.offsetParent.getBoundingClientRect(),a=this._target.getBoundingClientRect(),d=this.getBoundingClientRect(),i=(a.width-d.width)/2,l=(a.height-d.height)/2,r=a.left-t.left,s=a.top-t.top,m,p;switch(this.position){case"top":m=r+i,p=s-d.height-e;break;case"bottom":m=r+i,p=s+a.height+e;break;case"left":m=r-d.width-e,p=s+l;break;case"right":m=r+a.width+e,p=s+l;break}this.fitToVisibleBounds?(t.left+m+d.width>globalThis.innerWidth?(this.style.right="0px",this.style.left="auto"):(this.style.left=Math.max(0,m)+"px",this.style.right="auto"),t.top+p+d.height>globalThis.innerHeight?(this.style.bottom=t.height-s+e+"px",this.style.top="auto"):(this.style.top=Math.max(-t.top,p)+"px",this.style.bottom="auto")):(this.style.left=m+"px",this.style.top=p+"px")}_addListeners(){this._target&&(this._target.addEventListener("mouseenter",this.__boundShow),this._target.addEventListener("focus",this.__boundShow),this._target.addEventListener("mouseleave",this.__boundHideSoon),this._target.addEventListener("blur",this.__boundHide),this._target.addEventListener("tap",this.__boundHide))}_findTarget(){this.manualMode||this._removeListeners(),this._unlinkTarget(),this._target=this.target,this.manualMode||this._addListeners(),this._linkTarget()}_hideSoon(){clearTimeout(this.__hideTimer),this.__hideTimer=setTimeout(()=>this.hide(),150)}_tooltipText(){return(this.textContent||"").trim().replace(/\s+/g," ")}_syncRole(){this._tooltipText()!==""?this.setAttribute("role","tooltip"):this.removeAttribute("role")}_linkTarget(){let e=this._target;if(!e||!e.getAttribute||!this.isConnected)return;let t=this._tooltipText(),a=(e.getAttribute("aria-label")||e.getAttribute("label")||e.getAttribute("title")||e.textContent||"").trim().replace(/\s+/g," ");if(!t||t.toLowerCase()===a.toLowerCase()){this._unlinkTarget();return}if(e.getRootNode()===this.getRootNode()){this.id||(o.__count=(o.__count||0)+1,this.id=`simple-tooltip-${o.__count}`);let d=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter(i=>i!=="");d.includes(this.id)||(d.push(this.id),e.setAttribute("aria-describedby",d.join(" "))),this.__linked={target:e,id:this.id}}else if("ariaDescribedByElements"in e&&e.getRootNode().host!==this){let d=e.ariaDescribedByElements||[];d.includes(this)||(e.ariaDescribedByElements=[...d,this]),this.__linked={target:e}}}_unlinkTarget(){let e=this.__linked;if(!e)return;let t=e.target;if(e.id){let a=(t.getAttribute("aria-describedby")||"").split(/\s+/).filter(d=>d!==""&&d!==e.id);a.length?t.setAttribute("aria-describedby",a.join(" ")):t.removeAttribute("aria-describedby")}else if(t.ariaDescribedByElements){let a=t.ariaDescribedByElements.filter(d=>d!==this);t.ariaDescribedByElements=a.length?a:null}this.__linked=null}_manualModeChanged(){this.manualMode?this._removeListeners():this._addListeners()}_cancelAnimation(){clearTimeout(this.__debounceCancel),this._animationPlaying=!1,this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("entry")),this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.add("hidden")}_onAnimationFinish(){this._showing&&(this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("entry")),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.add(this._getAnimationType("exit")))}_onAnimationEnd(){this._animationPlaying=!1,this._showing||(this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.shadowRoot.querySelector("#tooltip").classList.add("hidden"))}_getAnimationType(e){if(e==="entry"&&this.animationEntry!=="")return this.animationEntry;if(e==="exit"&&this.animationExit!=="")return this.animationExit;if(this.animationConfig[e]&&typeof this.animationConfig[e][0].name=="string"){if(this.animationConfig[e][0].timing&&this.animationConfig[e][0].timing.delay&&this.animationConfig[e][0].timing.delay!==0){let t=this.animationConfig[e][0].timing.delay;e==="entry"?globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-in",t+"ms"):e==="exit"&&globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-out",t+"ms")}return this.animationConfig[e][0].name}}_removeListeners(){this._target&&(this._target.removeEventListener("mouseenter",this.__boundShow),this._target.removeEventListener("focus",this.__boundShow),this._target.removeEventListener("mouseleave",this.__boundHideSoon),this._target.removeEventListener("blur",this.__boundHide),this._target.removeEventListener("tap",this.__boundHide))}firstUpdated(e){this._syncRole(),this.setAttribute("tabindex",-1),this._findTarget();let t=this.shadowRoot.querySelector("slot");t&&t.addEventListener("slotchange",()=>{this._syncRole(),this._linkTarget()})}updated(e){e.forEach((t,a)=>{a=="for"&&this._findTarget(this[a],t),a=="manualMode"&&this._manualModeChanged(this[a],t),a=="animationDelay"&&this._delayChange(this[a],t)})}_delayChange(e){e!==500&&globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-in",e+"ms")}};globalThis.customElements.define(ge.tag,ge)});function tt(o){return o&&o.toLowerCase?o.toLowerCase():null}function H(o){return o&&T[o]?T[o]:null}function oa(o){let e=tt(o);return e?Object.keys(T).filter(t=>{let a=T[t];return a&&Array.isArray(a.allowedTags)&&a.allowedTags.includes(e)}).map(t=>{let a=T[t];return{value:t,text:a.name}}):[]}function la(){let o={};return Object.keys(T).forEach(e=>{let t=T[e];t&&t.properties&&Object.keys(t.properties).forEach(a=>{o[a]=!0})}),Object.keys(o)}function od(o){let e=tt(o);if(!e)return null;let t=null;return Object.keys(T).forEach(a=>{let d=T[a];!t&&d&&d.default===!0&&Array.isArray(d.allowedTags)&&d.allowedTags.includes(e)&&(t=a)}),t?{key:t,...T[t]}:null}function ia(o){let e=tt(o);if(!e)return null;let t=od(e);return!t||!t.properties?null:{demoSchema:[{tag:e,properties:{"data-style-guide":t.key,...t.properties},content:""}]}}var T,at=b(()=>{T={headline:{name:"Headline",allowedTags:["h1","h2"],default:!0,properties:{"data-design-treatment":"vert","data-primary":"8","data-padding":"xs","data-border-radius":"xs"}},byline:{name:"Byline",allowedTags:["h1","h2","h3","h4","h5","h6"],default:!1,properties:{"data-design-treatment":"horz-10p","data-primary":"8","data-border-radius":"xs"}},sectionDivider:{name:"Section divider",allowedTags:["h2","h3","h4"],default:!1,properties:{"data-design-treatment":"horz-md","data-primary":"2","data-padding":"xs"}},bannerHeading:{name:"Banner",allowedTags:["h2","h3","h4","h5","h6"],default:!1,properties:{"data-design-treatment":"bg","data-primary":"2","data-border-radius":"xs"}},"style-1":{name:"Box Style 1",allowedTags:["p"],default:!1,properties:{"data-design-treatment":"dropCap-sm","data-accent":"2","data-border-radius":"md"}},calloutInfo:{name:"Callout - Info",allowedTags:["p"],default:!1,properties:{"data-primary":"24","data-accent":"9","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutWarning:{name:"Callout - Warning",allowedTags:["p"],default:!1,properties:{"data-primary":"23","data-accent":"8","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutSuccess:{name:"Callout - Success",allowedTags:["p"],default:!1,properties:{"data-primary":"25","data-accent":"10","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutError:{name:"Callout - Error",allowedTags:["p"],default:!1,properties:{"data-primary":"22","data-accent":"7","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},pullQuote:{name:"Pull quote",allowedTags:["blockquote"],default:!1,properties:{"data-design-treatment":"dropCap-sm","data-primary":"2","data-accent":"2","data-border-radius":"xs","data-padding":"s"}},statBlock:{name:"Stat block",allowedTags:["div"],default:!1,properties:{"data-primary":"10","data-accent":"2","data-padding":"m","data-border-radius":"md","data-box-shadow":"sm","data-text-align":"center"}},readingRequired:{name:"Required reading",allowedTags:["ul","ol"],default:!1,properties:{"data-design-treatment":"reading-required"}},readingOptional:{name:"Optional reading",allowedTags:["ul","ol"],default:!1,properties:{"data-design-treatment":"reading-optional"}},listDisc:{name:"Disc bullets",allowedTags:["ul"],default:!1,properties:{"data-design-treatment":"list-disc"}},listCircle:{name:"Circle bullets",allowedTags:["ul"],default:!1,properties:{"data-design-treatment":"list-circle"}},keyPoints:{name:"Key points",allowedTags:["ul"],default:!1,properties:{"data-primary":"2","data-accent":"2","data-border-radius":"md","data-padding":"s"}},listLowerAlpha:{name:"Letters (a, b, c)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-lower-alpha"}},listUpperAlpha:{name:"Capital letters (A, B, C)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-upper-alpha"}},listLowerRoman:{name:"Roman numerals (i, ii, iii)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-lower-roman"}}}});var ve,ra=b(()=>{y();be();ye();Je();at();ve=class extends dt(f){constructor(){super(),this.type=null,this.option=0,this.tooltip=!1}static get styles(){return[super.styles,...Gt,Xe,n`
        :host {
          display: flex;
          padding: 0;
          margin: 0;
          font-size: var(--ddd-font-size-4xs);
        }

        .sample {
          transition:
            background-color var(--ddd-duration-normal, 0.3s) ease-in-out,
            color var(--ddd-duration-normal, 0.3s) ease-in-out,
            border-color var(--ddd-duration-normal, 0.3s) ease-in-out;
        }

        :host([type="accent"]) .sample,
        :host([type="primary"]) .sample {
          border: var(--ddd-border-xs);
          border-radius: var(--ddd-radius-xs);
          height: var(--ddd-spacing-6);
          width: var(--ddd-spacing-6);
          display: inline-block;
        }

        :host([type="border"]) .sample,
        :host([type="border-radius"]) .sample,
        :host([type="box-shadow"]) .sample {
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            light-dark(black, white)
          );
          --ddd-theme-accent: var(
            --ddd-sample-theme-accent,
            var(--ddd-accent-3)
          );
          background-color: var(--ddd-theme-accent);
          border-color: var(--ddd-theme-primary);
          height: var(--ddd-spacing-4);
          width: var(--ddd-spacing-8);
          display: inline-block;
        }
        :host([type="border"]) .sample {
          height: calc(var(--ddd-spacing-4) - var(--ddd-theme-border-size));
          width: calc(var(--ddd-spacing-8) - var(--ddd-theme-border-size));
        }
        :host([type="border-radius"]) .sample {
          border: var(--ddd-border-lg);
          height: var(--ddd-spacing-2);
          width: var(--ddd-spacing-2);
          border-color: var(--ddd-theme-primary);
          clip-path: polygon(50% 0, 0 50%, 0 0, 0 0);
          transform: scale(2);
          padding: 0;
          margin-left: 6px;
          margin-top: 6px;
        }
        :host([type="box-shadow"]) .sample {
          border: var(--ddd-border-sm);
          border-color: var(--ddd-theme-primary);
          margin: 0 12px 12px 12px;
        }

        :host([type="accent"]:hover) .sample,
        :host([type="primary"]:hover) .sample {
          border-color: black;
        }
        :host([type="border"]) .label,
        :host([type="box-shadow"]) .label,
        :host([type="accent"]) .label,
        :host([type="primary"]) .label,
        :host([type="margin"]) .label,
        :host([type="padding"]) .label {
          font-size: var(--ddd-font-size-4xs);
          margin-left: var(--ddd-spacing-3);
          display: inline-block;
          vertical-align: top;
        }
        :host([type="border-radius"]) .label {
          margin-left: calc(-1 * var(--ddd-spacing-2));
          display: inline-block;
          vertical-align: top;
        }

        :host([type="margin"]) .label,
        :host([type="padding"]) .label {
          font-weight: var(--ddd-font-weight-bold);
        }
        :host([type="accent"]) .sample {
          background-color: var(--ddd-theme-accent);
        }
        :host([type="primary"]) .sample {
          background-color: var(--ddd-theme-primary);
        }

        :host([type="margin"]) .sample[data-margin],
        :host([type="padding"]) .sample {
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            light-dark(black, white)
          );
          display: inline-block;
          height: var(--ddd-spacing-4);
          padding-top: 0;
          padding-bottom: 0;
          padding-left: 0;
          background-color: var(--ddd-theme-primary);
          margin: 0;
        }

        /* style guide presets: the label is a small live sample */
        :host([type="style-guide"]) {
          display: block;
          width: 100%;
        }
        :host([type="style-guide"]) .wrapper {
          width: 100%;
        }
        :host([type="style-guide"]) .sample {
          display: none;
        }
        :host([type="style-guide"]) ul.label,
        :host([type="style-guide"]) ol.label {
          margin: 0;
          padding-inline-start: var(--ddd-spacing-6);
        }
        :host([type="style-guide"]) .label li {
          font-size: var(--ddd-font-size-4xs);
          text-align: start;
        }
        :host([type="style-guide"])
          .label:not([data-design-treatment^="reading-"])
          li {
          margin: 0;
          padding-top: 0;
          padding-bottom: 0;
        }
        :host([type="style-guide"]) .label {
          display: block;
          font-weight: var(--ddd-font-weight-medium);
          font-size: var(--ddd-font-size-4xs);
          line-height: var(--ddd-lh-140);
        }
        /* accent blocks style p / ul / div in content; the sample is a span */
        :host([type="style-guide"]) .label[data-accent] {
          background-color: var(--ddd-theme-accent);
          color: light-dark(currentcolor, var(--ddd-theme-colorContrast));
          border: var(--ddd-border-sm);
          border-color: var(--ddd-theme-primary);
        }
        :host([type="style-guide"]) .label[data-accent]:not([data-padding]) {
          padding: var(--ddd-spacing-2);
        }

        /* design treatments may require display block */
        :host([type="design-treatment"]) .label {
          display: block;
          font-weight: bold;
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            var(--ddd-primary-0)
          );
          min-height: calc(
            (var(--initialLetter) / 4 * var(--ddd-theme-body-font-size) * 1.5) +
              4px
          );
        }

        :host([type="design-treatment"][option="bg"]) .label {
          color: var(
            --ddd-theme-bgContrast,
            var(--lowContrast-override, black)
          );
        }

        :host([type="font-weight"]) .label,
        :host([type="font-family"]) .label {
          font-size: var(--ddd-font-size-xxs);
        }

        /* @hack just for the docs bc we can't visualize margins */
        [data-margin="center"] {
          margin-left: auto;
          margin-right: auto;
        }
        [data-margin="xs"] {
          padding: var(--ddd-spacing-2);
        }
        [data-margin="s"] {
          padding: var(--ddd-spacing-4);
        }
        [data-margin="m"] {
          padding: var(--ddd-spacing-8);
        }
        [data-margin="l"] {
          padding: var(--ddd-spacing-12);
        }
        [data-margin="xl"] {
          padding: var(--ddd-spacing-16);
        }

        /* instructional context: a compact row like the other pickers,
           a small icon in the action's color before a bold label */
        :host([type="instructional-action"]) .label {
          display: flex;
          align-items: center;
          gap: var(--ddd-spacing-2);
          font-weight: var(--ddd-font-weight-bold);
          font-size: var(--ddd-font-size-4xs);
          line-height: var(--ddd-lh-120);
        }
        [data-instructional-action]::before {
          flex: 0 0 auto;
          padding: 0;
          margin: 0;
          height: var(--ddd-icon-xxs);
          width: var(--ddd-icon-xxs);
        }

        /* @hack so that we reduce the size of the drop cap or it'll be ridiculous */
        :host([type="design-treatment"])
          .label[data-design-treatment^="dropCap"]::first-letter {
          -webkit-initial-letter: calc(var(--initialLetter) / 3);
          initial-letter: calc(var(--initialLetter) / 3);
        }
        /* @hack so we can see fonts relative to each other, not exact size */
        :host([type="font-size"]) span ::slotted(*) {
          font-size: var(--ddd-font-size-xs);
        }
        :host([type="font-size"]) .label {
          font-size: 0.8em;
        }
        :host([option^="type"]) .label {
          font-size: 0.5em;
        }
        :host([option^="type"]) .label::after {
          content: " (50% scale)";
          font-size: var(--ddd-font-size-4xs);
        }

        /* when tooltip is active, keep the label available to assistive
           tech but visually hide it since the name is presented on hover
           via simple-tooltip instead */
        :host([tooltip]) .label {
          position: absolute;
          left: -10000px;
          inset-inline-start: -10000px;
          inset-inline-end: initial;
          top: auto;
          width: 1px;
          height: 1px;
          margin: 0;
          overflow: hidden;
        }
      `]}connectedCallback(){super.connectedCallback(),this.__designSystemChanged=()=>this.requestUpdate(),globalThis.addEventListener("design-system-active-changed",this.__designSystemChanged)}disconnectedCallback(){globalThis.removeEventListener("design-system-active-changed",this.__designSystemChanged),super.disconnectedCallback()}updated(e){if(super.updated&&super.updated(e),this.type==="style-guide"){this.shadowRoot&&(e.has("type")||e.has("option"))&&this._applyStyleGuidePreset();return}if(e.has("type")&&this.shadowRoot){let t;["accent","primary","padding","margin","border-radius","box-shadow","border"].includes(this.type)?t=this.shadowRoot.querySelector("span.sample"):this.type==="font-size"?t=this.shadowRoot.querySelector("div.wrapper"):t=this.shadowRoot.querySelector("span.label");for(let a in de)t.removeAttribute(`data-${a}`);setTimeout(()=>{t.setAttribute(`data-${this.type}`,this.option)},0)}if(e.has("option")&&this.shadowRoot&&this.type){let t=this.shadowRoot.querySelector(`span[data-${this.type}]`);t&&t.setAttribute(`data-${this.type}`,this.option)}}_applyStyleGuidePreset(){let e=this.shadowRoot.querySelector(".label");if(!e)return;Array.from(e.attributes).forEach(a=>{a.name.indexOf("data-")===0&&e.removeAttribute(a.name)});let t=H(this.option);t&&t.properties&&Object.keys(t.properties).forEach(a=>{let d=t.properties[a];a==="data-design-treatment"&&String(d).indexOf("dropCap")===0||e.setAttribute(a,d)})}get sampleLabel(){if(this.type==="style-guide"){let t=H(this.option);return t?t.name:""}let e=this.type?de[this.type]:null;return!e||e[this.option]==null?"":this.type==="primary"||this.type==="accent"?Mt(this.type,this.option):e[this.option]}get styleGuideListTag(){if(this.type!=="style-guide")return null;let e=H(this.option);return e&&Array.isArray(e.allowedTags)&&e.allowedTags.length>0&&e.allowedTags.every(t=>t==="ul"||t==="ol")?e.allowedTags[0]:null}render(){let e=this.styleGuideListTag;return e==="ol"?c`<div class="wrapper">
        <ol class="label">
          <li>${this.sampleLabel}</li>
        </ol>
      </div>`:e==="ul"?c`<div class="wrapper">
        <ul class="label">
          <li>${this.sampleLabel}</li>
        </ul>
      </div>`:c`
      <div class="wrapper">
        <span class="sample" id="sample"></span
        ><span class="label">${this.sampleLabel}<slot></slot></span>
      </div>
      ${this.tooltip?c`<simple-tooltip
              for="sample"
              fit-to-visible-bounds
              position="top"
              >${this.sampleLabel}</simple-tooltip
            >`:""}
    `}static get properties(){return{type:{type:String,reflect:!0},option:{type:String},tooltip:{type:Boolean,reflect:!0}}}static get tag(){return"d-d-d-sample"}};globalThis.customElements.define(ve.tag,ve)});var ma={};Ta(ma,{registerDDDStyleGuideAuthoring:()=>cd});function ld(o,e){let a=Object.keys(o.formElements||{}).find(d=>d.endsWith(`.${e}`));return a?o.formElements[a]:null}function id(o){let e=ia(o);return e&&e.demoSchema&&e.demoSchema[0]?e.demoSchema[0]:null}function sa(o,e){if(!e||!o)return null;let t=id(o);if(!t)return null;re.has(e)||re.set(e,Array.isArray(e.demoSchema)?JSON.parse(JSON.stringify(e.demoSchema)):null);let a=e.demoSchema&&e.demoSchema[0]?e.demoSchema[0]:{},d=a.properties?a.properties:{};return e.demoSchema=[{tag:a.tag||t.tag||o,content:typeof a.content=="string"?a.content:typeof t.content=="string"?t.content:"",properties:{...t.properties||{},...d}}],t}function xe(o,e,t){if(!o||!e)return;let a=sa(e,t);a&&(o.styleGuideSchema||(o.styleGuideSchema={}),o.styleGuideSchema[e]||(o.styleGuideSchema[e]={}),o.styleGuideSchema[e].demoSchema=[{tag:a.tag||e,content:typeof a.content=="string"?a.content:"",properties:{...a.properties||{}}}],o.styleGuideSchema[e].source=ca,o.elementList&&o.elementList[e]&&o.elementList[e]!==t&&sa(e,o.elementList[e]))}function sd(o){if(!o)return;let e=o.styleGuideSchema||{};Object.keys(e).forEach(t=>{e[t]&&e[t].source===ca&&delete e[t]}),Object.keys(o.elementList||{}).forEach(t=>{let a=o.elementList[t];if(a&&re.has(a)){let d=re.get(a);d?a.demoSchema=d:delete a.demoSchema,re.delete(a)}})}function nd(o,e={}){if(!e.form||!e.form.formElements)return;let t=e.form,a=o&&o.detail?o.detail.value:void 0,d=H(a),i=d&&d.properties?d.properties:null;Object.keys(t.formElements).filter(r=>r.indexOf("settings.configure.ddd-styles.")===0).forEach(r=>{let s=t.formElements[r];!(r.indexOf(".ddd-styleguide")!==-1||r.indexOf(".data-style-guide")!==-1)&&s&&(s.field&&typeof s.field.disabled<"u"&&(i?(typeof s.field.__dddStyleGuidePrevDisabled>"u"&&(s.field.__dddStyleGuidePrevDisabled=!!s.field.disabled),s.field.disabled=!0):typeof s.field.__dddStyleGuidePrevDisabled<"u"&&(s.field.disabled=s.field.__dddStyleGuidePrevDisabled,delete s.field.__dddStyleGuidePrevDisabled)),s.element&&typeof s.element.disabled<"u"&&(i?(typeof s.element.__dddStyleGuidePrevDisabled>"u"&&(s.element.__dddStyleGuidePrevDisabled=!!s.element.disabled),s.element.disabled=!0):typeof s.element.__dddStyleGuidePrevDisabled<"u"&&(s.element.disabled=s.element.__dddStyleGuidePrevDisabled,delete s.element.__dddStyleGuidePrevDisabled)))}),la().forEach(r=>{let s=i&&typeof i[r]<"u"?i[r]:void 0,m=ld(t,r);m&&m.element?m.element.value=s:typeof t._setValue=="function"&&t._setValue(`settings.configure.${r}`,s)})}function ie(o=null){let e=o;return!e&&globalThis.DesignSystemManager&&typeof globalThis.DesignSystemManager.requestAvailability=="function"&&(e=globalThis.DesignSystemManager.requestAvailability()),e?typeof e.isActiveCompatible=="function"?e.isActiveCompatible("ddd"):e.active==="ddd":!1}function na(o){!o||typeof o.designSystemHAXProperties!="function"||Object.keys(o.elementList||{}).forEach(e=>{o.elementList[e]&&(o.elementList[e]=o.designSystemHAXProperties(o.elementList[e],e))})}function cd(o={}){let e=o.manager||null,t=o.options&&typeof o.options.HAXOptionSampleFactory=="function"?o.options.HAXOptionSampleFactory:null;if(typeof t!="function"||!globalThis||!globalThis.addEventListener||globalThis.__dddStyleGuideAuthoringRegistered)return;globalThis.__dddStyleGuideAuthoringRegistered=!0;let a=()=>{if(globalThis.HaxStore&&typeof globalThis.HaxStore.requestAvailability=="function"){let d=globalThis.HaxStore.requestAvailability();if(d.__dddStyleGuideAuthoringApplied)return;d.__dddStyleGuideAuthoringApplied=!0,d.__dddStyleGuideDefaultSchemaReady||(d.__dddStyleGuideDefaultSchemaReady=!0,globalThis.addEventListener("hax-register-properties",l=>{ie(e)&&l&&l.detail&&l.detail.tag&&l.detail.properties&&xe(d,l.detail.tag,l.detail.properties)})),ie(e)&&Object.keys(d.elementList||{}).forEach(l=>{xe(d,l,d.elementList[l])});let i=typeof d.designSystemHAXProperties=="function"?d.designSystemHAXProperties.bind(d):null;d.designSystemHAXProperties=(l,r)=>{if(!l||(i&&(l=i(l,r)),!l))return l;l.settings||(l.settings={}),Array.isArray(l.settings.configure)||(l.settings.configure=[]);let s=l.designSystem&&typeof l.designSystem=="object"?l.designSystem:{};if(l.settings.configure=l.settings.configure.filter($=>$&&$.property!=="ddd-styles"),!ie(e))return l;let m=[],p=[],h=[],x=[],w=[],S=[];l.canScale&&m.push({attribute:"data-width",title:"Width",description:"Scaled relative to width of container",inputMethod:"slider",min:l.canScale.min?l.canScale.min:25,max:l.canScale.max?l.canScale.max:100,step:l.canScale.step?l.canScale.step:25});let j=d.isInlineElement(r);if(l.gizmo&&l.gizmo.meta&&l.gizmo.meta.inlineOnly&&(j=!0),!l.hideDefaultSettings&&!j&&l.designSystem!==!1){let $=oa(r);$.length>0&&p.push({attribute:"data-style-guide",title:"Style guide",description:"Preset style combinations from the style guide",inputMethod:"radio",onValueChanged:nd,itemsList:$.map(st=>({...st,html:c`<d-d-d-sample
                  type="style-guide"
                  option="${st.value}"
                ></d-d-d-sample>`}))}),["media-image","img"].includes(r)?m.push({attribute:"data-float-position",title:"Float Position",description:"Alignment relative to other items on large screens",inputMethod:"select",options:{"":"-- default --",left:"Left",center:"Center",right:"Right"}}):s.textAlign!==!1&&m.push({attribute:"data-text-align",title:"Text align",description:"Horizontal alignment of text",inputMethod:"select",options:{"":"-- default --",left:"Left",center:"Center",right:"Right",justify:"Justify"}}),rd.includes(r)&&m.push({attribute:"data-measure",title:"Line length",description:"Limit how far lines of text run, for easier reading",inputMethod:"select",options:{"":"-- default --",sm:"Narrow (45 characters)",md:"Comfortable (65 characters)",lg:"Wide (80 characters)"}}),m.push({attribute:"data-padding",title:"Padding",description:"Padding for added aesthetics",inputMethod:"radio",itemsList:[...t("padding")]}),m.push({attribute:"data-margin",title:"Margin",description:"Margin for added aesthetics",inputMethod:"radio",itemsList:[...t("margin")]})}return(l.designSystem===!0||s.designTreatment===!0)&&(["p","blockquote"].includes(r)?h.push({attribute:"data-design-treatment",title:"Design treatment",description:"Minor aesthetic treatments for emphasis",inputMethod:"radio",itemsList:[...t("design-treatment").filter($=>!!($&&$.value.startsWith("dropCap")))]}):["h1","h2","h3","h4","h5","h6"].includes(r)&&h.push({attribute:"data-design-treatment",title:"Design treatment",description:"Minor aesthetic treatments for emphasis",inputMethod:"radio",itemsList:[...t("design-treatment").filter($=>!!($&&!$.value.startsWith("dropCap")))]})),(l.designSystem===!0||s.accent===!0)&&S.push({attribute:"data-accent",title:"Accent color",description:"Offset items visually for aesthetic purposes",inputMethod:"radio",itemsList:[...t("accent")]}),(l.designSystem===!0||s.primary===!0)&&S.push({attribute:"data-primary",title:"Primary color",description:"Primary color to apply color, often for meaning or aesthetic",inputMethod:"radio",itemsList:[...t("primary")]}),(l.designSystem===!0||s.designTreatment===!0)&&["h1","h2","h3","h4","h5","h6"].includes(r)&&h.push({attribute:"data-instructional-action",title:"Instructional Context",description:"Indicated to users visually",inputMethod:"radio",itemsList:[...t("instructional-action")]}),(l.designSystem===!0||s.text===!0)&&(x.push({attribute:"data-font-family",title:"Font family",inputMethod:"radio",itemsList:[...t("font-family")]}),x.push({attribute:"data-font-weight",title:"Font weight",description:"Ensure it is only for aesthetic purposes",inputMethod:"radio",itemsList:[...t("font-weight")]}),x.push({attribute:"data-font-size",title:"Font size",description:"Ensure sizing is only for aesthetic purposes",inputMethod:"radio",itemsList:[...t("font-size")]})),(l.designSystem===!0||s.card===!0)&&(w=[{attribute:"data-border-radius",title:"Border radius",description:"Radius of the box border",inputMethod:"radio",itemsList:[...t("border-radius")]},{attribute:"data-border",title:"Border",description:"Thickness of the box border",inputMethod:"radio",itemsList:[...t("border")]},{attribute:"data-box-shadow",title:"Box shadow",description:"Subtly raises the box off the page",inputMethod:"radio",itemsList:[...t("box-shadow")]}]),l.settings.configure.push({inputMethod:"collapse",property:"ddd-styles",properties:[{title:"Style Guide",collapsed:!0,accordion:!0,property:"ddd-styleguide",disabled:p.length===0,properties:p,hidden:p.length===0},{title:"Design treatment",collapsed:!0,accordion:!0,property:"ddd-designtreatment",disabled:h.length===0,properties:h,hidden:h.length===0},{title:"Colors",collapsed:!0,accordion:!0,property:"ddd-card",disabled:S.length===0,properties:S,hidden:S.length===0},{title:"Font",collapsed:!0,accordion:!0,property:"ddd-font",disabled:x.length===0,properties:x,hidden:x.length===0},{title:"Spacing",collapsed:!0,accordion:!0,property:"ddd-spacing",disabled:m.length===0,properties:m,hidden:m.length===0},{title:"Box appearance",collapsed:!0,accordion:!0,property:"ddd-box",disabled:w.length===0,properties:w,hidden:w.length===0}]}),l},ie(e)&&Object.keys(d.elementList||{}).forEach(l=>{xe(d,l,d.elementList[l])}),na(d),d.__dddDesignSystemSwitchListener||(d.__dddDesignSystemSwitchListener=!0,globalThis.addEventListener("design-system-active-changed",()=>{ie(e)?Object.keys(d.elementList||{}).forEach(l=>{xe(d,l,d.elementList[l])}):sd(d),na(d)}))}};a(),globalThis.addEventListener("hax-store-ready",a,{once:!0})}var re,ca,rd,pa=b(()=>{y();ra();at();re=new WeakMap,ca="ddd-style-guide",rd=["p","ul","ol","dl","blockquote","h1","h2","h3","h4","h5","h6"]});var ha,dt,N,ye=b(()=>{y();Ve();Je();Kt();ta();da();ha=function(o){return class extends o{constructor(){super(),this.dataPulse=null,this.__abortController=new AbortController}static get properties(){return{...super.properties,dataPulse:{type:String,reflect:!0,attribute:"data-pulse"}}}static get styles(){let e=[];return super.styles&&(e=super.styles),[e,Ht,Ke]}removePulseEffect(e){this.dataPulse=null}togglePulseEffect(e){e?(this.__abortController=new AbortController,this.addEventListener("mouseenter",this.removePulseEffect,{signal:this.__abortController.signal})):(this.removeEventListener("mouseenter",this.removePulseEffect),this.__abortController.abort())}updated(e){super.updated&&super.updated(e),e.has("dataPulse")&&(this.dataPulse!==null?this.togglePulseEffect(!0):this.togglePulseEffect(!1))}}},dt=function(o){return class extends o{constructor(){super(),this.isSafari=globalThis.safari!==void 0,le&&!le.systems.ddd&&(le.addDesignSystem({name:"ddd",styles:[...Nt,ea],fonts:Ot,integrations:{hax:{importer:()=>Promise.resolve().then(()=>(pa(),ma)),exportName:"registerDDDStyleGuideAuthoring",shouldLoad:e=>!!e&&!!e.editMode&&e.isAuthenticated!==!1,options:{HAXOptionSampleFactory:Rt}}},onload:()=>{CSS.supports("initial-letter","1")||(console.warn("CSS feature: initial-letter not supported"),console.warn("Adding dropCap-noSupport class"),globalThis.document.body.classList.add("dropCap-noSupport"))},hax:!0}),le.active="ddd")}static get properties(){return{...super.properties,isSafari:{type:Boolean,reflect:!0,attribute:"is-safari"}}}static get styles(){let e=[];return super.styles&&(e=super.styles),[e,qt,aa]}}},N=class extends dt(je(f)){constructor(){super()}static get tag(){return"d-d-d"}};globalThis.customElements.define(N.tag,N)});ye();y();et();y();var ba=[{id:"now",label:"Today",from:"hax:future-traveler"},{id:"steam",label:"1880s steam age",from:"hax_1880s_poster"},{id:"nouveau",label:"1900s modern marvel",from:"hax_1900s_poster"},{id:"deco",label:"1920s roaring twenties",from:"hax_1920s_poster"},{id:"wartime",label:"1940s home front poster",from:""},{id:"tomorrow",label:"1960s world of tomorrow",from:"hax_tomorrow_all_poster"},{id:"rainbow",label:"1970s rainbow",from:"hax_1970s_poster"},{id:"stripes",label:"1980s corporate",from:"hax_1980s_poster"},{id:"neon",label:"1980s cyberpunk",from:"hax_1980s_cyberpunk_poster"},{id:"handheld",label:"Handheld, four greens",from:"hax_gameboy_poster"},{id:"web",label:"1990s early web",from:"hax_1990s_poster"},{id:"polygon",label:"32-bit polygons",from:"hax_ps_poster"},{id:"flash",label:"2000s web cartoon",from:""},{id:"terminal",label:"Terminal",from:"hax_hacker_poster"}],md={ubiquity:"#2a7f86",accessible:"#1e407c",efficient:"#e98300",extensible:"#3ea39e",open:"#ffd100",agnostic:"#009cde",remixable:"#bc204b",sustainable:"#99cc00"},pd=["#e98300","#ffd100","#99cc00","#3ea39e","#009cde"],se="M3.2 15.4C3.2 9.6 7 6.6 12 6.6s8.8 3 8.8 8.8Z",fa=0,_=o=>g`
  ${o.back||""}
  <path d="M12 6.6v-.8" fill="none" stroke="${o.stalk}" stroke-width="1.4" stroke-linecap="round"></path>
  <circle class="ft-bulb" cx="12" cy="4" r="1.8" fill="${o.bulb}" stroke="${o.bulbLine||"none"}" stroke-width=".6"></circle>
  <path d="${se}" fill="${o.helmet}" stroke="${o.line||"none"}" stroke-width="${o.lineWidth||0}" stroke-linejoin="round"></path>
  ${o.over||""}
  ${o.word===!1?"":g`<text x="12" y="12.8" font-size="4.6" font-weight="900" fill="${o.word}" text-anchor="middle" font-family="${o.font||"Roboto, Arial, sans-serif"}">HAX</text>`}
  <rect x="3" y="14.4" width="18" height="2.4" rx="1.2" fill="${o.band}" stroke="${o.line||"none"}" stroke-width="${o.lineWidth||0}"></rect>
  <g fill="${o.band}" stroke="${o.line||"none"}" stroke-width="${o.lineWidth||0}">
    <circle cx="8.2" cy="16.6" r="3.4"></circle>
    <circle cx="15.8" cy="16.6" r="3.4"></circle>
  </g>
  <g class="ft-lens" fill="${o.lens}" stroke="${o.lensLine||"none"}" stroke-width=".5">
    <circle cx="8.2" cy="16.6" r="2.2"></circle>
    <circle cx="15.8" cy="16.6" r="2.2"></circle>
  </g>
  ${o.front||""}`,ua=(o,e,t)=>g`<g class="ft-glow" fill="none" stroke-linejoin="round" opacity=".3">
    <path d="${se}" stroke="${o}" stroke-width="3"></path>
    <rect x="3" y="14.4" width="18" height="2.4" rx="1.2" stroke="${o}" stroke-width="2.6"></rect>
    <circle cx="8.2" cy="16.6" r="2.8" stroke="${e}" stroke-width="3"></circle>
    <circle cx="15.8" cy="16.6" r="2.8" stroke="${e}" stroke-width="3"></circle>
    <circle cx="12" cy="4" r="1.8" stroke="${t}" stroke-width="2.4"></circle>
  </g>`,hd=[".....BB.....",".....BB.....",".....SS.....","...HHHHHH...","..HHHHHHHH..",".HHHHHHHHHH.",".HVLVLLVLVH.",".HVVVLLVVVH.","GGGGGGGGGGGG",".GEEG..GEEG.",".GEEG..GEEG.","..GG....GG.."],ga=(o,e)=>{let t=[];return hd.forEach((a,d)=>{let i=0;for(;i<a.length;){let l=a[i],r=1;for(;i+r<a.length&&a[i+r]===l;)r++;o[l]&&(e?e===l:l!=="E")&&t.push(g`<rect x="${i*2}" y="${d*2}" width="${r*2}" height="2" fill="${o[l]}"></rect>`),i+=r}}),t},ot={now:()=>_({stalk:"#1d5e3c",bulb:"#e4e5e7",bulbLine:"#5b5b5b",helmet:"#bc204b",word:"#fff",band:"#1d5e3c",lens:"#2fd3e0"}),steam:()=>_({stalk:"#3d2b1f",bulb:"#f1e3c2",bulbLine:"#3d2b1f",helmet:"#d9c39a",line:"#3d2b1f",lineWidth:.6,over:g`<path d="M5.6 13.6c.4-2.6 2-4.6 4.4-5.6M18.4 13.6c-.4-2.6-2-4.6-4.4-5.6M7.6 13.8c.3-1.8 1.2-3.2 2.6-4.2M16.4 13.8c-.3-1.8-1.2-3.2-2.6-4.2" fill="none" stroke="#3d2b1f" stroke-width=".35" stroke-linecap="round"></path>`,word:"#3d2b1f",font:"Georgia, 'Times New Roman', serif",band:"#8a6a3a",lens:"#e9d8b4",lensLine:"#3d2b1f",front:g`<g class="ft-spin" fill="none" stroke="#b8862f" stroke-width="1" stroke-dasharray=".9 1.03">
        <circle cx="8.2" cy="16.6" r="3.9"></circle>
        <circle cx="15.8" cy="16.6" r="3.9"></circle>
      </g>`}),nouveau:()=>_({back:g`<path class="ft-sway" d="M2.2 20.4c-1.4-4.6.2-9 3.4-11.6M21.8 20.4c1.4-4.6-.2-9-3.4-11.6M1.6 12.2c.2-1.6 1.2-2.6 2.6-2.6M22.4 12.2c-.2-1.6-1.2-2.6-2.6-2.6" fill="none" stroke="#c9a94e" stroke-width=".7" stroke-linecap="round"></path>`,stalk:"#6b6a2f",bulb:"#f3ecd6",bulbLine:"#6b6a2f",helmet:"#2f6f6a",line:"#f3ecd6",lineWidth:.5,word:"#f3ecd6",font:"Georgia, 'Times New Roman', serif",band:"#6b6a2f",lens:"#e0bf5a"}),deco:()=>_({back:g`<g class="ft-rays" stroke="#d4af37" stroke-width=".5" stroke-linecap="round">
        <path d="M12 15V.6M12 15 5.2 2.2M12 15l6.8-12.8M12 15 .8 6.4M12 15l11.2-8.6M12 15 .4 11.6M12 15l11.6-3.4"></path>
      </g>`,stalk:"#d4af37",bulb:"#d4af37",helmet:"#101010",line:"#d4af37",lineWidth:.7,over:g`<path d="M5.4 13.9c.5-3.2 3-5.6 6.6-5.6s6.1 2.4 6.6 5.6" fill="none" stroke="#d4af37" stroke-width=".35"></path>`,word:"#d4af37",band:"#101010",lens:"#d4af37"}),wartime:()=>_({back:g`<circle cx="12" cy="12.6" r="11.2" fill="#efe3c4" stroke="#1f2f55" stroke-width="1"></circle>`,stalk:"#2c3018",bulb:"#ffd24a",bulbLine:"#2c3018",helmet:"#4b5320",line:"#2c3018",lineWidth:.7,word:"#efe3c4",font:"Stencil, Impact, 'Arial Black', sans-serif",band:"#8a6a3a",lens:"#cfe0e6",lensLine:"#2c3018",over:g`<path d="M5.2 13.9c.5-2.9 2-4.9 4.2-5.9" fill="none" stroke="#6b7435" stroke-width=".9" stroke-linecap="round"></path>`}),flash:()=>_({stalk:"#111111",bulb:"#ffe14d",bulbLine:"#111111",helmet:"#e5352b",line:"#111111",lineWidth:1,word:"#ffffff",font:"'Comic Sans MS', 'Trebuchet MS', sans-serif",band:"#2f9bd8",lens:"#ffffff",lensLine:"#111111",front:g`<g fill="#111111"><circle cx="8.9" cy="16.9" r=".9"></circle><circle cx="16.5" cy="16.9" r=".9"></circle></g><path d="M6.4 9.6c1-1.2 2.3-1.9 3.8-2.1" fill="none" stroke="#ffffff" stroke-width=".8" stroke-linecap="round"></path>`}),tomorrow:o=>_({back:g`<circle cx="12" cy="12" r="11.4" fill="#f3e6c4"></circle>
        <ellipse class="ft-orbit" cx="12" cy="11.4" rx="11" ry="3.4" fill="none" stroke="${o}" stroke-width=".7" transform="rotate(-18 12 11.4)"></ellipse>
        <path d="M19.6 3.4l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill="#e8742c"></path>`,stalk:"#1a2a44",bulb:"#fff7df",bulbLine:"#1a2a44",helmet:o,line:"#1a2a44",lineWidth:.5,word:pd.includes(o)?"#1a2a44":"#fff7df",band:"#1a2a44",lens:"#fff7df"}),rainbow:()=>{let o=(e,t)=>g`<path d="${se}" fill="${t}" transform="translate(12 15.4) scale(${e}) translate(-12 -15.4)"></path>`;return _({stalk:"#6b3a1e",bulb:"#f6e7c1",bulbLine:"#6b3a1e",helmet:"#6b3a1e",over:g`${o(.86,"#c8402a")}${o(.72,"#e8742c")}${o(.58,"#f2b632")}${o(.44,"#f6e7c1")}`,word:!1,band:"#6b3a1e",lens:"#f2b632"})},stripes:()=>{let o=`ft-stripes-${++fa}`;return _({back:g`<defs><clipPath id="${o}"><path d="${se}"></path></clipPath></defs>`,stalk:"#fff",bulb:"#fff",helmet:"none",over:g`<g clip-path="url(#${o})" stroke="#fff" stroke-width=".8">
        <path d="M0 7.4h24M0 9h24M0 10.6h24M0 12.2h24M0 13.8h24M0 15.4h24"></path>
      </g>`,word:!1,band:"#fff",lens:"#262626",front:g`<path d="M6.6 16.6h3.2M14.2 16.6h3.2" stroke="#fff" stroke-width=".8"></path>`})},neon:()=>_({back:ua("#ff4fb0","#2fe6ff","#ffe14a"),stalk:"#2fe6ff",bulb:"none",bulbLine:"#ffe14a",helmet:"none",line:"#ff4fb0",lineWidth:.9,word:"#ff4fb0",band:"none",lens:"none",lensLine:"#2fe6ff"}),handheld:()=>{let o={B:"#8bac0f",S:"#306230",H:"#306230",V:"#0f380f",L:"#9bbc0f",G:"#0f380f",E:"#9bbc0f"};return g`<g shape-rendering="crispEdges">
      <rect width="24" height="24" fill="#9bbc0f"></rect>
      ${ga(o)}
      <path d="M9.5 0h5v4.5h-5z" fill="none" stroke="#0f380f" stroke-width="1"></path>
      <g class="ft-eyes">${ga(o,"E")}</g>
    </g>`},web:()=>{let o=`ft-web-${++fa}`;return g`<defs><linearGradient id="${o}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff3b7f"></stop><stop offset=".35" stop-color="#ffd23f"></stop>
        <stop offset=".7" stop-color="#3fe08a"></stop><stop offset="1" stop-color="#3fa9ff"></stop>
      </linearGradient></defs>
      <g transform="translate(.9 .9)" opacity=".9">${_({stalk:"#1b1b8f",bulb:"#1b1b8f",helmet:"#1b1b8f",word:!1,band:"#1b1b8f",lens:"#1b1b8f"})}</g>
      ${_({stalk:"#c0c0c0",bulb:"#ffff66",bulbLine:"#1b1b8f",helmet:`url(#${o})`,line:"#1b1b8f",lineWidth:.4,word:"#fff",font:"'Comic Sans MS', 'Comic Neue', cursive",band:"#c0c0c0",lens:"#0000ee"})}`},polygon:()=>g`
    <path d="M12 6.6v-.8" fill="none" stroke="#7d8790" stroke-width="1.4"></path>
    <path class="ft-bulb" d="M12 2 13.8 3.1v1.9L12 6l-1.8-1V3.1z" fill="#ffe14a"></path>
    <path d="M12 2 13.8 3.1 12 4.1 10.2 3.1z" fill="#fff3a6"></path>
    <path d="M3.2 15.4 4.6 10.4 8 7.6 12 6.6V15.4z" fill="#a51a3f"></path>
    <path d="M12 6.6 16 7.6 19.4 10.4 20.8 15.4H12z" fill="#d42a57"></path>
    <path d="M4.6 10.4 8 7.6 12 6.6 16 7.6 19.4 10.4 12 11.8z" fill="#ef5b82"></path>
    <path d="M2.8 14.4h18.4l-.8 2.4H3.6z" fill="#17694a"></path>
    <g class="ft-lens">
      <path d="M8.2 13.4 10.6 14.6 11.4 16.8 10.4 19 8.2 19.8 6 19 5 16.8 5.8 14.6z" fill="#1aa7a0"></path>
      <path d="M8.2 13.4 10.6 14.6 8.2 16.6 5.8 14.6z" fill="#7be3dc"></path>
      <path d="M15.8 13.4 18.2 14.6 19 16.8 18 19 15.8 19.8 13.6 19 12.6 16.8 13.4 14.6z" fill="#1aa7a0"></path>
      <path d="M15.8 13.4 18.2 14.6 15.8 16.6 13.4 14.6z" fill="#7be3dc"></path>
    </g>`,terminal:()=>g`${_({back:ua("#33ff66","#33ff66","#33ff66"),stalk:"#33ff66",bulb:"none",bulbLine:"#33ff66",helmet:"none",line:"#33ff66",lineWidth:.6,over:g`<path d="${se}" fill="none" stroke="#33ff66" stroke-width=".5" stroke-dasharray=".5 .7" transform="translate(12 15.4) scale(.8) translate(-12 -15.4)"></path>`,word:"#33ff66",font:"'Courier New', ui-monospace, monospace",band:"none",lens:"none",lensLine:"#33ff66"})}<rect class="ft-cursor" x="20" y="19.6" width="2.4" height="3" fill="#33ff66"></rect>`};function va(o="now",e="ubiquity"){let t=ot[o]||ot.now;return c`<svg
    class="future-traveler"
    data-era="${ot[o]?o:"now"}"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    ${t(md[e]||e)}
  </svg>`}var ya=n`
  svg.future-traveler {
    display: block;
    flex: none;
    width: var(--future-traveler-size, 36px);
    height: var(--future-traveler-size, 36px);
    overflow: visible;
  }
  .ft-bulb,
  .ft-eyes,
  .ft-glow,
  .ft-spin,
  .ft-rays,
  .ft-orbit,
  .ft-sway,
  .ft-cursor {
    transform-box: fill-box;
    transform-origin: center;
  }
  .ft-orbit {
    transform: rotate(-18deg);
  }
  svg.future-traveler[data-era="handheld"] {
    image-rendering: pixelated;
  }
  @media (prefers-reduced-motion: no-preference) {
    .ft-glitch svg.future-traveler {
      animation: ft-glitch 0.32s steps(1, end);
    }
    .ft-host:hover .ft-bulb,
    .ft-host:focus-visible .ft-bulb {
      animation: ft-blink 1.1s ease-in-out infinite;
    }
    .ft-host:hover .ft-spin,
    .ft-host:focus-visible .ft-spin {
      animation: ft-turn 0.5s steps(4, end) infinite;
    }
    .ft-host:hover .ft-rays,
    .ft-host:focus-visible .ft-rays {
      transform-origin: 50% 100%;
      animation: ft-fan 1.1s ease-in-out infinite;
    }
    .ft-host:hover .ft-orbit,
    .ft-host:focus-visible .ft-orbit {
      animation: ft-tilt 1.1s ease-in-out infinite;
    }
    .ft-host:hover .ft-sway,
    .ft-host:focus-visible .ft-sway {
      animation: ft-fan 1.1s ease-in-out infinite;
    }
    .ft-host:hover .ft-cursor,
    .ft-host:focus-visible .ft-cursor {
      animation: ft-cursor 0.7s steps(1, end) infinite;
    }
    .ft-host:hover .ft-eyes,
    .ft-host:focus-visible .ft-eyes {
      animation: ft-wink 1.6s steps(1, end) infinite;
    }
    .ft-host:hover .ft-glow,
    .ft-host:focus-visible .ft-glow {
      animation: ft-hum 1.3s ease-in-out infinite;
    }
  }
  @keyframes ft-glitch {
    0% {
      transform: translate(0, 0);
      clip-path: inset(0 0 0 0);
    }
    12% {
      transform: translate(-3px, 1px) skewX(18deg);
      clip-path: inset(12% 0 55% 0);
      filter: drop-shadow(2px 0 #2fe6ff) drop-shadow(-2px 0 #ff4fb0);
    }
    25% {
      transform: translate(3px, -1px) skewX(-14deg);
      clip-path: inset(58% 0 8% 0);
      filter: drop-shadow(-2px 0 #2fe6ff) drop-shadow(2px 0 #ffe14a);
    }
    38% {
      transform: translate(-2px, 0) scaleY(0.2);
      clip-path: inset(0 0 0 0);
      filter: hue-rotate(120deg) saturate(2.5);
    }
    50% {
      transform: translate(2px, 2px) scaleX(1.25);
      clip-path: inset(30% 0 30% 0);
      filter: invert(1);
    }
    62% {
      transform: translate(-3px, -1px) skewX(22deg);
      clip-path: inset(5% 0 68% 0);
      filter: drop-shadow(3px 0 #ff4fb0) drop-shadow(-3px 0 #33ff66);
    }
    75% {
      transform: translate(2px, 1px);
      clip-path: inset(62% 0 4% 0);
      filter: hue-rotate(-90deg);
    }
    88% {
      transform: translate(-1px, 0) skewX(-6deg);
      clip-path: inset(0 0 0 0);
      filter: drop-shadow(1px 0 #2fe6ff) drop-shadow(-1px 0 #ff4fb0);
    }
    100% {
      transform: translate(0, 0);
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes ft-blink {
    50% {
      opacity: 0.45;
    }
  }
  @keyframes ft-turn {
    100% {
      transform: rotate(90deg);
    }
  }
  @keyframes ft-fan {
    50% {
      transform: scale(1.08);
    }
  }
  @keyframes ft-tilt {
    50% {
      transform: rotate(-32deg);
    }
  }
  @keyframes ft-wink {
    0%,
    100% {
      opacity: 1;
    }
    42%,
    50% {
      opacity: 0;
    }
    58% {
      opacity: 1;
    }
    64%,
    70% {
      opacity: 0;
    }
  }
  @keyframes ft-hum {
    50% {
      opacity: 0.55;
    }
  }
  @keyframes ft-cursor {
    50% {
      opacity: 0;
    }
  }
`;y();var xa=function(o){return class extends o{constructor(){super(),this.red=!1,this.fadein=!1,this.glitch=!1,this.glitchMax=5,this.glitchDuration=50}async _doGlitch(){if(!globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches){let a=this.innerHTML,d=Math.floor(Math.floor(Math.random()*a.length/10)+a.length/20)+1,i=Math.floor(Math.random()*this.glitchMax)+10;for(let l=0;l<i;l++){let r=a;for(let s=0;s<d;s++)r=this._scramble(r);this.innerHTML=r,await this._wait(this.glitchDuration)}this.innerHTML=a}}_scramble(e){let t=Math.floor(Math.random()*Math.floor(e.length-1)),a=Math.floor(Math.random()*100);return e.substring(0,t)+String.fromCharCode(a)+e.substring(t+1)}_wait(e){return new Promise(t=>setTimeout(t,e))}}};var we=class extends xa(f){static get styles(){let e=n``;return super.styles&&(e=super.styles),[e,n`
        :host {
          font-weight: bold;
          display: inline-flex;
          --flicker-easing: cubic-bezier(0.32, 0.32, 0, 0.92);
          --flicker-duration: 300ms;
          --fade-in-duration: 500ms;
        }
        span {
          /* terminal green, and a light DDD green on dark pages */
          color: var(
            --future-terminal-text-color,
            light-dark(#00504d, var(--ddd-theme-default-futureLime))
          );
          /* a drop-shadow filter glows without lightening the computed
             text color the way a text-shadow would, which kept contrast
             audits from ever passing on light backgrounds */
          filter: drop-shadow(0 0 4px currentColor);
          animation: flicker var(--flicker-duration) var(--flicker-easing);
        }
        :host([red]) span {
          color: light-dark(#8f2423, var(--ddd-theme-default-discoveryCoral));
          filter: drop-shadow(0 0 4px currentColor);
        }
        :host([fadein]) span {
          animation:
            fade-in var(--fade-in-duration),
            flicker var(--ddd-duration-normal, 300ms) var(--flicker-easing)
              calc(var(--fade-in-duration) * 0.8);
          transform: translate(0, 0);
          opacity: 1;
        }
        @keyframes flicker {
          0% {
            opacity: 0.75;
          }
          50% {
            opacity: 0.45;
          }
          100% {
            opacity: 1;
          }
        }
        @keyframes fade-in {
          from {
            transform: translate(-30px, 0px);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          span {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `]}updated(e){super.updated&&super.updated(e),e.forEach((t,a)=>{a==="glitch"&&this[a]&&typeof t<"u"&&this._doGlitch()})}render(){return c`<span part="text"><slot></slot></span>`}static get properties(){return{...super.properties,glitch:{type:Boolean},red:{type:Boolean,reflect:!0},fadein:{type:Boolean,reflect:!0},glitchMax:{type:Number,attribute:"glitch-max"},glitchDuration:{type:Number,attribute:"glitch-duration"}}}static get tag(){return"future-terminal-text-lite"}};globalThis.customElements.define(we.tag,we);y();y();Q();var lt=function(o){return class extends o{static get styles(){return[super.styles||[],n`
          :host {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            position: relative;
            vertical-align: middle;
            height: var(--simple-icon-height, 24px);
            width: var(--simple-icon-width, 24px);
            color: var(--simple-icon-color, currentColor);
          }
          /* icons are drawn the same in every direction on purpose: most
             glyphs (media controls, checkmarks, logos, clocks) must not
             mirror. An element whose arrow means "next in reading order"
             flips that icon itself, for example
             :host(:dir(rtl)) simple-icon-lite[icon="arrow-forward"] with
             transform: scaleX(-1) */
          :host([dir="rtl"]) svg {
            direction: rtl;
          }
          :host([hidden]) {
            display: none;
          }
          #svg-polyfill {
            background-color: var(--simple-icon-color, currentColor);
            height: var(--simple-icon-height, 24px);
            width: var(--simple-icon-width, 24px);
          }
          svg {
            height: var(--simple-icon-height, 24px);
            width: var(--simple-icon-width, 24px);
            max-height: var(--simple-icon-height, 24px);
            max-width: var(--simple-icon-width, 24px);
            filter: var(--simple-icon-color, initial);
            pointer-events: none;
          }
          feFlood {
            flood-color: var(--simple-icon-color, currentColor);
          }
        `]}render(){return this.useSafariPolyfill?c`
            <div
              id="svg-polyfill"
              style="mask:${this.safariMask};-webkit-mask:${this.safariMask}"
            ></div>
          `:g`
        <svg xmlns="http://www.w3.org/2000/svg" part="simple-icon-svg" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet">
          <filter
            color-interpolation-filters="sRGB"
            x="0"
            y="0"
            height="24px"
            width="24px"
          >
            ${this.feFlood}
            <feComposite operator="in" in="COLOR" in2="SourceAlpha" />
          </filter>
          <image
            xlink:href=""
            href="${this.src||""}"
            width="24px"
            height="24px"
            focusable="false"
            preserveAspectRatio="xMidYMid meet"
          ></image>
        </svg>
      `}get feFlood(){return this.noColorize?"":g`<feFlood result="COLOR"/>`}static get properties(){return{...super.properties,dir:{type:String,reflect:!0},src:{type:String},noColorize:{type:Boolean,attribute:"no-colorize"},icon:{type:String,attribute:"icon",reflect:!0},motion:{type:String,reflect:!0},motionActive:{type:Boolean,attribute:"motion-active",reflect:!0}}}constructor(){super(),this.noColorize=!1,this.dir=this.documentDir}get documentDir(){return globalThis.document&&globalThis.document.body&&(globalThis.document.body.getAttribute("xml:dir")||globalThis.document.body.getAttribute("dir")||globalThis.document.documentElement.getAttribute("xml:dir")||globalThis.document.documentElement.getAttribute("dir"))||"ltr"}get useSafariPolyfill(){let e=globalThis.navigator&&globalThis.navigator.userAgent;return e&&e.indexOf("Safari")>-1&&e.indexOf("Chrome")===-1&&e.indexOf("Chromium")===-1&&e.indexOf("Edg")===-1}get safariMask(){return this.src&&this.useSafariPolyfill?`url("${String(this.src).replace(/["\\\n\r]/g,e=>e===`
`?"\\a ":e==="\r"?"\\d ":"\\"+e)}") no-repeat center / contain`:""}willUpdate(e){if(super.willUpdate&&super.willUpdate(e),e.has("icon")&&this.icon){let t=k.getIcon(this.icon,this);t&&(this.src=t)}}firstUpdated(e){if(super.firstUpdated&&super.firstUpdated(e),this.useSafariPolyfill)return;let t="f-"+Math.random().toString().slice(2,10);this.shadowRoot.querySelector("image").style.filter=`url(#${t})`,this.shadowRoot.querySelector("filter").setAttribute("id",t)}__adoptMotion(){let e=globalThis.DDDMotion;return e&&typeof e.adoptHost=="function"?(this.__stopWaitingForMotion(),e.adoptHost(this.shadowRoot)):(this.__onMotionReady||(this.__onMotionReady=()=>{this.__adoptMotion()},globalThis.addEventListener("ddd-motion-ready",this.__onMotionReady)),!1)}__stopWaitingForMotion(){this.__onMotionReady&&(globalThis.removeEventListener("ddd-motion-ready",this.__onMotionReady),this.__onMotionReady=null)}connectedCallback(){super.connectedCallback&&super.connectedCallback(),this.__onAliases||(this.__onAliases=()=>{this.icon&&this.setSrcByIcon(this)}),globalThis.addEventListener("simple-iconset-aliases",this.__onAliases),this.hasUpdated&&this.icon&&!this.src&&this.setSrcByIcon(this),this.hasUpdated&&this.motion&&this.__adoptMotion()}disconnectedCallback(){this.__stopWaitingForMotion(),this.__onAliases&&globalThis.removeEventListener("simple-iconset-aliases",this.__onAliases),k&&k.cancelHydration&&k.cancelHydration(this),super.disconnectedCallback&&super.disconnectedCallback()}setSrcByIcon(e){return this.src=k.getIcon(this.icon,e),this.src}updated(e){super.updated&&super.updated(e),e.has("motion")&&this.motion&&this.__adoptMotion(),e.forEach((t,a)=>{a==="icon"&&(this[a]?Promise.resolve().then(()=>{this.setSrcByIcon(this)}):Promise.resolve().then(()=>{this.src=null})),a==="src"&&this[a]&&!this.useSafariPolyfill&&this.shadowRoot.querySelector("image").setAttribute("xlink:href",`${this[a]}`)})}}},ke=class extends lt(f){static get tag(){return"simple-icon-lite"}};globalThis.customElements.define(ke.tag,ke);ee();be();ye();var fd={alignHorizontal:{attribute:"align-horizontal",reflect:!0,type:String},alignVertical:{attribute:"align-vertical",reflect:!0,type:String},disabled:{name:"disabled",type:Boolean,attribute:"disabled",reflect:!0},hidden:{name:"hidden",type:Boolean,attribute:"hidden",reflect:!0},icon:{type:String,attribute:"icon",reflect:!0},iconPosition:{type:String,attribute:"icon-position",reflect:!0},label:{type:String},showTextLabel:{name:"showTextLabel",type:Boolean,attribute:"show-text-label"},showTooltip:{attribute:"show-tooltip",type:Boolean,reflect:!0},toggledIcon:{attribute:"toggled-icon",type:String},toggledLabel:{attribute:"toggled-label",type:String},toggledTooltip:{attribute:"toggled-tooltip",type:String},tooltipDirection:{type:String,attribute:"tooltip-direction",reflect:!0}},ud=function(o){return class extends o{static get tag(){return"simple-toolbar-button"}static get properties(){return{...super.properties,...fd,controls:{type:String,attribute:"controls",reflect:!0},describedby:{type:String,attribute:"describedby"},isCurrentItem:{type:Boolean,attribute:"is-current-item",reflect:!0},radio:{attribute:"radio",type:Boolean,reflect:!0},shortcutKeys:{attribute:"shortcut-keys",type:String},shortcutLabel:{attribute:"shortcut-label",type:String},keyShortcuts:{attribute:"key-shortcuts",type:String},target:{type:Object},toggles:{type:Boolean},toggled:{attribute:"toggled",type:Boolean}}}constructor(){super(),this.iconPosition="left",this.alignVertical="center",this.alignHorizontal="center",this.disabled=!1,this.showTextLabel=!1,this.toggled=!1,this.toggles=!1,this.radio=!1,this.shortcutKeys="",this.shortcutLabel="",this.keyShortcuts="",this.isCurrentItem=!1}get button(){return this.__button||(this.__button=this.shadowRoot&&this.shadowRoot.querySelector("button[part=button]")?this.shadowRoot.querySelector("button[part=button]"):void 0),this.__button}get currentLabel(){return this._defaultOrToggled(this.label,this.toggledLabel,this.isToggled)}get currentIcon(){return this._defaultOrToggled(this.icon,this.toggledIcon,this.isToggled)}get currentTooltip(){return this._defaultOrToggled(this.tooltip,this.toggledTootip,this.isToggled)||this.currentLabel}get isToggled(){return(!!this.toggles||!!this.radio)&!!this.toggled}connectedCallback(){super.connectedCallback(),this.setManagingToolbar(null),this.dispatchEvent(new CustomEvent("register-button",{bubbles:!0,cancelable:!0,composed:!0,detail:this}))}disconnectedCallback(){this.dispatchEvent(new CustomEvent("deregister-button",{bubbles:!0,cancelable:!0,composed:!0,detail:this})),super.disconnectedCallback()}setManagingToolbar(e=null){this.__managingToolbar!==e&&(this.__managingToolbar=e,this.requestUpdate&&this.requestUpdate())}updated(e){super.updated&&super.updated(e);let t=this.__managingToolbar;e.has("disabled")&&t&&typeof t.refreshCurrentItem=="function"&&t.refreshCurrentItem(),this._syncAriaControls()}_syncAriaControls(){let e=this.focusableElement;if(!e||!("ariaControlsElements"in e))return;let t=null;if(this.controls){let a=this.getRootNode();t=a&&typeof a.getElementById=="function"?a.getElementById(this.controls):null}t?e.ariaControlsElements=[t]:e.hasAttribute("aria-controls")&&e.removeAttribute("aria-controls")}get innerTabindex(){return this.role==="menuitem"||this.isCurrentItem?0:this.__managingToolbar?-1:0}focus(){this.focusableElement&&!this.disabled&&(this.isCurrentItem=!0,this.focusableElement.focus())}_defaultOrToggled(e,t){return this._uniqueText(t)&&this.isToggled?t:e}_handleClick(e){this.disabled||this.toggle()}_handleBlur(e){}_handleFocus(e){}_handleKeydown(e){}_handleKeys(e){}_handleShortcutKeys(e,t){}toggle(){(this.toggles||this.radio)&&(this.toggled=!this.toggled),this.dispatchEvent(new CustomEvent("button-toggled",{bubbles:!0,cancelable:!0,composed:!0,detail:this}))}click(e){this._handleClick(e)}updateButtonRegistry(){this.dispatchEvent(new CustomEvent("update-button-registry",{bubbles:!0,cancelable:!0,composed:!0,detail:this}))}get focusableElement(){return this.shadowRoot&&this.shadowRoot.querySelector("#button")?this.shadowRoot.querySelector("#button"):void 0}get hasLabel(){return this._uniqueText(this.currentLabel)}get hasIcon(){return this._uniqueText(this.currentIcon)}get hasTooltip(){return this._uniqueText(this.currentTooltip)}get labelVisible(){return(!this.hasIcon||this.showTextLabel)&&this.hasLabel}get tooltipVisible(){return(this.hasTooltip||this.hasLabel)&&(this.showTooltip||!this.labelVisible||this._uniqueText(this.currentLabel,this.currentTooltip))}_uniqueText(e="",t=""){return String(e||"").trim()!==String(t||"").trim()}get iconTemplate(){return this.hasIcon?c`<simple-icon-lite
            id="icon"
            aria-hidden="true"
            icon="${this.currentIcon}"
            part="icon"
          ></simple-icon-lite>`:""}get labelTemplate(){return this.hasLabel?c`<span
            id="label"
            class="${this.labelVisible?"":"offscreen"}"
            part="label"
            >${this.currentLabel}</span
          >`:""}get tooltipTemplate(){return this.tooltipVisible?c`<simple-tooltip
            id="tooltip"
            for="button"
            position="${this.tooltipDirection||"bottom"}"
            part="tooltip"
            fit-to-visible-bounds
            >${this.currentTooltip||this.currentLabel}</simple-tooltip
          >`:""}get buttonInnerTemplate(){return this.iconPosition==="right"||this.iconPosition==="bottom"?c`${this.labelTemplate} ${this.iconTemplate}
          ${this.shortcutTemplate}`:c`${this.iconTemplate} ${this.labelTemplate}
          ${this.shortcutTemplate}`}get shortcutTemplate(){return!this.shortcutLabel||!this.labelVisible?"":c`<kbd id="shortcut" part="shortcut" aria-hidden="true"
            >${this.shortcutLabel}</kbd
          >`}get buttonTemplate(){return this.radio?c` <button
              id="button"
              aria-label="${this.currentLabel||void 0}"
              aria-checked="${this.isToggled?"true":"false"}"
              aria-describedby="${this.describedby&&this.describedby!==""?this.describedby:void 0}"
              class="simple-toolbar-button"
              ?disabled="${this.disabled}"
              aria-keyshortcuts="${this.keyShortcuts||u}"
              @click="${this._handleClick}"
              @keydown="${this._handleKeydown}"
              @blur="${this._handleBlur}"
              @focus="${this._handleFocus}"
              part="button"
              role="radio"
              tabindex="${this.innerTabindex}"
            >
              ${this.buttonInnerTemplate}
            </button>
            ${this.tooltipTemplate}`:this.toggles?c` <button
                id="button"
                aria-label="${this.currentLabel||void 0}"
                aria-pressed="${this.isToggled?"true":"false"}"
                aria-describedby="${this.describedby&&this.describedby!==""?this.describedby:void 0}"
                class="simple-toolbar-button"
                ?disabled="${this.disabled}"
                aria-keyshortcuts="${this.keyShortcuts||u}"
                @click="${this._handleClick}"
                @keydown="${this._handleKeys}"
                @blur="${this._handleBlur}"
                @focus="${this._handleFocus}"
                part="button"
                tabindex="${this.innerTabindex}"
              >
                ${this.buttonInnerTemplate}
              </button>
              ${this.tooltipTemplate}`:c` <button
                id="button"
                aria-label="${this.currentLabel||void 0}"
                aria-describedby="${this.describedby&&this.describedby!==""?this.describedby:void 0}"
                class="simple-toolbar-button"
                ?disabled="${this.disabled}"
                aria-keyshortcuts="${this.keyShortcuts||u}"
                @click="${this._handleClick}"
                @keydown="${this._handleKeys}"
                @blur="${this._handleBlur}"
                @focus="${this._handleFocus}"
                part="button"
                tabindex="${this.innerTabindex}"
              >
                ${this.buttonInnerTemplate}
              </button>
              ${this.tooltipTemplate}`}render(){return c`${this.buttonTemplate}`}static get labelStyles(){return[n`
          #label {
            padding: 0 var(--simple-toolbar-button-label-padding, 2px);
            white-space: var(--simple-toolbar-button-label-white-space, normal);
          }
          /* the shortcut chip, as Merlin draws it: pushed to the row's end */
          #shortcut {
            flex: none;
            display: inline-grid;
            place-items: center;
            height: 20px;
            margin-inline-start: auto;
            padding: 0 6px;
            font-family: inherit;
            font-size: 11px;
            font-weight: var(--ddd-font-weight-bold, 700);
            line-height: var(--ddd-lh-100, 1);
            white-space: nowrap;
            border-radius: var(--hax-ui-radius, 4px);
            border: 1px solid
              var(
                --hax-ui-line-strong,
                light-dark(rgba(0, 0, 0, 0.24), rgba(255, 255, 255, 0.28))
              );
            color: var(--hax-ui-text-muted, currentColor);
            background-color: var(--hax-ui-surface, transparent);
          }
          #label + #shortcut,
          #icon + #shortcut {
            margin-inline-start: auto;
          }
          /* phone: no keyboard expected, so no shortcut hints (same media as
           KEYBOARD_SHORTCUTS_HIDDEN_MEDIA in @haxtheweb/utils keyboardShortcuts) */
          @media (max-width: 599px), (pointer: coarse) and (max-height: 599px) {
            #shortcut {
              display: none;
            }
          }
          .offscreen {
            position: absolute;
            left: -999999px;
            top: 0;
            height: 0;
            width: 0;
            overflow: hidden;
          }
        `]}static get iconStyles(){return[n`
          #icon:not([icon]) {
            display: none;
          }
          #icon[icon] {
            width: var(
              --simple-toolbar-button-width,
              var(--simple-toolbar-button-height, 24px)
            );
            height: var(--simple-toolbar-button-height, 24px);
            flex: 0 0 auto;
          }
        `]}static get tooltipStyles(){return[n`
          simple-tooltip {
            z-index: -1;
          }
          :host(:hover),
          :host(:focus-within) {
            z-index: var(--simple-toolbar-button-z-index, 2);
          }
          :host(:hover) simple-tooltip,
          :host(:focus-within) simple-tooltip {
            z-index: var(--simple-toolbar-button-z-index, 2);
          }
        `]}static get simpleButtonCoreStyles(){return[n`
          :host {
            display: inline-flex;
            white-space: nowrap;
            z-index: 1;
          }
          :host(:hover),
          :host(:focus-within) {
            z-index: var(--simple-toolbar-focus-z-index, 100) !important;
          }
          :host([hidden]) {
            z-index: -1;
            visibility: hidden;
            opacity: 0;
            height: 0;
            overflow: hidden;
          }
          :host([disabled]) {
            pointer-events: none;
          }
          *[part="button"] {
            display: flex;
            margin: 0;
            white-space: nowrap;
            width: 100%;
            height: 100%;
          }

          /* nothing moves with prefers-reduced-motion */
          @media (prefers-reduced-motion: reduce) {
            :host,
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              transition-delay: 0ms !important;
            }
          }
        `]}static get simpleButtonLayoutStyles(){return[n`
          :host {
            font-family: var(--ddd-font-navigation, sans-serif);
            font-size: 13px;
            flex: 0 1 auto;
            min-width: var(
              --simple-toolbar-button-min-width,
              var(
                --simple-toolbar-button-width,
                var(--simple-toolbar-button-height, 24px)
              )
            );
            z-index: 1;
          }
          :host(:hover) {
            z-index: 2;
          }
          :host(:focus-within),
          :host(:focus) {
            z-index: 3;
          }
          *[part="button"] {
            font-family: inherit;
            font-size: inherit;
            min-width: var(
              --simple-toolbar-button-min-width,
              var(
                --simple-toolbar-button-width,
                var(--simple-toolbar-button-height, 24px)
              )
            );
            min-height: var(--simple-toolbar-button-height, 24px);
            padding: var(--simple-toolbar-button-padding, 1px);
            flex: var(--simple-toolbar-button-flex, 0 0 auto);
            align-items: var(--simple-toolbar-button-align, center);
            justify-content: var(--simple-toolbar-button-justify, center);
          }
          :host([icon-position="top"]) *[part="button"],
          :host([icon-position="bottom"]) *[part="button"] {
            flex-direction: column;
          }
          :host([align-vertical="top"][icon-position="left"]) *[part="button"],
          :host([align-vertical="top"][icon-position="right"]) *[part="button"],
          :host([align-horizontal="left"][icon-position="top"])
            *[part="button"],
          :host([align-horizontal="left"][icon-position="bottom"])
            *[part="button"] {
            align-items: flex-start;
          }
          :host([align-vertical="bottom"][icon-position="left"])
            *[part="button"],
          :host([align-vertical="bottom"][icon-position="right"])
            *[part="button"],
          :host([align-horizontal="right"][icon-position="top"])
            *[part="button"],
          :host([align-horizontal="right"][icon-position="bottom"])
            *[part="button"] {
            align-items: flex-end;
          }
          :host([align-horizontal="left"][icon-position="left"])
            *[part="button"],
          :host([align-horizontal="left"][icon-position="right"])
            *[part="button"],
          :host([align-vertical="top"][icon-position="top"]) *[part="button"],
          :host([align-vertical="top"][icon-position="bottom"])
            *[part="button"] {
            justify-content: flex-start;
          }
          :host([align-horizontal="right"][icon-position="left"])
            *[part="button"],
          :host([align-horizontal="right"][icon-position="right"])
            *[part="button"],
          :host([align-vertical="bottom"][icon-position="top"])
            *[part="button"],
          :host([align-vertical="bottom"][icon-position="bottom"])
            *[part="button"] {
            justify-content: flex-end;
          }
        `]}static get simpleButtonThemeStyles(){return[n`
          *[part="button"] {
            color: var(--simple-toolbar-button-color);
            border-color: var(
              --simple-toolbar-button-border-color,
              var(--simple-toolbar-border-color, transparent)
            );
            background-color: var(--simple-toolbar-button-bg, transparent);
            opacity: var(--simple-toolbar-button-opacity, 1);
            border-width: var(
              --simple-toolbar-button-border-width,
              var(--simple-toolbar-border-width, 1px)
            );
            border-radius: var(--simple-toolbar-border-radius, 3px);
            border-style: solid;
            text-transform: unset;
          }
          :host([radio]) *[part="button"] {
            border-radius: var(--simple-toolbar-radio-border-radius, 0px);
          }
          :host([radio]:last-of-type) *[part="button"] {
            border-top-right-radius: var(--simple-toolbar-border-radius, 3px);
            border-bottom-right-radius: var(
              --simple-toolbar-border-radius,
              3px
            );
          }
          :host([radio]:first-of-type) *[part="button"] {
            border-top-left-radius: var(--simple-toolbar-border-radius, 3px);
            border-bottom-left-radius: var(--simple-toolbar-border-radius, 3px);
          }
          *[part="button"][aria-checked="true"],
          *[part="button"][aria-pressed="true"] {
            color: var(--simple-toolbar-button-toggled-color);
            border-color: var(--simple-toolbar-button-toggled-border-color);
            background-color: var(--simple-toolbar-button-toggled-bg);
            opacity: var(--simple-toolbar-button-toggled-opacity, 0.8);
          }
          /* held down: an overlay over the button's own fill, so a push is
             confirmed before it is let go (the HAX UI pressed token where
             there is one) */
          *[part="button"]:active:not([disabled]) {
            box-shadow: inset 0 0 0 999px
              var(
                --simple-toolbar-button-pressed-overlay,
                var(--hax-ui-pressed, rgba(128, 128, 128, 0.28))
              );
          }
          *[part="button"]:focus,
          *[part="button"]:hover {
            color: var(--simple-toolbar-button-hover-color);
            background-color: var(--simple-toolbar-button-hover-bg);
            border-color: var(--simple-toolbar-button-hover-border-color);
            opacity: var(--simple-toolbar-button-hover-opacity, 0.8);
            transition: all var(--ddd-duration-normal, 0.3s) ease-in-out;
          }
          *[part="button"][disabled] {
            cursor: not-allowed;
            color: var(--simple-toolbar-button-disabled-color, unset);
            background-color: var(--simple-toolbar-button-disabled-bg, unset);
            border-color: var(
              --simple-toolbar-button-disabled-border-color,
              unset
            );
            opacity: var(--simple-toolbar-button-disabled-opacity, 0.5);
          }
        `]}static get styles(){let e=[];return super.styles&&(e=super.styles),[e,this.iconStyles,this.labelStyles,this.tooltipStyles,this.simpleButtonCoreStyles,this.simpleButtonLayoutStyles,this.simpleButtonThemeStyles]}}},Se=class extends ud(ha(f)){};globalThis.customElements.define(Se.tag,Se);y();y();y();var it=2,wa=[n`
    :host {
      visibility: visible;
      box-sizing: border-box;
      display: block;
      margin: 0 0 var(--simple-fields-margin, 16px);
      padding: 0;
      font-size: var(--simple-fields-font-size);
      font-family: var(--simple-fields-font-family, sans-serif);
      line-height: var(--simple-fields-line-height);
      font-size: var(--simple-fields-detail-font-size, 12px);
      font-family: var(--simple-fields-detail-font-family, sans-serif);
      line-height: var(--simple-fields-detail-line-height, 130%);
      background-color: var(
        --simple-fields-background-color,
        light-dark(
          var(--ddd-theme-default-white, #ffffff),
          var(--ddd-theme-default-coalyGray, #262626)
        )
      );
      color: var(--simple-fields-color, currentColor);
      margin: 0 0
        var(--simple-fields-field-margin, var(--simple-fields-margin, 16px));
      --simple-picker-options-border: 1px solid
        var(
          --simple-fields-button-border-color,
          var(--simple-fields-border-color, #999)
        );
      --simple-picker-options-focus-border: 1px solid
        var(
          --simple-fields-accent-color,
          light-dark(
            var(--ddd-theme-default-link, #005fa9),
            var(--ddd-theme-default-linkLight, #cce9ff)
          )
        );
    }
    ::slotted([slot="field"]) {
      --simple-picker-options-left: 0;
      --simple-picker-options-right: 0;
      --simple-picker-options-border: 1px
        var(
          --simple-fields-button-border-color,
          var(--simple-fields-border-color, #999)
        )
        solid;
      --simple-picker-options-focus-border: 1px
        var(
          --simple-fields-accent-color,
          light-dark(
            var(--ddd-theme-default-link, #005fa9),
            var(--ddd-theme-default-linkLight, #cce9ff)
          )
        )
        solid;
    }
    :host([hidden]),
    :host [hidden],
    :host([type="hidden"]) {
      display: none !important;
    }
    ul[role="listbox"] {
      z-index: 2;
      opacity: 0;
      margin: 0;
      padding: 0;
      top: 100%;
      background-color: var(--simple-fields-background-color, white);
      color: var(--simple-fields-color, currentColor);
      border: 1px
        var(
          --simple-fields-button-border-color,
          var(--simple-fields-border-color, #999)
        )
        solid;
      overflow: auto;
    }

    ul[role="listbox"].focus,
    ul[role="listbox"]:focus,
    ul[role="listbox"]:focus-within {
      border-color: var(
        --simple-fields-accent-color,
        light-dark(
          var(--ddd-theme-default-link, #005fa9),
          var(--ddd-theme-default-linkLight, #cce9ff)
        )
      );
    }
    :host([disabled]),
    *[disabled] {
      pointer-events: none !important;
    }
  `],ka=[n`
    :host .label-main:after {
      content: var(--simple-fields-label-flag, "");
    }
    :host([focused]) .label-main,
    :host(:focus-within) .label-main {
      color: var(
        --simple-fields-accent-color,
        light-dark(
          var(--ddd-theme-default-link, #005fa9),
          var(--ddd-theme-default-linkLight, #cce9ff)
        )
      );
      transition: color var(--ddd-duration-normal, 0.3s) ease-in-out;
      font-weight: var(--ddd-font-weight-bold);
    }
    .label-main {
      font-weight: var(--ddd-font-weight-medium);
    }
    .inline {
      --simple-fields-radio-option-display: flex;
      --simple-fields-radio-option-flex-wrap: wrap;
    }
    label {
      margin: 0 0 0 0;
    }
    .inline label,
    .option label {
      margin-block: 0;
      margin-inline: 0 var(--simple-fields-margin-small, 8px);
      flex: 0 1 var(--simple-fields-label-width, auto);
    }
    .inline label,
    .option label,
    .field-main > div,
    .field,
    ::slotted([slot="field"]) {
      font-size: var(--simple-fields-font-size, 16px);
      text-align: var(--simple-fields-text-align);
      font-family: var(--simple-fields-font-family, sans-serif);
      line-height: var(--simple-fields-line-height, 22px);
    }
  `],gd=[n`
    /* DDD tooltip: white text on coaly (light) / slate (dark), the same
       label the DDD block tooltips use */
    simple-tooltip,
    simple-toolbar-button::part(tooltip),
    simple-toolbar-menu::part(tooltip) {
      --simple-tooltip-background: var(
        --simple-fields-tooltip-background-color,
        light-dark(
          var(--ddd-theme-default-coalyGray, #262626),
          var(--ddd-theme-default-slateGray, #314d64)
        )
      );
      --simple-tooltip-text-color: var(
        --simple-fields-tooltip-color,
        var(--ddd-theme-default-white, #ffffff)
      );
      --simple-tooltip-opacity: 1;
      text-transform: var(--simple-fields-tooltip-text-transform, unset);
      font-family: var(
        --simple-fields-detail-font-family,
        var(--simple-fields-font-family, sans-serif)
      );
      font-size: var(
        --simple-fields-tooltip-font-size,
        var(--simple-fields-detail-font-size, 12px)
      );
      line-height: var(
        --simple-fields-tooltip-line-height,
        var(--simple-fields-detail-line-height, 22px)
      );
      border-radius: var(
        --simple-fields-border-radius,
        var(--simple-fields-tooltip-border-radius, 2px)
      );
    }
  `],il=[...gd,n`
    button,
    button[aria-selected],
    simple-toolbar-button::part(button),
    simple-toolbar-menu::part(button) {
      color: var(--simple-fields-button-color, var(--simple-fields-color));
      background-color: var(
        --simple-fields-button-background-color,
        var(--simple-fields-background-color)
      );
      border-width: 1px;
      border-style: solid;
      border-color: var(
        --simple-fields-button-border-color,
        var(--simple-fields-border-color, #999)
      );
      opacity: var(--simple-fields-button-focus-opacity, 1);
      font-family: var(
        --simple-fields-button-font-family,
        var(--simple-fields-font-family, sans-serif)
      );
      font-size: var(--simple-fields-button-font-size, 14px);
      line-height: var(--simple-fields-button-line-height, 22px);
      text-transform: var(--simple-fields-button-text-transform, unset);
      border-radius: var(--simple-fields-border-radius, 4px);
      padding: var(--simple-fields-button-padding-sm, 1px)
        var(--simple-fields-button-padding, 2px);
      min-height: calc(
        24px + 2 * var(--simple-fields-button-padding-sm, 2px) + 2px
      );
    }
    simple-toolbar-menu-item > simple-toolbar-button::part(button) {
      border-color: transparent;
      border-radius: 0 !important;
    }
    simple-toolbar-button.danger::part(button),
    simple-toolbar-menu.danger::part(button) {
      background-color: var(
        --simple-fields-button-danger-color,
        var(--simple-fields-error-color, #b40000)
      );
      color: var(--simple-fields-button-danger-background-color, white);
    }
    button[aria-pressed="true"],
    button[aria-selected="true"],
    simple-toolbar-button[toggled]::part(button) {
      color: var(
        --simple-fields-button-toggled-color,
        var(
          --simple-fields-accent-color,
          light-dark(
            var(--ddd-theme-default-link, #005fa9),
            var(--ddd-theme-default-linkLight, #cce9ff)
          )
        )
      );
      background-color: var(
        --simple-fields-button-toggled-background-color,
        unset
      );
      border-color: var(
        --simple-fields-button-toggled-border-color,
        var(--simple-fields-color, currentColor)
      );
      opacity: var(--simple-fields-button-toggled-opacity, 1);
    }
    button:focus,
    button:hover,
    button[aria-selected="false"]:not([disabled]):focus,
    button[aria-selected="false"]:not([disabled]):hover,
    simple-toolbar-button:focus-within::part(button),
    simple-toolbar-button:hover::part(button),
    simple-toolbar-menu:focus-within::part(button),
    simple-toolbar-menu:hover::part(button),
    simple-toolbar-menu-item > simple-toolbar-button:hover::part(button),
    simple-toolbar-menu-item
      > simple-toolbar-button:focus-within::part(button) {
      color: var(--simple-fields-button-focus-color, unset);
      background-color: var(
        --simple-fields-button-focus-background-color,
        var(
          --simple-fields-accent-color-light,
          light-dark(
            var(--ddd-theme-default-linkLight, #cce9ff),
            var(--ddd-theme-default-nittanyNavy, #001e44)
          )
        )
      );
      border-color: var(
        --simple-fields-button-focus-border-color,
        var(
          --simple-fields-accent-color,
          light-dark(
            var(--ddd-theme-default-link, #005fa9),
            var(--ddd-theme-default-linkLight, #cce9ff)
          )
        )
      );
      opacity: var(--simple-fields-button-focus-opacity, 1);
      text-decoration: var(--simple-fields-button-focus-text-decoration, unset);
    }
    simple-toolbar-menu.danger:focus-within::part(button),
    simple-toolbar-menu.danger:hover::part(button),
    simple-toolbar-menu-item > simple-toolbar-button.danger:hover::part(button),
    simple-toolbar-menu-item
      > simple-toolbar-button.danger:focus-within::part(button) {
      background-color: var(--simple-fields-button-danger-focus-color, #8a0000);
      color: var(--simple-fields-button-danger-background-color, white);
      border-color: var(--simple-fields-button-danger-focus-color, #8a0000);
    }
    button:disabled,
    button[disabled],
    simple-toolbar-button[disabled],
    simple-toolbar-menu[disabled] {
      color: var(--simple-fields-button-disabled-color, unset);
      background-color: var(
        --simple-fields-button-disabled-background-color,
        unset
      );
      border-color: var(--simple-fields-button-disabled-border-color, unset);
      opacity: var(
        --simple-fields-button-disabled-opacity,
        var(--simple-fields-disabled-opacity, 0.7)
      );
    }
  `],Sa=[n`
    *[part="field-desc"],
    *[part="error-desc"],
    *[part="error-meta"] {
      color: var(--simple-fields-meta-color);
      font-size: var(--simple-fields-meta-font-size, 10px);
      line-height: var(--simple-fields-meta-line-height, 110%);
      opacity: var(--simple-fields-meta-opacity, unset);
      text-transform: none;
    }
    /* Row-based fields (Ubuntu-style settings layout, issue #2996):
       description text is relocated as subtext under the label (or behind
       an (i) info icon for long text), so the field-desc shown here is
       not gated by hover. The host carries a [row-layout] attribute
       (mirrored from isRowBasedField) so this auto-applies to every
       field type as later phases convert it. */
    :host([row-layout]) *[part="field-desc"] {
      opacity: var(--simple-fields-meta-opacity, 1);
    }
  `],_e=[n`
    /* Ubuntu-style settings row hover/focus affordance (issue #2996).
       Scoped to the [row-layout] host attribute so it applies to every
       row-based field type (checkbox, single select, bounded number, and
       future phases) without affecting non-row fields. */
    :host([row-layout]:hover) {
      background-color: var(
        --simple-fields-row-hover-background-color,
        light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.12))
      );
      transition: background-color var(--ddd-duration-normal, 0.3s) ease-in-out;
    }
    :host([row-layout]:focus-within) {
      outline: var(--simple-fields-row-focus-outline-width, 1px) solid
        var(
          --simple-fields-row-focus-outline-color,
          var(
            --simple-fields-accent-color,
            light-dark(
              var(--ddd-theme-default-link, #005fa9),
              var(--ddd-theme-default-linkLight, #cce9ff)
            )
          )
        );
      outline-offset: -1px;
      transition: outline-color var(--ddd-duration-normal, 0.3s) ease-in-out;
    }
    /* Ubuntu-style settings rows are start-aligned (issue #2996).
       The pre-existing .inline label rule sets text-align to
       var(--simple-fields-text-align) with no fallback, so when that
       custom property is unset the value inherits from the host page.
       The .label-text wrapper stretches its children to a shared width,
       which exposes any inherited ambient center alignment. Force start
       here so row-layout labels and descriptions never inherit center. */
    .field-main.row-layout .label-main,
    .field-main.row-layout .label-text {
      text-align: start;
    }
    /* Row-layout labels grow to fill the left side so the (i) info icon
       (fixed-size, flex: 0 0 auto) is pushed to the right edge of the
       label and sits next to the field control (issue #2996). Without
       this, the pre-existing .inline label flex rule in
       SimpleFieldsLabelStyles keeps checkbox/color/radio labels at
       content width, stranding the info icon at the far left while
       text/select labels grow and place it next to the field. */
    .field-main.row-layout .label-main,
    .field-main.row-layout > label {
      flex: 1 1 auto;
    }
    /* Base row-layout flex (issue #2996). Declared in the shared styles so
       every consumer that writes the row-layout class gets the horizontal
       label-left / control-right row, including elements that do NOT
       inherit simple-fields-field.js styles (e.g. simple-fields-code, which
       extends the container directly) and slotted-field containers. Elements
       that also inherit field.js carry an identical rule; the duplication is
       harmless and keeps each module self-consistent. */
    .field-main.row-layout {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  `],rl=[n`
    fieldset {
      padding: var(--simple-fields-margin-small, 8px)
        var(--simple-fields-margin, 16px);
      margin: var(--simple-fields-margin-small, 8px) 0
        var(--simple-fields-margin, 16px);
      border-width: 1px;
      border-style: solid;
      border-color: var(
        --simple-fields-fieldset-border-color,
        var(--simple-fields-border-color-light, #ccc)
      );
      border-radius: var(--simple-fields-border-radius, 4px);
      transition: all var(--ddd-duration-normal, 0.3s) ease-in-out;
      max-width: calc(100% - 2 * var(--simple-fields-margin, 16px) - 2px);
    }
    :host(:last-of-type) {
      margin-bottom: 0;
    }
    *[part="legend"] {
      font-family: var(--simple-fields-font-family, sans-serif);
      font-size: var(
        --simple-fields-legend-font-size,
        var(--simple-fields-font-size, 16px)
      );
      line-height: var(--simple-fields-line-height, 22px);
      text-transform: var(--simple-fields-legend-text-transform, unset);
    }
    :host([error]) *[part="legend"] {
      color: var(--simple-fields-error-color, #b40000);
      transition: all var(--ddd-duration-normal, 0.3s) ease-in-out;
    }
  `];y();ee();var bd=function(o){return class extends o{constructor(){super(),this.ariaLabelledby="",this.controls="",this.disabled=!1,this.form="",this.label="",this.fieldName="",this.type="",this.value="",this.icon="",this.noColorize=!1}static get styles(){return[super.styles||[],n`
          :host([hidden]) {
            display: none;
          }
          :host([icon=""]) simple-icon-lite {
            display: none;
          }
          :host {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            position: relative;
            vertical-align: middle;
            border-radius: var(--simple-icon-button-border-radius, 50%);
            background-color: var(
              --simple-icon-button-background-color,
              transparent
            );
            padding: 0;
            margin: 0;
            color: inherit;
          }
          button {
            color: inherit;
            cursor: pointer;
            opacity: var(--simple-icon-button-opacity, 1);
            border: var(--simple-icon-button-border, 0);
            border-radius: var(--simple-icon-button-border-radius, 50%);
            background-color: var(
              --simple-icon-button-background-color,
              transparent
            );
            padding: var(--simple-icon-button-padding, 0px);
            margin: 0px;
            width: 100%;
            height: 100%;
          }
          button[aria-pressed] {
            opacity: var(--simple-icon-button-toggled-opacity, 1);
            --simple-icon-button-border: var(
              --simple-icon-toggled-button-border
            );
            --simple-icon-color: var(--simple-icon-button-toggled-color);
            --simple-icon-button-background-color: var(
              --simple-icon-button-toggled-background-color
            );
          }
          button:focus,
          button:hover {
            opacity: var(--simple-icon-button-focus-opacity, 0.8);
            --simple-icon-button-border: var(--simple-icon-button-focus-border);
            --simple-icon-color: var(--simple-icon-button-focus-color);
            --simple-icon-button-background-color: var(
              --simple-icon-button-focus-background-color
            );
          }
          /* held down: an overlay over the button's own fill (the HAX UI
             pressed token where there is one) */
          button:active:not([disabled]) {
            box-shadow: inset 0 0 0 999px
              var(
                --simple-icon-button-pressed-overlay,
                var(--hax-ui-pressed, rgba(128, 128, 128, 0.28))
              );
          }
          button:disabled,
          button[disabled] {
            opacity: var(--simple-icon-button-disabled-opacity, 0.5);
            --simple-icon-button-border: var(
              --simple-icon-button-disabled-border
            );
            --simple-icon-color: var(--simple-icon-button-disabled-color);
            --simple-icon-button-background-color: var(
              --simple-icon-button-disabled-background-color
            );
            cursor: not-allowed;
          }

          simple-icon-lite {
            color: inherit;
            height: calc(
              var(--simple-icon-height, 24px) - 2 *
                var(--simple-icon-button-padding, 0px)
            );
            width: calc(
              var(--simple-icon-width, 24px) - 2 *
                var(--simple-icon-button-padding, 0px)
            );
          }
        `]}get iconLabel(){if(this.textContent&&this.textContent.trim()!=="")return"";let e=this.getAttribute("title");return e&&e.trim()!==""?e.trim():this.icon?String(this.icon).split(":").pop().replace(/[-_]+/g," ").trim():""}updated(e){super.updated&&super.updated(e),this._syncAriaReferences(),!this.__warnedUnnamed&&!this.label&&!(this.textContent&&this.textContent.trim()!=="")&&!this.iconLabel&&!this.ariaLabelledby&&!this.hasAttribute("aria-label")&&(this.__warnedUnnamed=!0,console.warn(`${this.localName} has no label, icon or text, so its button has no accessible name; set label`,this))}_syncAriaReferences(){let e=this.shadowRoot&&this.shadowRoot.querySelector("button");if(!e)return;let t=this.getRootNode(),a=l=>{if(!l||!t||typeof t.getElementById!="function")return null;let r=String(l).split(/\s+/).filter(s=>s!=="").map(s=>t.getElementById(s)).filter(s=>!!s);return r.length>0?r:null},d=a(this.ariaLabelledby);d&&"ariaLabelledByElements"in e?e.ariaLabelledByElements=d:e.hasAttribute("aria-labelledby")&&e.removeAttribute("aria-labelledby");let i=a(this.controls);i&&"ariaControlsElements"in e?e.ariaControlsElements=i:e.hasAttribute("aria-controls")&&e.removeAttribute("aria-controls")}focus(){let e=this.shadowRoot&&this.shadowRoot.querySelector("button");e?e.focus():super.focus&&super.focus()}render(){return c`
        <button
          ?autofocus="${this.autofocus}"
          aria-pressed="${this.toggles?this.toggled?"true":"false":u}"
          role="${this.buttonRole||u}"
          aria-checked="${this.ariaChecked===void 0?u:this.ariaChecked?"true":"false"}"
          tabindex="${this.buttonTabindex===void 0||this.buttonTabindex===null?u:this.buttonTabindex}"
          part="button"
          ?disabled="${this.disabled}"
          form="${this.form}"
          label="${this.label}"
          aria-label="${this.label||this.iconLabel||u}"
          name="${this.fieldName}"
          .type="${this.type}"
          value="${this.value}"
        >
          <simple-icon-lite
            icon="${this.icon}"
            part="icon"
            ?no-colorize="${this.noColorize}"
          ></simple-icon-lite>
          <slot></slot>
        </button>
      `}static get properties(){return{...super.properties,autofocus:{type:Boolean},ariaLabelledby:{attribute:"aria-labelledby",type:String},controls:{type:String},disabled:{type:Boolean},fieldName:{attribute:"field-name",type:String},form:{type:String},icon:{type:String,reflect:!0},noColorize:{type:Boolean,attribute:"no-colorize"},label:{type:String},type:{type:String},value:{type:String,reflect:!0},toggles:{type:Boolean,reflect:!0},toggled:{type:Boolean,reflect:!0},buttonRole:{attribute:"button-role",type:String},ariaChecked:{attribute:"aria-checked",type:Boolean},buttonTabindex:{attribute:"button-tabindex",type:Number}}}}},$e=class extends bd(f){static get tag(){return"simple-icon-button-lite"}constructor(){super(),this.type="button"}};globalThis.customElements.define($e.tag,$e);be();var rt=function(o){return class extends o{static get tag(){return"simple-fields-container"}static get styles(){return[...wa,...ka,...Sa,..._e,n`
          .info-toggle {
            --simple-fields-info-icon-size: var(--ddd-icon-4xs);
            width: var(--simple-fields-info-icon-size);
            height: var(--simple-fields-info-icon-size);
            --simple-icon-width: var(--simple-fields-info-icon-size);
            --simple-icon-height: var(--simple-fields-info-icon-size);
            color: var(
              --simple-fields-info-icon-color,
              var(--simple-fields-meta-color, currentColor)
            );
            margin: -2px 8px 0 8px;
            flex: initial;
          }
          .label-main {
            display: flex;
            align-items: center;
          }
          .label-text {
            display: flex;
            flex-direction: column;
          }
          :host {
            display: block;
          }
          :host([error]) {
            color: var(--simple-fields-error-color, #b40000);
            transition: color var(--ddd-duration-normal, 0.3s) ease-in-out;
          }
          :host([disabled]) {
            color: var(--simple-fields-disabled-color, #999999);
          }
          .field-main.inline,
          .field-main > div,
          #field-bottom {
            display: flex;
            align-items: stretch;
            justify-content: flex-start;
          }
          /* Ubuntu-style row layout for slotted fields (issue #2996):
             the field-inner group pins right and sizes to content instead
             of stretching full-width, so a slotted control (e.g.
             simple-colors-picker) sits compact on the right. */
          .field-main.row-layout [part="field-inner"] {
            flex: 0 1 auto;
          }
          .field-main.row-layout ::slotted([slot="field"]) {
            flex: 0 0 auto;
            width: auto;
          }
          /* Phase 5: slotted single-line text entry fields (issue #2996)
             fill the right side of the row (vs compact slotted pickers), so
             the field-inner grows and the slotted input fills it. Scoped by
             the reflected [type] host attribute. Textarea is excluded (it
             keeps the legacy full-width treatment). */
          :host([type="text"]) .field-main.row-layout [part="field-inner"],
          :host([type="password"]) .field-main.row-layout [part="field-inner"],
          :host([type="email"]) .field-main.row-layout [part="field-inner"],
          :host([type="tel"]) .field-main.row-layout [part="field-inner"],
          :host([type="url"]) .field-main.row-layout [part="field-inner"],
          :host([type="search"]) .field-main.row-layout [part="field-inner"] {
            flex: 1 1 auto;
          }
          .field-main.row-layout ::slotted(input[type="text"]),
          .field-main.row-layout ::slotted(input[type="password"]),
          .field-main.row-layout ::slotted(input[type="email"]),
          .field-main.row-layout ::slotted(input[type="tel"]),
          .field-main.row-layout ::slotted(input[type="url"]),
          .field-main.row-layout ::slotted(input[type="search"]) {
            flex: 1 1 auto;
            width: 100%;
            min-width: 0;
          }
          * {
            flex: 1 1 auto;
          }
          #fieldmeta {
            text-align: end;
          }
          .field,
          ::slotted([slot="field"]) {
            width: auto;
            border: var(--simple-fields-input-border, none);
            color: var(--simple-fields-color, currentColor);
            background-color: var(
              --simple-fields-input-background-color,
              transparent
            );
            transition: opacity ease-in-out;
            flex: 1 0 auto;
          }
          ::slotted([slot="field"]:focus) {
            outline: none;
          }
          :host[inline] ::slotted([slot="field"]:focus),
          ::slotted([type="checkbox"][slot="radio"]:focus),
          ::slotted([type="checkbox"][slot="field"]:focus) {
            outline: unset;
          }
          .field-main.inline .field,
          .field-main.inline ::slotted([slot="field"]) {
            min-width: var(--simple-fields-detail-line-height, 22px);
            height: var(--simple-fields-detail-line-height, 22px);
            margin-block: 0;
            margin-inline: 0 var(--simple-fields-margin-small, 8px);
          }
          .field[disabled],
          :host([readonly]) ::slotted([slot="field"]) {
            opacity: var(--simple-fields-disabled-opacity, 0.7);
            transition: opacity ease-in-out;
          }
          .field[readonly],
          .field[disabled],
          :host([readonly]) ::slotted([slot="field"]),
          :host([disabled]) ::slotted([slot="field"]) {
            cursor: not-allowed;
            pointer-events: none;
          }
          ::slotted(label:hover),
          ::slotted(label:focus),
          ::slotted(label:focus-within) {
            color: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
            transition: background-color var(--ddd-duration-normal, 0.3s)
              ease-in-out;
          }
          ::slotted(input) {
            padding: 0px;
          }
          ::slotted(textarea[slot="field"]) {
            margin: 0;
            transition: height var(--ddd-duration-slow, 0.6s) ease-in-out;
            box-sizing: border-box;
            vertical-align: bottom;
          }
          ::slotted(fieldset[slot="field"]) {
            margin: 0;
            padding: 0;
            border: none;
            font-size: var(--simple-fields-font-size, 16px);
            font-family: var(--simple-fields-font-family, sans-serif);
            line-height: var(--simple-fields-line-height, 22px);
            display: var(--simple-fields-radio-option-display, block);
            flex-wrap: var(--simple-fields-radio-option-flex-wrap, wrap);
            transition: color var(--ddd-duration-normal, 0.3s) ease-in-out;
          }
          ::slotted(fieldset[slot="field"]:hover),
          ::slotted(fieldset[slot="field"]:focus),
          ::slotted(fieldset[slot="field"]:focus-within) {
            color: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
          }

          /* nothing moves with prefers-reduced-motion */
          @media (prefers-reduced-motion: reduce) {
            :host,
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              transition-delay: 0ms !important;
            }
          }
        `]}render(){return c` ${this.fieldMainTemplate} ${this.fieldBottom} `}static get properties(){return{autovalidate:{type:Boolean},infoIcon:{type:String,attribute:"info-icon"},counter:{type:String},description:{type:String},disabled:{type:Boolean,reflect:!0},defaultErrorMessage:{type:String},defaultRequiredMessage:{type:String},error:{type:Boolean,reflect:!0},errorMessage:{type:String},hidden:{type:Boolean,reflect:!0},id:{type:String,reflect:!0},inline:{type:Boolean,reflect:!0},label:{type:String},minchecked:{type:Number},maxchecked:{type:Number},maxwords:{type:Number},name:{type:String,reflect:!0},numberMessage:{type:String},pattern:{type:String},patternMessage:{type:String},prefix:{type:String},readonly:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},requiredMessage:{type:String},suffix:{type:String},type:{type:String,reflect:!0},validTypes:{type:Array},isSimpleFieldType:{type:Boolean,reflect:!0,attribute:"is-simple-field-type"},value:{type:Object},__delayedFocus:{type:Boolean}}}constructor(){super(),this.isSimpleFieldType=!0,this.counter="none",this.infoIcon="icons:info-outline",this.autovalidate=!1,this.disabled=!1,this.hidden=!1,this.error=!1,this.id=this._generateUUID(),this.inline=!1,this.blockList=!1,this.validTypes=["checkbox","color","date","datetime-local","email","file","fieldset","hidden","month","number","password","radio","range","search","select","tel","text","textarea","time","url","week"],this._observeAndListen(),this.addEventListener("click",this.focus)}disconnectedCallback(){this.removeEventListener("click",this.focus),super.disconnectedCallback()}autoGrow(e=this.field){this.field&&(this.field.style.height="auto",this.field.style.height=`${this.field.scrollHeight}px`,this.field.style.overflowY="hidden")}willUpdate(e){super.willUpdate&&super.willUpdate(e);let t=this.querySelector&&this.querySelector("[slot=field]")?this.querySelector("[slot=field]"):void 0;if((e.has("fieldId")||e.has("id")||!this.hasUpdated)&&!this.id&&(this.id=`${this.fieldId||""}-wrapper`),t){let a=t.tagName.toLowerCase(),d=t.getAttribute("type")||"text";this.type=this._getValidType(a==="input"?d:a),this.required=t.required,this.disabled=t.disabled,this.readonly=t.readonly,this.type==="select"&&(this.multiple=t.multiple)}}firstUpdated(e){super.firstUpdated&&super.firstUpdated(e),this._updateField()}updated(e){this.isRowBasedField?this.setAttribute("row-layout",""):this.removeAttribute("row-layout");let t=!1;e.forEach((a,d)=>{d==="error"&&this.error!==a&&(t=!0),d==="errorMessage"&&this.errorMessage!==a&&(t=!0),d==="error"&&this.field&&this.field.setAttribute("aria-invalid",this.error?"true":"false"),["label","description","errorMessage","error","required"].includes(d)&&this._syncFieldA11y()}),t&&this._fireErrorChanged()}get isRowBasedField(){return this.type==="checkbox"&&!this.hasFieldset||this.type==="select"&&!this.multiple||this.type==="color"||["text","number","password","email","tel","url","search"].includes(this.type)||this.field&&this.field.tagName&&this.field.tagName.toLowerCase()==="simple-colors-picker"}get _isScalableTextField(){return this.type==="textarea"||this.tagName.toLowerCase()==="simple-fields-code"}get descriptionTemplate(){return this.hasInlineDescription||this.hasInfoTooltip?"":c`
        <div id="description" part="field-desc">
          <slot name="description"></slot>
          ${this.description}
        </div>
      `}get errorTemplate(){return c`
        <div
          id="error-message"
          ?hidden="${!this.error}"
          role="alert"
          part="error-msg"
        >
          ${this.errorMessage}
        </div>
      `}get fieldBottom(){return c`
        <div id="field-bottom">
          <div id="error-desc">
            ${this.descriptionTemplate} ${this.errorTemplate}
          </div>
          ${this.fieldMeta}
        </div>
      `}get fieldId(){return`${this.id||"field"}.input`}get fieldMainTemplate(){return c`
        <div
          class="${this.inline||["checkbox","color","radio"].includes(this.type||"text")?"field-main inline":"field-main"} ${this.isRowBasedField?"row-layout":""}"
          part="field-main"
        >
          ${this.labelTemplate}
          <div part="field-inner">
            ${this.prefixTemplate}
            <slot name="field"></slot>
            ${this.suffixTemplate}
          </div>
        </div>
      `}get fieldMeta(){return c`
        <div id="fieldmeta" aria-live="polite" part="field-meta">
          <slot name="field-meta"></slot>
        </div>
      `}get hasFieldset(){return this.type==="fieldset"}get labelTemplate(){return c`
        <label
          id="${this.fieldId}-label"
          for="${this.fieldId}"
          class="label-main"
          ?hidden="${this.type==="fieldset"}"
          part="label"
        >
          <span class="label-text">
            <span>
              <slot name="label-prefix"></slot>
              <slot name="label"></slot>
              ${this.label}${this.error||this.required?"*":""}
            </span>
            ${this.inlineDescriptionTemplate}
          </span>
          ${this.infoToggleTemplate}
        </label>
      `}get hasInlineDescription(){return this._isScalableTextField?!1:!!this.description&&this.description.trim().split(/\s+/).filter(Boolean).length<=it}get hasInfoTooltip(){return this._isScalableTextField?!1:!!this.description&&this.description.trim().split(/\s+/).filter(Boolean).length>it}get inlineDescriptionTemplate(){return this.hasInlineDescription?c` <span id="description" part="field-desc"
            >${this.description}</span
          >`:""}get infoToggleTemplate(){if(!this.hasInfoTooltip)return"";let e=`${this.fieldId}-info`.replaceAll(".","-");return c`
        <simple-icon-button-lite
          id="${e}"
          icon="${this.infoIcon}"
          label="${this.label?`${this.label} details`:"Field details"}"
          part="info-toggle"
          class="info-toggle"
          @click="${t=>t.stopPropagation()}"
        ></simple-icon-button-lite>
        <simple-tooltip
          for="${e}"
          position="bottom"
          fit-to-visible-bounds
          part="info-tooltip"
        >
          ${this.description}
        </simple-tooltip>
      `}get multicheck(){return this.hasFieldset&&this.field.querySelector("input[type=checkbox]")}get numberError(){let e=this._getFieldValue()?this._getFieldValue().length:!1,t=this.type==="select"?this.min:this.multicheck?this.minchecked:!1,a=this.type==="select"?this.max:this.multicheck?this.maxchecked:!1,d=t&&e&&t>e?t-e:!1;return a&&e&&a<e?a-e:d}get numeric(){return["date","month","week","time","datetime-local","number","range"].includes(this.type)}get patternError(){return this.pattern&&this.pattern!==""&&this._getFieldValue()&&(this.field.multiple?this._getFieldValue().filter(e=>!e.match(this.pattern)):!this._getFieldValue().match(this.pattern))}get prefixTemplate(){return c`
        <slot name="prefix"></slot>
        ${this.prefix}
      `}get requiredError(){return!this._getFieldValue()&&this.required}get slottedFieldObserver(){return new MutationObserver(this._updateField)}get suffixTemplate(){return c` ${this.suffix?c`${this.suffix}`:c`<slot name="suffix"></slot>`}`}focus(){this.field?(this.field.focus(),this.__delayedFocus=!1):this.__delayedFocus=!0}cursorAtEnd(){this.field&&(this.field.selectionStart=this.field.selectionEnd=this.field.value.length)}select(){this.field&&(this.type==="text"||this.type==="textarea")&&this.field.select()}setRangeText(e,t,a,d){this.field&&(this.type==="text"||this.type==="textarea")&&this.field.setRangeText(e,t,a,d)}setSelectionRange(e,t,a){this.field&&(this.type==="text"||this.type==="textarea")&&this.field.setSelectionRange(e,t,a)}stepDown(e=1){this.field&&this.numeric&&this.field.stepDown()}stepUp(e=1){this.field&&this.numeric&&this.field.stepUp()}validate(){let e=this.field.querySelector("legend");if(this.requiredError?(this.error=!0,this.errorMessage=this.requiredMessage||"required"):this.numberError?(this.error=!0,this.errorMessage=this.numberMessage||(this.numberError>0?`select ${this.numberError} more`:`select ${0-this.numberError} fewer`)):this.patternError&&(this.error=!0,this.errorMessage=this.patternMessage||"invalid format"),this.hasFieldset&&e){let t=e.innerHTML,a=t.length;for(;a>0&&/\s/.test(t[a-1]);)a--;for(;a>0&&t[a-1]==="*";)a--;e.innerHTML=t.slice(0,a)+(this.error?"*":""),e.style.color=this.error?"var(--simple-fields-error-color, #b40000)":""}return!this.error}_fireErrorChanged(){this.dispatchEvent(new CustomEvent("error-changed",{bubbles:!0,cancelable:!0,composed:!0,detail:this}))}_generateUUID(){return"ss-s-s-s-sss".replace(/s/g,Math.floor((1+Math.random())*65536).toString(16).substring(1))}_getFieldsetValue(){let e,t;return this.field.querySelector("input[type=radio]")?(e=this.field.querySelector("input:checked"),t=e?e.value:void 0):this.field.querySelector("input[type=checkbox]")&&(t=[],e=this.field.querySelectorAll("input:checked"),e.forEach(a=>t.push(a.value))),t}_getFieldValue(){let e;return this.field&&(this.hasFieldset?e=this._getFieldsetValue():this.type==="checkbox"?e=!!this.field.checked:this.type==="radio"?e=!!this.field.checked:this.type==="select"?e=this.multiple?Object.keys(this.field.selectedOptions).map(t=>this.field.selectedOptions[t].value):this.field.selectedOptions[0].value:e=this.field.value),e}_getValidType(e){return e==="datetime"&&this.validTypes.includes(e)?"datetime-local":this.validTypes.includes(e)?e:"text"}_handleFieldChange(){(this.type==="text"||this.type==="textarea")&&this._updateCount(),this.autovalidate&&this.validate(),this.value=this._getFieldValue(),this.type==="textarea"&&this.autoGrow()}_observeAndListen(e=!0){e?(this.slottedFieldObserver.observe(this,{attributeFilter:["disabled","readonly","required","slot"],childlist:!0}),this._updateField(),this.addEventListener("click",this.focus),this.addEventListener("focusout",this._onFocusout),this.addEventListener("focusin",this._onFocusin)):(this.slottedFieldObserver.disconnect(),this.removeEventListener("click",this.focus),this.removeEventListener("focusout",this._onFocusout),this.removeEventListener("focusin",this._onFocusin))}_onFocusin(){this.error=!1}_onFocusout(){this.autovalidate&&this.validate()}_syncFieldA11y(){let e=this.field;if(!e||typeof e.setAttribute!="function"||typeof e.getAttribute!="function"||typeof e.removeAttribute!="function")return;let t=i=>e.getAttribute(i)!==null,a=t("data-simple-fields-named");this.label&&(a||!t("aria-label")&&!t("aria-labelledby"))&&(e.setAttribute("aria-label",this.label),e.setAttribute("data-simple-fields-named","")),e.getAttribute("aria-describedby")==="field-bottom"&&e.removeAttribute("aria-describedby");let d=[this.description,this.error&&this.errorMessage?this.errorMessage:""].filter(i=>typeof i=="string"&&i.trim()!=="").join(". ");d?e.setAttribute("aria-description",d):e.removeAttribute("aria-description")}_updateField(){let e=this.field;if(this.field=this.querySelector&&this.querySelector("[slot=field]")?this.querySelector("[slot=field]"):void 0,this.id=`${this.fieldId||""}-wrapper`,this.field){let t=this.field.tagName.toLowerCase(),a=this.field.getAttribute("type")||"text";if(this.type=this._getValidType(t==="input"?a:t),this.required=this.field.required,this.disabled=this.field.disabled,this.readonly=this.field.readonly,this._syncFieldA11y(),this.addEventListener("change",this._handleFieldChange),this.addEventListener("input",this._handleFieldChange),this.type==="select"&&(this.multiple=this.field.multiple),this.type==="textarea"&&(this.field.getAttribute("rows")||this.field.setAttribute("rows",1),this.field.addEventListener("keydown",d=>d.stopPropagation())),this.type==="fieldset"){let d=this.querySelector("legend");d&&(d.style.fontSize="var(--simple-fields-detail-font-size, 12px)",d.style.fontFamily="var(--simple-fields-detail-font-family, sans-serif)",d.style.lineHeight="var(--simple-fields-detail-line-height, 22px)",d.style.paddingInlineStart=0,d.style.paddingInlineEnd=0),this.querySelectorAll("label, input").forEach(i=>i.style.marginRight="var(--simple-fields-margin, 16px)"),this.querySelectorAll("label input").forEach(i=>i.style.marginLeft="calc(0 - var(--simple-fields-margin, 16px))")}}else this.disabled=!1,this.readonly=!1,this.required=!1,this.type=void 0,e&&(e.tagName.toLowerCase()==="textarea"&&e.addEventListener("keydown",t=>t.stopPropagation()),e.removeEventListener("change",this._handleFieldChange),e.removeEventListener("input",this._handleFieldChange));this.field&&this.__delayedFocus&&this.focus()}_updateCount(){let e="",t="[\\w\\-\\']+",a=new RegExp(t,"gim"),d=this.field.getAttribute("maxlength")||this.maxlength||!1,i=this.maxwords||!1,l=this.counter==="word"?i:d,r=new RegExp(`.{0,${d||1}}`,"g"),s=new RegExp(`(${t}\\W*){0,${i||1}}`,"g"),m=w=>((this.field||{}).value||"").match(w),p=()=>this.field.value?this.field.value.length:0,h=()=>!this.field||!this.field.value||!m(a)?0:m(a).length,x=(w,S,j)=>{w&&S&&S<w&&this.field.value.match(j)&&(this.field.value=m(j)[0].trim())};x(p(),d,r),x(h(),i,s),e=this.counter==="word"?h():p(),this.counter!=="none"&&this.shadowRoot&&this.shadowRoot.querySelector("#fieldmeta")&&(this.shadowRoot.querySelector("#fieldmeta").innerHTML=l?`${e}/${l}`:e)}}},Te=class extends rt(f){};globalThis.customElements.define(Te.tag,Te);ee();y();Ve();var Ce=class extends lt(B){static get tag(){return"simple-icon"}static get haxProperties(){return new URL(`./lib/${this.tag}.haxProperties.json`,new URL("vendor/@haxtheweb/simple-icon/simple-icon.js",document.baseURI).href).href}static get styles(){return[super.styles,n`
        feFlood {
          flood-color: var(
            --simple-icon-color,
            var(--simple-colors-default-theme-accent-8, #000000)
          );
        }
        feFlood.contrast-1 {
          flood-color: var(
            --simple-icon-color,
            var(--simple-colors-default-theme-accent-9, #000000)
          );
        }
        feFlood.contrast-2 {
          flood-color: var(
            --simple-icon-color,
            var(--simple-colors-default-theme-accent-10, #000000)
          );
        }
        feFlood.contrast-3 {
          flood-color: var(
            --simple-icon-color,
            var(--simple-colors-default-theme-accent-11, #000000)
          );
        }
        feFlood.contrast-4 {
          flood-color: var(
            --simple-icon-color,
            var(--simple-colors-default-theme-accent-12, #000000)
          );
        }
      `]}get feFlood(){return this.noColorize?"":g`<feFlood class="contrast-${this.contrast}" result="COLOR" />`}get useSafariPolyfill(){return!1}static get properties(){return{...super.properties,contrast:{type:Number,attribute:"contrast",reflect:!0}}}constructor(){super(),this.contrast=0}};globalThis.customElements.define(Ce.tag,Ce);var vd=function(o){return class extends rt(o){static get tag(){return"simple-fields-field"}static get styles(){return[super.styles,..._e,n`
          fieldset {
            margin: 0;
            padding: 0;
            border: none;
            background-color: transparent;
          }
          optgroup,
          option {
            border-radius: 0;
            background-color: var(
              --simple-fields-select-option-background-color,
              light-dark(
                var(--ddd-theme-default-white, #ffffff),
                var(--ddd-theme-default-coalyGray, #262626)
              )
            );
            color: light-dark(
              var(
                --simple-fields-color,
                var(--ddd-theme-default-coalyGray, #262626)
              ),
              var(
                --simple-fields-color,
                var(--ddd-theme-default-limestoneLight, #e4e5e7)
              )
            );
          }
          optgroup {
            opacity: var(--ddd-opacity-80, 0.8);
          }
          option[selected] {
            background-color: var(
              --simple-fields-select-option-selected-background-color,
              light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.2))
            );
          }
          legend {
            padding-inline-start: unset;
            padding-inline-end: unset;
          }
          #field-main-inner {
            position: relative;
          }
          #options {
            display: var(--simple-fields-radio-option-display, block);
            flex-wrap: var(--simple-fields-radio-option-flex-wrap, wrap);
          }
          fieldset.block-options #options {
            display: block;
          }
          .option {
            flex-direction: row;
            display: flex;
            flex-wrap: wrap;
            align-items: stretch;
            justify-content: space-between;
            margin-block: 0;
            margin-inline: 0 var(--simple-fields-margin-small, 8px);
            width: 100%;
          }
          fieldset.block-options .option {
            flex-direction: row-reverse;
            justify-content: flex-end;
          }
          .option:last-of-type {
            margin: 0;
          }
          .option:focus-within label {
            color: var(--simple-fields-accent-color, #003f7d);
            transition: color ease-in-out;
          }
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-accent"]
            )
            #options,
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-primary"]
            )
            #options {
            display: flex;
            flex-wrap: balance;
          }
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-accent"]
            )
            .option,
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-primary"]
            )
            .option {
            width: fit-content;
            margin: 0;
            padding: 4px;
            justify-content: center;
            display: flex;
            flex-direction: column;
          }
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-accent"]
            )
            .option
            label,
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-primary"]
            )
            .option
            label {
            margin: 0;
          }
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-accent"]
            )
            .option
            label
            d-d-d-sample,
          :host(
              [type="radio"][id="settings.configure.ddd-styles.ddd-card.data-primary"]
            )
            .option
            label
            d-d-d-sample {
            padding: 0;
          }

          /* Ubuntu-style settings row layout for multi-checkbox and radio
             groups (issue #2996): each option row gets label-left /
             control-right, vertically centered, with its own hover/focus
             affordance. Radio and checkbox share the fieldsetTemplate /
             .option path, so the treatment is identical. */
          :host([type="checkbox"]) .option,
          :host([type="radio"]) .option {
            align-items: center;
            border-radius: var(--simple-fields-border-radius, 4px);
            transition: background-color var(--ddd-duration-normal, 0.3s)
              ease-in-out;
          }
          :host([type="checkbox"]) .option label,
          :host([type="radio"]) .option label {
            flex: 1 1 auto;
            width: auto;
            text-align: start;
          }
          :host([type="checkbox"]) .option:hover,
          :host([type="radio"]) .option:hover {
            background-color: var(
              --simple-fields-row-hover-background-color,
              light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.12))
            );
          }
          :host([type="checkbox"]) .option:focus-within,
          :host([type="radio"]) .option:focus-within {
            outline: var(--simple-fields-row-focus-outline-width, 1px) solid
              var(
                --simple-fields-row-focus-outline-color,
                var(
                  --simple-fields-accent-color,
                  light-dark(
                    var(--ddd-theme-default-link, #005fa9),
                    var(--ddd-theme-default-linkLight, #cce9ff)
                  )
                )
              );
            outline-offset: -1px;
            transition: outline-color var(--ddd-duration-normal, 0.3s)
              ease-in-out;
          }
          :host([type]) fieldset .border-bottom {
            display: block;
          }
          .box-input {
            width: calc(100% - 4px);
            padding: 2px;
          }
          .box-input:focus {
            outline: none;
          }
          .field-main.inline {
            align-items: center;
          }
          /* Ubuntu-style settings row layout (issue #2996): label+description
             sit to the left, control is right-aligned and vertically
             centered. Applied per-type as each phase converts it.
             Self-contained as a flex row so non-inline types (e.g. select,
             bounded number) do not depend on .field-main.inline for
             display:flex. */
          .field-main.row-layout {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .field-main.row-layout #field-main-inner {
            display: flex;
            align-items: center;
            flex: 0 1 auto;
            min-width: 0;
          }
          input {
            background-color: var(
              --simple-fields-background-color,
              transparent
            );
            color: light-dark(
              var(
                --simple-fields-color,
                var(--ddd-theme-default-coalyGray, #262626)
              ),
              var(
                --simple-fields-color,
                var(--ddd-theme-default-limestoneLight, #e4e5e7)
              )
            );
          }
          input[type="text"] {
            padding: 0;
          }
          textarea {
            margin: 0;
            transition: height var(--ddd-duration-slow, 0.6s) ease-in-out;
            box-sizing: border-box;
            vertical-align: bottom;
            background-color: var(
              --simple-fields-background-color,
              transparent
            );
            color: light-dark(
              var(
                --simple-fields-color,
                var(--ddd-theme-default-coalyGray, #262626)
              ),
              var(
                --simple-fields-color,
                var(--ddd-theme-default-limestoneLight, #e4e5e7)
              )
            );
          }
          input::placeholder,
          textarea::placeholder {
            font-weight: var(
              --simple-fields-placeholder-font-weight,
              var(--ddd-font-weight-light, 300)
            );
            font-style: var(--simple-fields-placeholder-font-style, italic);
            opacity: var(--simple-fields-placeholder-opacity, 0.65);
            color: var(
              --simple-fields-placeholder-color,
              var(--ddd-theme-default-limestoneGray, #a2aaad)
            );
            transition: var(
              --simple-fields-placeholder-transition,
              opacity 0.2s ease-in-out,
              color 0.2s ease-in-out
            );
            font-size: var(--simple-fields-placeholder-font-size, inherit);
            letter-spacing: var(--ddd-ls-16-sm, 0.08px);
          }
          /* Enhanced visual state when input has focus but no value */
          input:focus::placeholder,
          textarea:focus::placeholder {
            opacity: var(--simple-fields-placeholder-focus-opacity, 0.8);
            color: var(
              --simple-fields-placeholder-focus-color,
              var(--simple-fields-accent-color, var(--ddd-primary-1, #1e407c))
            );
          }
          /* Better contrast when field has value vs placeholder */
          input:not(:placeholder-shown),
          textarea:not(:placeholder-shown) {
            font-weight: var(
              --simple-fields-font-weight,
              var(--ddd-font-weight-regular, 400)
            );
            font-style: normal;
            color: light-dark(
              var(
                --simple-fields-color,
                var(--ddd-theme-default-coalyGray, #262626)
              ),
              var(
                --simple-fields-color,
                var(--ddd-theme-default-limestoneLight, #e4e5e7)
              )
            );
          }
          select.field {
            width: calc(100% - 26px);
            padding-inline-end: 26px;
            background-color: var(
              --simple-fields-input-background-color,
              transparent
            );
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            cursor: pointer;
            color-scheme: inherit;
            color: light-dark(
              var(
                --simple-fields-color,
                var(--ddd-theme-default-coalyGray, #262626)
              ),
              var(
                --simple-fields-color,
                var(--ddd-theme-default-limestoneLight, #e4e5e7)
              )
            );
          }
          :host([type="select"]) {
            cursor: pointer;
          }
          :host([type="select"]) simple-icon-lite {
            position: absolute;
            pointer-events: none;
            inset-inline-end: 0px;
          }
          select:focus,
          select:focus-within {
            outline: none;
          }
          /* Ubuntu-style settings row layout for single select (issue #2996):
             the select sizes to its selected value and sits right-aligned,
             with the chevron immediately adjacent so it aligns with where
             the native dropdown opens. Long values truncate to an ellipsis
             at the consistent max width. Multiple selects keep the legacy
             full-width list-box treatment (absolute chevron, full width). */
          .field-main.row-layout select.field {
            width: auto;
            max-width: var(--simple-fields-select-max-width, 140px);
            min-width: 0;
            flex: 0 1 auto;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            border-radius: var(--simple-fields-border-radius, 4px);
            padding-block: 0;
            padding-inline: 4px 24px;
            caret-color: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
            line-height: 1.5;
          }
          :host([type="select"]) .field-main.row-layout simple-icon-lite {
            position: static;
            flex: 0 0 auto;
            margin-inline-start: -24px;
            pointer-events: none;
          }
          /* Bounded number fields (min/max/step) behave like a select-style
             stepper (issue #2996): compact, right-aligned value. Plain number
             fields without bounds stay full-width (Phase 5). */
          .field-main.row-layout input[type="number"] {
            width: auto;
            max-width: var(--simple-fields-number-max-width, 12ch);
            min-width: var(--simple-fields-min-width, 0);
            flex: 0 1 auto;
            text-align: end;
          }
          /* Raw color fields (issue #2996, Phase 4): the native color input
             renders as a small square swatch pinned right. */
          .field-main.row-layout input[type="color"] {
            width: auto;
            flex: 0 0 auto;
            height: var(--simple-fields-color-swatch-size, 20px);
            min-width: var(--simple-fields-min-width, 0);
            padding: 0;
          }
          /* Phase 5: single-line text entry fields (issue #2996). The control
             fills the right side of the row instead of being compact like
             select, number, or color, so the inner container grows and the
             input fills it. The focus underline (.border-bottom) stays as
             the primary focus affordance. Textarea is excluded (it keeps the
             legacy full-width treatment). */
          :host([type="text"]) .field-main.row-layout #field-main-inner,
          :host([type="number"]) .field-main.row-layout #field-main-inner,
          :host([type="password"]) .field-main.row-layout #field-main-inner,
          :host([type="email"]) .field-main.row-layout #field-main-inner,
          :host([type="tel"]) .field-main.row-layout #field-main-inner,
          :host([type="url"]) .field-main.row-layout #field-main-inner,
          :host([type="search"]) .field-main.row-layout #field-main-inner {
            flex: initial;
          }
          .field-main.row-layout input[type="number"],
          .field-main.row-layout input[type="text"],
          .field-main.row-layout input[type="password"],
          .field-main.row-layout input[type="email"],
          .field-main.row-layout input[type="tel"],
          .field-main.row-layout input[type="url"],
          .field-main.row-layout input[type="search"] {
            width: 100%;
            border-radius: var(--simple-fields-border-radius, 4px);
            min-width: var(--simple-fields-min-width, 0);
            flex: 1 1 auto;
            max-width: var(--simple-fields-input-max-width, 140px);
            padding: 0 4px;
            caret-color: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
            line-height: 1.5;
          }
          .field-main.row-layout input[type="number"] {
            width: stretch;
          }
          .field-main.row-layout select:focus,
          .field-main.row-layout input:focus {
            outline: var(--simple-fields-row-focus-outline-width, 1px) solid
              var(
                --simple-fields-row-focus-outline-color,
                var(
                  --simple-fields-accent-color,
                  light-dark(
                    var(--ddd-theme-default-link, #005fa9),
                    var(--ddd-theme-default-linkLight, #cce9ff)
                  )
                )
              );
            outline-offset: -1px;
            transition: outline-color var(--ddd-duration-normal, 0.3s)
              ease-in-out;
          }
          /* Styles the option that is currently selected inside the open list */
          select option:checked,
          select option:hover,
          select option:focus {
            color: light-dark(white, black) !important;
            background-color: var(
              --simple-fields-row-focus-outline-color,
              var(
                --simple-fields-accent-color,
                light-dark(
                  var(--ddd-theme-default-link, #005fa9),
                  var(--ddd-theme-default-linkLight, #cce9ff)
                )
              )
            ) !important;
          }
          :host([type="checkbox"]) span,
          :host([type="radio"]) span {
            position: relative;
            flex: 0 0 auto;
            display: flex;
          }
          /* a label-prefix (e.g. an image answer in multiple-choice) is
             taller than the label text; keep the text centered beside it */
          :host([type="checkbox"]) .label-text > span,
          :host([type="radio"]) .label-text > span {
            align-items: center;
          }
          :host([type="checkbox"]) fieldset.block-options span,
          :host([type="radio"]) fieldset.block-options span {
            flex: 0 0 auto;
          }
          :host([hovered][type="checkbox"]) .field-main-single,
          :host([hovered][type="radio"]) .field-main-single,
          .field-main-multi .option:hover {
            cursor: pointer;
            color: var(--simple-fields-accent-color, #003f7d);
          }
          :host([type="checkbox"]) span:focus-within,
          :host([type="radio"]) span:focus-within {
            color: var(--simple-fields-accent-color, #003f7d);
          }
          :host([type="checkbox"]) label.checkbox-label {
            flex: 1 1 auto;
            width: auto;
          }
          :host([type="radio"]) label.radio-label {
            flex: 1 1 auto;
            width: auto;
          }
          :host([type="checkbox"]),
          :host([type="radio"]) {
            min-height: 24px;
            padding: var(--simple-fields-margin-small, 8px);
            margin-bottom: 4px;
          }
          :host([type="checkbox"]) .option,
          :host([type="radio"]) .option {
            width: calc(100% - 8px);
            padding: 2px 4px;
          }
          :host([type="checkbox"]) input,
          :host([type="radio"]) input,
          .field-main.inline input[type="checkbox"].field,
          .field-main.inline input[type="radio"].field {
            z-index: -1;
            opacity: 0;
            min-width: 0;
            width: 0;
            margin: 0;
            flex: 0 1 0px;
          }
          :host([type="checkbox"]) simple-icon-lite,
          :host([type="radio"]) simple-icon-lite {
            flex: 0 0 auto;
          }
          :host([type="checkbox"]) simple-icon-lite:hover,
          :host([type="radio"]) simple-icon-lite:hover,
          :host([type="checkbox"]) span:focus-within simple-icon-lite,
          :host([type="radio"]) span:focus-within simple-icon-lite {
            color: var(--simple-fields-accent-color, #003f7d);
          }

          input[type="range"] {
            width: 100%;
            height: calc(
              var(--simple-fields-font-size, 16px) +
                var(--simple-fields-line-height, 22px)
            );
            padding: 0;
            margin: 0;
            box-sizing: border-box;
            -webkit-appearance: none;
          }
          input[type="range"]:focus {
            outline: none;
          }
          input[type="range"]::-webkit-slider-runnable-track {
            width: 100%;
            height: 16px;
            cursor: pointer;
            background: var(--simple-fields-border-color-light, #ccc);
            border-radius: 8px;
            transition: all 0.5ms ease-in-out;
          }
          :host([error]) input[type="range"]::-webkit-slider-runnable-track {
            background: var(--simple-fields-faded-error-color, #ffc0c0);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]::-webkit-slider-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background-color: var(
              --simple-fields-background-color,
              transparent
            );
            box-shadow: 0 1px 5px 0 rgba(0, 0, 0, 0.6);
            cursor: pointer;
            -webkit-appearance: none;
            margin-top: -2px;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][readonly]::-webkit-slider-thumb,
          input[type="range"][disabled]::-webkit-slider-thumb {
            cursor: not-allowed;
          }
          input[type="range"]:focus::-webkit-slider-thumb {
            background: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
            transition: all 0.5ms ease-in-out;
          }
          :host([error]) input[type="range"]::-webkit-slider-thumb {
            background: var(--simple-fields-error-color, #b40000);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][readonly]::-webkit-slider-thumb,
          input[type="range"][disabled]::-webkit-slider-thumb {
            background: var(--simple-fields-border-color, #999);
            cursor: not-allowed;
            box-shadow: none;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]::-moz-range-track {
            width: 100%;
            height: 16px;
            cursor: pointer;
            background: var(--simple-fields-border-color-light, #ccc);
            border-radius: 8px;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][readonly]::-moz-range-track,
          input[type="range"][disabled]::-moz-range-track {
            cursor: not-allowed;
          }
          :host([error]) input[type="range"]::-moz-range-track {
            background: var(--simple-fields-faded-error-color, #ffc0c0);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: var(--simple-fields-background-color, transparent);
            box-shadow: 0 1px 5px 0 rgba(0, 0, 0, 0.6);
            cursor: pointer;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]:focus::-moz-range-thumb {
            background: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
            transition: all 0.5ms ease-in-out;
          }
          :host([error]) input[type="range"]::-moz-range-thumb {
            background: var(--simple-fields-error-color, #b40000);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][readonly]::-moz-range-thumb,
          input[type="range"][disabled]::-moz-range-thumb {
            background: var(--simple-fields-border-color, #999);
            cursor: not-allowed;
            box-shadow: none;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]::-ms-track {
            width: 100%;
            height: 16px;
            cursor: pointer;
            background: transparent;
            border-color: transparent;
            color: transparent;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][readonly]::-ms-track,
          input[type="range"][disabled]::-ms-track {
            cursor: not-allowed;
          }
          :host([error]) input[type="range"]::-ms-track {
            background: var(--simple-fields-faded-error-color, #ffc0c0);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]::-ms-fill-lower {
            background: var(--simple-fields-border-color-light, #ccc);
            border-radius: 8px;
          }
          input[type="range"]::-ms-fill-upper {
            background: var(--simple-fields-border-color-light, #ccc);
            border-radius: 8px;
          }
          input[type="range"]::-ms-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: var(--simple-fields-background-color, transparent);
            box-shadow: 0 1px 5px 0 rgba(0, 0, 0, 0.6);
            cursor: pointer;
          }
          input[type="range"][readonly]::-ms-thumb,
          input[type="range"][disabled]::-ms-thumb {
            cursor: not-allowed;
          }
          input[type="range"]:focus::-ms-thumb {
            background: var(
              --simple-fields-accent-color,
              light-dark(
                var(--ddd-theme-default-link, #005fa9),
                var(--ddd-theme-default-linkLight, #cce9ff)
              )
            );
          }
          :host([error]) input[type="range"]::-ms-thumb {
            background: var(--simple-fields-error-color, #b40000);
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"][redonly]::-ms-thumb,
          input[type="range"][disabled]::-ms-thumb {
            background: var(--simple-fields-border-color, #999);
            cursor: not-allowed;
            box-shadow: none;
            transition: all 0.5ms ease-in-out;
          }
          input[type="range"]:focus::-ms-fill-lower {
            background: var(--simple-fields-border-color-light, #ccc);
          }
          input[type="range"]:focus::-ms-fill-upper {
            background: var(--simple-fields-border-color-light, #ccc);
          }

          /* nothing moves with prefers-reduced-motion */
          @media (prefers-reduced-motion: reduce) {
            :host,
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              transition-delay: 0ms !important;
            }
          }
        `]}render(){return this.hasFieldset?this.fieldsetTemplate:super.render()}static get properties(){return{...super.properties,hovered:{type:Boolean,reflect:!0},accept:{type:String},autocomplete:{type:String},autofocus:{type:Boolean},blockOptions:{type:Boolean,attribute:"block-options"},capture:{type:String},counter:{type:String},dirname:{type:String},itemsList:{type:Array,attribute:"items-list"},list:{type:String},max:{type:Number},maxlength:{type:Number},min:{type:Number},minlength:{type:Number},multiple:{type:Boolean},options:{type:Object},placeholder:{type:String},size:{type:Number},spellcheck:{type:String},step:{type:Number},value:{reflect:!0},wrap:{type:Boolean}}}constructor(){super(),this.autocomplete="off",this.autofocus=!1,this.multiple=!1,this.readonly=!1,this.spellcheck=!1,this.itemsList=[],this.options={},this.hovered=!1,this.wrap=!1}willUpdate(e){super.willUpdate&&super.willUpdate(e),this.id||(this.id=this._generateUUID()),this.type=this._getValidType(this.type)}firstUpdated(e){super.firstUpdated&&super.firstUpdated(e),["checkbox","radio"].includes(this.type)&&(this.addEventListener("click",this._selectionShortCut.bind(this)),this.addEventListener("mousedown",this._hoverState.bind(this)),this.addEventListener("mouseover",this._hoverState.bind(this)),this.addEventListener("focusin",this._hoverState.bind(this)),this.addEventListener("focusout",this._hoverStateOff.bind(this)),this.addEventListener("mouseout",this._hoverStateOff.bind(this))),this.type==="radio"&&this.addEventListener("keydown",this._radioKeydown.bind(this)),this.type==="select"&&!this.multiple&&this.addEventListener("click",this._selectClickActivate.bind(this))}_selectionShortCut(e){let t=!!this.value;this._handleIconClick(t)}_radioKeydown(e){if(this.disabled||this.readonly)return;let t=e.key,a=t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight",d=t==="Enter"||t===" ";if(!a&&!d)return;let i=this.shadowRoot?[...this.shadowRoot.querySelectorAll('input[type="radio"]')]:[];if(!i.length)return;let l=this.shadowRoot.activeElement,r=i.indexOf(l);if(d){if(e.preventDefault(),r<0)return;let p=(this.sortedOptions||[])[r];p&&this._handleIconClick(this.getChecked(p),p);return}e.preventDefault();let s=r<0?0:r,m;t==="ArrowDown"||t==="ArrowRight"?m=(s+1)%i.length:m=(s-1+i.length)%i.length,i[m]&&i[m].focus()}_selectClickActivate(e){if((e.composedPath?e.composedPath():[])[0]!==this.field&&(this.field&&typeof this.field.focus=="function"&&this.field.focus(),this.field&&typeof this.field.showPicker=="function"))try{this.field.showPicker()}catch{}}_hoverState(){this.hovered=!0}_hoverStateOff(){this.hovered=!1}updated(e){this.field||this._updateField(),this.isRowBasedField?this.setAttribute("row-layout",""):this.removeAttribute("row-layout"),e.forEach((t,a)=>{a==="id"&&!this.id&&(this.id=this._generateUUID()),this._getAttributes(this.type).includes(a)&&this._updateAttribute(a),a==="value"&&this.value!==t&&this.fieldValueChanged(),["counter","maxlength","type"].includes(a)&&["text","textarea"].includes(this.type)&&this._updateCount(),(a==="type"&&this.type!==t||["itemsList","options"].includes(a))&&this._updateField()})}fieldValueChanged(){this.field.value!==this.value&&(this.field.value=this.value),this._fireValueChanged()}get hasFieldset(){return(this.type==="radio"||this.type==="checkbox")&&!this.noOptions}get fieldElementTag(){return this.type==="select"||this.type==="text"&&!this.noOptions?"select":this.type==="textarea"?"textarea":this.hasFieldset?"fieldset":"input"}get fieldMainTemplate(){return c`
        <div
          class="${this.inline||["checkbox","color","radio"].includes(this.type||"text")?"field-main inline":"field-main"} ${this.sortedOptions&&!this.sortedOptions.length>0?"field-main-multi":"field-main-single"} ${this.isRowBasedField?"row-layout":""}"
          part="field-main"
        >
          ${this.labelTemplate}
          <div id="field-main-inner" part="field-main-inner">
            ${this.prefixTemplate}
            ${this.fieldElementTag==="input"?this.inputTemplate:this.fieldElementTag==="select"?this.selectTemplate:this.fieldElementTag==="textarea"?this.textareaTemplate:""}
            ${this.suffixTemplate}
          </div>
        </div>
      `}get fieldMeta(){return c`
        <div id="fieldmeta" aria-live="polite" part="field-meta"></div>
      `}get fieldsetTemplate(){return c`
        <fieldset
          part="fieldset"
          class="${this.blockOptions?"block-options":"inline-options"}"
        >
          <legend
            class="label-main"
            ?hidden="${!this.label}"
            part="fieldset-legend"
          >
            <span class="label-text">
              <span
                >${this.label}${this.error||this.required?"*":""}</span
              >
              ${this.inlineDescriptionTemplate}
            </span>
            ${this.infoToggleTemplate}
          </legend>
          <div id="options" part="fieldset-options">
            ${(this.sortedOptions||[]).map(e=>c`
                <div
                  class="option"
                  part="option"
                  @click="${t=>{t.target.tagName==="DIV"&&(t.preventDefault(),t.stopPropagation(),this._handleIconClick(this.getChecked(e),e))}}"
                >
                  <label
                    for="${this.id}.${e.value}"
                    class="radio-label"
                    part="option-label"
                    >${e.html?c`<div
                            @click="${t=>{t.preventDefault(),t.stopPropagation(),this._handleIconClick(this.getChecked(e),e)}}"
                          >
                            ${e.html}
                          </div>`:e.text}</label
                  >${this.getInput(e)}
                </div>
              `)}
          </div>
          ${this.fieldBottom}
        </fieldset>
      `}_handleIconClick(e,t){!this.disabled&&!this.readonly&&(this.value=t?this.type==="radio"&&e?void 0:this.type==="radio"?(t||{}).value:e?(this.value||[]).filter(a=>a!==t.value):[...this.value||[],(t||{}).value]:!e,this.multicheck&&this.autovalidate&&(this.error=!1,this.validate()))}getOptionIcon(e){return e&&this.type==="checkbox"?"icons:check-box":this.type==="checkbox"?"icons:check-box-outline-blank":e?"icons:radio-button-checked":"icons:radio-button-unchecked"}getChecked(e){return this.type!=="radio"&&this.type!=="checkbox"?!1:e?this.type==="radio"?this.value===(e||{}).value:(this.value||[]).includes&&(this.value||[]).includes((e||{}).value):!!this.value}getInput(e){let t=this.getChecked(e),a=this.getOptionIcon(t);return c`
        <span class="input-option" part="option-inner">
          <slot name="input-prefix"></slot>
          <input
            ?autofocus="${this.autofocus}"
            aria-describedby="${this.describedBy||"description error-message"}"
            aria-invalid="${this.error?"true":"false"}"
            @blur="${this._onFocusout}"
            @change="${this._handleFieldChange}"
            ?checked="${t}"
            class="field ${["checkbox","color","file","radio","range"].includes(this.type)?"":"box-input"}"
            ?disabled="${this.disabled}"
            @focus="${this._onFocusin}"
            @click="${this._onFocusin}"
            ?hidden="${this.hidden}"
            id="${this.id}.${e?e.value:""}"
            @input="${this._handleFieldChange}"
            name="${this.id}"
            .placeholder="${this.placeholder||""}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            tabindex="0"
            aria-label="${this._fieldAriaLabel()}"
            type="${this.type}"
            value="${e?(e||{}).value:this.value}"
            part="option-input"
          />
          <slot name="input-suffix"></slot>
          ${this.type!=="checkbox"&&this.type!=="radio"?"":c`
                  <simple-icon-lite
                    icon="${a}"
                    @click="${d=>{d.preventDefault(),d.stopPropagation(),this._handleIconClick(t,e)}}"
                    part="option-icon"
                  >
                  </simple-icon-lite>
                `}
        </span>
      `}get inputTemplate(){return this.getInput()}get multicheck(){return this.hasFieldset}get noOptions(){return this.itemsList.length<1&&Object.keys(this.options||{}).length<1}get numberError(){let e=this._getFieldValue()?this._getFieldValue().length:!1,t=this.type==="select"||this.multicheck?this.min:!1,a=this.type==="select"||this.multicheck?this.max:!1,d=t&&e&&t>e?t-e:!1;return a&&e&&a<e?a-e:d}get sortedOptions(){let e=(this.itemsList||[]).map((t,a)=>typeof t=="object"?t:{value:t,text:t});return Object.keys(this.options||{}).sort((t,a)=>t>a?1:-1).forEach(t=>e.push({value:t,text:this.options[t]})),e}_optionTemplate(e){return c`
        <option
          part="select-option"
          .id="${this.id}.${e.value}"
          ?selected="${this.multiple?this.value&&this.value.includes(e.value):this.value===e.value}"
          ?disabled="${e.disabled}"
          .value="${e.value}"
        >
          ${e.html?c`${e.html}`:e.text}
        </option>
      `}_groupedOptionsTemplate(e){let t=[],a=0;for(;a<e.length;){let d=e[a];if(d&&d.group){let i=d.group,l=[];for(;a<e.length&&e[a]&&e[a].group===i;)l.push(e[a]),a++;t.push(c`
            <optgroup label="${i}" part="select-optgroup">
              ${l.map(r=>this._optionTemplate(r))}
            </optgroup>
          `)}else t.push(this._optionTemplate(d)),a++}return t}get selectTemplate(){return c`
        <select
          ?autofocus="${this.autofocus}"
          aria-describedby="${this.describedBy||"description error-message"}"
          aria-invalid="${this.error?"true":"false"}"
          aria-label="${this._fieldAriaLabel()}"
          @blur="${this._onFocusout}"
          @change="${this._handleFieldChange}"
          class="field"
          ?disabled="${this.disabled}"
          @focus="${this._onFocusin}"
          ?hidden="${this.hidden}"
          id="${this.id}"
          ?multiple="${this.multiple}"
          name="${this.id}"
          ?readonly="${this.readonly}"
          ?required="${this.required}"
          tabindex="0"
          part="select"
        >
          ${this._groupedOptionsTemplate(this.sortedOptions||[])}
        </select>
        <simple-icon-lite
          icon="arrow-drop-down"
          part="select-icon"
        ></simple-icon-lite>
      `}get slottedFieldObserver(){}_fieldAriaLabel(){let e=this.label||(typeof this.getAttribute=="function"?this.getAttribute("aria-label"):"");return e||u}get textareaTemplate(){return c`
        <textarea
          aria-invalid="${this.error?"true":"false"}"
          aria-label="${this._fieldAriaLabel()}"
          aria-describedby="${this.describedBy||"description error-message"}"
          ?autofocus="${this.autofocus}"
          @blur="${this._onFocusout}"
          class="field box-input"
          @change="${this._handleFieldChange}"
          @keydown="${e=>e.stopPropagation()}"
          ?disabled="${this.disabled}"
          @focus="${this._onFocusin}"
          ?hidden="${this.hidden}"
          id="${this.id}"
          @input="${this._handleFieldChange}"
          name="${this.id}"
          .placeholder="${this.placeholder||""}"
          ?readonly="${this.readonly}"
          ?required="${this.required}"
          rows="4"
          tabindex="0"
          part="textarea"
          .value="${this.value||""}"
        ></textarea>
      `}_fireValueChanged(){this.dispatchEvent(new CustomEvent("value-changed",{bubbles:!0,cancelable:!0,composed:!0,detail:this}))}_handleFieldChange(e){super._handleFieldChange(),this.multicheck&&this.autovalidate&&(this.error=!1,this.validate())}_getAttributes(e){return{checkbox:["autocomplete","form","list"],color:["autocomplete","form","list"],date:["autocomplete","form","list","max","min","step"],"datetime-local":["form","list","max","min","step"],email:["autocomplete","form","list","placeholder"],file:["autocomplete","accept","capture","form","list"],hidden:["autocomplete","form"],month:["autocomplete","form","list","max","min","step"],number:["autocomplete","form","list","max","min","step"],password:["autocomplete","form","list","maxlength","maxlength","pattern","placeholder"],radio:["autocomplete","form","list"],range:["autocomplete","form","list","max","min","step"],search:["autocomplete","dirname","form","list","maxlength","maxlength","placeholder"],select:["autocomplete","form","list","size"],tel:["autocomplete","form","list","maxlength","maxlength","pattern","placeholder"],text:["autocomplete","dirname","form","list","maxlength","maxlength","pattern","placeholder"],textarea:["autocomplete","autocomplete","form","maxlength","maxlength","placeholder","spellcheck","wrap"],time:["autocomplete","form","list","max","min","step"],url:["autocomplete","form","list","maxlength","maxlength","placeholder"],week:["autocomplete","form","list","max","min","step"]}[e]}_getFieldsetValue(){return super._getFieldsetValue()}_observeAndListen(e=!0){e?this.addEventListener("click",this.focus):this.removeEventListener("click",this.focus)}_updateAttribute(e){this.field&&this[e]!==this.field.getAttribute(e)&&(this[e]||this[e]===0?this.field.setAttribute(e,this[e]):this.field.removeAttribute(e,this[e]))}_updateField(){this.type=this._getValidType(this.type),this.field=this.shadowRoot&&this.shadowRoot.querySelector(this.fieldElementTag)?this.shadowRoot.querySelector(this.fieldElementTag):void 0,this._getAttributes(this.type).forEach(e=>this._updateAttribute(e)),this.type!=="select"&&this.field&&this._updateAttribute("value"),this.field&&this.__delayedFocus&&this.focus()}}},Le=class extends vd(f){};globalThis.customElements.define(Le.tag,Le);var P=[{l:"F",w:["Fearlessly","Freely","Forever","Fondly","Fiercely"]},{l:"U",w:["Unpacking","Unlocking","Uniting","Upcycling"]},{l:"T",w:["Tomorrow's","Timeless","Time-Traveled","Today's","Tiny"]},{l:"U",w:["Ultra","Ubiquitous","Universal","Unfinished"]},{l:"R",w:["Rad","Remixable","Radiant","Rapid","Renewable"]},{l:"E",w:["Eurekas","Education","Experiences","Extensions"]}],z=[{name:"The Original",group:"Top 3",words:"Fearlessly Unpacking Tomorrow's Ultra Rad Eurekas"},{name:"The Mission",group:"Top 3",words:"Forever Unlocking Timeless Ubiquitous Remixable Education"},{name:"The Backpack",group:"Top 3",words:"Forever Unpacking Time-Traveled Ubiquitous Radiant Eurekas"},{name:"Accessible",group:"Pillar",phrase:"Built for everyone, by everyone.",words:"Fondly Uniting Today's Universal Radiant Experiences"},{name:"Efficient",group:"Pillar",phrase:"Fast for the people who make it and the people who use it.",words:"Fiercely Unpacking Tiny Ultra Rapid Experiences"},{name:"Extensible",group:"Pillar",phrase:"If it's missing, anyone can build it.",words:"Fearlessly Unlocking Tomorrow's Unfinished Rad Extensions"},{name:"Free and open",group:"Pillar",phrase:"Open by design: built on standards, owned by you.",words:"Freely Unlocking Today's Ubiquitous Rad Education"},{name:"Platform agnostic",group:"Pillar",phrase:"Any format, any screen, any browser.",words:"Fearlessly Uniting Timeless Ubiquitous Radiant Experiences"},{name:"Remixable",group:"Pillar",phrase:"Break it down, mix it up, make it new.",words:"Fearlessly Upcycling Time-Traveled Unfinished Remixable Eurekas"},{name:"Sustainable",group:"Pillar",phrase:"Built to last, light on the planet.",words:"Forever Upcycling Tiny Ultra Renewable Experiences"}].map((o,e)=>({...o,id:`golden-${e}`,slug:o.name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),idx:o.words.split(" ").map((t,a)=>P[a].w.indexOf(t))})),Ee=z.map(o=>o.idx),yd=["steam","nouveau","deco","wartime","tomorrow","rainbow","stripes","neon","handheld","web","polygon","flash","terminal","now"],xd={steam:{font:"Abril Fatface",body:"Roboto Slab"},nouveau:{font:"Playfair Display",body:"Playfair Display"},deco:{font:"Monoton",body:"Cinzel"},wartime:{font:"Black Ops One",body:"Oswald"},tomorrow:{font:"Righteous",body:"Righteous"},rainbow:{font:"Lobster",body:"Lobster"},stripes:{font:"IBM Plex Sans",body:"IBM Plex Sans"},neon:{font:"Orbitron",body:"Orbitron"},handheld:{font:"Press Start 2P",body:"Press Start 2P"},web:{font:"Patrick Hand",body:"Patrick Hand"},polygon:{font:"Russo One",body:"Russo One"},flash:{font:"Permanent Marker",body:"Permanent Marker"},terminal:{font:"VT323",body:"VT323"},now:{font:"",body:""}},L=yd.map(o=>({...ba.find(e=>e.id===o),...xd[o]})),_a=o=>new Promise(e=>setTimeout(e,o)),Ae=class extends N{static get tag(){return"future-remix"}static get properties(){return{...super.properties,era:{type:String,reflect:!0},idx:{type:Array},_drawnEra:{type:String},_tearing:{type:Boolean}}}constructor(){super();let e=new URLSearchParams(globalThis.location.search),t=z.findIndex(d=>d.slug===e.get("golden"));this.fave=t>=0?t:0,this.idx=Ee[this.fave].slice();let a=e.get("era")||globalThis.location.hash.replace("#era-","");this.era=L.some(d=>d.id===a)?a:"now",this._drawnEra=this.era,this._tearing=!1}static get styles(){return[super.styles,ya,n`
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
      `]}get _era(){return L.find(e=>e.id===this.era)||L[L.length-1]}_words(){return this.idx.map((e,t)=>P[t].w[e])}render(){let e=this._era,t=this._words(),a=Ee.findIndex(l=>l.every((r,s)=>r===this.idx[s])),d=P.reduce((l,r)=>l*r.w.length,1),i=a>=0?z[a]:null;return c`
      <div class="bar" role="toolbar" aria-label="Remix controls">
        <simple-toolbar-button icon="av:shuffle" label="Shuffle" show-text-label @click="${this.shuffle}"></simple-toolbar-button>
        <simple-toolbar-button icon="star" label="Next golden" show-text-label @click="${this.nextFave}"></simple-toolbar-button>
        <simple-fields-field
          type="select"
          label="Golden set"
          .value="${i?i.id:""}"
          .itemsList="${[{value:"",text:"Remixed"},...z.map(l=>({value:l.id,text:`${l.group}: ${l.name}`}))]}"
          @value-changed="${l=>this.pickGolden(l.detail.value)}"
        ></simple-fields-field>
        <simple-toolbar-button icon="av:fast-rewind" label="Earlier era" show-text-label @click="${()=>this.stepEra(-1)}"></simple-toolbar-button>
        <simple-toolbar-button icon="av:fast-forward" label="Later era" show-text-label @click="${()=>this.stepEra(1)}"></simple-toolbar-button>
        <simple-fields-field
          type="select"
          label="Travel to era"
          .value="${this.era}"
          .itemsList="${L.map(l=>({value:l.id,text:l.label}))}"
          @value-changed="${l=>l.detail.value&&this.setEra(l.detail.value)}"
        ></simple-fields-field>
        <span class="count">${i?`Golden ${a+1} of ${z.length}`:`1 of ${d.toLocaleString()} (${P.map(l=>l.w.length).join("")})`}</span>
      </div>
      <main>
        <div class="top">
          <div class="traveler ft-host ${this._tearing?"ft-glitch":""}" tabindex="0" role="img" aria-label="The Future Traveler, ${e.label}">
            ${va(this._drawnEra)}
          </div>
          <div>
            <p class="era-name">${e.label}</p>
            <h1>F.U.T.U.R.E.</h1>
          </div>
        </div>
        <ol aria-label="Remix the acronym: each row changes one word">
          ${P.map((l,r)=>c`<li>
              <span class="init" aria-hidden="true">${l.l}</span>
              <button class="word" type="button" aria-label="${t[r]}. Change ${l.l} word" @click="${()=>this.step(r,1)}">
                <span class="slot" data-i="${r}" aria-hidden="true"></span>
              </button>
              <span class="nav">
                <simple-toolbar-button icon="hardware:keyboard-arrow-left" label="Previous ${l.l} word" @click="${()=>this.step(r,-1)}"></simple-toolbar-button>
                <simple-toolbar-button icon="hardware:keyboard-arrow-right" label="Next ${l.l} word" @click="${()=>this.step(r,1)}"></simple-toolbar-button>
              </span>
            </li>`)}
        </ol>
        <p class="golden" ?hidden="${!i}">
          ${i?c`<span class="chip">${i.group}: ${i.name}</span>${i.phrase?c` <span class="phrase">${i.phrase}</span>`:""}`:""}
        </p>
        <p class="readout" aria-live="polite">${t.map((l,r)=>r?l.toLowerCase():l).join(" ")}.</p>
        <p class="tag">We will build a better tomorrow.</p>
      </main>
    `}firstUpdated(e){super.firstUpdated&&super.firstUpdated(e),this._paintWords([0,1,2,3,4,5],!1),this._applyFonts()}async _paintWords(e,t=!0){await this.updateComplete;let a=this._words();for(let d of e){let i=this.shadowRoot.querySelector(`.slot[data-i="${d}"]`),l=globalThis.document.createElement("future-terminal-text-lite");l.textContent=a[d],i.replaceChildren(l),t&&(await l.updateComplete,l.glitch=!0)}}step(e,t){let a=P[e].w.length,d=this.idx.slice();d[e]=(d[e]+t+a)%a,this.idx=d,this._paintWords([e])}pickGolden(e){let t=z.findIndex(d=>d.id===e);t<0||z[t].idx.every((d,i)=>d===this.idx[i])||(this.fave=t,this.idx=z[t].idx.slice(),this._paintWords([0,1,2,3,4,5]))}shuffle(){this.idx=this.idx.map((e,t)=>Math.floor(Math.random()*P[t].w.length)),this._paintWords([0,1,2,3,4,5])}nextFave(){this.fave=(this.fave+1)%Ee.length,this.idx=Ee[this.fave].slice(),this._paintWords([0,1,2,3,4,5])}stepEra(e){let t=L.findIndex(a=>a.id===this.era);this.setEra(L[(t+e+L.length)%L.length].id)}async setEra(e){if(e!==this.era){this.era=e;try{globalThis.history.replaceState(null,"",`#era-${e}`)}catch{}this._applyFonts(),this._tearing=!0,await _a(160),this._drawnEra=e,await _a(160),this._tearing=!1,this._paintWords([0,1,2,3,4,5])}}_applyFonts(){let e=this._era;[e.font,e.body].filter(Boolean).forEach(t=>Xt(t)),this.style.setProperty("--fr-font",e.font?`"${e.font}", var(--ddd-font-navigation)`:""),this.style.setProperty("--fr-body",e.body?`"${e.body}", var(--ddd-font-primary)`:""),e.font||(this.style.removeProperty("--fr-font"),this.style.removeProperty("--fr-body"))}};globalThis.customElements.define(Ae.tag,Ae);export{L as ERAS,Ae as FutureRemix,z as GOLDEN,P as SLOTS};
/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@haxtheweb/simple-colors-shared-styles/simple-colors-shared-styles.js:
  (**
   * Copyright 2018 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *
   * `simple-colors-shared-styles`
   * @element simple-colors-shared-styles
   * a shared set of styles for `simple-colors`
   *)

@haxtheweb/simple-colors/simple-colors.js:
  (**
   * Copyright 2018 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/simple-icon/lib/simple-iconset.js:
@haxtheweb/hax-iconset/lib/simple-hax-iconset.js:
@haxtheweb/simple-icon/lib/simple-icons.js:
@haxtheweb/simple-tooltip/simple-tooltip.js:
@haxtheweb/future-terminal-text/lib/FutureTerminalTextSuper.js:
@haxtheweb/future-terminal-text/lib/future-terminal-text-lite.js:
@haxtheweb/simple-icon/lib/simple-icon-lite.js:
@haxtheweb/simple-icon/lib/simple-icon-button-lite.js:
@haxtheweb/simple-fields/lib/simple-fields-container.js:
@haxtheweb/simple-icon/simple-icon.js:
@haxtheweb/simple-fields/lib/simple-fields-field.js:
  (**
   * Copyright 2020 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/d-d-d/lib/DDDLayout.js:
@haxtheweb/d-d-d/lib/DDDStatusTokens.js:
@haxtheweb/d-d-d/lib/DDDReducedMotion.js:
@haxtheweb/d-d-d/lib/DDDStyleGuidePresets.js:
@haxtheweb/d-d-d/lib/DDDStyleGuideAuthoring.js:
@haxtheweb/hax-network-bar/lib/hax-future-traveler.js:
  (**
   * Copyright 2026 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/d-d-d/lib/DDDStyles.js:
@haxtheweb/d-d-d/d-d-d.js:
  (**
   * Copyright 2024 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/d-d-d/lib/fonts/registry.js:
  (**
   * Copyright 2026 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *
   * Generated by scripts/vendor-fonts.mjs from scripts/fonts/hax-fonts.json:
   * do not edit. The fonts HAX serves itself, by Google Fonts family name:
   * the CSS file under lib/fonts and the font's own license (each font keeps
   * its license, see the LICENSE beside its CSS).
   *)

@haxtheweb/d-d-d/lib/fonts.js:
  (**
   * Copyright 2026 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *
   * Fonts HAX serves itself. DDD, the design system bridges and the themes
   * name their fonts by family ("IBM Plex Sans"), as Google Fonts names them;
   * these functions turn a family into its stylesheet under lib/fonts, which HAX ships with the rest of the build (the CDN, both
   * backends, a site's own copy). A family that is not vendored keeps loading
   * from Google Fonts, so nothing that names a new family breaks.
   *
   * Invariant: no request goes to Google for a family listed in
   * lib/fonts/registry.js. Side-effect free: importing this loads nothing.
   *)

@haxtheweb/d-d-d/lib/DesignSystemManager.js:
  (**
   * Copyright 2025 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/d-d-d/lib/DDDMotion.js:
  (**
   * Copyright 2026 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)
  (**
   * Copyright 2026 haxtheweb
   * @license Apache-2.0, see LICENSE for full text.
   *
   * DDD motion library: named keyframes that elements share instead of each
   * writing their own. This is the seed of the motion library proposed in
   * https://github.com/haxtheweb/issues/issues/3221 and follows its rules:
   *
   * - keyframes are prefixed ddd-motion-* so they cannot collide with
   *   element-local keyframes (and pulse keeps its own meaning)
   * - durations and easing come from tokens built on the existing
   *   --ddd-duration-* and --ddd-timing-* scale in DDDStyles.js
   * - prefers-reduced-motion is handled here, centrally, so no element can
   *   forget it
   * - motion is decorative: it is never the only way something is shown
   *
   * Keyframes in the document stylesheet do not reach a shadow root, so this
   * is a css export that components include, like the other DDD shared
   * styles. Standalone on purpose, like DDDBlock.js and DDDChart.js: it adds
   * no exports to d-d-d.js or DDDStyles.js (d-d-d.js only adds the icon
   * motions to the sheet DDD puts in the document). Import it directly:
   *
   *   import { DDDMotionStyles } from "@haxtheweb/d-d-d/lib/DDDMotion.js";
   *   static get styles() { return [super.styles, DDDMotionStyles, css`...`]; }
   *
   * Two sets live here: the line motions graph and diagram blocks need
   * (DDDMotionStyles, which DDDConnector.js includes) and the icon motions
   * (DDDMotionIconStyles and DDDMotionIconHostStyles, described above their
   * exports further down).
   *
   * Motions (class on an SVG path, line or polyline):
   *
   *   .ddd-motion-draw-in  the line draws itself in once, start to end.
   *     Put pathLength="1" on the path, or set --ddd-connector-length to the
   *     path length in user units (measureDDDConnector() in DDDConnector.js
   *     does that) when the line keeps a dash pattern. While it draws the line
   *     is solid; its own dash pattern returns when the motion ends.
   *   .ddd-motion-flow     the dash pattern marches along the line, start to
   *     end, to show direction. It runs a few times and rests (under five
   *     seconds, WCAG 2.2.2); set --ddd-motion-flow-iterations: infinite only
   *     with a visible pause control, and pause with .ddd-motion-paused or
   *     [data-motion-paused]. Always pair it with an arrowhead or other static
   *     cue: under reduced motion the dots stand still.
   *
   * Tokens (set on :host, all optional):
   *   --ddd-motion-draw-in-duration     600ms (--ddd-duration-slow)
   *   --ddd-motion-draw-in-timing       --ddd-timing-enter
   *   --ddd-motion-draw-in-delay        0ms
   *   --ddd-motion-flow-duration        1200ms (two --ddd-duration-slow)
   *   --ddd-motion-flow-timing          --ddd-timing-linear
   *   --ddd-motion-flow-iterations      4
   *   --ddd-motion-flow-dash            0 10 (round dots, for solid lines)
   *   --ddd-motion-flow-period          10 (the length of one dash period)
   *)

@haxtheweb/d-d-d/lib/d-d-d-sample.js:
  (**
   * Copyright 2024 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *
   * `d-d-d-sample`: a small swatch + label used to preview a DDD option
   * (a color, spacing, border, font...) in pickers and docs. It is not part
   * of the d-d-d.js entry point so elements that only use DDDSuper do not
   * load it or simple-tooltip. Import it where samples are rendered: the
   * HAX style guide authoring integration (DDDStyleGuideAuthoring.js) and
   * d-d-docs do.
   *)

@haxtheweb/simple-toolbar/lib/simple-toolbar-button.js:
  (**
   * Copyright 2019 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)

@haxtheweb/simple-fields/lib/simple-fields-ui.js:
  (**
   * Copyright 2021 The Pennsylvania State University
   * @license Apache-2.0, see LICENSE for full text.
   *)
*/

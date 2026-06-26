const ao = globalThis, jn = ao.ShadowRoot && (ao.ShadyCSS === void 0 || ao.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Rn = /* @__PURE__ */ Symbol(), Pa = /* @__PURE__ */ new WeakMap();
let Ll = class {
  constructor(t, i, o) {
    if (this._$cssResult$ = !0, o !== Rn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (jn && t === void 0) {
      const o = i !== void 0 && i.length === 1;
      o && (t = Pa.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), o && Pa.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Mt = (e) => new Ll(typeof e == "string" ? e : e + "", void 0, Rn), p = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce(((o, r, s) => o + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[s + 1]), e[0]);
  return new Ll(i, e, Rn);
}, Dc = (e, t) => {
  if (jn) e.adoptedStyleSheets = t.map(((i) => i instanceof CSSStyleSheet ? i : i.styleSheet));
  else for (const i of t) {
    const o = document.createElement("style"), r = ao.litNonce;
    r !== void 0 && o.setAttribute("nonce", r), o.textContent = i.cssText, e.appendChild(o);
  }
}, Sa = jn ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const o of t.cssRules) i += o.cssText;
  return Mt(i);
})(e) : e;
const { is: Lc, defineProperty: Tc, getOwnPropertyDescriptor: Nc, getOwnPropertyNames: Vc, getOwnPropertySymbols: Bc, getPrototypeOf: Hc } = Object, as = globalThis, Oa = as.trustedTypes, jc = Oa ? Oa.emptyScript : "", Rc = as.reactiveElementPolyfillSupport, hr = (e, t) => e, Co = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? jc : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, Fn = (e, t) => !Lc(e, t), Ia = { attribute: !0, type: String, converter: Co, reflect: !1, useDefault: !1, hasChanged: Fn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), as.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let li = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Ia) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const o = /* @__PURE__ */ Symbol(), r = this.getPropertyDescriptor(t, o, i);
      r !== void 0 && Tc(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, i, o) {
    const { get: r, set: s } = Nc(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: r, set(n) {
      const u = r?.call(this);
      s?.call(this, n), this.requestUpdate(t, u, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ia;
  }
  static _$Ei() {
    if (this.hasOwnProperty(hr("elementProperties"))) return;
    const t = Hc(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(hr("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(hr("properties"))) {
      const i = this.properties, o = [...Vc(i), ...Bc(i)];
      for (const r of o) this.createProperty(r, i[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [o, r] of i) this.elementProperties.set(o, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, o] of this.elementProperties) {
      const r = this._$Eu(i, o);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const o = new Set(t.flat(1 / 0).reverse());
      for (const r of o) i.unshift(Sa(r));
    } else t !== void 0 && i.push(Sa(t));
    return i;
  }
  static _$Eu(t, i) {
    const o = i.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise(((t) => this.enableUpdating = t)), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(((t) => t(this)));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const o of i.keys()) this.hasOwnProperty(o) && (t.set(o, this[o]), delete this[o]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Dc(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(((t) => t.hostConnected?.()));
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach(((t) => t.hostDisconnected?.()));
  }
  attributeChangedCallback(t, i, o) {
    this._$AK(t, o);
  }
  _$ET(t, i) {
    const o = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, o);
    if (r !== void 0 && o.reflect === !0) {
      const s = (o.converter?.toAttribute !== void 0 ? o.converter : Co).toAttribute(i, o.type);
      this._$Em = t, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const o = this.constructor, r = o._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const s = o.getPropertyOptions(r), n = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Co;
      this._$Em = r;
      const u = n.fromAttribute(i, s.type);
      this[r] = u ?? this._$Ej?.get(r) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, i, o) {
    if (t !== void 0) {
      const r = this.constructor, s = this[t];
      if (o ??= r.getPropertyOptions(t), !((o.hasChanged ?? Fn)(s, i) || o.useDefault && o.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, o)))) return;
      this.C(t, i, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: o, reflect: r, wrapped: s }, n) {
    o && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? i ?? this[t]), s !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || o || (i = void 0), this._$AL.set(t, i)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, s] of this._$Ep) this[r] = s;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [r, s] of o) {
        const { wrapped: n } = s, u = this[r];
        n !== !0 || this._$AL.has(r) || u === void 0 || this.C(r, void 0, s, u);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach(((o) => o.hostUpdate?.())), this.update(i)) : this._$EM();
    } catch (o) {
      throw t = !1, this._$EM(), o;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach(((i) => i.hostUpdated?.())), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach(((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
li.elementStyles = [], li.shadowRootOptions = { mode: "open" }, li[hr("elementProperties")] = /* @__PURE__ */ new Map(), li[hr("finalized")] = /* @__PURE__ */ new Map(), Rc?.({ ReactiveElement: li }), (as.reactiveElementVersions ??= []).push("2.1.1");
const Wn = globalThis, Eo = Wn.trustedTypes, Aa = Eo ? Eo.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Tl = "$lit$", mt = `lit$${Math.random().toFixed(9).slice(2)}$`, Nl = "?" + mt, Fc = `<${Nl}>`, Kt = document, xr = () => Kt.createComment(""), $r = (e) => e === null || typeof e != "object" && typeof e != "function", Gn = Array.isArray, Wc = (e) => Gn(e) || typeof e?.[Symbol.iterator] == "function", Ss = `[ 	
\f\r]`, Ji = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ua = /-->/g, za = />/g, Vt = RegExp(`>|${Ss}(?:([^\\s"'>=/]+)(${Ss}*=${Ss}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ma = /'/g, Da = /"/g, Vl = /^(?:script|style|textarea|title)$/i, Bl = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), l = Bl(1), f = Bl(2), ne = /* @__PURE__ */ Symbol.for("lit-noChange"), C = /* @__PURE__ */ Symbol.for("lit-nothing"), La = /* @__PURE__ */ new WeakMap(), Wt = Kt.createTreeWalker(Kt, 129);
function Hl(e, t) {
  if (!Gn(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Aa !== void 0 ? Aa.createHTML(t) : t;
}
const Gc = (e, t) => {
  const i = e.length - 1, o = [];
  let r, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = Ji;
  for (let u = 0; u < i; u++) {
    const c = e[u];
    let h, _, b = -1, E = 0;
    for (; E < c.length && (n.lastIndex = E, _ = n.exec(c), _ !== null); ) E = n.lastIndex, n === Ji ? _[1] === "!--" ? n = Ua : _[1] !== void 0 ? n = za : _[2] !== void 0 ? (Vl.test(_[2]) && (r = RegExp("</" + _[2], "g")), n = Vt) : _[3] !== void 0 && (n = Vt) : n === Vt ? _[0] === ">" ? (n = r ?? Ji, b = -1) : _[1] === void 0 ? b = -2 : (b = n.lastIndex - _[2].length, h = _[1], n = _[3] === void 0 ? Vt : _[3] === '"' ? Da : Ma) : n === Da || n === Ma ? n = Vt : n === Ua || n === za ? n = Ji : (n = Vt, r = void 0);
    const x = n === Vt && e[u + 1].startsWith("/>") ? " " : "";
    s += n === Ji ? c + Fc : b >= 0 ? (o.push(h), c.slice(0, b) + Tl + c.slice(b) + mt + x) : c + mt + (b === -2 ? u : x);
  }
  return [Hl(e, s + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), o];
};
let Xs = class jl {
  constructor({ strings: t, _$litType$: i }, o) {
    let r;
    this.parts = [];
    let s = 0, n = 0;
    const u = t.length - 1, c = this.parts, [h, _] = Gc(t, i);
    if (this.el = jl.createElement(h, o), Wt.currentNode = this.el.content, i === 2 || i === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (r = Wt.nextNode()) !== null && c.length < u; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const b of r.getAttributeNames()) if (b.endsWith(Tl)) {
          const E = _[n++], x = r.getAttribute(b).split(mt), I = /([.?@])?(.*)/.exec(E);
          c.push({ type: 1, index: s, name: I[2], strings: x, ctor: I[1] === "." ? Kc : I[1] === "?" ? Xc : I[1] === "@" ? Yc : ls }), r.removeAttribute(b);
        } else b.startsWith(mt) && (c.push({ type: 6, index: s }), r.removeAttribute(b));
        if (Vl.test(r.tagName)) {
          const b = r.textContent.split(mt), E = b.length - 1;
          if (E > 0) {
            r.textContent = Eo ? Eo.emptyScript : "";
            for (let x = 0; x < E; x++) r.append(b[x], xr()), Wt.nextNode(), c.push({ type: 2, index: ++s });
            r.append(b[E], xr());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Nl) c.push({ type: 2, index: s });
      else {
        let b = -1;
        for (; (b = r.data.indexOf(mt, b + 1)) !== -1; ) c.push({ type: 7, index: s }), b += mt.length - 1;
      }
      s++;
    }
  }
  static createElement(t, i) {
    const o = Kt.createElement("template");
    return o.innerHTML = t, o;
  }
};
function xi(e, t, i = e, o) {
  if (t === ne) return t;
  let r = o !== void 0 ? i._$Co?.[o] : i._$Cl;
  const s = $r(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== s && (r?._$AO?.(!1), s === void 0 ? r = void 0 : (r = new s(e), r._$AT(e, i, o)), o !== void 0 ? (i._$Co ??= [])[o] = r : i._$Cl = r), r !== void 0 && (t = xi(e, r._$AS(e, t.values), r, o)), t;
}
let qc = class {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: o } = this._$AD, r = (t?.creationScope ?? Kt).importNode(i, !0);
    Wt.currentNode = r;
    let s = Wt.nextNode(), n = 0, u = 0, c = o[0];
    for (; c !== void 0; ) {
      if (n === c.index) {
        let h;
        c.type === 2 ? h = new Di(s, s.nextSibling, this, t) : c.type === 1 ? h = new c.ctor(s, c.name, c.strings, this, t) : c.type === 6 && (h = new Zc(s, this, t)), this._$AV.push(h), c = o[++u];
      }
      n !== c?.index && (s = Wt.nextNode(), n++);
    }
    return Wt.currentNode = Kt, r;
  }
  p(t) {
    let i = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(t, o, i), i += o.strings.length - 2) : o._$AI(t[i])), i++;
  }
};
class Di {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, o, r) {
    this.type = 2, this._$AH = C, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = o, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = xi(this, t, i), $r(t) ? t === C || t == null || t === "" ? (this._$AH !== C && this._$AR(), this._$AH = C) : t !== this._$AH && t !== ne && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Wc(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== C && $r(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Kt.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: o } = t, r = typeof o == "number" ? this._$AC(t) : (o.el === void 0 && (o.el = Xs.createElement(Hl(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const s = new qc(r, this), n = s.u(this.options);
      s.p(i), this.T(n), this._$AH = s;
    }
  }
  _$AC(t) {
    let i = La.get(t.strings);
    return i === void 0 && La.set(t.strings, i = new Xs(t)), i;
  }
  k(t) {
    Gn(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let o, r = 0;
    for (const s of t) r === i.length ? i.push(o = new Di(this.O(xr()), this.O(xr()), this, this.options)) : o = i[r], o._$AI(s), r++;
    r < i.length && (this._$AR(o && o._$AB.nextSibling, r), i.length = r);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const o = t.nextSibling;
      t.remove(), t = o;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
let ls = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, o, r, s) {
    this.type = 1, this._$AH = C, this._$AN = void 0, this.element = t, this.name = i, this._$AM = r, this.options = s, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = C;
  }
  _$AI(t, i = this, o, r) {
    const s = this.strings;
    let n = !1;
    if (s === void 0) t = xi(this, t, i, 0), n = !$r(t) || t !== this._$AH && t !== ne, n && (this._$AH = t);
    else {
      const u = t;
      let c, h;
      for (t = s[0], c = 0; c < s.length - 1; c++) h = xi(this, u[o + c], i, c), h === ne && (h = this._$AH[c]), n ||= !$r(h) || h !== this._$AH[c], h === C ? t = C : t !== C && (t += (h ?? "") + s[c + 1]), this._$AH[c] = h;
    }
    n && !r && this.j(t);
  }
  j(t) {
    t === C ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}, Kc = class extends ls {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === C ? void 0 : t;
  }
};
class Xc extends ls {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== C);
  }
}
class Yc extends ls {
  constructor(t, i, o, r, s) {
    super(t, i, o, r, s), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = xi(this, t, i, 0) ?? C) === ne) return;
    const o = this._$AH, r = t === C && o !== C || t.capture !== o.capture || t.once !== o.once || t.passive !== o.passive, s = t !== C && (o === C || r);
    r && this.element.removeEventListener(this.name, this, o), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Zc {
  constructor(t, i, o) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    xi(this, t);
  }
}
const Qc = { I: Di }, Jc = Wn.litHtmlPolyfillSupport;
Jc?.(Xs, Di), (Wn.litHtmlVersions ??= []).push("3.3.1");
const eh = (e, t, i) => {
  const o = i?.renderBefore ?? t;
  let r = o._$litPart$;
  if (r === void 0) {
    const s = i?.renderBefore ?? null;
    o._$litPart$ = r = new Di(t.insertBefore(xr(), s), s, void 0, i ?? {});
  }
  return r._$AI(e), r;
};
const qn = globalThis;
let v = class extends li {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = eh(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return ne;
  }
};
v._$litElement$ = !0, v.finalized = !0, qn.litElementHydrateSupport?.({ LitElement: v });
const th = qn.litElementPolyfillSupport;
th?.({ LitElement: v });
(qn.litElementVersions ??= []).push("4.2.1");
var ih = `.uui-h1,
.uui-h2,
.uui-h3,
.uui-h4,
.uui-h5,
.uui-a,
.uui-p,
.uui-p-lead,
.uui-small,
.uui-quoteblock,
.uui-ul,
.uui-ol,
.uui-text {
  font-family: 'Lato', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 21px;
  -webkit-font-smoothing: antialiased;
}

.uui-text h1,
.uui-h1.uui-h1 {
  font-size: var(--uui-type-h1-size,60px);
  line-height: var(--uui-size-layout-4,66px);
  font-weight: 300;
  margin-left: -5px;
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-text p + h1,
.uui-text p + .uui-h1 {
  margin-top: var(--uui-size-layout-4,66px);
}

.uui-text h1.--no-top-margin,
.uui-text h1:first-child,
.uui-h1.--no-top-margin,
.uui-h1:first-child {
  margin-top: 0;
}

.uui-text h2,
.uui-h2.uui-h2 {
  font-size: var(--uui-type-h2-size,42px);
  line-height: var(--uui-size-layout-3,42px);
  font-weight: 300;
  margin-left: -3px;
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-text p + h2,
.uui-text p + .uui-h2 {
  margin-top: var(--uui-size-layout-3,42px);
}

.uui-text h2.--no-top-margin,
.uui-text h2:first-child,
.uui-h2.--no-top-margin,
.uui-h2:first-child {
  margin-top: 0;
}

.uui-text h3,
.uui-h3.uui-h3 {
  font-size: var(--uui-type-h3-size,30px);
  line-height: var(--uui-size-large);
  font-weight: 300;
  margin-left: -2px;
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-text h3.--no-top-margin,
.uui-text h3:first-child,
.uui-h3.--no-top-margin,
.uui-h3:first-child {
  margin-top: 0;
}

.uui-text h4,
.uui-h4.uui-h4 {
  font-size: var(--uui-type-h4-size,21px);
  line-height: 21px;
  font-weight: 400;
  margin-left: -1px;
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-text h4.--no-top-margin,
.uui-text h4:first-child,
.uui-h4.--no-top-margin,
.uui-h4:first-child {
  margin-top: 0;
}

.uui-text h5,
.uui-h5.uui-h5 {
  font-size: var(--uui-type-h5-size,14px);
  line-height: inherit;
  font-weight: 700;
  margin-left: 0;
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: 0;
}

.uui-text h5.--no-top-margin,
.uui-text h5:first-child,
.uui-h5.--no-top-margin,
.uui-h5:first-child {
  margin-top: 0;
}

.uui-p,
.uui-text p {
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-p-lead,
.uui-text p.uui-lead {
  font-size: var(--uui-size-6,18px);
  line-height: var(--uui-size-8,24px);
}

.uui-a,
.uui-text a {
  color: var(--uui-color-interactive,#1b264f);
}

.uui-a:link,
.uui-a:active .uui-text a:link,
.uui-text a:active {
  color: var(--uui-color-interactive,#1b264f);
}

.uui-a:hover,
.uui-text a:hover {
  color: var(--uui-color-interactive-emphasis,#3544b1);
}

.uui-small,
.uui-text small {
  display: inline-block;
  font-size: var(--uui-type-small-size,12px);
  line-height: 18px;
}

.uui-quoteblock,
.uui-text blockquote {
  float: right;
  font-size: 14px;
  line-height: inherit;
  font-weight: 700;
  font-style: italic;
  margin-top: 0;
  margin-bottom: var(--uui-size-layout-1,24px);
  margin-right: -0.035em;
  max-width: 16em;
  quotes: '“' '”' '‘' '’';
}

.uui-quoteblock:before,
.uui-text blockquote:before {
  content: open-quote;
  margin-left: -0.4em;
  margin-right: 0.08em;
  vertical-align: bottom;
  font-weight: 400;
  font-size: 2em;
}

.uui-quoteblock:after,
.uui-text blockquote:after {
  content: close-quote;
  margin-left: 0.04em;
  margin-right: -0.4em;
  vertical-align: bottom;
  font-weight: 400;
  font-size: 2em;
  margin-bottom: -2px;
  display: inline-block;
}

.uui-ul,
.uui-text ul {
  list-style-type: square;
  padding-left: var(--uui-size-layout-1,24px);
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}

.uui-ol,
.uui-text ol {
  padding-left: var(--uui-size-layout-1,24px);
  margin-top: var(--uui-size-layout-1,24px);
  margin-bottom: var(--uui-size-layout-1,24px);
}
`;
const Nr = Mt(ih);
const rh = { attribute: !0, type: String, converter: Co, reflect: !1, hasChanged: Fn }, oh = (e = rh, t, i) => {
  const { kind: o, metadata: r } = i;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), o === "setter" && ((e = Object.create(e)).wrapped = !0), s.set(i.name, e), o === "accessor") {
    const { name: n } = i;
    return { set(u) {
      const c = t.get.call(this);
      t.set.call(this, u), this.requestUpdate(n, c, e);
    }, init(u) {
      return u !== void 0 && this.C(n, void 0, e, u), u;
    } };
  }
  if (o === "setter") {
    const { name: n } = i;
    return function(u) {
      const c = this[n];
      t.call(this, u), this.requestUpdate(n, c, e);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function a(e) {
  return (t, i) => typeof i == "object" ? oh(e, t, i) : ((o, r, s) => {
    const n = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, o), n ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(e, t, i);
}
function m(e) {
  return a({ ...e, state: !0, attribute: !1 });
}
const Kn = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
function P(e, t) {
  return (i, o, r) => {
    const s = (n) => n.renderRoot?.querySelector(e) ?? null;
    return Kn(i, o, { get() {
      return s(this);
    } });
  };
}
let sh;
function nh(e) {
  return (t, i) => Kn(t, i, { get() {
    return (this.renderRoot ?? (sh ??= document.createDocumentFragment())).querySelectorAll(e);
  } });
}
function ct(e) {
  return (t, i) => {
    const { slot: o, selector: r } = e ?? {}, s = "slot" + (o ? `[name=${o}]` : ":not([name])");
    return Kn(t, i, { get() {
      const n = this.renderRoot?.querySelector(s), u = n?.assignedElements(e) ?? [];
      return r === void 0 ? u : u.filter(((c) => c.matches(r)));
    } });
  };
}
const Wg = p`
  @keyframes uui-blink {
    0%,
    100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }
`, Gg = Mt("uui-blink 0.9s infinite both"), qg = p`
  @keyframes pulse {
    0% {
      -webkit-transform: translate(-50%, -50%) scale(0.2);
      transform: translate(-50%, -50%) scale(0.2);
      opacity: 0.9;
    }
    80% {
      -webkit-transform: translate(-50%, -50%) scale(1.2);
      transform: translate(-50%, -50%) scale(1.2);
      opacity: 0;
    }
    100% {
      -webkit-transform: translate(-50%, -50%) scale(2.2);
      transform: translate(-50%, -50%) scale(2.2);
      opacity: 0;
    }
  }
`, Kg = Mt(
  "pulse 0.8s ease-in-out infinite both"
), Xg = p`
  @keyframes uui-horizontal-shake {
    10%,
    90% {
      transform: translateX(-1px);
    }

    20%,
    80% {
      transform: translateX(1px);
    }

    30%,
    50%,
    70% {
      transform: translateX(-2px);
    }

    40%,
    60% {
      transform: translateX(2px);
    }
  }
`, Yg = Mt(
  "uui-horizontal-shake 600ms ease backwards"
);
let Rl = class extends Event {
  constructor(t, i = {}) {
    super(t, { ...i }), this.detail = i.detail || {};
  }
}, oi = class extends Rl {
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
  static {
    this.VALID = "valid";
  }
  static {
    this.INVALID = "invalid";
  }
}, Gr = class extends Rl {
  static {
    this.SELECTED = "selected";
  }
  static {
    this.DESELECTED = "deselected";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      cancelable: !0,
      ...i
    });
  }
};
var ah = Object.defineProperty, lh = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && ah(t, i, r), r;
};
const e0 = (e) => {
  class t extends e {
    constructor() {
      super(...arguments), this.active = !1;
    }
  }
  return lh([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "active"), t;
};
var uh = Object.defineProperty, Ta = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && uh(t, i, r), r;
};
const t0 = (e, t) => {
  class i extends t {
    constructor() {
      super(...arguments), this._labelSlotHasContent = !1;
    }
    connectedCallback() {
      super.connectedCallback(), this._ariaObserver = new MutationObserver(() => this.requestUpdate()), this._ariaObserver.observe(this, {
        attributes: !0,
        attributeFilter: ["aria-label", "aria-labelledby"]
      });
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._ariaObserver?.disconnect(), this._ariaObserver = void 0;
    }
    firstUpdated(r) {
      super.firstUpdated(r), !this.label && !this.getAttribute("aria-label") && !this.getAttribute("aria-labelledby") && console.warn(this.tagName + " needs a `label`", this);
    }
    labelSlotChanged(r) {
      this._labelSlotHasContent = r.target.assignedNodes({ flatten: !0 }).length > 0;
    }
    /**
     * Call in the mixed element to render the label template. It contains a slot. This is optional.
     * @method renderLabel
     * @returns {TemplateResult}
     */
    renderLabel() {
      return l`
        ${this._labelSlotHasContent === !1 ? l`<span class="label">${this.label}</span>` : ""}
        <slot
          class="label"
          style=${this._labelSlotHasContent ? "" : "display: none"}
          name=${e || ""}
          @slotchange=${this.labelSlotChanged}></slot>
      `;
    }
  }
  return Ta([
    a({ type: String })
  ], i.prototype, "label"), Ta([
    m()
  ], i.prototype, "_labelSlotHasContent"), i;
};
var ch = Object.defineProperty, hh = Object.getOwnPropertyDescriptor, Na = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? hh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ch(t, i, r), r;
};
const i0 = (e) => {
  class t extends e {
    constructor(...o) {
      super(...o), this._selectable = !1, this.deselectable = !0, this.selected = !1, this.#e = this, this.#i = (r) => {
        r.code !== "Space" && r.code !== "Enter" || r.composedPath().indexOf(this.#e) === 0 && this.#t(r);
      }, this.#t = (r) => {
        if ((this._selectable || this.deselectable && this.selected) === !1) return;
        const n = r.composedPath();
        this.#e === this && n.some((c) => {
          const h = c.tagName;
          return h === "A" || h === "BUTTON" || h === "INPUT" || h === "TEXTAREA" || h === "SELECT";
        }) || n.indexOf(this.#e) !== -1 && (r.type === "keydown" && r.preventDefault(), this.#o());
      }, this.addEventListener("click", this.#t), this.addEventListener("keydown", this.#i);
    }
    get selectable() {
      return this._selectable;
    }
    set selectable(o) {
      const r = this._selectable;
      r !== o && (this._selectable = o, this.#e === this && this.#e.setAttribute(
        "tabindex",
        `${o ? "0" : "-1"}`
      ), this.requestUpdate("selectable", r));
    }
    #e;
    get selectableTarget() {
      return this.#e;
    }
    set selectableTarget(o) {
      const r = this.#e;
      r.removeAttribute("tabindex"), r.removeEventListener("click", this.#t), r.removeEventListener(
        "keydown",
        this.#i
      ), this.#e = o, this.#e === this && this.#e.setAttribute(
        "tabindex",
        this._selectable ? "0" : "-1"
      ), o.addEventListener("click", this.#t), o.addEventListener("keydown", this.#i);
    }
    #i;
    #t;
    #o() {
      this.selectable && (this.deselectable === !1 ? this.#r() : this.selected ? this.#s() : this.#r());
    }
    #r() {
      if (!this.selectable) return;
      const o = new Gr(Gr.SELECTED);
      this.dispatchEvent(o), !o.defaultPrevented && (this.selected = !0);
    }
    #s() {
      if (!this.deselectable) return;
      const o = new Gr(Gr.DESELECTED);
      this.dispatchEvent(o), !o.defaultPrevented && (this.selected = !1);
    }
  }
  return Na([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "selectable", 1), Na([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "selected", 2), t;
};
var dh = Object.defineProperty, ph = Object.getOwnPropertyDescriptor, vh = (e, t, i, o) => {
  for (var r = ph(t, i), s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && dh(t, i, r), r;
};
const r0 = (e) => {
  class t extends e {
    constructor() {
      super(...arguments), this._selectOnly = !1;
    }
    get selectOnly() {
      return this._selectOnly;
    }
    set selectOnly(o) {
      const r = this._selectOnly;
      this._selectOnly = o, this.requestUpdate("selectOnly", r);
    }
  }
  return vh([
    a({ type: Boolean, reflect: !0, attribute: "select-only" })
  ], t.prototype, "selectOnly"), t;
};
var fh = Object.defineProperty, bh = Object.getOwnPropertyDescriptor, Bt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? bh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && fh(t, i, r), r;
};
const gh = [
  "customError",
  "valueMissing",
  "badInput",
  "typeMismatch",
  "patternMismatch",
  "rangeOverflow",
  "rangeUnderflow",
  "stepMismatch",
  "tooLong",
  "tooShort"
], o0 = (e, t) => {
  class i extends e {
    constructor(...r) {
      super(...r), this.name = "", this.#e = {}, this._pristine = !1, this.required = !1, this.requiredMessage = "This field is required", this.error = !1, this.errorMessage = "This field is invalid", this.#i = t, this.#t = null, this.#o = [], this.#r = [], this.#n = () => {
        this.pristine = !1;
      }, this._internals = this.attachInternals(), this.pristine = !0, this.addValidator(
        "valueMissing",
        () => this.requiredMessage,
        () => this.hasAttribute("required") && this.hasValue() === !1
      ), this.addValidator(
        "customError",
        () => this.errorMessage,
        () => this.error
      ), this.addEventListener("blur", () => {
        this.pristine = !1, this.checkValidity();
      });
    }
    static {
      this.formAssociated = !0;
    }
    // Do not 'reflect' as the attribute is used as fallback.
    get value() {
      return this.#i;
    }
    set value(r) {
      const s = this.#i;
      this.#i = r, "ElementInternals" in window && "setFormValue" in window.ElementInternals.prototype && this._internals.setFormValue(this.#i ?? null), this.requestUpdate("value", s);
    }
    #e;
    set pristine(r) {
      this._pristine !== r && (this._pristine = r, r ? this.setAttribute("pristine", "") : this.removeAttribute("pristine"), this.#a());
    }
    get pristine() {
      return this._pristine;
    }
    #i;
    #t;
    #o;
    #r;
    /**
     * Determine wether this FormControl has a value.
     * @method hasValue
     * @returns {boolean}
     */
    hasValue() {
      return this.value !== this.getDefaultValue();
    }
    /**
     * Focus first element that is invalid.
     * @method focusFirstInvalidElement
     * @returns {HTMLElement | undefined}
     */
    focusFirstInvalidElement() {
      const r = this.#r.find(
        (s) => s.validity.valid === !1
      );
      r ? "focusFirstInvalidElement" in r ? r.focusFirstInvalidElement() : r.focus() : this.focus();
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this.#s();
    }
    #s() {
      this.#t && this.#t.removeEventListener("submit", this.#n);
    }
    /**
     * Add validator, to validate this Form Control.
     * See https://developer.mozilla.org/en-US/docs/Web/API/ValidityState for available Validator FlagTypes.
     *
     * @example
     * this.addValidator(
     *  'tooLong',
     *  () => 'This input contains too many characters',
     *  () => this._value.length > 10
     * );
     * @method hasValue
     * @param {FlagTypes} flagKey the type of validation.
     * @param {method} getMessageMethod method to retrieve relevant message. Is executed every time the validator is re-executed.
     * @param {method} checkMethod method to determine if this validator should invalidate this form control. Return true if this should prevent submission.
     */
    addValidator(r, s, n) {
      const u = {
        flagKey: r,
        getMessageMethod: s,
        checkMethod: n,
        weight: gh.indexOf(r)
      };
      return this.#o.push(u), this.#o.sort(
        (c, h) => c.weight > h.weight ? 1 : h.weight > c.weight ? -1 : 0
      ), u;
    }
    removeValidator(r) {
      const s = this.#o.indexOf(r);
      s !== -1 && this.#o.splice(s, 1);
    }
    /**
     * @method addFormControlElement
     * @description Important notice if adding a native form control then ensure that its value and thereby validity is updated when value is changed from the outside.
     * @param element {NativeFormControlElement} - element to validate and include as part of this form association.
     */
    addFormControlElement(r) {
      this.#r.push(r), r.addEventListener(oi.INVALID, () => {
        this._runValidators();
      }), r.addEventListener(oi.VALID, () => {
        this._runValidators();
      }), this._pristine === !1 && (r.checkValidity(), this._runValidators());
    }
    /**
     * @method setCustomValidity
     * @description Set custom validity state, set to empty string to remove the custom message.
     * @param message {string} - The message to be shown
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLObjectElement/setCustomValidity|HTMLObjectElement:setCustomValidity}
     */
    setCustomValidity(r) {
      this._customValidityObject && this.removeValidator(this._customValidityObject), r != null && r !== "" && (this._customValidityObject = this.addValidator(
        "customError",
        () => r,
        () => !0
      )), this._runValidators();
    }
    /**
     * @protected
     * @method _runValidators
     * @description Run all validators and set the validityState of this form control.
     * Run this method when you want to re-run all validators.
     * This can be relevant if you have a validators that is using values that is not triggering the Lit Updated Callback.
     * Such are mainly properties that are not declared as a Lit state and or Lit property.
     */
    _runValidators() {
      this.#e = {};
      let r, s;
      this.#o.some((u) => u.checkMethod() ? (this.#e[u.flagKey] = !0, r = u.getMessageMethod(), !0) : !1), r || this.#r.some((u) => {
        let c;
        for (c in u.validity)
          if (c !== "valid" && u.validity[c])
            return this.#e[c] = !0, r = u.validationMessage, s ??= u, !0;
        return !1;
      });
      const n = Object.values(this.#e).includes(!0);
      this.#e.valid = !n, this._internals.setValidity(
        this.#e,
        // Turn messages into an array and join them with a comma. [NL]:
        //[...messages].join(', '),
        r,
        s ?? this.getFormElement() ?? void 0
      ), this.#a();
    }
    #a() {
      this._pristine !== !0 && (this.#e.valid ? this.dispatchEvent(new oi(oi.VALID)) : this.dispatchEvent(
        new oi(oi.INVALID)
      ));
    }
    updated(r) {
      super.updated(r), this._runValidators();
    }
    #n;
    submit() {
      this.#t?.requestSubmit();
    }
    formAssociatedCallback() {
      this.#s(), this.#t = this._internals.form, this.#t && (this.#t.hasAttribute("submit-invalid") && (this.pristine = !1), this.#t.addEventListener("submit", this.#n));
    }
    formResetCallback() {
      this.pristine = !0, this.value = this.getInitialValue() ?? this.getDefaultValue();
    }
    getDefaultValue() {
      return t;
    }
    getInitialValue() {
      return this.getAttribute("value");
    }
    checkValidity() {
      this.pristine = !1, this._runValidators();
      for (const r in this.#r)
        if (this.#r[r].checkValidity() === !1)
          return !1;
      return this._internals?.checkValidity();
    }
    // https://developer.mozilla.org/en-US/docs/Web/API/HTMLObjectElement/validity
    get validity() {
      return this.#e;
    }
    get validationMessage() {
      return this._internals?.validationMessage;
    }
  }
  return Bt([
    a({ type: String })
  ], i.prototype, "name", 2), Bt([
    a()
  ], i.prototype, "value", 1), Bt([
    a({ type: Boolean, reflect: !0, attribute: "pristine" })
  ], i.prototype, "pristine", 1), Bt([
    a({ type: Boolean, reflect: !0 })
  ], i.prototype, "required", 2), Bt([
    a({ type: String, attribute: "required-message" })
  ], i.prototype, "requiredMessage", 2), Bt([
    a({ type: Boolean, reflect: !0 })
  ], i.prototype, "error", 2), Bt([
    a({ type: String, attribute: "error-message" })
  ], i.prototype, "errorMessage", 2), i;
};
let mh = class {
  constructor(t, i) {
    this._callback = t, this._timerId = null, this._remaining = null, this._onComplete = () => {
      this._remaining = null, this._callback();
    }, this.setDuration(i);
  }
  setDuration(t) {
    this._duration = t, this._timerId !== null && this.restart();
  }
  /** starts the timer */
  start() {
    this._timerId === null && this.resume();
  }
  /** restarts the timer by setting remaining time to duration. */
  restart() {
    this._remaining = this._duration, this.resume();
  }
  pause() {
    this._timerId !== null && (window.clearTimeout(this._timerId), this._timerId = null, this._remaining !== null && (this._remaining -= Date.now() - this._startTime));
  }
  resume() {
    this._timerId !== null && window.clearTimeout(this._timerId), this._remaining === null && (this._remaining = this._duration), this._startTime = Date.now(), this._timerId = window.setTimeout(this._onComplete, this._remaining);
  }
  destroy() {
    this.pause();
  }
};
const n0 = mh, a0 = (e, t, i = `This element has to be present for ${e.nodeName} to work appropriate.`) => {
  customElements.get(t) || console.warn(
    `%c ${e.nodeName} requires ${t} element to be registered!`,
    "font-weight: bold;",
    i,
    e
  );
}, l0 = (e, t) => {
  function i(r) {
    const s = e.getBoundingClientRect(), n = e.ownerDocument.defaultView, u = s.left + n.scrollX, c = s.top + n.scrollY;
    let h;
    if ("TouchEvent" in window && r instanceof TouchEvent)
      h = r.touches[0];
    else if (r instanceof MouseEvent)
      h = r;
    else
      return;
    const _ = h.pageX - u, b = h.pageY - c;
    t?.onMove && t.onMove(_, b);
  }
  function o() {
    document.removeEventListener("pointermove", i), document.removeEventListener("pointerup", o), t?.onStop && t.onStop();
  }
  document.addEventListener("pointermove", i, { passive: !0 }), document.addEventListener("pointerup", o), t?.initialEvent && i(t.initialEvent);
}, u0 = (e, t, i) => Math.min(Math.max(e, t), i), c0 = (e, t, i) => i + t - e, h0 = (e) => {
  const t = Math.round(e).toString(16);
  return t.length === 1 ? `0${t}` : t;
}, _h = (e, t, i) => {
  let o = e;
  for (; o !== null; ) {
    const r = o instanceof HTMLElement && o.hasAttribute(t) && o.getAttribute(t) === i, s = o.querySelector(`[${t}="${i}"]`) !== null;
    if (r)
      return o;
    if (s)
      return o.querySelector(
        `[${t}="${i}"]`
      );
    o = o.parentElement || o.parentNode || o.host || null;
  }
  return null;
};
function d0(e) {
  return e ? e.assignedNodes({ flatten: !0 }).length > 0 : !1;
}
var yh = Object.defineProperty, wh = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && yh(t, i, r), r;
};
const p0 = (e) => {
  class t extends e {
    constructor(...o) {
      super(...o), this.#e = !1, this._togglePopover = () => {
        if (!this.popoverContainerElement) return;
        const r = _h(
          this,
          "id",
          this.popoverContainerElement
        );
        r && (this.#e ? r.hidePopover() : r.showPopover());
      }, this.#i = (r) => {
        requestAnimationFrame(() => {
          this.#e = r.detail.newState === "open";
        });
      }, this.addEventListener("uui-popover-before-toggle", this.#i);
    }
    #e;
    #i;
  }
  return wh([
    a({ type: String, attribute: "popovertarget" })
  ], t.prototype, "popoverContainerElement"), t;
};
function v0(e, t) {
  return (i) => {
    if (e.indexOf("-") > 0 === !1) {
      console.error(
        `${e} is not a valid custom element name. A custom element name should consist of at least two words separated by a hyphen.`
      );
      return;
    }
    window.customElements.get(e) || window.customElements.define(e, i, t);
  };
}
const f0 = [
  "default",
  "primary",
  "secondary",
  "outline",
  "placeholder"
], b0 = [
  "default",
  "positive",
  "warning",
  "danger",
  "invalid"
], g0 = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
];
var xh = "1.17.2";
const $h = xh;
globalThis.__uuiVersions ??= [];
globalThis.__uuiVersions.push($h);
const Os = globalThis.__uuiVersions;
if (Os.length > 1) {
  const e = [...new Set(Os)];
  e.length > 1 ? console.warn(
    `Multiple versions of Umbraco UI detected: ${e.join(", ")}. This is not supported and may cause issues.`
  ) : console.warn(
    `Multiple instances of Umbraco UI v${Os[0]} loaded. This may indicate duplicate bundles.`
  );
}
function d(e, t) {
  return (i) => {
    if (e.indexOf("-") > 0 === !1) {
      console.error(
        `${e} is not a valid custom element name. A custom element name should consist of at least two words separated by a hyphen.`
      );
      return;
    }
    window.customElements.get(e) || window.customElements.define(e, i, t);
  };
}
var kh = Object.getOwnPropertyDescriptor, Ch = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? kh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let kr = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
kr.styles = [
  p`
      :host {
        display: inline-flex;
        align-items: stretch;
      }

      ::slotted(*) {
        --uui-button-border-radius: 0;
        flex-grow: 1;
      }

      ::slotted([look='outline']:not(:first-child)) {
        --uui-button-merge-border-left: 1;
      }
      ::slotted([look='placeholder']:not(:first-child)) {
        --uui-button-merge-border-left: 1;
      }

      ::slotted(*:first-child) {
        --uui-button-border-radius: var(--uui-border-radius,3px) 0 0
          var(--uui-border-radius,3px);
      }
      ::slotted(*:last-child) {
        --uui-button-border-radius: 0 var(--uui-border-radius,3px)
          var(--uui-border-radius,3px) 0;
      }

      ::slotted(*:hover) {
        z-index: 1;
      }
    `
];
kr = Ch([
  d("uui-button-group")
], kr);
var Eh = Object.getOwnPropertyDescriptor, Ph = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Eh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Ys = class extends kr {
};
Ys.styles = [
  ...kr.styles,
  p`
      ::slotted(*) {
        --uui-button-padding-left-factor: 0.5;
        --uui-button-padding-right-factor: 0.5;
      }

      ::slotted(*:first-child) {
        --uui-button-border-radius: 50px 0 0 50px;
        --uui-button-padding-left-factor: 2;
      }
      ::slotted(*:last-child) {
        --uui-button-border-radius: 0 50px 50px 0;
        --uui-button-padding-right-factor: 2;
      }
      ::slotted(*:first-child:last-child) {
        --uui-button-border-radius: 50px 50px 50px 50px;
        --uui-button-padding-left-factor: 2;
        --uui-button-padding-right-factor: 2;
      }

      ::slotted([look='outline']),
      ::slotted([look='placeholder']) {
        --uui-button-padding-left-factor: 1;
        --uui-button-padding-right-factor: 1;
      }

      ::slotted(uui-button[look='outline']:first-child),
      ::slotted(uui-button[look='placeholder']:first-child) {
        --uui-button-border-radius: 50px 0 0 50px;
        --uui-button-padding-left-factor: 1.5;
      }
      ::slotted(uui-button[look='outline']:last-child),
      ::slotted(uui-button[look='placeholder']:last-child) {
        --uui-button-border-radius: 0 50px 50px 0;
        --uui-button-padding-right-factor: 1.5;
      }
      ::slotted(uui-button[look='outline']:first-child:last-child),
      ::slotted(uui-button[look='placeholder']:first-child:last-child) {
        --uui-button-border-radius: 50px 50px 50px 50px;
        --uui-button-padding-left-factor: 1.5;
        --uui-button-padding-right-factor: 1.5;
      }
    `
];
Ys = Ph([
  d("uui-action-bar")
], Ys);
var Sh = Object.defineProperty, Oh = Object.getOwnPropertyDescriptor, us = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Oh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Sh(t, i, r), r;
};
let $i = class extends v {
  constructor() {
    super(...arguments), this._avatarArray = [], this.limit = 0;
  }
  firstUpdated() {
    this._setAvatarArray();
  }
  _onSlotChange() {
    this._setAvatarArray(), this._updateAvatarVisibility();
  }
  _setAvatarArray() {
    this._avatarArray = this._avatarNodes ? this._avatarNodes : [];
  }
  updated(e) {
    e.has("limit") && this._updateAvatarVisibility();
  }
  _updateAvatarVisibility() {
    this._avatarArray.forEach((e, t) => {
      e.style.display = t < this.limit || this.limit === 0 ? "" : "none";
    });
  }
  _isLimitExceeded() {
    return this.limit !== 0 && this._avatarArray.length > this.limit;
  }
  render() {
    return l`
      <slot @slotchange=${this._onSlotChange}></slot>
      ${this._isLimitExceeded() ? (
      //prettier-ignore
      l`<small id="overflow-indication">+${this._avatarArray.length - this.limit}</small>`
    ) : ""}
    `;
  }
};
$i.styles = [
  p`
      :host {
        display: inline-flex;
        align-items: center;
        padding-left: 3px;
        padding-right: 3px;
      }

      ::slotted(uui-avatar) {
        margin-left: -0.2em;
        margin-right: -0.2em;
        border: 0.1em solid var(--uui-avatar-border-color);
      }

      #overflow-indication {
        margin-left: 6px;
      }
    `
];
us([
  ct({
    selector: "uui-avatar, [uui-avatar]",
    flatten: !0
  })
], $i.prototype, "_avatarNodes", 2);
us([
  m()
], $i.prototype, "_avatarArray", 2);
us([
  a({ type: Number, attribute: !0 })
], $i.prototype, "limit", 2);
$i = us([
  d("uui-avatar-group")
], $i);
var Ih = Object.defineProperty, Ah = Object.getOwnPropertyDescriptor, Li = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ah(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ih(t, i, r), r;
};
let xt = class extends v {
  constructor() {
    super(...arguments), this.overflow = !0, this.imgSrc = "", this.imgSrcset = "", this.name = "";
  }
  get _initials() {
    return this.initials?.substring(0, 3) || this.createInitials(this.name);
  }
  connectedCallback() {
    super.connectedCallback(), this.name || console.warn(this.tagName + " needs a `name`", this);
  }
  createInitials(e) {
    let t = "";
    if (!e)
      return t;
    const i = e.split(/\s+/).filter((o) => o.length > 0 && !/^[^\p{L}\p{N}]/u.test(o));
    if (i.length === 0) {
      const o = e.trim();
      if (o.length > 0 && /\p{Extended_Pictographic}/u.test(o)) {
        const r = o.split(/\s+/);
        for (const s of r)
          if (/\p{Extended_Pictographic}/u.test(s))
            return s;
      }
      return t;
    }
    return t = i[0].charAt(0), i.length > 1 && (t += i.at(-1).charAt(0)), t.toUpperCase();
  }
  renderImage() {
    return l` <img
      src="${this.imgSrc}"
      srcset="${this.imgSrcset}"
      alt="${this._initials}"
      title="${this.name}" />`;
  }
  render() {
    return l`
      ${this.imgSrc ? this.renderImage() : ""}
      ${this.imgSrc ? "" : this._initials}
      <slot></slot>
    `;
  }
};
xt.styles = [
  p`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        position: relative;
        overflow: hidden;
        border-radius: 50%;
        font-weight: 700;
        -webkit-font-smoothing: subpixel-antialiased;
        width: calc(2em + 4px);
        height: calc(2em + 4px);
        user-select: none;
        /* box-sizing: border-box; */
        aspect-ratio: 1;
        background-color: var(--uui-palette-spanish-pink,#f5c1bc);
        color: var(--uui-palette-space-cadet,#1b264f);
      }

      :host([overflow]) {
        overflow: unset;
      }

      img {
        object-fit: cover;
        height: 100%;
        width: 100%;
        overflow: hidden;
        border-radius: 50%;
      }
    `
];
Li([
  a({ type: Boolean, attribute: !0, reflect: !0 })
], xt.prototype, "overflow", 2);
Li([
  a({ type: String, attribute: "img-src" })
], xt.prototype, "imgSrc", 2);
Li([
  a({ type: String, attribute: "img-srcset" })
], xt.prototype, "imgSrcset", 2);
Li([
  a({ type: String, reflect: !0 })
], xt.prototype, "name", 2);
Li([
  a({ type: String })
], xt.prototype, "initials", 2);
xt = Li([
  d("uui-avatar")
], xt);
var Uh = Object.defineProperty, zh = Object.getOwnPropertyDescriptor, cs = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? zh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Uh(t, i, r), r;
};
let ki = class extends v {
  constructor() {
    super(...arguments), this.color = "default", this.look = "primary", this.attention = !1;
  }
  render() {
    return l` <slot></slot> `;
  }
};
ki.styles = [
  p`
      :host {
        position: var(--uui-badge-position, absolute);
        display: flex;
        justify-content: center;
        align-items: center;

        padding: var(--uui-size-1,3px) var(--uui-size-2,6px);
        inset: var(--uui-badge-inset, -8px -8px auto auto);

        text-align: center;
        font-size: var(--uui-badge-font-size, var(--uui-type-small-size,12px));
        font-weight: 900;
        line-height: 1;

        margin-right: 0;

        min-width: var(--uui-size-8,24px);
        min-height: var(--uui-size-8,24px);
        box-sizing: border-box;

        border-radius: var(--uui-size-4,12px);
        border: 1px solid transparent;
      }

      :host {
        --color: var(--uui-color-default,#1b264f);
        --color-standalone: var(--uui-color-default-standalone,rgb(
    28,
    35,
    59
  ));
        --color-contrast: var(--uui-color-default-contrast,#fff);
      }
      :host([color='positive']) {
        --color: var(--uui-color-positive,#0b8152);
        --color-standalone: var(--uui-color-positive-standalone,rgb(
    10,
    115,
    73
  ));
        --color-contrast: var(--uui-color-positive-contrast,#fff);
      }
      :host([color='warning']) {
        --color: var(--uui-color-warning,#fbd142);
        --color-standalone: var(--uui-color-warning-standalone,#a17700);
        --color-contrast: var(--uui-color-warning-contrast,#000);
      }
      :host([color='danger']) {
        --color: var(--uui-color-danger,#c31d4c);
        --color-standalone: var(--uui-color-danger-standalone,rgb(
    174,
    30,
    71
  ));
        --color-contrast: var(--uui-color-danger-contrast,white);
      }
      :host([color='invalid']) {
        --color: var(--uui-color-invalid,#c31d4c);
        --color-standalone: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
        --color-contrast: var(--uui-color-invalid-contrast,white);
      }

      :host {
        background-color: var(--uui-color-surface,#fff);
        color: var(--color-standalone);
        border-color: transparent;
      }
      :host([look='primary']) {
        background-color: var(--color);
        color: var(--color-contrast);
        border-color: transparent;
      }
      :host([look='secondary']) {
        background-color: var(--uui-color-surface-alt,#f3f3f5);
        color: var(--color-standalone);
        border-color: transparent;
      }
      :host([look='outline']) {
        background-color: var(--uui-color-surface,#fff);
        color: var(--color-standalone);
        border-color: var(--color-standalone);
      }
      :host([look='placeholder']) {
        border-style: dashed;
        background-color: var(--uui-color-surface,#fff);
        color: var(--color-standalone);
        border-color: var(--uui-color-border-standalone,#c2c2c2);
      }

      /** TODO: we didn't want to target elements by name, but what else can we do? */
      ::slotted(uui-icon) {
        margin-left: -0.2em;
        margin-right: -0.2em;
      }

      @keyframes --uui-badge-bounce {
        0% {
          transform: translateY(0);
        }
        20% {
          transform: translateY(-6px);
        }
        40% {
          transform: translateY(0);
        }
        55% {
          transform: translateY(-3px);
        }
        70% {
          transform: translateY(0);
        }
        100% {
          transform: translateY(0);
        }
      }
      :host([attention]) {
        animation-duration: 1.4s;
        animation-iteration-count: infinite;
        animation-name: --uui-badge-bounce;
        animation-timing-function: ease;
      }
      @media (prefers-reduced-motion) {
        :host([attention]) {
          animation: none;
        }
      }
    `
];
cs([
  a({ reflect: !0 })
], ki.prototype, "color", 2);
cs([
  a({ reflect: !0 })
], ki.prototype, "look", 2);
cs([
  a({ type: Boolean, reflect: !0 })
], ki.prototype, "attention", 2);
ki = cs([
  d("uui-badge")
], ki);
var Mh = Object.defineProperty, Dh = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && Mh(t, i, r), r;
};
const Vr = (e) => {
  class t extends e {
    constructor() {
      super(...arguments), this.active = !1;
    }
  }
  return Dh([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "active"), t;
};
var Lh = Object.defineProperty, Va = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && Lh(t, i, r), r;
};
const He = (e, t) => {
  class i extends t {
    constructor() {
      super(...arguments), this._labelSlotHasContent = !1;
    }
    connectedCallback() {
      super.connectedCallback(), this._ariaObserver = new MutationObserver(() => this.requestUpdate()), this._ariaObserver.observe(this, {
        attributes: !0,
        attributeFilter: ["aria-label", "aria-labelledby"]
      });
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._ariaObserver?.disconnect(), this._ariaObserver = void 0;
    }
    firstUpdated(r) {
      super.firstUpdated(r), !this.label && !this.getAttribute("aria-label") && !this.getAttribute("aria-labelledby") && console.warn(this.tagName + " needs a `label`", this);
    }
    labelSlotChanged(r) {
      this._labelSlotHasContent = r.target.assignedNodes({ flatten: !0 }).length > 0;
    }
    /**
     * Call in the mixed element to render the label template. It contains a slot. This is optional.
     * @method renderLabel
     * @returns {TemplateResult}
     */
    renderLabel() {
      return l`
        ${this._labelSlotHasContent === !1 ? l`<span class="label">${this.label}</span>` : ""}
        <slot
          class="label"
          style=${this._labelSlotHasContent ? "" : "display: none"}
          name=${e || ""}
          @slotchange=${this.labelSlotChanged}></slot>
      `;
    }
  }
  return Va([
    a({ type: String })
  ], i.prototype, "label"), Va([
    m()
  ], i.prototype, "_labelSlotHasContent"), i;
};
let Th = class extends Event {
  constructor(t, i = {}) {
    super(t, { ...i }), this.detail = i.detail || {};
  }
}, qr = class extends Th {
  static {
    this.SELECTED = "selected";
  }
  static {
    this.DESELECTED = "deselected";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      cancelable: !0,
      ...i
    });
  }
};
var Nh = Object.defineProperty, Vh = Object.getOwnPropertyDescriptor, Ba = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Vh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Nh(t, i, r), r;
};
const Ti = (e) => {
  class t extends e {
    constructor(...o) {
      super(...o), this._selectable = !1, this.deselectable = !0, this.selected = !1, this.#e = this, this.#i = (r) => {
        r.code !== "Space" && r.code !== "Enter" || r.composedPath().indexOf(this.#e) === 0 && this.#t(r);
      }, this.#t = (r) => {
        if ((this._selectable || this.deselectable && this.selected) === !1) return;
        const n = r.composedPath();
        this.#e === this && n.some((c) => {
          const h = c.tagName;
          return h === "A" || h === "BUTTON" || h === "INPUT" || h === "TEXTAREA" || h === "SELECT";
        }) || n.indexOf(this.#e) !== -1 && (r.type === "keydown" && r.preventDefault(), this.#o());
      }, this.addEventListener("click", this.#t), this.addEventListener("keydown", this.#i);
    }
    get selectable() {
      return this._selectable;
    }
    set selectable(o) {
      const r = this._selectable;
      r !== o && (this._selectable = o, this.#e === this && this.#e.setAttribute(
        "tabindex",
        `${o ? "0" : "-1"}`
      ), this.requestUpdate("selectable", r));
    }
    #e;
    get selectableTarget() {
      return this.#e;
    }
    set selectableTarget(o) {
      const r = this.#e;
      r.removeAttribute("tabindex"), r.removeEventListener("click", this.#t), r.removeEventListener(
        "keydown",
        this.#i
      ), this.#e = o, this.#e === this && this.#e.setAttribute(
        "tabindex",
        this._selectable ? "0" : "-1"
      ), o.addEventListener("click", this.#t), o.addEventListener("keydown", this.#i);
    }
    #i;
    #t;
    #o() {
      this.selectable && (this.deselectable === !1 ? this.#r() : this.selected ? this.#s() : this.#r());
    }
    #r() {
      if (!this.selectable) return;
      const o = new qr(qr.SELECTED);
      this.dispatchEvent(o), !o.defaultPrevented && (this.selected = !0);
    }
    #s() {
      if (!this.deselectable) return;
      const o = new qr(qr.DESELECTED);
      this.dispatchEvent(o), !o.defaultPrevented && (this.selected = !1);
    }
  }
  return Ba([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "selectable", 1), Ba([
    a({ type: Boolean, reflect: !0 })
  ], t.prototype, "selected", 2), t;
};
var Bh = Object.defineProperty, Hh = Object.getOwnPropertyDescriptor, jh = (e, t, i, o) => {
  for (var r = Hh(t, i), s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && Bh(t, i, r), r;
};
const hs = (e) => {
  class t extends e {
    constructor() {
      super(...arguments), this._selectOnly = !1;
    }
    get selectOnly() {
      return this._selectOnly;
    }
    set selectOnly(o) {
      const r = this._selectOnly;
      this._selectOnly = o, this.requestUpdate("selectOnly", r);
    }
  }
  return jh([
    a({ type: Boolean, reflect: !0, attribute: "select-only" })
  ], t.prototype, "selectOnly"), t;
};
let Fl = class extends Event {
  constructor(t, i = {}) {
    super(t, { ...i }), this.detail = i.detail || {};
  }
}, si = class extends Fl {
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
  static {
    this.VALID = "valid";
  }
  static {
    this.INVALID = "invalid";
  }
}, x0 = class extends Fl {
  static {
    this.SELECTED = "selected";
  }
  static {
    this.DESELECTED = "deselected";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      cancelable: !0,
      ...i
    });
  }
};
var Rh = Object.defineProperty, Fh = Object.getOwnPropertyDescriptor, Ht = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Fh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Rh(t, i, r), r;
};
const Wh = [
  "customError",
  "valueMissing",
  "badInput",
  "typeMismatch",
  "patternMismatch",
  "rangeOverflow",
  "rangeUnderflow",
  "stepMismatch",
  "tooLong",
  "tooShort"
], je = (e, t) => {
  class i extends e {
    constructor(...r) {
      super(...r), this.name = "", this.#e = {}, this._pristine = !1, this.required = !1, this.requiredMessage = "This field is required", this.error = !1, this.errorMessage = "This field is invalid", this.#i = t, this.#t = null, this.#o = [], this.#r = [], this.#n = () => {
        this.pristine = !1;
      }, this._internals = this.attachInternals(), this.pristine = !0, this.addValidator(
        "valueMissing",
        () => this.requiredMessage,
        () => this.hasAttribute("required") && this.hasValue() === !1
      ), this.addValidator(
        "customError",
        () => this.errorMessage,
        () => this.error
      ), this.addEventListener("blur", () => {
        this.pristine = !1, this.checkValidity();
      });
    }
    static {
      this.formAssociated = !0;
    }
    // Do not 'reflect' as the attribute is used as fallback.
    get value() {
      return this.#i;
    }
    set value(r) {
      const s = this.#i;
      this.#i = r, "ElementInternals" in window && "setFormValue" in window.ElementInternals.prototype && this._internals.setFormValue(this.#i ?? null), this.requestUpdate("value", s);
    }
    #e;
    set pristine(r) {
      this._pristine !== r && (this._pristine = r, r ? this.setAttribute("pristine", "") : this.removeAttribute("pristine"), this.#a());
    }
    get pristine() {
      return this._pristine;
    }
    #i;
    #t;
    #o;
    #r;
    /**
     * Determine wether this FormControl has a value.
     * @method hasValue
     * @returns {boolean}
     */
    hasValue() {
      return this.value !== this.getDefaultValue();
    }
    /**
     * Focus first element that is invalid.
     * @method focusFirstInvalidElement
     * @returns {HTMLElement | undefined}
     */
    focusFirstInvalidElement() {
      const r = this.#r.find(
        (s) => s.validity.valid === !1
      );
      r ? "focusFirstInvalidElement" in r ? r.focusFirstInvalidElement() : r.focus() : this.focus();
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this.#s();
    }
    #s() {
      this.#t && this.#t.removeEventListener("submit", this.#n);
    }
    /**
     * Add validator, to validate this Form Control.
     * See https://developer.mozilla.org/en-US/docs/Web/API/ValidityState for available Validator FlagTypes.
     *
     * @example
     * this.addValidator(
     *  'tooLong',
     *  () => 'This input contains too many characters',
     *  () => this._value.length > 10
     * );
     * @method hasValue
     * @param {FlagTypes} flagKey the type of validation.
     * @param {method} getMessageMethod method to retrieve relevant message. Is executed every time the validator is re-executed.
     * @param {method} checkMethod method to determine if this validator should invalidate this form control. Return true if this should prevent submission.
     */
    addValidator(r, s, n) {
      const u = {
        flagKey: r,
        getMessageMethod: s,
        checkMethod: n,
        weight: Wh.indexOf(r)
      };
      return this.#o.push(u), this.#o.sort(
        (c, h) => c.weight > h.weight ? 1 : h.weight > c.weight ? -1 : 0
      ), u;
    }
    removeValidator(r) {
      const s = this.#o.indexOf(r);
      s !== -1 && this.#o.splice(s, 1);
    }
    /**
     * @method addFormControlElement
     * @description Important notice if adding a native form control then ensure that its value and thereby validity is updated when value is changed from the outside.
     * @param element {NativeFormControlElement} - element to validate and include as part of this form association.
     */
    addFormControlElement(r) {
      this.#r.push(r), r.addEventListener(si.INVALID, () => {
        this._runValidators();
      }), r.addEventListener(si.VALID, () => {
        this._runValidators();
      }), this._pristine === !1 && (r.checkValidity(), this._runValidators());
    }
    /**
     * @method setCustomValidity
     * @description Set custom validity state, set to empty string to remove the custom message.
     * @param message {string} - The message to be shown
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLObjectElement/setCustomValidity|HTMLObjectElement:setCustomValidity}
     */
    setCustomValidity(r) {
      this._customValidityObject && this.removeValidator(this._customValidityObject), r != null && r !== "" && (this._customValidityObject = this.addValidator(
        "customError",
        () => r,
        () => !0
      )), this._runValidators();
    }
    /**
     * @protected
     * @method _runValidators
     * @description Run all validators and set the validityState of this form control.
     * Run this method when you want to re-run all validators.
     * This can be relevant if you have a validators that is using values that is not triggering the Lit Updated Callback.
     * Such are mainly properties that are not declared as a Lit state and or Lit property.
     */
    _runValidators() {
      this.#e = {};
      let r, s;
      this.#o.some((u) => u.checkMethod() ? (this.#e[u.flagKey] = !0, r = u.getMessageMethod(), !0) : !1), r || this.#r.some((u) => {
        let c;
        for (c in u.validity)
          if (c !== "valid" && u.validity[c])
            return this.#e[c] = !0, r = u.validationMessage, s ??= u, !0;
        return !1;
      });
      const n = Object.values(this.#e).includes(!0);
      this.#e.valid = !n, this._internals.setValidity(
        this.#e,
        // Turn messages into an array and join them with a comma. [NL]:
        //[...messages].join(', '),
        r,
        s ?? this.getFormElement() ?? void 0
      ), this.#a();
    }
    #a() {
      this._pristine !== !0 && (this.#e.valid ? this.dispatchEvent(new si(si.VALID)) : this.dispatchEvent(
        new si(si.INVALID)
      ));
    }
    updated(r) {
      super.updated(r), this._runValidators();
    }
    #n;
    submit() {
      this.#t?.requestSubmit();
    }
    formAssociatedCallback() {
      this.#s(), this.#t = this._internals.form, this.#t && (this.#t.hasAttribute("submit-invalid") && (this.pristine = !1), this.#t.addEventListener("submit", this.#n));
    }
    formResetCallback() {
      this.pristine = !0, this.value = this.getInitialValue() ?? this.getDefaultValue();
    }
    getDefaultValue() {
      return t;
    }
    getInitialValue() {
      return this.getAttribute("value");
    }
    checkValidity() {
      this.pristine = !1, this._runValidators();
      for (const r in this.#r)
        if (this.#r[r].checkValidity() === !1)
          return !1;
      return this._internals?.checkValidity();
    }
    // https://developer.mozilla.org/en-US/docs/Web/API/HTMLObjectElement/validity
    get validity() {
      return this.#e;
    }
    get validationMessage() {
      return this._internals?.validationMessage;
    }
  }
  return Ht([
    a({ type: String })
  ], i.prototype, "name", 2), Ht([
    a()
  ], i.prototype, "value", 1), Ht([
    a({ type: Boolean, reflect: !0, attribute: "pristine" })
  ], i.prototype, "pristine", 1), Ht([
    a({ type: Boolean, reflect: !0 })
  ], i.prototype, "required", 2), Ht([
    a({ type: String, attribute: "required-message" })
  ], i.prototype, "requiredMessage", 2), Ht([
    a({ type: Boolean, reflect: !0 })
  ], i.prototype, "error", 2), Ht([
    a({ type: String, attribute: "error-message" })
  ], i.prototype, "errorMessage", 2), i;
}, Gh = (e, t, i) => {
  let o = e;
  for (; o !== null; ) {
    const r = o instanceof HTMLElement && o.hasAttribute(t) && o.getAttribute(t) === i, s = o.querySelector(`[${t}="${i}"]`) !== null;
    if (r)
      return o;
    if (s)
      return o.querySelector(
        `[${t}="${i}"]`
      );
    o = o.parentElement || o.parentNode || o.host || null;
  }
  return null;
};
var qh = Object.defineProperty, Kh = (e, t, i, o) => {
  for (var r = void 0, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(t, i, r) || r);
  return r && qh(t, i, r), r;
};
const Xh = (e) => {
  class t extends e {
    constructor(...o) {
      super(...o), this.#e = !1, this._togglePopover = () => {
        if (!this.popoverContainerElement) return;
        const r = Gh(
          this,
          "id",
          this.popoverContainerElement
        );
        r && (this.#e ? r.hidePopover() : r.showPopover());
      }, this.#i = (r) => {
        requestAnimationFrame(() => {
          this.#e = r.detail.newState === "open";
        });
      }, this.addEventListener("uui-popover-before-toggle", this.#i);
    }
    #e;
    #i;
  }
  return Kh([
    a({ type: String, attribute: "popovertarget" })
  ], t.prototype, "popoverContainerElement"), t;
};
const g = (e) => e ?? C;
class O extends Event {
  constructor(t, i = {}) {
    super(t, { ...i }), this.detail = i.detail || {};
  }
}
class Kr extends O {
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
  static {
    this.VALID = "valid";
  }
  static {
    this.INVALID = "invalid";
  }
}
class pi extends O {
  static {
    this.SELECTED = "selected";
  }
  static {
    this.DESELECTED = "deselected";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      cancelable: !0,
      ...i
    });
  }
}
class Ha extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Yh = Object.defineProperty, Zh = Object.getOwnPropertyDescriptor, Ni = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Zh(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Yh(t, i, r), r;
};
class Re extends je(
  He("", v),
  ""
) {
  constructor(t = "checkbox") {
    super(), this._value = "", this.labelPosition = "right", this._checked = !1, this.indeterminate = !1, this.disabled = !1, this.readonly = !1, this._value === "" && (this._value = "on"), this.inputRole = t, this.addEventListener("keydown", this.#e);
  }
  /** intentional overwrite of FormControlMixins value getter and setter method. */
  get value() {
    return this._value;
  }
  set value(t) {
    const i = super.value;
    this._value = t, "ElementInternals" in window && //@ts-ignore
    "setFormValue" in window.ElementInternals.prototype && this._internals.setFormValue(
      this._checked && this.name !== "" ? this._value : null
    ), this.requestUpdate("value", i);
  }
  // Do not 'reflect' as the attribute is used as fallback.
  get checked() {
    return this._checked;
  }
  set checked(t) {
    const i = this._checked;
    this._checked = t, this._internals.setFormValue(
      this._checked && this.name !== "" ? this._value ? this._value : "on" : null
    ), this.requestUpdate("checked", i);
  }
  getFormElement() {
    return this._input;
  }
  #e(t) {
    t.key == "Enter" && this.submit();
  }
  hasValue() {
    return this.checked;
  }
  formResetCallback() {
    super.formResetCallback(), this.checked = this.hasAttribute("checked");
  }
  firstUpdated(t) {
    super.firstUpdated(t);
    const i = this.shadowRoot?.querySelector("label");
    let o = !1;
    this._input.addEventListener("blur", () => {
      o === !1 && this.style.setProperty("--uui-show-focus-outline", "1"), o = !1;
    }), i.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0"), o = !0;
    }), i.addEventListener("mouseup", () => {
      o = !1;
    });
  }
  /**
   * This method enables <label for="..."> to focus the input
   */
  async focus() {
    await this.updateComplete, this._input.focus();
  }
  async click() {
    await this.updateComplete, this._input.click();
  }
  _onInputChange(t) {
    t.stopPropagation(), this.pristine = !1, this.checked = this._input.checked, this.indeterminate = this._input.indeterminate, this.dispatchEvent(new Ha(Ha.CHANGE));
  }
  render() {
    return l`
      <label>
        <input
          id="input"
          type="checkbox"
          @change="${this._onInputChange}"
          .disabled=${this.disabled || this.readonly}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          aria-checked="${this.checked ? "true" : "false"}"
          aria-label=${g(
      this.getAttribute("aria-label") || this.label || void 0
    )}
          aria-labelledby=${g(
      this.getAttribute("aria-labelledby") || void 0
    )}
          role="${this.inputRole}" />
        ${this.renderCheckbox()} ${this.renderLabel()}
      </label>
    `;
  }
  static {
    this.styles = [
      p`
      :host {
        display: inline-block;
      }

      label {
        position: relative;
        cursor: pointer;
        user-select: none;
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        justify-items: center;
        gap: var(--uui-size-3,9px);
      }

      :host([readonly]) label {
        cursor: default;
      }

      input {
        position: absolute;
        height: 0px;
        width: 0px;
        opacity: 0;
      }

      :host([label-position='left']) label {
        flex-direction: row-reverse;
      }

      :host([label-position='top']) label {
        gap: var(--uui-size-half-base-unit);
        flex-direction: column-reverse;
      }

      :host([label-position='bottom']) label {
        gap: var(--uui-size-half-base-unit);
        flex-direction: column;
      }

      :host([disabled]) label {
        cursor: not-allowed;
        opacity: 0.5;
      }

      .label {
        display: block;
      }

      span.label:empty {
        display: none;
      }
    `
    ];
  }
}
Ni([
  a({ type: String, attribute: "label-position", reflect: !0 })
], Re.prototype, "labelPosition", 2);
Ni([
  a({ type: Boolean })
], Re.prototype, "checked", 1);
Ni([
  a({ type: Boolean, reflect: !0 })
], Re.prototype, "indeterminate", 2);
Ni([
  a({ type: Boolean, reflect: !0 })
], Re.prototype, "disabled", 2);
Ni([
  a({ type: Boolean, reflect: !0 })
], Re.prototype, "readonly", 2);
Ni([
  P("#input")
], Re.prototype, "_input", 2);
const Wl = /* @__PURE__ */ Symbol.for(""), Qh = (e) => {
  if (e?.r === Wl) return e?._$litStatic$;
}, ja = (e) => ({ _$litStatic$: e, r: Wl }), Ra = /* @__PURE__ */ new Map(), Jh = (e) => (t, ...i) => {
  const o = i.length;
  let r, s;
  const n = [], u = [];
  let c, h = 0, _ = !1;
  for (; h < o; ) {
    for (c = t[h]; h < o && (s = i[h], (r = Qh(s)) !== void 0); ) c += r + t[++h], _ = !0;
    h !== o && u.push(s), n.push(c), h++;
  }
  if (h === o && n.push(t[o]), _) {
    const b = n.join("$$lit$$");
    (t = Ra.get(b)) === void 0 && (n.raw = n, Ra.set(b, t = n)), i = u;
  }
  return e(t, ...i);
}, Fa = Jh(l);
var ed = Object.defineProperty, td = Object.getOwnPropertyDescriptor, Qt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? td(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ed(t, i, r), r;
};
function Is(e) {
  return e ? e.assignedNodes({ flatten: !0 }).length > 0 : !1;
}
let st = class extends v {
  constructor() {
    super(...arguments), this.headline = null, this._headlineVariantTag = "h5", this._headlineSlotHasContent = !1, this._headlineSlotChanged = (e) => {
      this._headlineSlotHasContent = Is(e.target);
    }, this._headerSlotHasContent = !1, this._headerSlotChanged = (e) => {
      this._headerSlotHasContent = Is(e.target);
    }, this._headerActionsSlotHasContent = !1, this._headerActionsSlotChanged = (e) => {
      this._headerActionsSlotHasContent = Is(e.target);
    };
  }
  set headlineVariant(e) {
    this._headlineVariantTag = e;
  }
  get headlineVariant() {
    return this._headlineVariantTag;
  }
  /**
   * Renders a header with the `header`-slot, `header-actions`-slot, headline and `headline`-slot within
   * @returns {TemplateResult}
   * @protected
   * @method
   */
  renderHeader() {
    return Fa`<div
      id="header"
      class="uui-text"
      style=${this._headerSlotHasContent || this._headlineSlotHasContent || this._headerActionsSlotHasContent || this.headline !== null ? "" : "display: none"}>
      <${ja(this._headlineVariantTag)}
        id="headline"
        class="uui-h5"
        style=${this._headlineSlotHasContent || this.headline !== null ? "" : "display: none"}>
        ${this.headline}
        <slot name="headline" @slotchange=${this._headlineSlotChanged}></slot>
      </${ja(this._headlineVariantTag)}>
      <slot name="header" @slotchange=${this._headerSlotChanged}></slot>
      <slot name="header-actions" @slotchange=${this._headerActionsSlotChanged}></slot>
    </div>`;
  }
  render() {
    return Fa`
      ${this.renderHeader()}
      <slot></slot>
    `;
  }
};
st.styles = [
  Nr,
  p`
      :host {
        display: block;
        border: var(--uui-box-border-width, 0) solid
          var(--uui-box-border-color, var(--uui-color-divider-standalone,#e9e9eb));
        box-shadow: var(--uui-box-box-shadow, var(--uui-shadow-depth-1,0 1px 3px rgba(0,0,0,0.12) , 0 1px 2px rgba(0,0,0,0.24)));
        border-radius: var(--uui-box-border-radius, var(--uui-border-radius,3px));
        background-color: var(--uui-color-surface,#fff);
      }

      #header {
        display: flex;
        align-items: center;
        column-gap: var(--uui-size-space-5,18px);
        border-bottom: 1px solid var(--uui-color-divider-standalone,#e9e9eb);
        padding: var(
          --uui-box-header-padding,
          var(--uui-size-space-4,12px) var(--uui-size-space-5,18px)
        );
      }

      slot:not([name]) {
        display: block;
        padding: var(--uui-box-default-padding, var(--uui-size-space-5,18px));
      }

      slot[name='header-actions'] {
        display: block;
        margin-left: auto;
      }
    `
];
Qt([
  a({ type: String })
], st.prototype, "headline", 2);
Qt([
  a({ attribute: "headline-variant" })
], st.prototype, "headlineVariant", 1);
Qt([
  m()
], st.prototype, "_headlineVariantTag", 2);
Qt([
  m()
], st.prototype, "_headlineSlotHasContent", 2);
Qt([
  m()
], st.prototype, "_headerSlotHasContent", 2);
Qt([
  m()
], st.prototype, "_headerActionsSlotHasContent", 2);
st = Qt([
  d("uui-box")
], st);
class id {
  constructor(t, i) {
    this._callback = t, this._timerId = null, this._remaining = null, this._onComplete = () => {
      this._remaining = null, this._callback();
    }, this.setDuration(i);
  }
  setDuration(t) {
    this._duration = t, this._timerId !== null && this.restart();
  }
  /** starts the timer */
  start() {
    this._timerId === null && this.resume();
  }
  /** restarts the timer by setting remaining time to duration. */
  restart() {
    this._remaining = this._duration, this.resume();
  }
  pause() {
    this._timerId !== null && (window.clearTimeout(this._timerId), this._timerId = null, this._remaining !== null && (this._remaining -= Date.now() - this._startTime));
  }
  resume() {
    this._timerId !== null && window.clearTimeout(this._timerId), this._remaining === null && (this._remaining = this._duration), this._startTime = Date.now(), this._timerId = window.setTimeout(this._onComplete, this._remaining);
  }
  destroy() {
    this.pause();
  }
}
const y = (e, t, i = `This element has to be present for ${e.nodeName} to work appropriate.`) => {
  customElements.get(t) || console.warn(
    `%c ${e.nodeName} requires ${t} element to be registered!`,
    "font-weight: bold;",
    i,
    e
  );
}, Gl = (e, t) => {
  function i(r) {
    const s = e.getBoundingClientRect(), n = e.ownerDocument.defaultView, u = s.left + n.scrollX, c = s.top + n.scrollY;
    let h;
    if ("TouchEvent" in window && r instanceof TouchEvent)
      h = r.touches[0];
    else if (r instanceof MouseEvent)
      h = r;
    else
      return;
    const _ = h.pageX - u, b = h.pageY - c;
    t?.onMove && t.onMove(_, b);
  }
  function o() {
    document.removeEventListener("pointermove", i), document.removeEventListener("pointerup", o), t?.onStop && t.onStop();
  }
  document.addEventListener("pointermove", i, { passive: !0 }), document.addEventListener("pointerup", o), t?.initialEvent && i(t.initialEvent);
}, U = (e, t, i) => Math.min(Math.max(e, t), i), Wa = (e, t, i) => i + t - e, rd = (e, t, i) => {
  let o = e;
  for (; o !== null; ) {
    const r = o instanceof HTMLElement && o.hasAttribute(t) && o.getAttribute(t) === i, s = o.querySelector(`[${t}="${i}"]`) !== null;
    if (r)
      return o;
    if (s)
      return o.querySelector(
        `[${t}="${i}"]`
      );
    o = o.parentElement || o.parentNode || o.host || null;
  }
  return null;
};
function od(e) {
  return e ? e.assignedNodes({ flatten: !0 }).length > 0 : !1;
}
const xe = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Vi = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Bi = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, o) {
    this._$Ct = t, this._$AM = i, this._$Ci = o;
  }
  _$AS(t, i) {
    return this.update(t, i);
  }
  update(t, i) {
    return this.render(...i);
  }
};
const { I: sd } = Qc, ql = (e) => e.strings === void 0, Ga = () => document.createComment(""), er = (e, t, i) => {
  const o = e._$AA.parentNode, r = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const s = o.insertBefore(Ga(), r), n = o.insertBefore(Ga(), r);
    i = new sd(s, n, e, e.options);
  } else {
    const s = i._$AB.nextSibling, n = i._$AM, u = n !== e;
    if (u) {
      let c;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (c = e._$AU) !== n._$AU && i._$AP(c);
    }
    if (s !== r || u) {
      let c = i._$AA;
      for (; c !== s; ) {
        const h = c.nextSibling;
        o.insertBefore(c, r), c = h;
      }
    }
  }
  return i;
}, jt = (e, t, i = e) => (e._$AI(t, i), e), nd = {}, Kl = (e, t = nd) => e._$AH = t, ad = (e) => e._$AH, As = (e) => {
  e._$AR(), e._$AA.remove();
};
const qa = (e, t, i) => {
  const o = /* @__PURE__ */ new Map();
  for (let r = t; r <= i; r++) o.set(e[r], r);
  return o;
}, ds = Vi(class extends Bi {
  constructor(e) {
    if (super(e), e.type !== xe.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let o;
    i === void 0 ? i = t : t !== void 0 && (o = t);
    const r = [], s = [];
    let n = 0;
    for (const u of e) r[n] = o ? o(u, n) : n, s[n] = i(u, n), n++;
    return { values: s, keys: r };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, o]) {
    const r = ad(e), { values: s, keys: n } = this.dt(t, i, o);
    if (!Array.isArray(r)) return this.ut = n, s;
    const u = this.ut ??= [], c = [];
    let h, _, b = 0, E = r.length - 1, x = 0, I = s.length - 1;
    for (; b <= E && x <= I; ) if (r[b] === null) b++;
    else if (r[E] === null) E--;
    else if (u[b] === n[x]) c[x] = jt(r[b], s[x]), b++, x++;
    else if (u[E] === n[I]) c[I] = jt(r[E], s[I]), E--, I--;
    else if (u[b] === n[I]) c[I] = jt(r[b], s[I]), er(e, c[I + 1], r[b]), b++, I--;
    else if (u[E] === n[x]) c[x] = jt(r[E], s[x]), er(e, r[b], r[E]), E--, x++;
    else if (h === void 0 && (h = qa(n, x, I), _ = qa(u, b, E)), h.has(u[b])) if (h.has(u[E])) {
      const Y = _.get(n[x]), Ge = Y !== void 0 ? r[Y] : null;
      if (Ge === null) {
        const ht = er(e, r[b]);
        jt(ht, s[x]), c[x] = ht;
      } else c[x] = jt(Ge, s[x]), er(e, r[b], Ge), r[Y] = null;
      x++;
    } else As(r[E]), E--;
    else As(r[b]), b++;
    for (; x <= I; ) {
      const Y = er(e, c[I + 1]);
      jt(Y, s[x]), c[x++] = Y;
    }
    for (; b <= E; ) {
      const Y = r[b++];
      Y !== null && As(Y);
    }
    return this.ut = n, Kl(e, c), ne;
  }
}), ld = p`
  @keyframes uui-blink {
    0%,
    100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }
`, ud = Mt("uui-blink 0.9s infinite both"), cd = p`
  @keyframes pulse {
    0% {
      -webkit-transform: translate(-50%, -50%) scale(0.2);
      transform: translate(-50%, -50%) scale(0.2);
      opacity: 0.9;
    }
    80% {
      -webkit-transform: translate(-50%, -50%) scale(1.2);
      transform: translate(-50%, -50%) scale(1.2);
      opacity: 0;
    }
    100% {
      -webkit-transform: translate(-50%, -50%) scale(2.2);
      transform: translate(-50%, -50%) scale(2.2);
      opacity: 0;
    }
  }
`;
Mt(
  "pulse 0.8s ease-in-out infinite both"
);
const ps = p`
  @keyframes uui-horizontal-shake {
    10%,
    90% {
      transform: translateX(-1px);
    }

    20%,
    80% {
      transform: translateX(1px);
    }

    30%,
    50%,
    70% {
      transform: translateX(-2px);
    }

    40%,
    60% {
      transform: translateX(2px);
    }
  }
`, vs = Mt(
  "uui-horizontal-shake 600ms ease backwards"
);
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg>`;
const fs = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m2 22 1-1h3l9-9" /><path d="M3 21v-3l9-9" /><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V6.5L15.5 2z" /><path d="M3 7.6v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8" /><path d="M15 2v5h5" /></svg>`;
const hd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /><path d="M2 10h20" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>`;
const dd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="4" height="16" x="6" y="4" /><rect width="4" height="16" x="14" y="4" /></svg>`;
const pd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>`;
const Xn = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>`;
const vd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>`;
const fd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>`;
const bd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></svg>`, gd = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>`;
f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2" /><path d="M15 16v-2" /><path d="M8 9h2" /><path d="M20 9h2" /><path d="M17.8 11.8 19 13" /><path d="M15 9h0" /><path d="M17.8 6.2 19 5" /><path d="m3 21 9-9" /><path d="M12.2 6.2 11 5" /></svg>`;
const md = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>`;
var _d = Object.defineProperty, yd = Object.getOwnPropertyDescriptor, Xl = (e) => {
  throw TypeError(e);
}, _e = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? yd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && _d(t, i, r), r;
}, Yl = (e, t, i) => t.has(e) || Xl("Cannot " + i), wd = (e, t, i) => (Yl(e, t, "read from private field"), t.get(e)), xd = (e, t, i) => t.has(e) ? Xl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), $d = (e, t, i, o) => (Yl(e, t, "write to private field"), t.set(e, i), i), lo;
let Q = class extends je(
  He("", Xh(v))
) {
  constructor() {
    super(), this.type = "button", this.disabled = !1, this.look = "default", this.color = "default", this.compact = !1, this.state = void 0, this.title = "", xd(this, lo), this.addEventListener("click", this._onHostClick);
  }
  getFormElement() {
    return this._button;
  }
  async focus() {
    await this.updateComplete, this._button.focus();
  }
  async blur() {
    await this.updateComplete, this._button.blur();
  }
  async click() {
    await this.updateComplete, this._button.click();
  }
  _onHostClick(e) {
    if (this.disabled) {
      e.preventDefault(), e.stopImmediatePropagation();
      return;
    }
    if (this._internals?.form)
      switch (this.type) {
        case "reset":
          this._internals.form.reset();
          break;
        case "button":
          break;
        default:
          this._internals.form.requestSubmit ? this._internals.form.requestSubmit() : this._internals.form.dispatchEvent(new SubmitEvent("submit"));
          break;
      }
    this._togglePopover();
  }
  // Reset the state after 2sec if it is 'success' or 'failed'.
  updated(e) {
    super.updated(e), e.has("state") && (clearTimeout(wd(this, lo)), (this.state === "success" || this.state === "failed") && $d(this, lo, setTimeout(
      () => this.state = void 0,
      2e3
    )));
  }
  renderState() {
    let e;
    switch (this.state) {
      case "waiting":
        y(this, "uui-loader-circle"), e = l`<uui-loader-circle id="loader"></uui-loader-circle>`;
        break;
      case "success":
        y(this, "uui-icon"), e = l`<uui-icon
          name="check"
          .fallback=${fs.strings[0]}></uui-icon>`;
        break;
      case "failed":
        y(this, "uui-icon"), e = l`<uui-icon
          name="wrong"
          .fallback=${md.strings[0]}></uui-icon>`;
        break;
      default:
        return C;
    }
    return l`<div id="state">${e}</div>`;
  }
  render() {
    return this.href ? l`
          <a
            id="button"
            aria-label=${g(
      this.getAttribute("aria-label") || this.label || void 0
    )}
            aria-labelledby=${g(
      this.getAttribute("aria-labelledby") || void 0
    )}
            title=${g(this.title === "" ? void 0 : this.title)}
            href=${g(this.disabled ? void 0 : this.href)}
            target=${g(this.target || void 0)}
            rel=${g(
      this.rel || g(
        this.target === "_blank" ? "noopener noreferrer" : void 0
      )
    )}>
            ${this.renderState()} ${this.renderLabel()}
            <slot name="extra"></slot>
          </a>
        ` : l`
          <button
            id="button"
            type=${this.type}
            ?disabled=${this.disabled}
            aria-label=${g(
      this.getAttribute("aria-label") || this.label || void 0
    )}
            aria-labelledby=${g(
      this.getAttribute("aria-labelledby") || void 0
    )}
            title=${g(this.title === "" ? void 0 : this.title)}>
            ${this.renderState()} ${this.renderLabel()}
            <slot name="extra"></slot>
          </button>
        `;
  }
};
lo = /* @__PURE__ */ new WeakMap();
Q.styles = [
  ps,
  p`
      :host {
        position: relative;
        display: inline-flex;
        margin-left: calc(var(--uui-button-merge-border-left, 0) * -1px);
        --uui-button-padding-left-factor: 3;
        --uui-button-padding-right-factor: 3;
        --uui-button-padding-top-factor: 1;
        --uui-button-padding-bottom-factor: 1;

        min-height: var(--uui-button-height, var(--uui-size-11,33px));
        max-height: 100%;
        cursor: pointer;

        text-align: center;
        font-size: var(--uui-button-font-size, inherit);
        font-weight: var(--uui-button-font-weight, 500);
        transition:
          background-color 80ms,
          border-color 80ms,
          color 80ms;
      }

      :host([compact]) {
        --uui-button-padding-left-factor: 1;
        --uui-button-padding-right-factor: 1;
        --uui-button-padding-top-factor: 0;
        --uui-button-padding-bottom-factor: 0;
      }

      .label {
        line-height: 1; /** needed to reset 'a > span' */
        transition: opacity 120ms;
        display: flex;
        gap: var(--uui-size-1,3px);
        align-items: center;
      }

      :host([state]:not([state=''])) .label {
        opacity: 0;
      }

      #state {
        position: absolute;
        opacity: 0;
        animation-name: fadeIn;
        animation-delay: 40ms;
        animation-duration: 360ms;
        animation-fill-mode: forwards;
        display: flex;
        justify-content: center;
        width: 100%;
        height: 100%;
        align-items: center;
      }

      #button {
        width: 100%;
        background-color: transparent;
        color: inherit;
        font-size: inherit;
        border-radius: inherit;
        font-family: inherit;
        font-weight: inherit;
        text-align: inherit;
        border: none;
        cursor: inherit;

        display: inline-flex;
        align-items: center;
        justify-content: var(--uui-button-content-align, center);

        /* for anchor tag: */
        text-decoration: none;
        color: currentColor;
        line-height: inherit;

        border-width: var(--uui-button-border-width, 1px);
        border-style: solid;
        border-radius: var(
          --uui-button-border-radius,
          var(--uui-border-radius,3px)
        );
        cursor: pointer;

        padding: calc(var(--uui-size-2,6px) * var(--uui-button-padding-top-factor))
          calc(var(--uui-size-2,6px) * var(--uui-button-padding-right-factor))
          calc(var(--uui-size-2,6px) * var(--uui-button-padding-bottom-factor))
          calc(var(--uui-size-2,6px) * var(--uui-button-padding-left-factor));

        box-shadow: none;

        transition: var(--uui-button-transition, none);
      }

      #button:focus-visible {
        outline: 2px solid
          var(
            --uui-focus-outline-color,
            var(--color-emphasis, var(--uui-color-focus,#3879ff))
          );
      }

      button[disabled]:active,
      a:not([href]):active {
        animation: ${vs};
      }

      /* ANIMATIONS */
      @keyframes fadeIn {
        0% {
          opacity: 0;
        }
        100% {
          opacity: 1;
        }
      }

      @keyframes fadeOut {
        0% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }

      #icon-check,
      #icon-wrong {
        display: grid;
        place-items: center;
        width: 1.5em;
      }

      #loader {
        font-size: 1.5em;
      }
      :host([look]:not([look=''])) #loader {
        color: inherit;
      }

      /* edge case for default color */
      :host(:not([color]):not([look='primary'])),
      :host([color='']:not([look='primary'])),
      :host([color='default']:not([look='primary'])) {
        --uui-button-contrast-hover: var(--uui-color-default-emphasis,#3544b1);
      }

      :host([color='warning'][look='outline']) #button,
      :host([color='warning'][look='placeholder']) #button {
        --uui-button-contrast-hover: var(--color-standalone);
      }

      /** Button color attribute: */
      #button {
        --color: var(--uui-color-default,#1b264f);
        --color-standalone: var(--uui-color-default-standalone,rgb(
    28,
    35,
    59
  ));
        --color-emphasis: var(--uui-color-default-emphasis,#3544b1);
        --color-contrast: var(--uui-color-default-contrast,#fff);
      }
      :host([color='positive']) #button {
        --color: var(--uui-color-positive,#0b8152);
        --color-standalone: var(--uui-color-positive-standalone,rgb(
    10,
    115,
    73
  ));
        --color-emphasis: var(--uui-color-positive-emphasis,rgb(
    13,
    155,
    98
  ));
        --color-contrast: var(--uui-color-positive-contrast,#fff);
      }
      :host([color='warning']) #button {
        --color: var(--uui-color-warning,#fbd142);
        --color-standalone: var(--uui-color-warning-standalone,#a17700);
        --color-emphasis: var(--uui-color-warning-emphasis,rgb(
    251,
    224,
    101
  ));
        --color-contrast: var(--uui-color-warning-contrast,#000);
      }
      :host([color='danger']) #button {
        --color: var(--uui-color-danger,#c31d4c);
        --color-standalone: var(--uui-color-danger-standalone,rgb(
    174,
    30,
    71
  ));
        --color-emphasis: var(--uui-color-danger-emphasis,rgb(
    223,
    42,
    93
  ));
        --color-contrast: var(--uui-color-danger-contrast,white);
      }
      :host([color='invalid']) #button {
        --color: var(--uui-color-invalid,#c31d4c);
        --color-standalone: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
        --color-emphasis: var(--uui-color-invalid-emphasis,rgb(
    223,
    42,
    93
  ));
        --color-contrast: var(--uui-color-invalid-contrast,white);
      }
      :host([disabled]) #button {
        --color: var(--uui-color-disabled,#f3f3f5);
        --color-standalone: var(--uui-color-disabled-contrast,#c4c4c4);
        --color-emphasis: var(--uui-color-disabled,#f3f3f5);
        --color-contrast: var(--uui-color-disabled-contrast,#c4c4c4);

        cursor: default;
      }

      /** Button look attribute: */
      /* DEFAULT */
      #button {
        background-color: var(--uui-button-background-color, transparent);
        color: var(--uui-button-contrast, var(--color-standalone));
        border-color: var(--uui-button-border-color, transparent);
      }
      :host(:not([disabled]):hover) #button {
        background-color: var(
          --uui-button-background-color-hover,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
        color: var(--uui-button-contrast-hover, var(--color-standalone));
        border-color: var(--uui-button-border-color-hover, transparent);
      }
      :host([disabled]) #button {
        background-color: var(
          --uui-button-background-color-disabled,
          transparent
        );
        color: var(--uui-button-contrast-disabled, var(--color-contrast));
        border-color: var(--uui-button-border-color-disabled, transparent);
      }

      /* PRIMARY */
      :host([look='primary']) #button {
        background-color: var(--uui-button-background-color, var(--color));
        color: var(--uui-button-contrast, var(--color-contrast));
        border-color: var(--uui-button-border-color, transparent);

        /* special for primary: */
        font-weight: var(--uui-button-font-weight, 700);
      }

      :host([look='primary']:hover) #button {
        background-color: var(
          --uui-button-background-color-hover,
          var(--color-emphasis)
        );
        color: var(--uui-button-contrast-hover, var(--color-contrast));
        border-color: var(--uui-button-border-color-hover, transparent);
      }

      /* special outline offset tof primary style so you can see the outline */
      :host([look='primary']) #button:focus-visible {
        outline-offset: 2px;
      }

      :host([look='primary'][disabled]) #button {
        background-color: var(
          --uui-button-background-color-disabled,
          var(--color)
        );
        color: var(--uui-button-contrast-disabled, var(--color-contrast));
        border-color: var(--uui-button-border-color-disabled, var(--color));
      }
      /* SECONDARY */
      :host([look='secondary']) #button {
        background-color: var(
          --uui-button-background-color,
          var(--uui-color-surface-alt,#f3f3f5)
        );
        color: var(--uui-button-contrast, var(--color-standalone));
        border-color: var(--uui-button-border-color, transparent);

        /* special for secondary: */
        font-weight: var(--uui-button-font-weight, 700);
      }
      :host([look='secondary']:hover) #button {
        background-color: var(
          --uui-button-background-color-hover,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
        color: var(--uui-button-contrast-hover, var(--color-standalone));
        border-color: var(--uui-button-border-color-hover, transparent);
      }
      :host([look='secondary'][disabled]) #button {
        background-color: var(
          --uui-button-background-color-disabled,
          var(--color)
        );
        color: var(--uui-button-contrast-disabled, var(--color-contrast));
        border-color: var(--uui-button-border-color-disabled, var(--color));
      }

      /* OUTLINE */
      :host([look='outline']) #button {
        background-color: var(--uui-button-background-color, transparent);
        color: var(--uui-button-contrast, var(--color-standalone));
        border-color: var(
          --uui-button-border-color,
          var(--uui-color-border-standalone,#c2c2c2)
        );

        /* special for outline: */
        font-weight: var(--uui-button-font-weight, 700);
      }
      :host([look='outline']:not([disabled]):hover) #button {
        background-color: var(--uui-button-background-color-hover, transparent);
        color: var(--uui-button-contrast-hover, var(--color-standalone));
        border-color: var(--uui-button-border-color-hover);
      }
      :host([look='outline'][disabled]) #button {
        background-color: var(
          --uui-button-background-color-disabled,
          transparent
        );
        color: var(--uui-button-contrast-disabled, var(--color-standalone));
        border-color: var(
          --uui-button-border-color-disabled,
          var(--color-standalone)
        );
      }

      /* PLACEHOLDER */
      :host([look='placeholder']) #button {
        border-style: dashed;
        background-color: var(--uui-button-background-color, transparent);
        color: var(--uui-button-contrast, var(--color-standalone));
        border-color: var(
          --uui-button-border-color,
          var(--uui-color-border-standalone,#c2c2c2)
        );
      }
      :host([look='placeholder']:not([disabled]):hover) #button {
        background-color: var(--uui-button-background-color-hover, transparent);
        color: var(--uui-button-contrast-hover, var(--color-standalone));
        border-color: var(--uui-button-border-color-hover);
      }
      :host([look='placeholder'][disabled]) #button {
        background-color: var(
          --uui-button-background-color-disabled,
          var(--color)
        );
        color: var(--uui-button-contrast-disabled, var(--color-standalone));
        border-color: var(
          --uui-button-border-color-disabled,
          var(--color-standalone)
        );
      }
    `
];
_e([
  a({ type: String, reflect: !0 })
], Q.prototype, "type", 2);
_e([
  a({ type: Boolean, reflect: !0 })
], Q.prototype, "disabled", 2);
_e([
  a({ reflect: !0 })
], Q.prototype, "look", 2);
_e([
  a({ reflect: !0 })
], Q.prototype, "color", 2);
_e([
  a({ type: Boolean, reflect: !0 })
], Q.prototype, "compact", 2);
_e([
  a({ type: String, reflect: !0 })
], Q.prototype, "state", 2);
_e([
  a({ type: String })
], Q.prototype, "href", 2);
_e([
  a({ type: String })
], Q.prototype, "target", 2);
_e([
  a({ type: String })
], Q.prototype, "rel", 2);
_e([
  a({ type: String })
], Q.prototype, "title", 2);
_e([
  P("#button")
], Q.prototype, "_button", 2);
Q = _e([
  d("uui-button")
], Q);
var kd = Object.defineProperty, Cd = Object.getOwnPropertyDescriptor, Zl = (e) => {
  throw TypeError(e);
}, Jt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Cd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && kd(t, i, r), r;
}, Yn = (e, t, i) => t.has(e) || Zl("Cannot " + i), A = (e, t, i) => (Yn(e, t, "read from private field"), i ? i.call(e) : t.get(e)), qe = (e, t, i) => t.has(e) ? Zl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), rr = (e, t, i, o) => (Yn(e, t, "write to private field"), t.set(e, i), i), gt = (e, t, i) => (Yn(e, t, "access private method"), i), Qe, yt, Rt, or, Zs, tt, sr, Qs, Me, Js, Ql, en, Jl, tn;
let nt = class extends v {
  constructor() {
    super(), qe(this, Me), this.margin = 0, this._placement = "bottom-start", this._open = !1, this._actualPlacement = this._placement, qe(this, Qe, null), qe(this, yt, []), qe(this, Rt, null), qe(this, or, { width: 0, height: 0 }), qe(this, Zs, (e) => {
      this._open = e.newState === "open", rr(this, Qe, rd(
        this,
        "popovertarget",
        this.id
      )), A(this, Qe)?.dispatchEvent(
        new CustomEvent("uui-popover-before-toggle", {
          bubbles: !1,
          composed: !1,
          detail: { oldState: e.oldState, newState: e.newState }
        })
      ), this._open ? (gt(this, Me, Jl).call(this), gt(this, Me, Ql).call(this), requestAnimationFrame(() => {
        A(this, tt).call(this);
      })) : gt(this, Me, en).call(this);
    }), qe(this, tt, () => {
      this._open && (this._actualPlacement = this._placement, this.style.opacity = "0", A(this, sr).call(this, 3));
    }), qe(this, sr, (e) => {
      if (A(this, Qs).call(this), e--, A(this, Qe) === null) return;
      const t = this._actualPlacement.indexOf("top") !== -1, i = this._actualPlacement.indexOf("bottom") !== -1, o = this._actualPlacement.indexOf("left") !== -1, r = this._actualPlacement.indexOf("right") !== -1, s = this._actualPlacement.indexOf("-start") !== -1, n = this._actualPlacement.indexOf("-end") !== -1, u = A(this, Qe).getBoundingClientRect(), c = this.getBoundingClientRect();
      let h = 0, _ = 0;
      i && (h = u.top + u.height, s && (_ = u.left), n && (_ = u.left + u.width - c.width), !s && !n && (_ = u.left + u.width / 2 - c.width / 2)), t && (h = u.top - c.height, s && (_ = u.left), n && (_ = u.left + u.width - c.width), !s && !n && (_ = u.left + u.width / 2 - c.width / 2)), o && (_ = u.left - c.width, s && (h = u.top), n && (h = u.top + u.height - c.height), !s && !n && (h = u.top + u.height / 2 - c.height / 2)), r && (_ = u.left + u.width, s && (h = u.top), n && (h = u.top + u.height - c.height), !s && !n && (h = u.top + u.height / 2 - c.height / 2));
      const b = window.innerWidth, E = window.innerHeight, x = Math.min(
        0,
        u.top + u.height
      ), I = Math.max(
        Math.min(h, E - c.height),
        u.top - c.height
      );
      if (Math.max(x, I) !== h && (t || i) && e > 0) {
        gt(this, Me, Js).call(this), A(this, sr).call(this, e);
        return;
      }
      h = Math.max(x, I);
      const Ge = Math.min(
        0,
        u.left + u.width
      ), ht = Math.max(
        Math.min(_, b - c.width),
        u.left - c.width
      ), Se = Math.max(Ge, ht);
      if (Se !== _ && (o || r) && e > 0) {
        gt(this, Me, Js).call(this), A(this, sr).call(this, e);
        return;
      }
      _ = Se, (h + c.height < 0 || h > E || _ + c.width < 0 || _ > b) && this.hidePopover(), this.style.transform = `translate(${_}px, ${h}px)`, this.style.opacity = "1";
    }), qe(this, Qs, () => {
      const e = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left"
      };
      let t = this._actualPlacement.split("-")[0];
      t = e[t] || t, t = t.charAt(0).toUpperCase() + t.slice(1);
      const i = `padding${t}`;
      this.style.padding = "0", this.style[i] = `${this.margin}px`;
    }), this.addEventListener("beforetoggle", A(this, Zs), {
      passive: !0
    });
  }
  get open() {
    return this._open;
  }
  get placement() {
    return this._placement;
  }
  set placement(e) {
    this._placement = e, this._actualPlacement = e, A(this, tt).call(this);
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("popover") || this.setAttribute("popover", ""), A(this, Rt) || (rr(this, Rt, new ResizeObserver((e) => {
      const t = e[0], i = t.contentRect.width, o = t.contentRect.height;
      i === A(this, or).width && o === A(this, or).height || (rr(this, or, { width: i, height: o }), A(this, tt).call(this));
    })), A(this, Rt).observe(this));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), gt(this, Me, en).call(this), A(this, Rt)?.disconnect(), rr(this, Rt, null);
  }
  /**
   * @internal
   */
  _getScrollParents() {
    return A(this, yt);
  }
  render() {
    return l`<slot></slot>`;
  }
};
Qe = /* @__PURE__ */ new WeakMap();
yt = /* @__PURE__ */ new WeakMap();
Rt = /* @__PURE__ */ new WeakMap();
or = /* @__PURE__ */ new WeakMap();
Zs = /* @__PURE__ */ new WeakMap();
tt = /* @__PURE__ */ new WeakMap();
sr = /* @__PURE__ */ new WeakMap();
Qs = /* @__PURE__ */ new WeakMap();
Me = /* @__PURE__ */ new WeakSet();
Js = function() {
  const [e, t] = this._actualPlacement.split("-"), i = e === "top" ? "bottom" : e === "bottom" ? "top" : e === "left" ? "right" : "left";
  this._actualPlacement = `${i}-${t}`;
};
Ql = function() {
  A(this, yt).forEach((e) => {
    e.addEventListener("scroll", A(this, tt), { passive: !0 });
  }), document.addEventListener("scroll", A(this, tt), { passive: !0 });
};
en = function() {
  A(this, yt).forEach((e) => {
    e.removeEventListener("scroll", A(this, tt));
  }), document.removeEventListener("scroll", A(this, tt));
};
Jl = function() {
  if (rr(this, yt, []), !A(this, Qe)) return;
  let e = getComputedStyle(A(this, Qe));
  if (e.position === "fixed")
    return;
  let t = e.position === "absolute";
  const i = /(auto|scroll)/;
  let o = A(this, Qe);
  for (; o; ) {
    if (e = getComputedStyle(o), t && e.position === "static") {
      o = gt(this, Me, tn).call(this, o);
      continue;
    }
    if (e.position !== "static" && (t = e.position === "absolute"), i.test(e.overflow + e.overflowY + e.overflowX) && A(this, yt).push(o), e.position === "fixed")
      return;
    o = gt(this, Me, tn).call(this, o);
  }
  A(this, yt).push(document.body);
};
tn = function(e) {
  return e?.parentElement ? e.parentElement : e?.getRootNode()?.host;
};
nt.styles = [
  p`
      :host {
        margin: 0;
        width: fit-content;
        height: fit-content;
        border: none;
        border-radius: 0;
        padding: 0;
        background-color: none;
        background: none;
        overflow: visible;
        color: var(--uui-color-text,#060606);
      }
    `
];
Jt([
  a({ type: Number })
], nt.prototype, "margin", 2);
Jt([
  a({ type: Boolean })
], nt.prototype, "open", 1);
Jt([
  a({ type: String, reflect: !0 })
], nt.prototype, "placement", 1);
Jt([
  m()
], nt.prototype, "_placement", 2);
Jt([
  m()
], nt.prototype, "_open", 2);
Jt([
  m()
], nt.prototype, "_actualPlacement", 2);
nt = Jt([
  d("uui-popover-container")
], nt);
var Ed = Object.getOwnPropertyDescriptor, Pd = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ed(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let rn = class extends v {
  render() {
    return f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <circle cx="17" cy="50" r="9"></circle>
      <circle cx="50" cy="50" r="9"></circle>
      <circle cx="83" cy="50" r="9"></circle>
    </svg>`;
  }
};
rn.styles = [
  p`
      :host {
        display: inline-block;
        vertical-align: bottom;
        width: 1.15em;
        height: 1.15em;
      }

      svg {
        fill: currentColor;
      }
    `
];
rn = Pd([
  d("uui-symbol-more")
], rn);
var Sd = Object.defineProperty, Od = Object.getOwnPropertyDescriptor, eu = (e) => {
  throw TypeError(e);
}, Hi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Od(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Sd(t, i, r), r;
}, Zn = (e, t, i) => t.has(e) || eu("Cannot " + i), k = (e, t, i) => (Zn(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Ie = (e, t, i) => t.has(e) ? eu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), rt = (e, t, i, o) => (Zn(e, t, "write to private field"), t.set(e, i), i), Le = (e, t, i) => (Zn(e, t, "access private method"), i), Te, $e, Je, _t, Po, Cr, dr, ot, pe, tu, iu, Qn, Jn, on, ea, fi;
let $t = class extends v {
  constructor() {
    super(...arguments), Ie(this, pe), this.collapse = "end", Ie(this, Te, []), Ie(this, $e, []), Ie(this, Je, /* @__PURE__ */ new Map()), Ie(this, _t, []), Ie(this, Po, new ResizeObserver(Le(this, pe, iu).bind(this))), Ie(this, Cr, []), Ie(this, dr, !1), Ie(this, ot, !1), Ie(this, fi, (e) => {
      const t = e.currentTarget, i = k(this, Je).get(t);
      i && (this._popoverContainerElement?.hidePopover(), i.click());
    });
  }
  connectedCallback() {
    super.connectedCallback(), rt(this, ot, !0), Le(this, pe, tu).call(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), rt(this, ot, !1), k(this, Po).disconnect(), Le(this, pe, Jn).call(this);
  }
  render() {
    const e = l`
      <uui-button
        popovertarget="popover-container"
        style="display: none"
        id="more-button"
        label="More"
        compact>
        <slot name="trigger-content">
          <uui-symbol-more></uui-symbol-more>
        </slot>
      </uui-button>
    `;
    return l`
      <div id="main">
        ${this.collapse === "start" ? e : ""}
        <div id="items-container">
          <slot @slotchange=${Le(this, pe, Qn)}></slot>
        </div>
        ${this.collapse === "end" ? e : ""}
      </div>
      <uui-popover-container
        id="popover-container"
        popover
        placement=${this.collapse === "start" ? "bottom-start" : "bottom-end"}>
        <div id="dropdown-container">
          ${ds(k(this, $e), (t) => l`${t}`)}
        </div>
      </uui-popover-container>
    `;
  }
};
Te = /* @__PURE__ */ new WeakMap();
$e = /* @__PURE__ */ new WeakMap();
Je = /* @__PURE__ */ new WeakMap();
_t = /* @__PURE__ */ new WeakMap();
Po = /* @__PURE__ */ new WeakMap();
Cr = /* @__PURE__ */ new WeakMap();
dr = /* @__PURE__ */ new WeakMap();
ot = /* @__PURE__ */ new WeakMap();
pe = /* @__PURE__ */ new WeakSet();
tu = async function() {
  y(this, "uui-button"), y(this, "uui-popover-container"), y(this, "uui-symbol-more"), await this.updateComplete, k(this, ot) && (k(this, Po).observe(this._mainElement), requestAnimationFrame(() => {
    k(this, ot) && Le(this, pe, Qn).call(this);
  }));
};
iu = function(e) {
  if (!k(this, ot)) return;
  const t = e[0].contentBoxSize[0].inlineSize;
  Le(this, pe, ea).call(this, t);
};
Qn = function() {
  k(this, ot) && (Le(this, pe, Jn).call(this), rt(this, Te, this._slottedNodes ? [...this._slottedNodes] : []), k(this, Te).forEach((e) => {
    const t = new ResizeObserver(
      Le(this, pe, on).bind(this)
    );
    t.observe(e), k(this, Cr).push(t);
  }), Le(this, pe, on).call(this));
};
Jn = function() {
  k(this, Cr).forEach((e) => e.disconnect()), rt(this, Cr, []), rt(this, _t, []), k(this, $e).forEach((e) => {
    e.removeEventListener("click", k(this, fi));
  }), rt(this, $e, []), k(this, Je).clear();
};
on = async function() {
  if (!k(this, ot) || k(this, dr)) return;
  rt(this, dr, !0), await this.updateComplete;
  const e = Number.parseFloat(
    getComputedStyle(this).getPropertyValue("--uui-responsive-container-gap")
  ), t = Number.isNaN(e) ? 8 : e;
  let i = 0;
  for (let r = 0; r < k(this, Te).length; r++)
    k(this, Te)[r].style.display = "", i += k(this, Te)[r].offsetWidth, k(this, _t)[r] = i, i += t;
  const o = 2;
  this._mainElement.style.width = i - t + o + "px", Le(this, pe, ea).call(this, this._mainElement.offsetWidth), rt(this, dr, !1);
};
ea = function(e) {
  const t = this._moreButtonElement?.offsetWidth || 40, i = e - t;
  k(this, $e).forEach((r) => {
    r.removeEventListener("click", k(this, fi));
  }), rt(this, $e, []), k(this, Je).clear();
  const o = k(this, _t).length;
  if (this.collapse === "end")
    for (let r = 0; r < o; r++) {
      const s = k(this, _t)[r], n = k(this, Te)[r], u = r === o - 1 ? e : i;
      if (s <= u)
        n.style.display = "";
      else {
        n.style.display = "none";
        const c = n.cloneNode(!0);
        c.style.display = "", c.addEventListener("click", k(this, fi)), k(this, Je).set(c, n), k(this, Je).set(n, c), k(this, $e).push(c);
      }
    }
  else {
    const r = k(this, _t)[o - 1] || 0;
    for (let s = 0; s < o; s++) {
      const n = k(this, Te)[s], u = r - (s > 0 ? k(this, _t)[s - 1] : 0), h = (s === 0 || k(this, Te)[s - 1].style.display === "none") && k(this, $e).length === 0 ? e : i;
      if (u <= h)
        n.style.display = "";
      else {
        n.style.display = "none";
        const _ = n.cloneNode(!0);
        _.style.display = "", _.addEventListener("click", k(this, fi)), k(this, Je).set(_, n), k(this, Je).set(n, _), k(this, $e).push(_);
      }
    }
  }
  k(this, $e).length === 0 ? (this._moreButtonElement.style.display = "none", this._popoverContainerElement?.hidePopover()) : this._moreButtonElement.style.display = "", this.requestUpdate();
};
fi = /* @__PURE__ */ new WeakMap();
$t.styles = [
  p`
      :host {
        display: flex;
        min-width: 0;
      }

      #main {
        display: flex;
        overflow: hidden;
        align-items: center;
      }

      #items-container {
        display: flex;
        gap: var(--uui-responsive-container-gap, var(--uui-size-3,9px));
        overflow: hidden;
        align-items: center;
      }

      #more-button {
        --uui-button-background-color: transparent;
        --uui-button-background-color-hover: var(--uui-color-surface-alt,#f3f3f5);
        flex-shrink: 0;
      }

      :host([collapse='end']) #more-button,
      :host(:not([collapse])) #more-button {
        margin-left: var(--uui-responsive-container-gap, var(--uui-size-3,9px));
      }

      :host([collapse='start']) #more-button {
        margin-right: var(--uui-responsive-container-gap, var(--uui-size-3,9px));
      }

      #dropdown-container {
        display: flex;
        flex-direction: column;
        background-color: var(--uui-color-surface,#fff);
        border-radius: var(--uui-border-radius,3px);
        box-shadow: var(--uui-shadow-depth-3,0 10px 20px rgba(0,0,0,0.19) , 0 6px 6px rgba(0,0,0,0.23));
        overflow: hidden;
        padding: var(--uui-size-space-2,6px);
        gap: var(--uui-size-space-1,3px);
      }
    `
];
Hi([
  P("#more-button")
], $t.prototype, "_moreButtonElement", 2);
Hi([
  P("#popover-container")
], $t.prototype, "_popoverContainerElement", 2);
Hi([
  P("#main")
], $t.prototype, "_mainElement", 2);
Hi([
  a({ type: String, reflect: !0 })
], $t.prototype, "collapse", 2);
Hi([
  ct({ flatten: !0 })
], $t.prototype, "_slottedNodes", 2);
$t = Hi([
  d("uui-responsive-container")
], $t);
var Id = Object.defineProperty, Ad = Object.getOwnPropertyDescriptor, ta = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ad(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Id(t, i, r), r;
};
let Ci = class extends v {
  constructor() {
    super(...arguments), this.lastItem = !1;
  }
  connectedCallback() {
    super.connectedCallback();
  }
  renderLinkAndSeparator() {
    const e = this.href ? l`<a id="link" href=${this.href}><slot></slot></a>` : l`<span id="link"><slot></slot></span>`;
    return l`${e}<span part="separator"></span>`;
  }
  renderCurrent() {
    return l`<span id="last-item"><slot></slot></span>`;
  }
  render() {
    return l`${this.lastItem ? this.renderCurrent() : this.renderLinkAndSeparator()}`;
  }
};
Ci.styles = [
  p`
      :host {
        font-size: var(--uui-type-small-size,12px);
        color: currentColor;
      }

      a,
      a:visited {
        color: currentColor;
      }
      a:hover {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      a:focus {
        color: var(--uui-color-focus,#3879ff);
      }

      a:focus-visible {
        border-radius: var(--uui-border-radius,3px);
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      [part='separator']::after {
        content: '/';
        speak: never;
        position: relative;
        top: 1px;
        margin: -3px 1px 0;
        color: var(--uui-color-border,#d8d7d9);
      }

      #link,
      #last-item {
        padding: 0 4px;
        max-width: 150px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `
];
ta([
  a()
], Ci.prototype, "href", 2);
ta([
  a({ type: Boolean, attribute: "last-item" })
], Ci.prototype, "lastItem", 2);
Ci = ta([
  d("uui-breadcrumb-item")
], Ci);
var Ud = Object.defineProperty, zd = Object.getOwnPropertyDescriptor, ru = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? zd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ud(t, i, r), r;
};
let So = class extends v {
  elementIsBreadcrumbItem(e) {
    return e instanceof Ci;
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("aria-label", "breadcrumb"), this.setAttribute("role", "navigation"), y(this, "uui-responsive-container");
  }
  handleSlotChange() {
    if (this.slotNodes.length > 0) {
      const e = this.slotNodes[this.slotNodes.length - 1];
      e.setAttribute("aria-current", "page"), this.elementIsBreadcrumbItem(e) && (e.lastItem = !0);
    }
  }
  render() {
    return l`<uui-responsive-container
      id="breadcrumbs-list"
      collapse="start">
      <span slot="trigger-content">
        <span class="ellipsis">…</span> <span class="separator">/</span>
      </span>
      <slot @slotchange=${this.handleSlotChange}></slot>
    </uui-responsive-container>`;
  }
};
So.styles = [
  p`
      :host {
        display: flex;
      }

      #breadcrumbs-list {
        display: flex;
        list-style-type: decimal;
        margin-block-start: 0em;
        margin-block-end: 0em;
        margin-inline-start: 0px;
        margin-inline-end: 0px;
        padding-inline-start: 0px;
      }
      uui-responsive-container {
        --uui-responsive-container-gap: 0;
      }

      /* Style the trigger content to match breadcrumb items */
      [slot='trigger-content'] {
        font-size: var(--uui-type-small-size,12px);
      }

      [slot='trigger-content'] .ellipsis {
        color: currentColor; /* Black/default text color */
      }

      [slot='trigger-content'] .separator {
        color: var(--uui-color-border,#d8d7d9); /* Matches breadcrumb separator */
        margin-left: var(--uui-size-2,6px);
      }
    `
];
ru([
  ct({
    flatten: !0,
    selector: "uui-breadcrumb-item, [uui-breadcrumb-item], [role=listitem]"
  })
], So.prototype, "slotNodes", 2);
So = ru([
  d("uui-breadcrumbs")
], So);
const ou = "important", Md = " !" + ou, at = Vi(class extends Bi {
  constructor(e) {
    if (super(e), e.type !== xe.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(e) {
    return Object.keys(e).reduce(((t, i) => {
      const o = e[i];
      return o == null ? t : t + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${o};`;
    }), "");
  }
  update(e, [t]) {
    const { style: i } = e.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const o of this.ft) t[o] == null && (this.ft.delete(o), o.includes("-") ? i.removeProperty(o) : i[o] = null);
    for (const o in t) {
      const r = t[o];
      if (r != null) {
        this.ft.add(o);
        const s = typeof r == "string" && r.endsWith(Md);
        o.includes("-") || s ? i.setProperty(o, s ? r.slice(0, -11) : r, s ? ou : "") : i[o] = r;
      }
    }
    return ne;
  }
});
class Ka extends O {
  static {
    this.CLICK = "click";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      composed: !0,
      ...i
    });
  }
}
var Dd = Object.defineProperty, Ld = Object.getOwnPropertyDescriptor, su = (e) => {
  throw TypeError(e);
}, ei = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ld(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Dd(t, i, r), r;
}, Td = (e, t, i) => t.has(e) || su("Cannot " + i), Nd = (e, t, i) => t.has(e) ? su("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Oo = (e, t, i) => (Td(e, t, "access private method"), i), bi, ia, nu, au;
let lt = class extends v {
  constructor() {
    super(...arguments), Nd(this, bi), this._position = 0, this.vertical = !1;
  }
  _onMouseMove(e) {
    this._position = (this.vertical ? e.offsetY : e.offsetX) - 5;
  }
  _handleClick(e) {
    e.preventDefault(), e.stopImmediatePropagation(), e.target?.blur?.(), this.dispatchEvent(
      new Ka(Ka.CLICK)
    );
  }
  render() {
    return this.href ? Oo(this, bi, nu).call(this) : Oo(this, bi, au).call(this);
  }
};
bi = /* @__PURE__ */ new WeakSet();
ia = function() {
  return l`
      <div
        id="plus"
        style=${at({
    left: this.vertical ? "" : this._position + "px",
    top: this.vertical ? this._position + "px" : ""
  })}>
        <svg
          id="plus-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512">
          <path
            d="M420.592 214.291H296.104V89.804h-83.102v124.487H88.518v83.104h124.484v124.488h83.102V297.395h124.488z" />
        </svg>
      </div>
    `;
};
nu = function() {
  return l`<a
      id="button-wrapper"
      @mousemove=${this._onMouseMove}
      href=${g(this.href)}
      target=${g(this.target || void 0)}
      rel=${g(
    this.rel || g(
      this.target === "_blank" ? "noopener noreferrer" : void 0
    )
  )}
      aria-label=${this.label ? this.label : "create new element"}>
      ${Oo(this, bi, ia).call(this)}
    </a>`;
};
au = function() {
  return l`
      <button
        id="button-wrapper"
        @mousemove=${this._onMouseMove}
        @click=${this._handleClick}
        aria-label=${this.label ? this.label : "create new element"}>
        ${Oo(this, bi, ia).call(this)}
      </button>
    `;
};
lt.styles = [
  ld,
  p`
      :host {
        display: flex;
        position: relative;
        z-index: 1;
      }

      :host(:not([vertical])) {
        height: 20px;
        width: 100%;
        margin: -10px 0;
      }

      :host([vertical]) {
        height: 100%;
        width: 20px;
        margin: 0 -10px;
      }

      #button-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;

        position: absolute;
        z-index: 1;
        outline: 0;
        transition: opacity 0.24s;
        display: inline-flex;
        width: 100%;
        border: none;
        height: 100%;
        padding: 0;

        text-decoration: none;
        background: transparent;
        color: currentColor;

        cursor: pointer;
        -webkit-appearance: none;
        -moz-appearance: none;

        opacity: 0;
      }

      :host(:focus) #button-wrapper,
      :host(:focus-within) #button-wrapper,
      :host(:hover) #button-wrapper {
        opacity: 1;
      }

      :host(:focus) #button-wrapper:before,
      :host(:focus-within) #button-wrapper:before,
      :host(:hover) #button-wrapper:before {
        animation: ${ud};
        background-color: var(--uui-color-interactive-emphasis,#3544b1);
        border-color: var(--uui-color-surface,#fff) !important;
      }

      #button-wrapper:before {
        content: '';
        position: absolute;
        right: 0;
        left: 0;
        height: 2px;
        background-color: transparent;
        border-top: 1px solid transparent;
        border-bottom: 1px solid transparent;
        border-radius: 2px;
        pointer-events: none;
        transition:
          background-color 720ms ease-out,
          border-color 240ms;
      }

      :host(:not([vertical])) #button-wrapper:before {
        top: 50%;
        transform: translateY(-50%);
      }

      :host([vertical]) #button-wrapper:before {
        height: 100%;
        width: 2px;
        left: 50%;
        transform: translateX(-50%);
        border-top: none;
        border-bottom: none;
        border-left: 1px solid transparent;
        border-right: 1px solid transparent;
      }

      :host(:not([vertical]):not(:hover)) #plus:not(:focus) {
        left: calc(50% - 2px) !important;
      }

      :host([vertical]:not(:hover)) #plus:not(:focus) {
        top: calc(50% - 2px) !important;
      }

      #plus {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
        box-sizing: border-box;
        width: 28px;
        height: 28px;
        border-radius: 3em;
        font-size: 14px;
        border: 2px solid var(--uui-color-interactive-emphasis,#3544b1);
        color: var(--uui-color-interactive-emphasis,#3544b1);
        background-color: var(--uui-color-surface,#fff);

        opacity: 0;
        transform: scale(0);
        transition:
          transform 240ms ease-in,
          opacity 240ms,
          left 100ms linear 150ms,
          top 100ms linear 150ms;
      }
      :host(:focus) #plus,
      :host(:focus-within) #plus,
      :host(:hover) #plus {
        opacity: 1;
        transform: scale(1);
        transition:
          transform 240ms cubic-bezier(0.175, 0.885, 0.32, 1.275),
          opacity 80ms,
          box-shadow 240ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 0 0 2px var(--uui-color-surface,#fff);
      }

      :host(:not([vertical])) #plus {
        margin-left: -18px;
      }

      :host([vertical]) #plus {
        left: -4px;
        margin-top: -18px;
      }

      #button-wrapper:focus #plus {
        /* TODO: implement focus outline system */
        border: 2px solid var(--uui-color-focus,#3879ff);
        color: var(--uui-color-focus,#3879ff);
      }

      #plus-icon {
        width: 50%;
        fill: currentColor;
      }

      #button-wrapper:active #plus {
        transform: scale(1.1);
      }
    `
];
ei([
  m()
], lt.prototype, "_position", 2);
ei([
  a({ type: String })
], lt.prototype, "label", 2);
ei([
  a({ type: Boolean, reflect: !0 })
], lt.prototype, "vertical", 2);
ei([
  a({ type: String })
], lt.prototype, "href", 2);
ei([
  a({ type: String })
], lt.prototype, "target", 2);
ei([
  a({ type: String })
], lt.prototype, "rel", 2);
lt = ei([
  d("uui-button-inline-create")
], lt);
class Xr extends O {
  constructor() {
    super(...arguments), this.text = null;
  }
  static {
    this.COPIED = "copied";
  }
  static {
    this.COPYING = "copying";
  }
}
var Vd = Object.defineProperty, Bd = Object.getOwnPropertyDescriptor, lu = (e) => {
  throw TypeError(e);
}, bs = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Bd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Vd(t, i, r), r;
}, uu = (e, t, i) => t.has(e) || lu("Cannot " + i), Us = (e, t, i) => (uu(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Xa = (e, t, i) => t.has(e) ? lu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Hd = (e, t, i, o) => (uu(e, t, "write to private field"), t.set(e, i), i), nr, sn;
let Ei = class extends Q {
  constructor() {
    super(), this.text = "", this.copyFrom = "", this.animationStateDelay = 250, Xa(this, nr), Xa(this, sn, async () => {
      this.state = "waiting";
      let e = this.text;
      if (this.copyFrom) {
        const i = document.getElementById(this.copyFrom);
        if (i)
          "value" in i ? e = i.value : e = i.textContent ?? i.innerText ?? "";
        else {
          console.error(`Element ID ${this.copyFrom} not found to copy from`), this.state = "failed";
          return;
        }
      }
      const t = new Xr(Xr.COPYING);
      t.text = e, this.dispatchEvent(t), t.text != null && (e = t.text);
      try {
        await navigator.clipboard.writeText(e);
        const i = new Xr(Xr.COPIED);
        i.text = e, this.dispatchEvent(i), Hd(this, nr, setTimeout(() => {
          this.state = "success";
        }, this.animationStateDelay));
      } catch (i) {
        this.state = "failed", console.error("Error copying to clipboard", i);
      }
    }), y(this, "uui-icon"), this.addEventListener("click", Us(this, sn));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), Us(this, nr) && clearTimeout(Us(this, nr));
  }
  renderLabel() {
    return l`
      <slot class="label">
        <uui-icon name="copy"></uui-icon>
      </slot>
    `;
  }
};
nr = /* @__PURE__ */ new WeakMap();
sn = /* @__PURE__ */ new WeakMap();
Ei.styles = Q.styles;
bs([
  a({ type: String })
], Ei.prototype, "text", 2);
bs([
  a({ type: String, attribute: "copy-from" })
], Ei.prototype, "copyFrom", 2);
bs([
  a({ type: Number, attribute: "animation-state-delay" })
], Ei.prototype, "animationStateDelay", 2);
Ei = bs([
  d("uui-button-copy-text")
], Ei);
var jd = Object.getOwnPropertyDescriptor, Rd = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? jd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Io = class extends Re {
  renderCheckbox() {
    return l`
      <div id="ticker">
        <div id="icon-check">
          ${this.indeterminate ? fd : fs}
        </div>
      </div>
    `;
  }
};
Io.formAssociated = !0;
Io.styles = [
  ...Re.styles,
  ps,
  p`
      :host {
        --uui-checkbox-size: 18px;
      }

      #ticker {
        position: relative;
        grid-area: 'input';
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        box-sizing: border-box;
        width: var(--uui-checkbox-size);
        height: var(--uui-checkbox-size);
        border-radius: var(
          --uui-checkbox-border-radius,
          var(--uui-border-radius,3px)
        );

        color: var(--uui-toggle-color, var(--uui-color-selected-contrast,#fff));
        background-color: var(
          --uui-toggle-background-color,
          var(--uui-color-surface,#fff)
        );
        border: 1px solid
          var(--uui-checkbox-border-color, var(--uui-color-border-standalone,#c2c2c2));
        font-size: calc(var(--uui-checkbox-size) * 0.7);
      }
      label:hover input:not([disabled]) + #ticker {
        border-color: var(
          --uui-checkbox-border-color-hover,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
        background-color: var(
          --uui-checkbox-background-color-hover,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
      }
      label:focus #ticker {
        border-color: var(
          --uui-checkbox-border-color-focus,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
        background-color: var(
          --uui-checkbox-background-color-focus,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
      }
      input:checked:not([disabled]) + #ticker,
      input:indeterminate:not([disabled]) + #ticker {
        border-color: var(--uui-color-selected,#3544b1);
      }

      label:hover input:checked:not([disabled]) + #ticker,
      label:hover input:indeterminate:not([disabled]) + #ticker {
        border-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      label:focus input:checked + #ticker,
      label:focus input:indeterminate + #ticker {
        border-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      #icon-check {
        position: absolute;
        vertical-align: middle;
        width: 1em;
        height: 1em;
        line-height: 0;
        transition:
          fill 120ms,
          opacity 120ms;
        color: var(--uui-color-selected-contrast,#fff);
        opacity: 0;
      }

      #ticker::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        border-radius: calc(
          var(--uui-checkbox-border-radius, var(--uui-border-radius,3px)) * 0.5
        );
        background-color: var(--uui-color-selected,#3544b1);
        transition:
          transform 120ms ease,
          opacity 120ms,
          background-color 120ms;
        transform: scale(0);
        opacity: 0;
      }
      label:hover input:checked:not([disabled]) + #ticker::before,
      label:hover input:indeterminate:not([disabled]) + #ticker::before {
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      input:checked + #ticker::before,
      input:indeterminate + #ticker::before {
        transform: scale(1);
        opacity: 1;
      }
      input:checked + #ticker #icon-check,
      input:indeterminate + #ticker #icon-check {
        opacity: 1;
      }
      label:focus input:checked + #ticker,
      label:focus input:indeterminate + #ticker {
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      input:focus + #ticker {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }

      :host(:not([disabled], [readonly]))
        label:active
        input:checked
        + #ticker::before {
        /** Stretch when mouse down */
        transform: scale(0.9);
      }

      :host(:not([disabled], [readonly]))
        label:active
        input:indeterminate
        + #ticker::before {
        /** Stretch when mouse down */
        transform: scale(0.9);
      }

      :host(:not([pristine]):invalid) #ticker,
      :host(:not([pristine]):invalid) label:hover #ticker,
      :host(:not([pristine]):invalid) label:hover input:checked:not([disabled]) + #ticker,
      :host(:not([pristine]):invalid) label:hover input:indeterminate:not([disabled]) + #ticker,
      :host(:not([pristine]):invalid) label:focus input:checked + #ticker,
      :host(:not([pristine]):invalid) label:focus input:indeterminate + #ticker,
      /* polyfill support */
      :host(:not([pristine])[internals-invalid]) #ticker,
      :host(:not([pristine])[internals-invalid]) label:hover #ticker,
      :host(:not([pristine])[internals-invalid]) label:hover input:checked:not([disabled]) + #ticker,
      :host(:not([pristine])[internals-invalid]) label:hover input:indeterminate:not([disabled]) + #ticker,
      :host(:not([pristine])[internals-invalid]) label:focus input:checked + #ticker,
      :host(:not([pristine])[internals-invalid]) label:focus input:indeterminate + #ticker {
        border: 1px solid var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }

      :host([disabled]) #ticker {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
      :host([disabled]) input:checked + #ticker {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
      :host([disabled]) input:indeterminate + #ticker {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
      :host([disabled]) #ticker::before {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
      :host([disabled]) #ticker #icon-check {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) label:active #ticker {
        animation: ${vs};
      }
      :host([disabled]) input:checked + #ticker #icon-check,
      :host([disabled]) input:indeterminate + #ticker #icon-check {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
    `
];
Io = Rd([
  d("uui-checkbox")
], Io);
class Yr extends O {
  static {
    this.OPEN = "open";
  }
}
var Fd = Object.defineProperty, Wd = Object.getOwnPropertyDescriptor, ji = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Wd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Fd(t, i, r), r;
};
let J = class extends hs(
  Ti(v)
) {
  constructor() {
    super(...arguments), this.disabled = !1, this.error = !1;
  }
  // This is deprecated - use href instead
  handleOpenClick(e) {
    this.disabled || (e.stopPropagation(), this.dispatchEvent(new Yr(Yr.OPEN)));
  }
  // This is deprecated - use href instead
  handleOpenKeydown(e) {
    this.disabled || e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), this.dispatchEvent(new Yr(Yr.OPEN)));
  }
  renderCheckbox() {
    if (this.selectable)
      return l`
      <uui-checkbox
        id="select-checkbox"
        label="select"
        tabindex="-1"
        ?checked=${this.selected}
        @click=${(e) => e.stopPropagation()}
        @change=${() => this.click()}>
      </uui-checkbox>
    `;
  }
  render() {
    return l`<slot id="open-part"></slot>
      <div id="select-border"></div>`;
  }
};
J.styles = [
  Nr,
  p`
      :host {
        position: relative;
        display: flex;
        width: 100%;
        justify-content: center;
        box-sizing: border-box;
        box-shadow: var(--uui-shadow-depth-1,0 1px 3px rgba(0,0,0,0.12) , 0 1px 2px rgba(0,0,0,0.24));
        border-radius: var(--uui-border-radius,3px);
        min-height: var(--uui-layout-medium);
        background-color: var(--uui-color-surface,#fff);
        --uui-card-border-width: 3px;
        transition: box-shadow 100ms ease-out;
      }

      :host([selectable]:focus-visible) {
        outline-color: var(--uui-color-focus,#3879ff);
        outline-width: var(--uui-card-border-width);
        outline-style: solid;
        outline-offset: var(--uui-card-border-width);
      }

      :host() * {
        /* TODO: implement globally shared outline style */
        outline-color: var(--uui-color-focus,#3879ff);
      }

      :host([error])::before {
        content: '';
        position: absolute;
        pointer-events: none;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
        box-sizing: border-box;
        border: var(--uui-card-border-width) solid var(--uui-color-invalid,#c31d4c);
        border-radius: var(--uui-border-radius,3px);
      }

      button {
        font-size: inherit;
        font-family: inherit;
        border: 0;
        padding: 0;
        margin: 0 0 1px 0;
        background-color: transparent;
        text-align: left;
        color: var(--uui-color-text,#060606);
      }

      a {
        text-decoration: none;
        color: inherit;
        line-height: initial;
      }

      button:focus,
      a:focus {
        outline-color: var(--uui-color-focus,#3879ff);
        outline-width: var(--uui-card-border-width);
        outline-style: solid;
        outline-offset: var(--uui-card-border-width);
        border-radius: var(--uui-border-radius,3px);
      }

      :host([selectable]) {
        cursor: pointer;
      }
      :host([selectable]) #select-border {
        position: absolute;
        z-index: 2;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        pointer-events: none;
        opacity: 0;
        transition: opacity 120ms;
      }
      :host([selectable]) #select-border::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        border: 2px solid var(--uui-color-selected,#3544b1);
        border-radius: calc(var(--uui-border-radius,3px) + 2px);
        box-shadow:
          0 0 4px 0 var(--uui-color-selected,#3544b1),
          inset 0 0 2px 0 var(--uui-color-selected,#3544b1);
      }
      :host([selected]) #select-border {
        opacity: 1;
      }
      :host([selectable]:not([selected]):hover) #select-border {
        opacity: 0.33;
      }
      :host([selectable][selected]:hover) #select-border {
        opacity: 0.8;
      }

      :host([selectable]:not([selected])) #open-part:hover + #select-border {
        opacity: 0;
      }
      :host([selectable][selected]) #open-part:hover + #select-border {
        opacity: 1;
      }

      :host([selectable]:not([selected]):hover) #select-border::after {
        animation: not-selected--hover 1.2s infinite;
      }
      @keyframes not-selected--hover {
        0%,
        100% {
          opacity: 0.66;
        }
        50% {
          opacity: 1;
        }
      }

      :host([selectable][selected]:hover) #select-border::after {
        animation: selected--hover 1.4s infinite;
      }
      @keyframes selected--hover {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.66;
        }
      }
      :host([selectable]) #open-part:hover + #select-border::after {
        animation: none;
      }

      :host([select-only]) *,
      :host([select-only]) ::slotted(*) {
        pointer-events: none;
      }

      :host([disabled]) {
        background: var(--uui-color-disabled,#f3f3f5);
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      #select-checkbox {
        position: absolute;
        top: var(--uui-size-4,12px);
        left: var(--uui-size-4,12px);
        opacity: 0;
        transition: opacity 120ms;
        z-index: 3;
      }
      :host(:focus) #select-checkbox,
      :host(:focus-within) #select-checkbox,
      :host(:hover) #select-checkbox,
      #select-checkbox[checked] {
        opacity: 1;
      }
    `
];
ji([
  a({ type: Boolean, reflect: !0, attribute: "disabled" })
], J.prototype, "disabled", 2);
ji([
  a({ type: Boolean, reflect: !0 })
], J.prototype, "error", 2);
ji([
  a({ type: String })
], J.prototype, "href", 2);
ji([
  a({ type: String })
], J.prototype, "target", 2);
ji([
  a({ type: String })
], J.prototype, "rel", 2);
J = ji([
  d("uui-card")
], J);
var Gd = Object.defineProperty, qd = Object.getOwnPropertyDescriptor, cu = (e) => {
  throw TypeError(e);
}, gs = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? qd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Gd(t, i, r), r;
}, Kd = (e, t, i) => t.has(e) || cu("Cannot " + i), Xd = (e, t, i) => t.has(e) ? cu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), pr = (e, t, i) => (Kd(e, t, "access private method"), i), Gt, hu, du, pu, ra;
let Pi = class extends J {
  constructor() {
    super(...arguments), Xd(this, Gt), this.name = "";
  }
  get background() {
  }
  set background(e) {
    this.style.backgroundColor = e ?? "";
  }
  render() {
    return l`
      ${pr(this, Gt, pu).call(this)}
      ${this.href ? pr(this, Gt, du).call(this) : pr(this, Gt, hu).call(this)}
      <!-- Select border must be right after #open-part -->
      <div id="select-border"></div>
      ${this.selectable ? this.renderCheckbox() : C}
      <slot name="tag"></slot>
      <slot name="actions"></slot>
    `;
  }
};
Gt = /* @__PURE__ */ new WeakSet();
hu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0;
  return l`
      <button
        id="open-part"
        class="uui-text"
        tabindex=${g(e)}
        @click=${this.handleOpenClick}
        @keydown=${this.handleOpenKeydown}>
        ${pr(this, Gt, ra).call(this)}
      </button>
    `;
};
du = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0, t = this.target === "_blank" ? "noopener noreferrer" : void 0;
  return l`
      <a
        id="open-part"
        class="uui-text"
        tabindex=${g(e)}
        href=${g(this.disabled ? void 0 : this.href)}
        target=${g(this.target || void 0)}
        rel=${g(this.rel || t)}>
        ${pr(this, Gt, ra).call(this)}
      </a>
    `;
};
pu = function() {
  return l`<div id="portrait">
      <slot></slot>
    </div> `;
};
ra = function() {
  return l`
      <div id="content">
        <span title="${this.name}" id="name">${this.name}</span>
        <small title="${g(this.description)}">${this.description}<slot name="description"></slot></small>
      </div></div>
    `;
};
Pi.styles = [
  ...J.styles,
  p`
      :host {
        background-color: var(--uui-color-surface-alt,#f3f3f5);
      }

      slot[name='tag'] {
        position: absolute;
        bottom: var(--uui-size-4,12px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;
        z-index: 2;
      }

      slot[name='actions'] {
        position: absolute;
        top: var(--uui-size-4,12px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;
        z-index: 2;
        opacity: 0;
        transition: opacity 120ms;
      }
      :host(:focus) slot[name='actions'],
      :host(:focus-within) slot[name='actions'],
      :host(:hover) slot[name='actions'] {
        opacity: 1;
      }

      #portrait {
        display: flex;
        justify-content: center;
        min-height: 150px;
        max-height: 150px;
        width: 100%;
        margin-bottom: var(--uui-size-layout-2,30px);
      }

      slot:not([name])::slotted(*) {
        align-self: center;
        border-radius: var(--uui-border-radius,3px);
        object-fit: cover;
        max-width: 100%;
        max-height: 100%;
        font-size: var(--uui-size-8,24px);
      }

      #open-part {
        position: absolute;
        z-index: 1;
        inset: 0;
        color: var(--uui-color-interactive,#1b264f);
        border: none;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }

      :host([disabled]) #open-part {
        pointer-events: none;
        background: var(--uui-color-disabled,#f3f3f5);
        color: var(--uui-color-contrast-disabled);
      }

      #open-part:hover {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      #open-part:hover #name {
        text-decoration: underline;
      }
      #open-part #name,
      #open-part small {
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        overflow-wrap: anywhere;
      }

      :host([image]:not([image=''])) #open-part {
        transition: opacity 0.5s 0.5s;
        opacity: 0;
      }

      #content {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        font-family: inherit;
        font-size: var(--uui-type-small-size,12px);
        box-sizing: border-box;
        text-align: left;
        word-break: break-word;
        padding-top: var(--uui-size-space-3,9px);
      }

      #content::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        border-top: 1px solid var(--uui-color-divider,#f6f6f7);
        border-radius: 0 0 var(--uui-border-radius,3px) var(--uui-border-radius,3px);
        background-color: var(--uui-color-surface,#fff);
        pointer-events: none;
        opacity: 0.96;
      }

      :host(:focus) slot[name='actions'],
      :host(:focus-within) slot[name='actions'],
      :host(:hover) slot[name='actions'] {
        opacity: 1;
      }

      :host(
          [image]:not([image='']):hover,
          [image]:not([image='']):focus,
          [image]:not([image='']):focus-within,
          [selected][image]:not([image='']),
          [error][image]:not([image=''])
        )
        #open-part {
        opacity: 1;
        transition-duration: 120ms;
        transition-delay: 0s;
      }

      :host([selectable]) #open-part {
        inset: var(--uui-size-space-3,9px) var(--uui-size-space-4,12px);
      }
      :host(:not([selectable])) #content {
        padding: var(--uui-size-space-3,9px) var(--uui-size-space-4,12px);
      }
      :host([selectable]) #content::before {
        inset: calc(var(--uui-size-space-3,9px) * -1)
          calc(var(--uui-size-space-4,12px) * -1);
        top: 0;
      }
    `
];
gs([
  a({ type: String })
], Pi.prototype, "name", 2);
gs([
  a({ type: String })
], Pi.prototype, "description", 2);
gs([
  a({ type: String, attribute: "background" })
], Pi.prototype, "background", 1);
Pi = gs([
  d("uui-card-block-type")
], Pi);
var Yd = Object.defineProperty, Zd = Object.getOwnPropertyDescriptor, vu = (e) => {
  throw TypeError(e);
}, ms = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Zd(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Yd(t, i, r), r;
}, Qd = (e, t, i) => t.has(e) || vu("Cannot " + i), Jd = (e, t, i) => t.has(e) ? vu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Ao = (e, t, i) => (Qd(e, t, "access private method"), i), gi, oa, fu, bu;
let Si = class extends J {
  constructor() {
    super(...arguments), Jd(this, gi), this.name = "", this.detail = "", this._iconSlotHasContent = !1, this.fallbackIcon = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    id="icon">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  </svg>`;
  }
  _onSlotIconChange(e) {
    this._iconSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
  }
  _renderFallbackIcon() {
    return y(this, "uui-icon"), l`<uui-icon .svg="${this.fallbackIcon}"></uui-icon>`;
  }
  renderDetail() {
    return l`<small id="detail"
        >${this.detail}<slot name="detail"></slot></small
      ><slot id="default"></slot>`;
  }
  render() {
    return l`
      ${this.href ? Ao(this, gi, bu).call(this) : Ao(this, gi, fu).call(this)}
      <!-- Select border must be right after #open-part -->
      <div id="select-border"></div>
      ${this.selectable ? this.renderCheckbox() : C}
      <slot name="tag"></slot>
      <slot name="actions"></slot>
    `;
  }
};
gi = /* @__PURE__ */ new WeakSet();
oa = function() {
  return l`
      <span id="content" class="uui-text">
        <span id="item">
          <span id="icon">
            <slot name="icon" @slotchange=${this._onSlotIconChange}></slot>
            ${this._iconSlotHasContent === !1 ? this._renderFallbackIcon() : ""}
          </span>
          <div title="${this.name}" id="name">
            ${this.name}<slot name="name"></slot>
          </div>
        </span>
        ${this.renderDetail()}
      </span>
    `;
};
fu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0;
  return l`
      <button
        id="open-part"
        tabindex=${g(e)}
        @click=${this.handleOpenClick}
        @keydown=${this.handleOpenKeydown}>
        ${Ao(this, gi, oa).call(this)}
      </button>
    `;
};
bu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0, t = this.target === "_blank" ? "noopener noreferrer" : void 0;
  return l`
      <a
        id="open-part"
        tabindex=${g(e)}
        href=${g(this.disabled ? void 0 : this.href)}
        target=${g(this.target || void 0)}
        rel=${g(this.rel || t)}>
        ${Ao(this, gi, oa).call(this)}
      </a>
    `;
};
Si.styles = [
  ...J.styles,
  p`
      :host {
        min-width: 250px;
        flex-direction: column;
        justify-content: space-between;
      }

      slot[name='tag'] {
        position: absolute;
        bottom: var(--uui-size-4,12px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;
      }

      slot[name='actions'] {
        position: absolute;
        top: var(--uui-size-4,12px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;

        opacity: 0;
        transition: opacity 120ms;
      }
      :host(:focus) slot[name='actions'],
      :host(:focus-within) slot[name='actions'],
      :host(:hover) slot[name='actions'] {
        opacity: 1;
      }

      slot:not([name]) {
        display: block;
        margin: var(--uui-size-1,3px);
        margin-top: var(--uui-size-3,9px);
      }

      slot:not([name])::slotted(*) {
        font-size: var(--uui-type-small-size,12px);
        line-height: calc(2 * var(--uui-size-3,9px));
      }

      #open-part {
        display: flex;
        position: relative;
        align-items: center;
        cursor: pointer;
        flex-grow: 1;
        padding: var(--uui-size-space-4,12px) var(--uui-size-space-5,18px);
      }

      #open-part #name {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        overflow-wrap: anywhere;
      }

      #content {
        align-self: stretch;
        display: flex;
        flex-direction: column;
      }

      #item {
        position: relative;
        display: flex;
        align-self: stretch;
        line-height: normal;
        align-items: center;
        margin-top: var(--uui-size-1,3px);
      }

      #icon {
        font-size: 1.2em;
        margin-right: var(--uui-size-1,3px);
      }

      :host([selectable]) #open-part {
        padding: 0;
        margin: var(--uui-size-space-4,12px) var(--uui-size-space-5,18px);
      }

      :host([disabled]) #name {
        pointer-events: none;
      }

      :host(:not([disabled])) #open-part:hover #icon {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      :host(:not([disabled])) #open-part:hover #name {
        text-decoration: underline;
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      :host(:not([disabled])) #open-part:hover #detail {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      :host(:not([disabled])) #open-part:hover #default {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }

      #select-checkbox {
        top: var(--uui-size-5,15px);
        left: var(--uui-size-6,18px);
      }
    `
];
ms([
  a({ type: String })
], Si.prototype, "name", 2);
ms([
  a({ type: String })
], Si.prototype, "detail", 2);
ms([
  m()
], Si.prototype, "_iconSlotHasContent", 2);
Si = ms([
  d("uui-card-content-node")
], Si);
var ep = Object.defineProperty, tp = Object.getOwnPropertyDescriptor, gu = (e) => {
  throw TypeError(e);
}, Br = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? tp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ep(t, i, r), r;
}, ip = (e, t, i) => t.has(e) || gu("Cannot " + i), rp = (e, t, i) => t.has(e) ? gu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Uo = (e, t, i) => (ip(e, t, "access private method"), i), mi, mu, _u, sa;
let Xt = class extends J {
  constructor() {
    super(...arguments), rp(this, mi), this.name = "", this.fileExt = "", this.hasPreview = !1;
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-symbol-folder"), y(this, "uui-symbol-file");
  }
  queryPreviews(e) {
    this.hasPreview = e.composedPath()[0].assignedElements({
      flatten: !0
    }).length > 0;
  }
  renderMedia() {
    return this.hasPreview === !0 ? "" : this.fileExt === "" ? l`<uui-symbol-folder id="entity-symbol"></uui-symbol-folder>` : l`<uui-symbol-file
      id="entity-symbol"
      type="${this.fileExt}"></uui-symbol-file>`;
  }
  render() {
    return l` ${this.renderMedia()}
      <slot @slotchange=${this.queryPreviews}></slot>
      ${this.href ? Uo(this, mi, _u).call(this) : Uo(this, mi, mu).call(this)}
      <!-- Select border must be right after .open-part -->
      <div id="select-border"></div>
      ${this.selectable ? this.renderCheckbox() : C}
      <slot name="tag"></slot>
      <slot name="actions"></slot>`;
  }
};
mi = /* @__PURE__ */ new WeakSet();
mu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0;
  return l`
      <button
        id="open-part"
        tabindex=${g(e)}
        @click=${this.handleOpenClick}
        @keydown=${this.handleOpenKeydown}>
        ${Uo(this, mi, sa).call(this)}
      </button>
    `;
};
_u = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0, t = this.target === "_blank" ? "noopener noreferrer" : void 0;
  return l`
      <a
        id="open-part"
        tabindex=${g(e)}
        href=${g(this.disabled ? void 0 : this.href)}
        target=${g(this.target || void 0)}
        rel=${g(this.rel || t)}>
        ${Uo(this, mi, sa).call(this)}
      </a>
    `;
};
sa = function() {
  return l`
      <div id="content" class="uui-text">
        <!--
        TODO: Implement info box when pop-out is ready
        -->
        <span id="name" title="${this.name}">${this.name}</span>
        <small id="detail">${this.detail}<slot name="detail"></slot></small>
      </div>
    `;
};
Xt.styles = [
  ...J.styles,
  p`
      #entity-symbol {
        align-self: center;
        width: 60%;
        margin-bottom: var(--uui-size-layout-1,24px);
        padding: var(--uui-size-space-6,24px);
      }

      slot[name='tag'] {
        position: absolute;
        bottom: var(--uui-size-2,6px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;
        z-index: 2;
      }

      slot[name='actions'] {
        position: absolute;
        top: var(--uui-size-4,12px);
        right: var(--uui-size-4,12px);
        display: flex;
        justify-content: right;
        z-index: 2;
        opacity: 0;
        transition: opacity 120ms;
      }
      :host(:focus) slot[name='actions'],
      :host(:focus-within) slot[name='actions'],
      :host(:hover) slot[name='actions'] {
        opacity: 1;
      }

      slot:not([name])::slotted(*) {
        align-self: center;
        border-radius: var(--uui-border-radius,3px);
        object-fit: cover;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      #open-part {
        position: absolute;
        z-index: 1;
        inset: 0;
        color: var(--uui-color-interactive,#1b264f);
        border: none;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }

      :host([disabled]) #open-part {
        pointer-events: none;
        color: var(--uui-color-contrast-disabled);
      }

      #open-part:hover {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      #open-part:hover #name {
        text-decoration: underline;
      }

      #open-part #name {
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        overflow-wrap: anywhere;
      }

      :host([image]:not([image=''])) #open-part {
        transition: opacity 0.5s 0.5s;
        opacity: 0;
      }

      #content {
        position: relative;
        display: flex;
        flex-direction: column;
        font-family: inherit;
        box-sizing: border-box;
        text-align: left;
        word-break: break-word;
        padding-top: var(--uui-size-space-3,9px);
      }

      #content::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        border-top: 1px solid var(--uui-color-divider,#f6f6f7);
        border-radius: 0 0 var(--uui-border-radius,3px) var(--uui-border-radius,3px);
        background-color: var(--uui-color-surface,#fff);
        pointer-events: none;
        opacity: 0.96;
      }

      #detail {
        opacity: 0.6;
      }

      :host(
          [image]:not([image='']):hover,
          [image]:not([image='']):focus,
          [image]:not([image='']):focus-within,
          [selected][image]:not([image='']),
          [error][image]:not([image=''])
        )
        #open-part {
        opacity: 1;
        transition-duration: 120ms;
        transition-delay: 0s;
      }

      :host([selectable]) #open-part {
        inset: var(--uui-size-space-3,9px) var(--uui-size-space-4,12px);
      }
      :host(:not([selectable])) #content {
        padding: var(--uui-size-space-3,9px) var(--uui-size-space-4,12px);
      }
      :host([selectable]) #content::before {
        inset: calc(var(--uui-size-space-3,9px) * -1)
          calc(var(--uui-size-space-4,12px) * -1);
        top: 0;
      }

      /*
      #info-icon {
        margin-right: var(--uui-size-2);
        display: flex;
        height: var(--uui-size-8);
      }
      */
    `
];
Br([
  a({ type: String })
], Xt.prototype, "name", 2);
Br([
  a({ type: String })
], Xt.prototype, "detail", 2);
Br([
  a({ type: String, attribute: "file-ext" })
], Xt.prototype, "fileExt", 2);
Br([
  m()
], Xt.prototype, "hasPreview", 2);
Xt = Br([
  d("uui-card-media")
], Xt);
var op = Object.defineProperty, sp = Object.getOwnPropertyDescriptor, yu = (e) => {
  throw TypeError(e);
}, na = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? sp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && op(t, i, r), r;
}, np = (e, t, i) => t.has(e) || yu("Cannot " + i), ap = (e, t, i) => t.has(e) ? yu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), zo = (e, t, i) => (np(e, t, "access private method"), i), _i, wu, xu, aa;
let Er = class extends J {
  constructor() {
    super(...arguments), ap(this, _i), this.name = "", this._avatarSlotHasContent = !1, this._avatarSlotChanged = (e) => {
      this._avatarSlotHasContent = od(e.target);
    };
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-avatar");
  }
  render() {
    return l`
      ${this.href ? zo(this, _i, xu).call(this) : zo(this, _i, wu).call(this)}
      <!-- Select border must be right after #open-part -->
      <div id="select-border"></div>
      ${this.selectable ? this.renderCheckbox() : C}
      <slot name="tag"></slot>
      <slot name="actions"></slot>
    `;
  }
};
_i = /* @__PURE__ */ new WeakSet();
wu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0;
  return l`
      <div
        id="open-part"
        tabindex=${g(e)}
        @click=${this.handleOpenClick}
        @keydown=${this.handleOpenKeydown}>
        ${zo(this, _i, aa).call(this)}
      </div>
    `;
};
xu = function() {
  const e = this.disabled ? void 0 : this.selectOnly ? -1 : 0, t = this.target === "_blank" ? "noopener noreferrer" : void 0;
  return l`
      <a
        id="open-part"
        tabindex=${g(e)}
        href=${g(this.disabled ? void 0 : this.href)}
        target=${g(this.target || void 0)}
        rel=${g(this.rel || t)}>
        ${zo(this, _i, aa).call(this)}
      </a>
    `;
};
aa = function() {
  return l`
      <div id="content">
        ${this._avatarSlotHasContent ? C : l`<uui-avatar
              class="avatar"
              name=${this.name}
              size="m"></uui-avatar>`}
        <slot
          name="avatar"
          class="avatar"
          @slotchange=${this._avatarSlotChanged}></slot>
        <span title="${this.name}">${this.name}</span>
        <slot></slot>
      </div>
    `;
};
Er.styles = [
  ...J.styles,
  p`
      :host {
        min-width: 250px;
      }

      slot:not([name])::slotted(*) {
        font-size: var(--uui-type-small-size,12px);
        line-height: var(--uui-size-6,18px);
      }

      ::slotted(*) {
        text-align: center;
      }

      slot[name='tag'] {
        position: absolute;
        bottom: var(--uui-size-space-4,12px);
        right: var(--uui-size-space-4,12px);
        display: flex;
        justify-content: right;
      }

      slot[name='actions'] {
        position: absolute;
        top: var(--uui-size-space-4,12px);
        right: var(--uui-size-space-4,12px);
        display: flex;
        justify-content: right;

        opacity: 0;
        transition: opacity 120ms;
      }
      :host(:focus) slot[name='actions'],
      :host(:focus-within) slot[name='actions'],
      :host(:hover) slot[name='actions'] {
        opacity: 1;
      }

      #open-part {
        cursor: pointer;
        flex-grow: 1;
        padding: var(--uui-size-space-5,18px) var(--uui-size-space-4,12px);
      }

      :host([disabled]) #open-part {
        pointer-events: none;
      }

      #open-part:hover #content {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      #open-part:hover #content > span {
        text-decoration: underline;
      }

      :host([selectable]) #open-part {
        padding: 0;
        margin: var(--uui-size-space-5,18px) var(--uui-size-space-4,12px);
      }

      #content {
        display: flex;
        flex-direction: column;
        position: relative;
        align-items: center;
        margin: 0 0 3px 0;
        height: 100%;
      }

      #content > span {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        vertical-align: center;
        margin-top: 3px;
        font-weight: 700;
        overflow-wrap: anywhere;
      }

      .avatar {
        font-size: 1.5em;
        margin-top: var(--uui-size-space-1,3px);
        margin-bottom: var(--uui-size-space-2,6px);
      }
    `
];
na([
  a({ type: String })
], Er.prototype, "name", 2);
na([
  m()
], Er.prototype, "_avatarSlotHasContent", 2);
Er = na([
  d("uui-card-user")
], Er);
var lp = Object.defineProperty, up = Object.getOwnPropertyDescriptor, $u = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? up(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && lp(t, i, r), r;
};
let Mo = class extends v {
  constructor() {
    super(), this.open = !1, console.error(
      "´uui-caret´ is deprecated, please use ´uui-symbol-expand´ or ´uui-symbol-sort´"
    );
  }
  render() {
    return l`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="m4 9 8 8 8-8"></path>
    </svg>`;
  }
};
Mo.styles = [
  p`
      :host {
        display: inline-block;
        width: 12px;
        vertical-align: middle;
      }

      svg {
        transform-origin: 50% 50%;
        transition: transform 100ms cubic-bezier(0.1, 0, 0.9, 1);

      :host([open]) svg {
        transform: rotate(180deg);
      }
    `
];
$u([
  a({ type: Boolean, reflect: !0 })
], Mo.prototype, "open", 2);
Mo = $u([
  d("uui-caret")
], Mo);
const nn = Vi(class extends Bi {
  constructor(e) {
    if (super(e), e.type !== xe.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(e) {
    return " " + Object.keys(e).filter(((t) => e[t])).join(" ") + " ";
  }
  update(e, [t]) {
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter(((o) => o !== ""))));
      for (const o in t) t[o] && !this.nt?.has(o) && this.st.add(o);
      return this.render(t);
    }
    const i = e.element.classList;
    for (const o of this.st) o in t || (i.remove(o), this.st.delete(o));
    for (const o in t) {
      const r = !!t[o];
      r === this.st.has(o) || this.nt?.has(o) || (r ? (i.add(o), this.st.add(o)) : (i.remove(o), this.st.delete(o)));
    }
    return ne;
  }
});
var cp = { grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) }, Ke = function(e) {
  return typeof e == "string" ? e.length > 0 : typeof e == "number";
}, F = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = Math.pow(10, t)), Math.round(i * e) / i + 0;
}, ve = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = 1), e > i ? i : e > t ? e : t;
}, ku = function(e) {
  return (e = isFinite(e) ? e % 360 : 0) > 0 ? e : e + 360;
}, Ya = function(e) {
  return { r: ve(e.r, 0, 255), g: ve(e.g, 0, 255), b: ve(e.b, 0, 255), a: ve(e.a) };
}, zs = function(e) {
  return { r: F(e.r), g: F(e.g), b: F(e.b), a: F(e.a, 3) };
}, hp = /^#([0-9a-f]{3,8})$/i, Zr = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, Cu = function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = Math.max(t, i, o), n = s - Math.min(t, i, o), u = n ? s === t ? (i - o) / n : s === i ? 2 + (o - t) / n : 4 + (t - i) / n : 0;
  return { h: 60 * (u < 0 ? u + 6 : u), s: s ? n / s * 100 : 0, v: s / 255 * 100, a: r };
}, Eu = function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a;
  t = t / 360 * 6, i /= 100, o /= 100;
  var s = Math.floor(t), n = o * (1 - i), u = o * (1 - (t - s) * i), c = o * (1 - (1 - t + s) * i), h = s % 6;
  return { r: 255 * [o, u, n, n, c, o][h], g: 255 * [c, o, o, u, n, n][h], b: 255 * [n, n, c, o, o, u][h], a: r };
}, Za = function(e) {
  return { h: ku(e.h), s: ve(e.s, 0, 100), l: ve(e.l, 0, 100), a: ve(e.a) };
}, Qa = function(e) {
  return { h: F(e.h), s: F(e.s), l: F(e.l), a: F(e.a, 3) };
}, Ja = function(e) {
  return Eu((i = (t = e).s, { h: t.h, s: (i *= ((o = t.l) < 50 ? o : 100 - o) / 100) > 0 ? 2 * i / (o + i) * 100 : 0, v: o + i, a: t.a }));
  var t, i, o;
}, vr = function(e) {
  return { h: (t = Cu(e)).h, s: (r = (200 - (i = t.s)) * (o = t.v) / 100) > 0 && r < 200 ? i * o / 100 / (r <= 100 ? r : 200 - r) * 100 : 0, l: r / 2, a: t.a };
  var t, i, o, r;
}, dp = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, pp = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, vp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, fp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, el = { string: [[function(e) {
  var t = hp.exec(e);
  return t ? (e = t[1]).length <= 4 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? F(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : e.length === 6 || e.length === 8 ? { r: parseInt(e.substr(0, 2), 16), g: parseInt(e.substr(2, 2), 16), b: parseInt(e.substr(4, 2), 16), a: e.length === 8 ? F(parseInt(e.substr(6, 2), 16) / 255, 2) : 1 } : null : null;
}, "hex"], [function(e) {
  var t = vp.exec(e) || fp.exec(e);
  return t ? t[2] !== t[4] || t[4] !== t[6] ? null : Ya({ r: Number(t[1]) / (t[2] ? 100 / 255 : 1), g: Number(t[3]) / (t[4] ? 100 / 255 : 1), b: Number(t[5]) / (t[6] ? 100 / 255 : 1), a: t[7] === void 0 ? 1 : Number(t[7]) / (t[8] ? 100 : 1) }) : null;
}, "rgb"], [function(e) {
  var t = dp.exec(e) || pp.exec(e);
  if (!t) return null;
  var i, o, r = Za({ h: (i = t[1], o = t[2], o === void 0 && (o = "deg"), Number(i) * (cp[o] || 1)), s: Number(t[3]), l: Number(t[4]), a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1) });
  return Ja(r);
}, "hsl"]], object: [[function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = r === void 0 ? 1 : r;
  return Ke(t) && Ke(i) && Ke(o) ? Ya({ r: Number(t), g: Number(i), b: Number(o), a: Number(s) }) : null;
}, "rgb"], [function(e) {
  var t = e.h, i = e.s, o = e.l, r = e.a, s = r === void 0 ? 1 : r;
  if (!Ke(t) || !Ke(i) || !Ke(o)) return null;
  var n = Za({ h: Number(t), s: Number(i), l: Number(o), a: Number(s) });
  return Ja(n);
}, "hsl"], [function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a, s = r === void 0 ? 1 : r;
  if (!Ke(t) || !Ke(i) || !Ke(o)) return null;
  var n = (function(u) {
    return { h: ku(u.h), s: ve(u.s, 0, 100), v: ve(u.v, 0, 100), a: ve(u.a) };
  })({ h: Number(t), s: Number(i), v: Number(o), a: Number(s) });
  return Eu(n);
}, "hsv"]] }, tl = function(e, t) {
  for (var i = 0; i < t.length; i++) {
    var o = t[i][0](e);
    if (o) return [o, t[i][1]];
  }
  return [null, void 0];
}, bp = function(e) {
  return typeof e == "string" ? tl(e.trim(), el.string) : typeof e == "object" && e !== null ? tl(e, el.object) : [null, void 0];
}, Ms = function(e, t) {
  var i = vr(e);
  return { h: i.h, s: ve(i.s + 100 * t, 0, 100), l: i.l, a: i.a };
}, Ds = function(e) {
  return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255;
}, il = function(e, t) {
  var i = vr(e);
  return { h: i.h, s: i.s, l: ve(i.l + 100 * t, 0, 100), a: i.a };
}, rl = (function() {
  function e(t) {
    this.parsed = bp(t)[0], this.rgba = this.parsed || { r: 0, g: 0, b: 0, a: 1 };
  }
  return e.prototype.isValid = function() {
    return this.parsed !== null;
  }, e.prototype.brightness = function() {
    return F(Ds(this.rgba), 2);
  }, e.prototype.isDark = function() {
    return Ds(this.rgba) < 0.5;
  }, e.prototype.isLight = function() {
    return Ds(this.rgba) >= 0.5;
  }, e.prototype.toHex = function() {
    return t = zs(this.rgba), i = t.r, o = t.g, r = t.b, n = (s = t.a) < 1 ? Zr(F(255 * s)) : "", "#" + Zr(i) + Zr(o) + Zr(r) + n;
    var t, i, o, r, s, n;
  }, e.prototype.toRgb = function() {
    return zs(this.rgba);
  }, e.prototype.toRgbString = function() {
    return t = zs(this.rgba), i = t.r, o = t.g, r = t.b, (s = t.a) < 1 ? "rgba(" + i + ", " + o + ", " + r + ", " + s + ")" : "rgb(" + i + ", " + o + ", " + r + ")";
    var t, i, o, r, s;
  }, e.prototype.toHsl = function() {
    return Qa(vr(this.rgba));
  }, e.prototype.toHslString = function() {
    return t = Qa(vr(this.rgba)), i = t.h, o = t.s, r = t.l, (s = t.a) < 1 ? "hsla(" + i + ", " + o + "%, " + r + "%, " + s + ")" : "hsl(" + i + ", " + o + "%, " + r + "%)";
    var t, i, o, r, s;
  }, e.prototype.toHsv = function() {
    return t = Cu(this.rgba), { h: F(t.h), s: F(t.s), v: F(t.v), a: F(t.a, 3) };
    var t;
  }, e.prototype.invert = function() {
    return de({ r: 255 - (t = this.rgba).r, g: 255 - t.g, b: 255 - t.b, a: t.a });
    var t;
  }, e.prototype.saturate = function(t) {
    return t === void 0 && (t = 0.1), de(Ms(this.rgba, t));
  }, e.prototype.desaturate = function(t) {
    return t === void 0 && (t = 0.1), de(Ms(this.rgba, -t));
  }, e.prototype.grayscale = function() {
    return de(Ms(this.rgba, -1));
  }, e.prototype.lighten = function(t) {
    return t === void 0 && (t = 0.1), de(il(this.rgba, t));
  }, e.prototype.darken = function(t) {
    return t === void 0 && (t = 0.1), de(il(this.rgba, -t));
  }, e.prototype.rotate = function(t) {
    return t === void 0 && (t = 15), this.hue(this.hue() + t);
  }, e.prototype.alpha = function(t) {
    return typeof t == "number" ? de({ r: (i = this.rgba).r, g: i.g, b: i.b, a: t }) : F(this.rgba.a, 3);
    var i;
  }, e.prototype.hue = function(t) {
    var i = vr(this.rgba);
    return typeof t == "number" ? de({ h: t, s: i.s, l: i.l, a: i.a }) : F(i.h);
  }, e.prototype.isEqual = function(t) {
    return this.toHex() === de(t).toHex();
  }, e;
})(), de = function(e) {
  return e instanceof rl ? e : new rl(e);
};
class ol extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var gp = Object.defineProperty, mp = Object.getOwnPropertyDescriptor, Fe = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? mp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && gp(t, i, r), r;
};
let ge = class extends v {
  constructor() {
    super(...arguments), this.isDraggingGridHandle = !1, this.disabled = !1, this.readonly = !1, this.hue = 0, this.saturation = 0, this.lightness = 0, this.brightness = 0, this.alpha = 100, this._value = "#000";
  }
  get value() {
    return this._value;
  }
  set value(e) {
    const t = this._value;
    this._value = e, this.requestUpdate("value", t);
    try {
      const i = de(e);
      if (i.isValid()) {
        const { h: o, s: r, l: s, a: n } = i.toHsl();
        o !== 0 && (this.hue = o), this.lightness = s, this.saturation = r, this.brightness = this.getBrightness(s), this.alpha = n * 100;
      }
    } catch (i) {
      console.error("Something went wrong parsing the color string.", i);
    }
  }
  handleGridDrag(e) {
    if (this.disabled || this.readonly) return;
    const t = this.shadowRoot.querySelector(".color-area"), i = t.querySelector(".color-area__handle"), { width: o, height: r } = t.getBoundingClientRect();
    i.focus(), e.preventDefault(), e.stopPropagation(), this.isDraggingGridHandle = !0, Gl(t, {
      onMove: (s, n) => {
        isNaN(s) || isNaN(n) || (this.saturation = U(s / o * 100, 0, 100), this.brightness = U(100 - n / r * 100, 0, 100), this.lightness = this.getLightness(this.brightness), this.syncValues());
      },
      onStop: () => this.isDraggingGridHandle = !1,
      initialEvent: e
    });
  }
  handleGridKeyDown(e) {
    if (this.disabled) return;
    const t = e.shiftKey ? 10 : 1;
    e.key === "ArrowLeft" && (e.preventDefault(), this.saturation = U(this.saturation - t, 0, 100), this.syncValues()), e.key === "ArrowRight" && (e.preventDefault(), this.saturation = U(this.saturation + t, 0, 100), this.syncValues()), e.key === "ArrowUp" && (e.preventDefault(), this.brightness = U(this.brightness + t, 0, 100), this.lightness = this.getLightness(this.brightness), this.syncValues()), e.key === "ArrowDown" && (e.preventDefault(), this.brightness = U(this.brightness - t, 0, 100), this.lightness = this.getLightness(this.brightness), this.syncValues());
  }
  getBrightness(e) {
    return U(-1 * (200 * e / (this.saturation - 200)), 0, 100);
  }
  getLightness(e) {
    return U(
      (200 - this.saturation) * e / 100 * 5 / 10,
      0,
      100
    );
  }
  syncValues() {
    const e = de({
      h: this.hue,
      s: this.saturation,
      l: this.lightness,
      a: this.alpha / 100
    });
    this._value = e.toRgbString(), this.dispatchEvent(new ol(ol.CHANGE));
  }
  /** Generates a hex string from HSL values. Hue must be 0-360. All other arguments must be 0-100. */
  getHexString(e, t, i, o = 100) {
    const r = de(
      `hsla(${e}, ${t}%, ${i}%, ${o / 100})`
    );
    return r.isValid() ? r.toHex() : "";
  }
  render() {
    const e = this.saturation, t = 100 - this.brightness;
    return l`
      <div
        part="grid"
        class="color-area"
        style=${at({
      backgroundColor: this.getHexString(this.hue, 100, 50)
    })}
        @mousedown=${this.handleGridDrag}
        @touchstart=${this.handleGridDrag}>
        <span
          part="grid-handle"
          class=${nn({
      "color-area__handle": !0,
      "color-area__handle--dragging": this.isDraggingGridHandle
    })}
          style=${at({
      top: `${t}%`,
      left: `${e}%`,
      backgroundColor: this.getHexString(
        this.hue,
        this.saturation,
        this.lightness,
        this.alpha
      )
    })}
          role="application"
          tabindex=${g(this.disabled ? void 0 : "0")}
          aria-label="HSB"
          @keydown=${this.handleGridKeyDown}></span>
      </div>
    `;
  }
};
ge.styles = [
  p`
      :host {
        display: inline-block;
        width: 280px;
        height: 200px;
      }

      :host([disabled]) {
        cursor: not-allowed;
      }

      :host([disabled]) .color-area {
        user-select: none;
        pointer-events: none;
        opacity: 0.55;
      }

      :host([readonly]) {
        pointer-events: none;
        cursor: default;
      }

      .color-area {
        position: relative;
        height: 100%;
        width: 100%;
        background-image:
          linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 1) 100%
          ),
          linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
        box-sizing: border-box;
        cursor: crosshair;
        forced-color-adjust: none;
      }
      .color-area__handle {
        position: absolute;
        width: var(--uui-color-area-grid-handle-size, 16px);
        height: var(--uui-color-area-grid-handle-size, 16px);
        border-radius: 50%;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
        border: solid 2px white;
        margin-top: calc(var(--uui-color-area-grid-handle-size, 16px) / -2);
        margin-left: calc(var(--uui-color-area-grid-handle-size, 16px) / -2);
        transition: 150ms transform;
        box-sizing: inherit;
      }
      .color-area__handle--dragging {
        cursor: none;
        transform: scale(1.5);
      }
      .color-area__handle--empty {
        display: none;
      }
    `
];
Fe([
  m()
], ge.prototype, "isDraggingGridHandle", 2);
Fe([
  a({ type: Boolean, reflect: !0 })
], ge.prototype, "disabled", 2);
Fe([
  a({ type: Boolean, reflect: !0 })
], ge.prototype, "readonly", 2);
Fe([
  a({ type: Number })
], ge.prototype, "hue", 2);
Fe([
  a({ type: Number })
], ge.prototype, "saturation", 2);
Fe([
  a({ type: Number })
], ge.prototype, "lightness", 2);
Fe([
  a({ type: Number })
], ge.prototype, "brightness", 2);
Fe([
  a({ type: Number })
], ge.prototype, "alpha", 2);
Fe([
  a({ type: String })
], ge.prototype, "value", 1);
ge = Fe([
  d("uui-color-area")
], ge);
const _p = Vi(class extends Bi {
  constructor(e) {
    if (super(e), e.type !== xe.PROPERTY && e.type !== xe.ATTRIBUTE && e.type !== xe.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ql(e)) throw Error("`live` bindings can only contain a single expression");
  }
  render(e) {
    return e;
  }
  update(e, [t]) {
    if (t === ne || t === C) return t;
    const i = e.element, o = e.name;
    if (e.type === xe.PROPERTY) {
      if (t === i[o]) return ne;
    } else if (e.type === xe.BOOLEAN_ATTRIBUTE) {
      if (!!t === i.hasAttribute(o)) return ne;
    } else if (e.type === xe.ATTRIBUTE && i.getAttribute(o) === t + "") return ne;
    return Kl(e), t;
  }
});
var yp = { grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) }, Xe = function(e) {
  return typeof e == "string" ? e.length > 0 : typeof e == "number";
}, W = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = Math.pow(10, t)), Math.round(i * e) / i + 0;
}, fe = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = 1), e > i ? i : e > t ? e : t;
}, Pu = function(e) {
  return (e = isFinite(e) ? e % 360 : 0) > 0 ? e : e + 360;
}, sl = function(e) {
  return { r: fe(e.r, 0, 255), g: fe(e.g, 0, 255), b: fe(e.b, 0, 255), a: fe(e.a) };
}, Ls = function(e) {
  return { r: W(e.r), g: W(e.g), b: W(e.b), a: W(e.a, 3) };
}, wp = /^#([0-9a-f]{3,8})$/i, Qr = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, Su = function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = Math.max(t, i, o), n = s - Math.min(t, i, o), u = n ? s === t ? (i - o) / n : s === i ? 2 + (o - t) / n : 4 + (t - i) / n : 0;
  return { h: 60 * (u < 0 ? u + 6 : u), s: s ? n / s * 100 : 0, v: s / 255 * 100, a: r };
}, Ou = function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a;
  t = t / 360 * 6, i /= 100, o /= 100;
  var s = Math.floor(t), n = o * (1 - i), u = o * (1 - (t - s) * i), c = o * (1 - (1 - t + s) * i), h = s % 6;
  return { r: 255 * [o, u, n, n, c, o][h], g: 255 * [c, o, o, u, n, n][h], b: 255 * [n, n, c, o, o, u][h], a: r };
}, nl = function(e) {
  return { h: Pu(e.h), s: fe(e.s, 0, 100), l: fe(e.l, 0, 100), a: fe(e.a) };
}, al = function(e) {
  return { h: W(e.h), s: W(e.s), l: W(e.l), a: W(e.a, 3) };
}, ll = function(e) {
  return Ou((i = (t = e).s, { h: t.h, s: (i *= ((o = t.l) < 50 ? o : 100 - o) / 100) > 0 ? 2 * i / (o + i) * 100 : 0, v: o + i, a: t.a }));
  var t, i, o;
}, fr = function(e) {
  return { h: (t = Su(e)).h, s: (r = (200 - (i = t.s)) * (o = t.v) / 100) > 0 && r < 200 ? i * o / 100 / (r <= 100 ? r : 200 - r) * 100 : 0, l: r / 2, a: t.a };
  var t, i, o, r;
}, xp = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, $p = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, kp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, Cp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, an = { string: [[function(e) {
  var t = wp.exec(e);
  return t ? (e = t[1]).length <= 4 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? W(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : e.length === 6 || e.length === 8 ? { r: parseInt(e.substr(0, 2), 16), g: parseInt(e.substr(2, 2), 16), b: parseInt(e.substr(4, 2), 16), a: e.length === 8 ? W(parseInt(e.substr(6, 2), 16) / 255, 2) : 1 } : null : null;
}, "hex"], [function(e) {
  var t = kp.exec(e) || Cp.exec(e);
  return t ? t[2] !== t[4] || t[4] !== t[6] ? null : sl({ r: Number(t[1]) / (t[2] ? 100 / 255 : 1), g: Number(t[3]) / (t[4] ? 100 / 255 : 1), b: Number(t[5]) / (t[6] ? 100 / 255 : 1), a: t[7] === void 0 ? 1 : Number(t[7]) / (t[8] ? 100 : 1) }) : null;
}, "rgb"], [function(e) {
  var t = xp.exec(e) || $p.exec(e);
  if (!t) return null;
  var i, o, r = nl({ h: (i = t[1], o = t[2], o === void 0 && (o = "deg"), Number(i) * (yp[o] || 1)), s: Number(t[3]), l: Number(t[4]), a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1) });
  return ll(r);
}, "hsl"]], object: [[function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = r === void 0 ? 1 : r;
  return Xe(t) && Xe(i) && Xe(o) ? sl({ r: Number(t), g: Number(i), b: Number(o), a: Number(s) }) : null;
}, "rgb"], [function(e) {
  var t = e.h, i = e.s, o = e.l, r = e.a, s = r === void 0 ? 1 : r;
  if (!Xe(t) || !Xe(i) || !Xe(o)) return null;
  var n = nl({ h: Number(t), s: Number(i), l: Number(o), a: Number(s) });
  return ll(n);
}, "hsl"], [function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a, s = r === void 0 ? 1 : r;
  if (!Xe(t) || !Xe(i) || !Xe(o)) return null;
  var n = (function(u) {
    return { h: Pu(u.h), s: fe(u.s, 0, 100), v: fe(u.v, 0, 100), a: fe(u.a) };
  })({ h: Number(t), s: Number(i), v: Number(o), a: Number(s) });
  return Ou(n);
}, "hsv"]] }, ul = function(e, t) {
  for (var i = 0; i < t.length; i++) {
    var o = t[i][0](e);
    if (o) return [o, t[i][1]];
  }
  return [null, void 0];
}, Ep = function(e) {
  return typeof e == "string" ? ul(e.trim(), an.string) : typeof e == "object" && e !== null ? ul(e, an.object) : [null, void 0];
}, Ts = function(e, t) {
  var i = fr(e);
  return { h: i.h, s: fe(i.s + 100 * t, 0, 100), l: i.l, a: i.a };
}, Ns = function(e) {
  return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255;
}, cl = function(e, t) {
  var i = fr(e);
  return { h: i.h, s: i.s, l: fe(i.l + 100 * t, 0, 100), a: i.a };
}, Do = (function() {
  function e(t) {
    this.parsed = Ep(t)[0], this.rgba = this.parsed || { r: 0, g: 0, b: 0, a: 1 };
  }
  return e.prototype.isValid = function() {
    return this.parsed !== null;
  }, e.prototype.brightness = function() {
    return W(Ns(this.rgba), 2);
  }, e.prototype.isDark = function() {
    return Ns(this.rgba) < 0.5;
  }, e.prototype.isLight = function() {
    return Ns(this.rgba) >= 0.5;
  }, e.prototype.toHex = function() {
    return t = Ls(this.rgba), i = t.r, o = t.g, r = t.b, n = (s = t.a) < 1 ? Qr(W(255 * s)) : "", "#" + Qr(i) + Qr(o) + Qr(r) + n;
    var t, i, o, r, s, n;
  }, e.prototype.toRgb = function() {
    return Ls(this.rgba);
  }, e.prototype.toRgbString = function() {
    return t = Ls(this.rgba), i = t.r, o = t.g, r = t.b, (s = t.a) < 1 ? "rgba(" + i + ", " + o + ", " + r + ", " + s + ")" : "rgb(" + i + ", " + o + ", " + r + ")";
    var t, i, o, r, s;
  }, e.prototype.toHsl = function() {
    return al(fr(this.rgba));
  }, e.prototype.toHslString = function() {
    return t = al(fr(this.rgba)), i = t.h, o = t.s, r = t.l, (s = t.a) < 1 ? "hsla(" + i + ", " + o + "%, " + r + "%, " + s + ")" : "hsl(" + i + ", " + o + "%, " + r + "%)";
    var t, i, o, r, s;
  }, e.prototype.toHsv = function() {
    return t = Su(this.rgba), { h: W(t.h), s: W(t.s), v: W(t.v), a: W(t.a, 3) };
    var t;
  }, e.prototype.invert = function() {
    return we({ r: 255 - (t = this.rgba).r, g: 255 - t.g, b: 255 - t.b, a: t.a });
    var t;
  }, e.prototype.saturate = function(t) {
    return t === void 0 && (t = 0.1), we(Ts(this.rgba, t));
  }, e.prototype.desaturate = function(t) {
    return t === void 0 && (t = 0.1), we(Ts(this.rgba, -t));
  }, e.prototype.grayscale = function() {
    return we(Ts(this.rgba, -1));
  }, e.prototype.lighten = function(t) {
    return t === void 0 && (t = 0.1), we(cl(this.rgba, t));
  }, e.prototype.darken = function(t) {
    return t === void 0 && (t = 0.1), we(cl(this.rgba, -t));
  }, e.prototype.rotate = function(t) {
    return t === void 0 && (t = 15), this.hue(this.hue() + t);
  }, e.prototype.alpha = function(t) {
    return typeof t == "number" ? we({ r: (i = this.rgba).r, g: i.g, b: i.b, a: t }) : W(this.rgba.a, 3);
    var i;
  }, e.prototype.hue = function(t) {
    var i = fr(this.rgba);
    return typeof t == "number" ? we({ h: t, s: i.s, l: i.l, a: i.a }) : W(i.h);
  }, e.prototype.isEqual = function(t) {
    return this.toHex() === we(t).toHex();
  }, e;
})(), we = function(e) {
  return e instanceof Do ? e : new Do(e);
}, hl = [], Pp = function(e) {
  e.forEach(function(t) {
    hl.indexOf(t) < 0 && (t(Do, an), hl.push(t));
  });
};
function Sp(e, t) {
  var i = { white: "#ffffff", bisque: "#ffe4c4", blue: "#0000ff", cadetblue: "#5f9ea0", chartreuse: "#7fff00", chocolate: "#d2691e", coral: "#ff7f50", antiquewhite: "#faebd7", aqua: "#00ffff", azure: "#f0ffff", whitesmoke: "#f5f5f5", papayawhip: "#ffefd5", plum: "#dda0dd", blanchedalmond: "#ffebcd", black: "#000000", gold: "#ffd700", goldenrod: "#daa520", gainsboro: "#dcdcdc", cornsilk: "#fff8dc", cornflowerblue: "#6495ed", burlywood: "#deb887", aquamarine: "#7fffd4", beige: "#f5f5dc", crimson: "#dc143c", cyan: "#00ffff", darkblue: "#00008b", darkcyan: "#008b8b", darkgoldenrod: "#b8860b", darkkhaki: "#bdb76b", darkgray: "#a9a9a9", darkgreen: "#006400", darkgrey: "#a9a9a9", peachpuff: "#ffdab9", darkmagenta: "#8b008b", darkred: "#8b0000", darkorchid: "#9932cc", darkorange: "#ff8c00", darkslateblue: "#483d8b", gray: "#808080", darkslategray: "#2f4f4f", darkslategrey: "#2f4f4f", deeppink: "#ff1493", deepskyblue: "#00bfff", wheat: "#f5deb3", firebrick: "#b22222", floralwhite: "#fffaf0", ghostwhite: "#f8f8ff", darkviolet: "#9400d3", magenta: "#ff00ff", green: "#008000", dodgerblue: "#1e90ff", grey: "#808080", honeydew: "#f0fff0", hotpink: "#ff69b4", blueviolet: "#8a2be2", forestgreen: "#228b22", lawngreen: "#7cfc00", indianred: "#cd5c5c", indigo: "#4b0082", fuchsia: "#ff00ff", brown: "#a52a2a", maroon: "#800000", mediumblue: "#0000cd", lightcoral: "#f08080", darkturquoise: "#00ced1", lightcyan: "#e0ffff", ivory: "#fffff0", lightyellow: "#ffffe0", lightsalmon: "#ffa07a", lightseagreen: "#20b2aa", linen: "#faf0e6", mediumaquamarine: "#66cdaa", lemonchiffon: "#fffacd", lime: "#00ff00", khaki: "#f0e68c", mediumseagreen: "#3cb371", limegreen: "#32cd32", mediumspringgreen: "#00fa9a", lightskyblue: "#87cefa", lightblue: "#add8e6", midnightblue: "#191970", lightpink: "#ffb6c1", mistyrose: "#ffe4e1", moccasin: "#ffe4b5", mintcream: "#f5fffa", lightslategray: "#778899", lightslategrey: "#778899", navajowhite: "#ffdead", navy: "#000080", mediumvioletred: "#c71585", powderblue: "#b0e0e6", palegoldenrod: "#eee8aa", oldlace: "#fdf5e6", paleturquoise: "#afeeee", mediumturquoise: "#48d1cc", mediumorchid: "#ba55d3", rebeccapurple: "#663399", lightsteelblue: "#b0c4de", mediumslateblue: "#7b68ee", thistle: "#d8bfd8", tan: "#d2b48c", orchid: "#da70d6", mediumpurple: "#9370db", purple: "#800080", pink: "#ffc0cb", skyblue: "#87ceeb", springgreen: "#00ff7f", palegreen: "#98fb98", red: "#ff0000", yellow: "#ffff00", slateblue: "#6a5acd", lavenderblush: "#fff0f5", peru: "#cd853f", palevioletred: "#db7093", violet: "#ee82ee", teal: "#008080", slategray: "#708090", slategrey: "#708090", aliceblue: "#f0f8ff", darkseagreen: "#8fbc8f", darkolivegreen: "#556b2f", greenyellow: "#adff2f", seagreen: "#2e8b57", seashell: "#fff5ee", tomato: "#ff6347", silver: "#c0c0c0", sienna: "#a0522d", lavender: "#e6e6fa", lightgreen: "#90ee90", orange: "#ffa500", orangered: "#ff4500", steelblue: "#4682b4", royalblue: "#4169e1", turquoise: "#40e0d0", yellowgreen: "#9acd32", salmon: "#fa8072", saddlebrown: "#8b4513", sandybrown: "#f4a460", rosybrown: "#bc8f8f", darksalmon: "#e9967a", lightgoldenrodyellow: "#fafad2", snow: "#fffafa", lightgrey: "#d3d3d3", lightgray: "#d3d3d3", dimgray: "#696969", dimgrey: "#696969", olivedrab: "#6b8e23", olive: "#808000" }, o = {};
  for (var r in i) o[i[r]] = r;
  var s = {};
  e.prototype.toName = function(n) {
    if (!(this.rgba.a || this.rgba.r || this.rgba.g || this.rgba.b)) return "transparent";
    var u, c, h = o[this.toHex()];
    if (h) return h;
    if (n?.closest) {
      var _ = this.toRgb(), b = 1 / 0, E = "black";
      if (!s.length) for (var x in i) s[x] = new e(i[x]).toRgb();
      for (var I in i) {
        var Y = (u = _, c = s[I], Math.pow(u.r - c.r, 2) + Math.pow(u.g - c.g, 2) + Math.pow(u.b - c.b, 2));
        Y < b && (b = Y, E = I);
      }
      return E;
    }
  }, t.string.push([function(n) {
    var u = n.toLowerCase(), c = u === "transparent" ? "#0000" : i[u];
    return c ? new e(c).toRgb() : null;
  }, "name"]);
}
class Jr extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Op = Object.defineProperty, Ip = Object.getOwnPropertyDescriptor, H = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ip(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Op(t, i, r), r;
};
Pp([Sp]);
const dl = "EyeDropper" in window;
let T = class extends He("label", v) {
  constructor() {
    super(...arguments), this._value = "", this.inputValue = "", this.hue = 0, this.saturation = 0, this.lightness = 0, this.alpha = 100, this._colord = we("hsl(0, 0%, 0%)"), this.format = "hex", this.name = "", this.size = "medium", this.noFormatToggle = !1, this.inline = !1, this.disabled = !1, this.opacity = !1, this.readonly = !1, this.uppercase = !1, this.swatches = [
      "#d0021b",
      "#f5a623",
      "#f8e71c",
      "#8b572a",
      "#7ed321",
      "#417505",
      "#bd10e0",
      "#9013fe",
      "#4a90e2",
      "#50e3c2",
      "#b8e986",
      "#000",
      "#444",
      "#888",
      "#ccc",
      "#fff"
    ];
  }
  set value(e) {
    this.value !== e && this.setColor(e), this._value = e;
  }
  get value() {
    return this._value;
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon"), y(this, "uui-icon-registry-essential"), y(this, "uui-input"), y(this, "uui-button"), y(this, "uui-button-group"), y(this, "uui-color-swatches"), y(this, "uui-color-swatch"), y(this, "uui-color-area"), y(this, "uui-color-slider"), y(this, "uui-popover-container");
  }
  /** Returns the current value as a string in the specified format. */
  getFormattedValue(e) {
    const t = this.opacity ? `${e}a` : e, i = this._colord.toHex(), o = i.length > 7 ? i.substring(0, i.length - 2) : i, { r, g: s, b: n } = this._colord.toRgb(), { h: u, s: c, l: h } = this._colord.toHsl(), { v: _ } = this._colord.toHsv(), b = this._colord.alpha();
    switch (t) {
      case "hex":
        return this.setLetterCase(o);
      case "hexa":
        return this.setLetterCase(i);
      case "rgb":
        return this.setLetterCase(`rgb(${r}, ${s}, ${n})`);
      case "rgba":
        return this.setLetterCase(this._colord.toRgbString());
      case "hsl":
        return this.setLetterCase(`hsl(${u}, ${c}%, ${h}%)`);
      case "hsla":
        return this.setLetterCase(this._colord.toHslString());
      case "hsv":
        return this.setLetterCase(`hsv(${u}, ${c}%, ${h}%)`);
      case "hsva":
        return this.setLetterCase(`hsva(${u}, ${c}%, ${_}%, ${b})`);
      //this._colord.toHsvString();
      default:
        return "";
    }
  }
  getBrightness(e) {
    return U(-1 * (200 * e / (this.saturation - 200)), 0, 100);
  }
  getLightness(e) {
    return U(
      (200 - this.saturation) * e / 100 * 5 / 10,
      0,
      100
    );
  }
  handleFormatToggle() {
    const e = ["hex", "rgb", "hsl", "hsv"], t = (e.indexOf(this.format) + 1) % e.length;
    this.format = e[t], this._syncValues();
  }
  handleAlphaChange(e) {
    e.stopPropagation(), this._swatches?.resetSelection();
    const t = e.target, i = {
      h: this.hue,
      s: this.saturation,
      l: this.lightness,
      a: Math.round(t.value) / 100
    };
    this.setColor(i);
  }
  handleHueChange(e) {
    e.stopPropagation(), this._swatches?.resetSelection();
    const i = {
      h: e.target.value,
      s: this.saturation,
      l: this.lightness,
      a: this.alpha / 100
    };
    this.setColor(i);
  }
  handleGridChange(e) {
    e.stopPropagation(), this._swatches?.resetSelection();
    const t = e.target, i = {
      h: this.hue,
      s: t.saturation,
      l: t.lightness,
      a: this.alpha / 100
    };
    this.setColor(i);
  }
  handleInputChange(e) {
    e.stopImmediatePropagation(), this._swatches?.resetSelection(), this.inputValue = this._input.value, this.setColor(this.inputValue);
  }
  handleInputKeyDown(e) {
    e.stopImmediatePropagation(), e.key === "Enter" && (this._swatches?.resetSelection(), this.inputValue = this._input.value, this.setColor(this.inputValue), setTimeout(() => this._input.select()));
  }
  handleColorSwatchChange(e) {
    e.stopImmediatePropagation();
    const t = e.target;
    this.setColor(t.value);
  }
  handleCopy() {
    navigator.clipboard.writeText(this._input.value).then(() => {
      this._previewButton.classList.add("color-picker__preview-color--copied"), this._previewButton.addEventListener("animationend", () => {
        this._previewButton.classList.remove(
          "color-picker__preview-color--copied"
        );
      });
    });
  }
  handleEyeDropper() {
    if (!dl)
      return;
    new EyeDropper().open().then((t) => this.setColor(t.sRGBHex)).catch(() => {
    });
  }
  setColor(e) {
    if (e === this.value) return;
    if (!e)
      return this.alpha = 100, this.inputValue = "", this._value = e, this.dispatchEvent(
        new Jr(Jr.CHANGE)
      ), !0;
    const t = new Do(e), { h: i, s: o, l: r, a: s } = t.toHsl();
    this.hue = i, this.saturation = o, this.lightness = r, this.alpha = this.opacity ? s * 100 : 100;
    const n = e;
    return n && n.h && (this.hue = n.h), this._colord = t, this._syncValues(), this.dispatchEvent(
      new Jr(Jr.CHANGE)
    ), !0;
  }
  setLetterCase(e) {
    return typeof e != "string" ? "" : this.uppercase ? e.toUpperCase() : e.toLowerCase();
  }
  /** Generates a hex string from HSL values. Hue must be 0-360. All other arguments must be 0-100. */
  getHexString(e, t, i, o = 100) {
    const r = we(
      `hsla(${e}, ${t}%, ${i}%, ${o / 100})`
    );
    return r.isValid() ? r.toHex() : "";
  }
  _syncValues() {
    this.inputValue = this.getFormattedValue(this.format), this._value = this.inputValue;
  }
  _renderColorPicker() {
    const e = this.value ? `hsla(${this.hue}deg, ${this.saturation}%, ${this.lightness}%, ${this.alpha / 100})` : "transparent";
    return l`
      <div
        class=${nn({
      "color-picker": !0,
      "color-picker--inline": this.inline,
      "color-picker--disabled": this.disabled
    })}
        aria-disabled=${this.disabled ? "true" : "false"}>
        <uui-color-area
          .value="${this.value}"
          .hue="${Math.round(this.hue)}"
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          @change=${this.handleGridChange}>
        </uui-color-area>
        <div class="color-picker__controls">
          <div class="color-picker__sliders">
            <uui-color-slider
              hide-value-label
              label="hue"
              class="hue-slider"
              .value=${Math.round(this.hue)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              @change=${this.handleHueChange}>
            </uui-color-slider>
            ${this.opacity ? l`
                  <uui-color-slider
                    hide-value-label
                    label="alpha"
                    class="opacity-slider"
                    .value=${Math.round(this.alpha)}
                    type="opacity"
                    .color=${this.getHexString(
      this.hue,
      this.saturation,
      this.lightness
    )}
                    ?disabled=${this.disabled}
                    ?readonly=${this.readonly}
                    @change=${this.handleAlphaChange}>
                  </uui-color-slider>
                ` : ""}
          </div>
          <button
            type="button"
            part="preview"
            class="color-picker__preview color-picker__transparent-bg"
            title="Copy"
            aria-label="Copy"
            style=${at({ "--preview-color": e })}
            @click=${this.handleCopy}></button>
        </div>
        <div class="color-picker__user-input" aria-live="polite">
          <uui-input
            label="label"
            type="text"
            part="input"
            name=${this.name}
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${_p(this.inputValue)}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            @keydown=${this.handleInputKeyDown}
            @change=${this.handleInputChange}>
          </uui-input>
          <uui-button-group>
            ${this.noFormatToggle ? "" : l`<uui-button
                  label="Toggle color format"
                  @click=${this.handleFormatToggle}
                  class="color-picker__toggle-format"
                  ?disabled=${this.disabled}
                  compact>
                  <span>${this.format}</span>
                </uui-button>`}
            ${dl ? l`<uui-button
                  label="Select a color"
                  ?disabled=${this.disabled || this.readonly}
                  @click=${this.handleEyeDropper}
                  compact>
                  <uui-icon-registry-essential>
                    <uui-icon name="colorpicker"></uui-icon>
                  </uui-icon-registry-essential>
                </uui-button>` : ""}
          </uui-button-group>
        </div>
        ${this._renderSwatches()}
      </div>
    `;
  }
  _renderSwatches() {
    return this.swatches?.length ? l`<uui-color-swatches
      id="swatches"
      class="color-picker__swatches"
      label="Swatches"
      ?disabled=${this.disabled}
      ?readonly=${this.readonly}
      @change=${this.handleColorSwatchChange}>
      ${this.swatches.map(
      (e) => l`<uui-color-swatch label="${e}" .value=${e}>
          </uui-color-swatch>`
    )}
    </uui-color-swatches>` : C;
  }
  _renderPreviewButton() {
    const e = this.value ? `hsla(${this.hue}deg, ${this.saturation}%, ${this.lightness}%, ${this.alpha / 100})` : "transparent";
    return l`<button
        type="button"
        part="trigger"
        aria-label="${this.label || "Open Color picker"}"
        class=${nn({
      "color-picker__trigger": !0,
      "color-dropdown__trigger--disabled": this.disabled,
      "color-dropdown__trigger--small": this.size === "small",
      "color-dropdown__trigger--medium": this.size === "medium",
      "color-dropdown__trigger--large": this.size === "large",
      "color-picker__transparent-bg": !0
    })}
        style=${at({ "--preview-color": e })}
        ?disabled=${this.disabled}
        aria-haspopup="true"
        aria-expanded="false"
        popovertarget="color-picker-popover"></button>
      <uui-popover-container id="color-picker-popover">
        ${this._renderColorPicker()}
      </uui-popover-container>`;
  }
  render() {
    return this.inline ? this._renderColorPicker() : this._renderPreviewButton();
  }
};
T.styles = [
  p`
      :host {
        --uui-look-outline-border: #ddd;
        --uui-look-outline-border-hover: #aaa;
        font-size: 0.8rem;
        color: var(--uui-color-text,#060606);
        display: block;
        width: var(--uui-color-picker-width, 280px);
      }
      :host > button {
        cursor: pointer;
      }
      uui-popover-container {
        width: inherit;
      }
      .color-picker {
        width: 100%;
        background-color: var(--uui-color-surface,#fff);
        user-select: none;
        border: solid 1px var(--uui-color-border,#d8d7d9);
      }
      .color-picker__user-input {
        display: flex;
        padding: 0 0.75rem 0.75rem 0.75rem;
      }
      .color-picker__user-input uui-button {
        border: var(--uui-input-border-width, 1px) solid
          var(--uui-input-border-color, var(--uui-color-border,#d8d7d9));
        border-left: none;
      }
      .color-picker__preview,
      .color-picker__trigger {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        width: 2.25rem;
        height: 2.25rem;
        border: none;
        border-radius: 50%;
        background: none;
      }
      .color-picker__preview {
        cursor: copy;
        margin-left: 0.75rem;
        border-radius: 50%;
      }
      .color-picker__trigger[disabled] {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .color-picker__preview::before,
      .color-picker__trigger::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        /* We use a custom property in lieu of currentColor because of https://bugs.webkit.org/show_bug.cgi?id=216780 */
        background-color: var(--preview-color);
      }

      .color-dropdown__trigger--empty::before {
        background-color: transparent;
      }

      .color-picker__transparent-bg {
        border: 1px solid var(--uui-color-border,#d8d7d9);
        background-image:
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%);
        background-size: 10px 10px;
        background-position:
          0 0,
          0 0,
          -5px -5px,
          5px 5px;
      }

      .color-picker__preview-color--copied {
        animation: pulse 0.75s;
      }

      @keyframes pulse {
        0% {
          box-shadow: 0 0 0 0 var(--uui-palette-space-cadet-light,rgb(
    38,
    53,
    110
  ));
        }
        70% {
          box-shadow: 0 0 0 0.5rem transparent;
        }
        100% {
          box-shadow: 0 0 0 0 transparent;
        }
      }

      .color-picker__controls {
        padding: 0.75rem;
        display: flex;
        align-items: center;
      }
      .color-picker__sliders {
        flex: 1 1 auto;
      }

      uui-color-slider:not(:last-of-type) {
        margin-bottom: 1rem;
      }

      .color-picker__toggle-format {
        min-width: 45px;
        --uui-button-font-size: 0.8rem;
      }
      .color-picker__toggle-format > span {
        text-transform: uppercase;
      }

      uui-color-swatches {
        border-top: solid 1px var(--uui-color-border,#d8d7d9);
        padding: 0.75rem;
      }

      button[slot='trigger'] {
        border-radius: 50%;
        cursor: pointer;
        width: 36px;
        height: 36px;
      }

      uui-input {
        /*  lower the font size to avoid overflow with hlsa format */
        font-size: 0.85rem;
        box-sizing: content-box;
        flex: 1;
      }

      button.color-picker__trigger:focus-visible {
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      uui-color-area {
        width: 100%;
      }
    `
];
H([
  P('[part="input"]')
], T.prototype, "_input", 2);
H([
  P(".color-picker__preview")
], T.prototype, "_previewButton", 2);
H([
  P("#swatches")
], T.prototype, "_swatches", 2);
H([
  m()
], T.prototype, "inputValue", 2);
H([
  m()
], T.prototype, "hue", 2);
H([
  m()
], T.prototype, "saturation", 2);
H([
  m()
], T.prototype, "lightness", 2);
H([
  m()
], T.prototype, "alpha", 2);
H([
  m()
], T.prototype, "_colord", 2);
H([
  a()
], T.prototype, "value", 1);
H([
  a()
], T.prototype, "format", 2);
H([
  a()
], T.prototype, "name", 2);
H([
  a()
], T.prototype, "size", 2);
H([
  a({ attribute: "no-format-toggle", type: Boolean })
], T.prototype, "noFormatToggle", 2);
H([
  a({ type: Boolean, reflect: !0 })
], T.prototype, "inline", 2);
H([
  a({ type: Boolean, reflect: !0 })
], T.prototype, "disabled", 2);
H([
  a({ type: Boolean })
], T.prototype, "opacity", 2);
H([
  a({ type: Boolean, reflect: !0 })
], T.prototype, "readonly", 2);
H([
  a({ type: Boolean })
], T.prototype, "uppercase", 2);
H([
  a({ attribute: !1 })
], T.prototype, "swatches", 2);
T = H([
  d("uui-color-picker")
], T);
var Ap = { grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) }, Ye = function(e) {
  return typeof e == "string" ? e.length > 0 : typeof e == "number";
}, G = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = Math.pow(10, t)), Math.round(i * e) / i + 0;
}, be = function(e, t, i) {
  return t === void 0 && (t = 0), i === void 0 && (i = 1), e > i ? i : e > t ? e : t;
}, Iu = function(e) {
  return (e = isFinite(e) ? e % 360 : 0) > 0 ? e : e + 360;
}, pl = function(e) {
  return { r: be(e.r, 0, 255), g: be(e.g, 0, 255), b: be(e.b, 0, 255), a: be(e.a) };
}, Vs = function(e) {
  return { r: G(e.r), g: G(e.g), b: G(e.b), a: G(e.a, 3) };
}, Up = /^#([0-9a-f]{3,8})$/i, eo = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, Au = function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = Math.max(t, i, o), n = s - Math.min(t, i, o), u = n ? s === t ? (i - o) / n : s === i ? 2 + (o - t) / n : 4 + (t - i) / n : 0;
  return { h: 60 * (u < 0 ? u + 6 : u), s: s ? n / s * 100 : 0, v: s / 255 * 100, a: r };
}, Uu = function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a;
  t = t / 360 * 6, i /= 100, o /= 100;
  var s = Math.floor(t), n = o * (1 - i), u = o * (1 - (t - s) * i), c = o * (1 - (1 - t + s) * i), h = s % 6;
  return { r: 255 * [o, u, n, n, c, o][h], g: 255 * [c, o, o, u, n, n][h], b: 255 * [n, n, c, o, o, u][h], a: r };
}, vl = function(e) {
  return { h: Iu(e.h), s: be(e.s, 0, 100), l: be(e.l, 0, 100), a: be(e.a) };
}, fl = function(e) {
  return { h: G(e.h), s: G(e.s), l: G(e.l), a: G(e.a, 3) };
}, bl = function(e) {
  return Uu((i = (t = e).s, { h: t.h, s: (i *= ((o = t.l) < 50 ? o : 100 - o) / 100) > 0 ? 2 * i / (o + i) * 100 : 0, v: o + i, a: t.a }));
  var t, i, o;
}, br = function(e) {
  return { h: (t = Au(e)).h, s: (r = (200 - (i = t.s)) * (o = t.v) / 100) > 0 && r < 200 ? i * o / 100 / (r <= 100 ? r : 200 - r) * 100 : 0, l: r / 2, a: t.a };
  var t, i, o, r;
}, zp = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, Mp = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, Dp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, Lp = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i, gl = { string: [[function(e) {
  var t = Up.exec(e);
  return t ? (e = t[1]).length <= 4 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? G(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : e.length === 6 || e.length === 8 ? { r: parseInt(e.substr(0, 2), 16), g: parseInt(e.substr(2, 2), 16), b: parseInt(e.substr(4, 2), 16), a: e.length === 8 ? G(parseInt(e.substr(6, 2), 16) / 255, 2) : 1 } : null : null;
}, "hex"], [function(e) {
  var t = Dp.exec(e) || Lp.exec(e);
  return t ? t[2] !== t[4] || t[4] !== t[6] ? null : pl({ r: Number(t[1]) / (t[2] ? 100 / 255 : 1), g: Number(t[3]) / (t[4] ? 100 / 255 : 1), b: Number(t[5]) / (t[6] ? 100 / 255 : 1), a: t[7] === void 0 ? 1 : Number(t[7]) / (t[8] ? 100 : 1) }) : null;
}, "rgb"], [function(e) {
  var t = zp.exec(e) || Mp.exec(e);
  if (!t) return null;
  var i, o, r = vl({ h: (i = t[1], o = t[2], o === void 0 && (o = "deg"), Number(i) * (Ap[o] || 1)), s: Number(t[3]), l: Number(t[4]), a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1) });
  return bl(r);
}, "hsl"]], object: [[function(e) {
  var t = e.r, i = e.g, o = e.b, r = e.a, s = r === void 0 ? 1 : r;
  return Ye(t) && Ye(i) && Ye(o) ? pl({ r: Number(t), g: Number(i), b: Number(o), a: Number(s) }) : null;
}, "rgb"], [function(e) {
  var t = e.h, i = e.s, o = e.l, r = e.a, s = r === void 0 ? 1 : r;
  if (!Ye(t) || !Ye(i) || !Ye(o)) return null;
  var n = vl({ h: Number(t), s: Number(i), l: Number(o), a: Number(s) });
  return bl(n);
}, "hsl"], [function(e) {
  var t = e.h, i = e.s, o = e.v, r = e.a, s = r === void 0 ? 1 : r;
  if (!Ye(t) || !Ye(i) || !Ye(o)) return null;
  var n = (function(u) {
    return { h: Iu(u.h), s: be(u.s, 0, 100), v: be(u.v, 0, 100), a: be(u.a) };
  })({ h: Number(t), s: Number(i), v: Number(o), a: Number(s) });
  return Uu(n);
}, "hsv"]] }, ml = function(e, t) {
  for (var i = 0; i < t.length; i++) {
    var o = t[i][0](e);
    if (o) return [o, t[i][1]];
  }
  return [null, void 0];
}, Tp = function(e) {
  return typeof e == "string" ? ml(e.trim(), gl.string) : typeof e == "object" && e !== null ? ml(e, gl.object) : [null, void 0];
}, Bs = function(e, t) {
  var i = br(e);
  return { h: i.h, s: be(i.s + 100 * t, 0, 100), l: i.l, a: i.a };
}, Hs = function(e) {
  return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255;
}, _l = function(e, t) {
  var i = br(e);
  return { h: i.h, s: i.s, l: be(i.l + 100 * t, 0, 100), a: i.a };
}, ln = (function() {
  function e(t) {
    this.parsed = Tp(t)[0], this.rgba = this.parsed || { r: 0, g: 0, b: 0, a: 1 };
  }
  return e.prototype.isValid = function() {
    return this.parsed !== null;
  }, e.prototype.brightness = function() {
    return G(Hs(this.rgba), 2);
  }, e.prototype.isDark = function() {
    return Hs(this.rgba) < 0.5;
  }, e.prototype.isLight = function() {
    return Hs(this.rgba) >= 0.5;
  }, e.prototype.toHex = function() {
    return t = Vs(this.rgba), i = t.r, o = t.g, r = t.b, n = (s = t.a) < 1 ? eo(G(255 * s)) : "", "#" + eo(i) + eo(o) + eo(r) + n;
    var t, i, o, r, s, n;
  }, e.prototype.toRgb = function() {
    return Vs(this.rgba);
  }, e.prototype.toRgbString = function() {
    return t = Vs(this.rgba), i = t.r, o = t.g, r = t.b, (s = t.a) < 1 ? "rgba(" + i + ", " + o + ", " + r + ", " + s + ")" : "rgb(" + i + ", " + o + ", " + r + ")";
    var t, i, o, r, s;
  }, e.prototype.toHsl = function() {
    return fl(br(this.rgba));
  }, e.prototype.toHslString = function() {
    return t = fl(br(this.rgba)), i = t.h, o = t.s, r = t.l, (s = t.a) < 1 ? "hsla(" + i + ", " + o + "%, " + r + "%, " + s + ")" : "hsl(" + i + ", " + o + "%, " + r + "%)";
    var t, i, o, r, s;
  }, e.prototype.toHsv = function() {
    return t = Au(this.rgba), { h: G(t.h), s: G(t.s), v: G(t.v), a: G(t.a, 3) };
    var t;
  }, e.prototype.invert = function() {
    return Ze({ r: 255 - (t = this.rgba).r, g: 255 - t.g, b: 255 - t.b, a: t.a });
    var t;
  }, e.prototype.saturate = function(t) {
    return t === void 0 && (t = 0.1), Ze(Bs(this.rgba, t));
  }, e.prototype.desaturate = function(t) {
    return t === void 0 && (t = 0.1), Ze(Bs(this.rgba, -t));
  }, e.prototype.grayscale = function() {
    return Ze(Bs(this.rgba, -1));
  }, e.prototype.lighten = function(t) {
    return t === void 0 && (t = 0.1), Ze(_l(this.rgba, t));
  }, e.prototype.darken = function(t) {
    return t === void 0 && (t = 0.1), Ze(_l(this.rgba, -t));
  }, e.prototype.rotate = function(t) {
    return t === void 0 && (t = 15), this.hue(this.hue() + t);
  }, e.prototype.alpha = function(t) {
    return typeof t == "number" ? Ze({ r: (i = this.rgba).r, g: i.g, b: i.b, a: t }) : G(this.rgba.a, 3);
    var i;
  }, e.prototype.hue = function(t) {
    var i = br(this.rgba);
    return typeof t == "number" ? Ze({ h: t, s: i.s, l: i.l, a: i.a }) : G(i.h);
  }, e.prototype.isEqual = function(t) {
    return this.toHex() === Ze(t).toHex();
  }, e;
})(), Ze = function(e) {
  return e instanceof ln ? e : new ln(e);
};
class yl extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Np = Object.defineProperty, Vp = Object.getOwnPropertyDescriptor, Ce = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Vp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Np(t, i, r), r;
};
let ue = class extends He("label", v) {
  constructor() {
    super(...arguments), this.type = "hue", this.color = "", this.min = 0, this.max = 100, this.precision = 1, this.vertical = !1, this.value = 0, this.readonly = !1, this.disabled = !1, this.hideValueLabel = !1;
  }
  willUpdate(e) {
    if (e.has("type") && (this.type === "hue" ? this.max = 360 : this.type === "saturation" ? this.max = 100 : this.type === "lightness" ? this.max = 100 : this.type === "opacity" && (this.max = this.max ?? 100), this.precision = this.precision ?? 1, this.color)) {
      const t = new ln(this.color), { h: i, s: o, l: r } = t.toHsl(), { r: s, g: n, b: u } = t.toRgb(), c = this.type === "saturation" ? `linear-gradient(to ${this.vertical ? "top" : "right"}, hsl(${i}, 0%, ${r}%), hsl(${i}, 100%, ${r}%))` : this.type === "lightness" ? `linear-gradient(to ${this.vertical ? "top" : "right"}, hsl(${i}, ${o}%, 0%), hsl(${i}, ${o}%, 100%))` : null, h = this.type === "opacity" ? `linear-gradient(to ${this.vertical ? "top" : "right"}, transparent 0%, rgba(${s}, ${n}, ${u}, ${this.max}%) 100%)` : null;
      this.style.setProperty("--uui-slider-background-image", c), this.style.setProperty("--uui-slider-hue-color", h);
    }
  }
  firstUpdated() {
    this.container = this.shadowRoot.querySelector("#color-slider"), this.handle = this.container.querySelector(
      "#color-slider__handle"
    );
  }
  handleDrag(e) {
    if (this.disabled || this.readonly || !this.container || !this.handle)
      return;
    const { width: t, height: i } = this.container.getBoundingClientRect();
    this.handle.focus(), e.preventDefault(), Gl(this.container, {
      onMove: (o, r) => {
        this.vertical ? this.value = Wa(
          U(r / i * this.max, this.min, this.max),
          this.min,
          this.max
        ) : this.value = U(o / t * this.max, this.min, this.max), this.syncValues();
      },
      initialEvent: e
    });
  }
  handleClick(e) {
    this.disabled || this.readonly || (this.value = this.getValueFromMousePosition(e), this.syncValues());
  }
  handleKeyDown(e) {
    const t = e.shiftKey ? 10 : 1;
    e.key === "ArrowLeft" ? (e.preventDefault(), this.value = U(this.value - t, this.min, this.max), this.syncValues()) : e.key === "ArrowRight" ? (e.preventDefault(), this.value = U(this.value + t, this.min, this.max), this.syncValues()) : e.key === "ArrowUp" ? (e.preventDefault(), this.value = U(this.value + t, this.min, this.max), this.syncValues()) : e.key === "ArrowDown" ? (e.preventDefault(), this.value = U(this.value - t, this.min, this.max), this.syncValues()) : e.key === "Home" ? (e.preventDefault(), this.value = this.min, this.syncValues()) : e.key === "End" && (e.preventDefault(), this.value = this.max, this.syncValues());
  }
  getValueFromMousePosition(e) {
    return this.vertical ? this.getValueFromYCoordinate(e.clientY) : this.getValueFromXCoordinate(e.clientX);
  }
  getValueFromTouchPosition(e) {
    return this.vertical ? this.getValueFromYCoordinate(e.touches[0].clientY) : this.getValueFromXCoordinate(e.touches[0].clientX);
  }
  getValueFromXCoordinate(e) {
    const { left: t, width: i } = this.container.getBoundingClientRect();
    return U(
      this.roundToPrecision((e - t) / i * this.max),
      this.min,
      this.max
    );
  }
  getValueFromYCoordinate(e) {
    const { top: t, height: i } = this.container.getBoundingClientRect();
    return U(
      this.roundToPrecision((e - t) / i * this.max),
      this.min,
      this.max
    );
  }
  roundToPrecision(e) {
    const t = 1 / this.precision;
    return Math.ceil(e * t) / t;
  }
  syncValues() {
    this.dispatchEvent(new yl(yl.CHANGE));
  }
  get cssPropCurrentValue() {
    return this.value === 0 ? this.vertical ? 100 : 0 : 100 / (this.vertical ? this.max / Wa(this.value, this.min, this.max) : this.max / this.value);
  }
  render() {
    return l`<div
        part="slider"
        id="color-slider"
        role="slider"
        aria-label=${g(
      this.getAttribute("aria-label") || this.label || void 0
    )}
        aria-labelledby=${g(
      this.getAttribute("aria-labelledby") || void 0
    )}
        aria-orientation="${this.vertical ? "vertical" : "horizontal"}"
        aria-valuemin="${Math.round(this.min)}"
        aria-valuemax="${Math.round(this.max)}"
        aria-valuenow="${Math.round(this.value)}"
        @click=${this.handleClick}
        @mousedown=${this.handleDrag}
        @touchstart=${this.handleDrag}
        @keydown=${this.handleKeyDown}>
        ${this.type === "opacity" ? l`<div
              id="current-hue"
              style=${at({
      backgroundImage: "var(--uui-slider-hue-color)"
    })}></div>` : ""}
        <!-- <slot name="detail"> </slot> -->
        <span
          id="color-slider__handle"
          style="--current-value: ${this.cssPropCurrentValue}%;"
          tabindex=${g(this.disabled ? void 0 : "0")}>
        </span>
      </div>
      ${this.hideValueLabel ? null : Math.round(this.value)}`;
  }
};
ue.styles = [
  p`
      :host {
        --uui-slider-height: 15px;
        --uui-slider-handle-size: 17px;
        --uui-slider-background-image: #fff;
        --uui-slider-background-size: 100%;
        --uui-slider-background-position: top left;
        display: block;
      }

      :host([type='hue']) {
        --uui-slider-background-image: linear-gradient(
          to right,
          rgb(255, 0, 0) 0%,
          rgb(255, 255, 0) 17%,
          rgb(0, 255, 0) 33%,
          rgb(0, 255, 255) 50%,
          rgb(0, 0, 255) 67%,
          rgb(255, 0, 255) 83%,
          rgb(255, 0, 0) 100%
        );
      }

      :host([vertical][type='hue']) {
        --uui-slider-background-image: linear-gradient(
          to top,
          rgb(255, 0, 0) 0%,
          rgb(255, 255, 0) 17%,
          rgb(0, 255, 0) 33%,
          rgb(0, 255, 255) 50%,
          rgb(0, 0, 255) 67%,
          rgb(255, 0, 255) 83%,
          rgb(255, 0, 0) 100%
        );
      }

      :host([type='opacity']) {
        --uui-slider-background-image:
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%);

        --uui-slider-background-size: 10px 10px;
        --uui-slider-background-position: 0 0, 0 0, -5px -5px, 5px 5px;
      }

      #color-slider {
        position: relative;
        background-image: var(--uui-slider-background-image);
        background-size: var(--uui-slider-background-size);
        background-position: var(--uui-slider-background-position);
        border-radius: 3px;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);
        width: 100%;
        height: var(--uui-slider-height);
      }

      :host([vertical]) #color-slider {
        width: var(--uui-slider-height);
        height: 300px;
      }

      :host([disabled]) {
        cursor: not-allowed;
      }

      :host([disabled]) #color-slider {
        user-select: none;
        pointer-events: none;
        opacity: 0.55;
      }

      :host([readonly]) {
        cursor: default;
      }

      :host([readonly]) #color-slider {
        pointer-events: none;
      }

      #color-slider__handle {
        position: absolute;
        top: calc(50% - var(--uui-slider-handle-size) / 2);
        width: var(--uui-slider-handle-size);
        height: var(--uui-slider-handle-size);
        background-color: white;
        border-radius: 50%;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
        margin-left: calc(var(--uui-slider-handle-size) / -2);
        left: var(--current-value, 0%);
      }

      :host([vertical]) #color-slider__handle {
        left: unset;
        top: var(--current-value, 100%);
        margin-left: -1px;
        margin-top: calc(var(--uui-slider-handle-size) / -2);
      }

      ::slotted(*:first-child) {
        border-radius: 3px;
        position: absolute;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
      }

      #current-hue {
        border-radius: 3px;
        position: absolute;
        inset: 0 0 0 0;
      }
    `
];
Ce([
  a({ reflect: !0 })
], ue.prototype, "type", 2);
Ce([
  a()
], ue.prototype, "color", 2);
Ce([
  a({ type: Number })
], ue.prototype, "min", 2);
Ce([
  a({ type: Number })
], ue.prototype, "max", 2);
Ce([
  a({ type: Number })
], ue.prototype, "precision", 2);
Ce([
  a({ type: Boolean, reflect: !0 })
], ue.prototype, "vertical", 2);
Ce([
  a({ type: Number })
], ue.prototype, "value", 2);
Ce([
  a({ type: Boolean, reflect: !0 })
], ue.prototype, "readonly", 2);
Ce([
  a({ type: Boolean, reflect: !0 })
], ue.prototype, "disabled", 2);
Ce([
  a({ type: Boolean, attribute: "hide-value-label", reflect: !0 })
], ue.prototype, "hideValueLabel", 2);
ue = Ce([
  d("uui-color-slider")
], ue);
const gr = (e, t) => {
  const i = e._$AN;
  if (i === void 0) return !1;
  for (const o of i) o._$AO?.(t, !1), gr(o, t);
  return !0;
}, Lo = (e) => {
  let t, i;
  do {
    if ((t = e._$AM) === void 0) break;
    i = t._$AN, i.delete(e), e = t;
  } while (i?.size === 0);
}, zu = (e) => {
  for (let t; t = e._$AM; e = t) {
    let i = t._$AN;
    if (i === void 0) t._$AN = i = /* @__PURE__ */ new Set();
    else if (i.has(e)) break;
    i.add(e), jp(t);
  }
};
function Bp(e) {
  this._$AN !== void 0 ? (Lo(this), this._$AM = e, zu(this)) : this._$AM = e;
}
function Hp(e, t = !1, i = 0) {
  const o = this._$AH, r = this._$AN;
  if (r !== void 0 && r.size !== 0) if (t) if (Array.isArray(o)) for (let s = i; s < o.length; s++) gr(o[s], !1), Lo(o[s]);
  else o != null && (gr(o, !1), Lo(o));
  else gr(this, e);
}
const jp = (e) => {
  e.type == xe.CHILD && (e._$AP ??= Hp, e._$AQ ??= Bp);
};
class Rp extends Bi {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(t, i, o) {
    super._$AT(t, i, o), zu(this), this.isConnected = t._$AU;
  }
  _$AO(t, i = !0) {
    t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), i && (gr(this, t), Lo(this));
  }
  setValue(t) {
    if (ql(this._$Ct)) this._$Ct._$AI(t, this);
    else {
      const i = [...this._$Ct._$AH];
      i[this._$Ci] = t, this._$Ct._$AI(i, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
}
const js = /* @__PURE__ */ new WeakMap(), uo = Vi(class extends Rp {
  render(e) {
    return C;
  }
  update(e, [t]) {
    const i = t !== this.G;
    return i && this.G !== void 0 && this.rt(void 0), (i || this.lt !== this.ct) && (this.G = t, this.ht = e.options?.host, this.rt(this.ct = e.element)), C;
  }
  rt(e) {
    if (this.isConnected || (e = void 0), typeof this.G == "function") {
      const t = this.ht ?? globalThis;
      let i = js.get(t);
      i === void 0 && (i = /* @__PURE__ */ new WeakMap(), js.set(t, i)), i.get(this.G) !== void 0 && this.G.call(this.ht, void 0), i.set(this.G, e), e !== void 0 && this.G.call(this.ht, e);
    } else this.G.value = e;
  }
  get lt() {
    return typeof this.G == "function" ? js.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
  }
  disconnected() {
    this.lt === this.ct && this.rt(void 0);
  }
  reconnected() {
    this.rt(this.ct);
  }
});
var Fp = Object.defineProperty, Wp = Object.getOwnPropertyDescriptor, Mu = (e) => {
  throw TypeError(e);
}, Ri = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Wp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Fp(t, i, r), r;
}, Gp = (e, t, i) => t.has(e) || Mu("Cannot " + i), qp = (e, t, i) => t.has(e) ? Mu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Kp = (e, t, i) => (Gp(e, t, "access private method"), i), un, Du;
let kt = class extends He(
  "label",
  Ti(Vr(v))
) {
  constructor() {
    super(), qp(this, un), this.disabled = !1, this.readonly = !1, this.showLabel = !1, this.addEventListener("click", this._setAriaAttributes);
  }
  get value() {
    return this._value ?? "";
  }
  set value(e) {
    const t = this._value;
    this._value = e, this.requestUpdate("value", t);
  }
  get color() {
    return this._color;
  }
  set color(e) {
    const t = this._color;
    this._color = e, this.requestUpdate("color", t);
  }
  _setAriaAttributes() {
    this.selectable && this.setAttribute("aria-checked", this.selected.toString());
  }
  firstUpdated() {
    this._setAriaAttributes();
  }
  willUpdate(e) {
    (e.has("disabled") || e.has("readonly")) && this.selectable && (this.selectable = !this.disabled && !this.readonly, this.deselectable = !this.disabled && !this.readonly), (e.has("selectable") || e.has("selected")) && this._setAriaAttributes();
  }
  focus(e) {
    this.selectableTarget?.focus(e);
  }
  render() {
    return l`
      <button
        id="swatch"
        ${uo(Kp(this, un, Du))}
        aria-label=${this.label}
        ?disabled="${this.disabled}"
        title="${this.label}">
        <div class="color-swatch color-swatch--transparent-bg">
          <div
            class="color-swatch__color"
            style="background: var(--uui-swatch-color, ${this.color ?? this.value})"></div>
          <div
            class="color-swatch__check"
            style="color: var(--uui-swatch-color, ${this.color ?? this.value})">
            ${fs}
          </div>
        </div>
        ${this._renderWithLabel()}
      </button>
    `;
  }
  _renderWithLabel() {
    return this.showLabel ? l`<div class="color-swatch__label">
      <strong>${this.renderLabel()}</strong>
      ${this.value}
    </div>` : C;
  }
};
un = /* @__PURE__ */ new WeakSet();
Du = function(e) {
  this.selectableTarget = e || this;
};
kt.styles = [
  p`
      :host {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        transition: box-shadow 100ms ease-out;
        flex-direction: column;
      }

      :host(*),
      * {
        /* TODO: implement globally shared outline style */
        outline-color: var(--uui-color-focus,#3879ff);
        outline-offset: 4px;
      }

      :host(:focus-within:not([disabled])) {
        outline: none;
      }

      :host(:focus:not([disabled])) #swatch {
        outline-color: var(--uui-color-focus,#3879ff);
        outline-width: var(--uui-swatch-border-width, 1px);
        outline-style: solid;
        outline-offset: var(--uui-swatch-border-width, 1px);
      }

      :host([selectable]) #swatch {
        cursor: pointer;
      }

      :host([disabled]) {
        cursor: not-allowed;
        opacity: 0.5;
      }

      :host([readonly]) {
        cursor: default;
      }

      #swatch {
        cursor: inherit;
        outline: none;
        background: none;
        border: none;
        padding: 0;
        margin: 0;
        text-align: left;
        border-radius: 3px;
      }

      :host(:not([selectable])) #swatch:focus {
        outline: none;
      }

      :host([selectable]) #swatch::after {
        content: '';
        position: absolute;
        pointer-events: none;
        inset: calc(var(--uui-swatch-border-width, 1px) * -1);
        width: calc(100% + calc(var(--uui-swatch-border-width, 1px) * 2));
        height: calc(100% + calc(var(--uui-swatch-border-width, 1px) * 2));
        box-sizing: border-box;
        border: var(--uui-swatch-border-width, 2px) solid
          var(--uui-color-selected,#3544b1);
        border-radius: calc(
          var(--uui-border-radius,3px) + var(--uui-swatch-border-width, 1px)
        );
        transition: opacity 100ms ease-out;
        opacity: 0;
      }
      :host([selectable]:not([disabled]):hover) #swatch::after {
        opacity: 0.33;
      }
      :host([selectable][selected]:not([disabled]):hover) #swatch::after {
        opacity: 0.66;
      }
      :host([selectable][selected]:not([disabled])) #swatch::after {
        opacity: 1;
      }

      .color-swatch {
        position: relative;
        width: var(--uui-swatch-size, 25px);
        height: var(--uui-swatch-size, 25px);
        border-radius: 3px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }

      :host([show-label]) .color-swatch {
        width: 120px;
        height: 50px;
      }

      .color-swatch.color-swatch--transparent-bg {
        background-image:
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, transparent 75%, var(--uui-palette-grey,#c4c4c4) 75%),
          linear-gradient(45deg, var(--uui-palette-grey,#c4c4c4) 25%, transparent 25%);
        background-size: 10px 10px;
        background-position:
          0 0,
          0 0,
          -5px -5px,
          5px 5px;
      }
      .color-swatch__color {
        width: 100%;
        height: 100%;
        border: 1px solid rgba(0, 0, 0, 0.125);
        border-radius: inherit;
        box-sizing: border-box;
      }

      :host([show-label]) .color-swatch__color {
        border-radius: 3px 3px 0 0;
      }

      .color-swatch__check {
        position: absolute;
        vertical-align: middle;
        width: calc(var(--uui-swatch-size, 25px) / 2);
        height: calc(var(--uui-swatch-size, 25px) / 2);
        line-height: 0;
        filter: invert(1) grayscale(1) contrast(9);
        pointer-events: none;
        opacity: 0;
      }

      :host([selected]) .color-swatch__check {
        opacity: 1;
      }

      slot[name='label']::slotted(*),
      .label {
        font-size: var(--uui-size-4,12px);
      }

      .color-swatch__label {
        max-width: 120px;
        box-sizing: border-box;
        padding: var(--uui-size-space-1,3px) var(--uui-size-space-2,6px);
        line-height: 1.5;
        display: flex;
        flex-direction: column;
        background: white;
        border: 1px solid var(--uui-color-border,#d8d7d9);
        border-radius: 0 0 3px 3px;
        font-size: var(--uui-size-4, 12px);
      }

      .color-swatch__label strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        box-sizing: border-box;
      }
    `
];
Ri([
  a()
], kt.prototype, "value", 1);
Ri([
  a()
], kt.prototype, "color", 1);
Ri([
  a({ type: Boolean, reflect: !0 })
], kt.prototype, "disabled", 2);
Ri([
  a({ type: Boolean, reflect: !0 })
], kt.prototype, "readonly", 2);
Ri([
  a({ type: Boolean, attribute: "show-label", reflect: !0 })
], kt.prototype, "showLabel", 2);
kt = Ri([
  d("uui-color-swatch")
], kt);
class to extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Xp = Object.defineProperty, Yp = Object.getOwnPropertyDescriptor, Hr = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Yp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Xp(t, i, r), r;
};
let Yt = class extends He("label", v) {
  constructor() {
    super(), this.value = "", this.disabled = !1, this.readonly = !1, this._onSelected = (e) => {
      const t = e.target;
      this._swatches.includes(t) && (this._selectedElement && (this._selectedElement.selected = !1, this._selectedElement.active = !1, this._selectedElement = void 0), this._selectedElement = t, this._activeElement = this._selectedElement, this.value = this._selectedElement.value || "", this.dispatchEvent(new to(to.CHANGE)));
    }, this._onDeselected = (e) => {
      const t = e.target;
      this._swatches.includes(t) && (this._activeElement === t && (this._activeElement = void 0), this._selectedElement === t && (this._selectedElement.selected = !1, this._selectedElement.active = !1, this._selectedElement = void 0, this.value = "", this.dispatchEvent(
        new to(to.CHANGE)
      )));
    }, this.addEventListener(pi.SELECTED, this._onSelected), this.addEventListener(pi.DESELECTED, this._onDeselected);
  }
  get _activeElement() {
    return this.__activeElement;
  }
  set _activeElement(e) {
    this.__activeElement && (this.__activeElement.active = !1), e && (e.active = !0, this.__activeElement = e);
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "radiogroup"), this.setAttribute("aria-label", this.label);
  }
  willUpdate(e) {
    e.has("label") && this.setAttribute("aria-label", this.label);
  }
  _handleSlotChange() {
    !this._swatches || this._swatches.length === 0 || this._swatches.forEach((e) => {
      e.setAttribute("aria-checked", "false"), e.setAttribute("role", "radio"), this.disabled ? e.setAttribute("disabled", "") : e.setAttribute("selectable", "selectable"), this.readonly && e.setAttribute("readonly", ""), this.value !== "" && e.value === this.value && (e.selected = !0, e.setAttribute("aria-checked", "true"), this._selectedElement = e, this._activeElement = this._selectedElement);
    });
  }
  /**
   * Deselects all swatches.
   *
   * @memberof UUIColorSwatchesElement
   */
  resetSelection() {
    this._swatches.forEach((e) => {
      e.selected = !1, e.active = !1, e.selectable = !e.disabled;
    }), this._activeElement = void 0, this._selectedElement = void 0, this.value = "";
  }
  render() {
    return l`<slot @slotchange=${this._handleSlotChange}></slot>`;
  }
};
Yt.styles = [
  p`
      :host {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }
    `
];
Hr([
  a()
], Yt.prototype, "value", 2);
Hr([
  a({ type: Boolean, reflect: !0 })
], Yt.prototype, "disabled", 2);
Hr([
  a({ type: Boolean, reflect: !0 })
], Yt.prototype, "readonly", 2);
Hr([
  ct({ selector: "uui-color-swatch" })
], Yt.prototype, "_swatches", 2);
Yt = Hr([
  d("uui-color-swatches")
], Yt);
class De extends O {
  static {
    this.CHANGE = "change";
  }
  static {
    this.INNER_SLOT_CHANGE = "inner-slot-change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Zp = Object.defineProperty, Qp = Object.getOwnPropertyDescriptor, Lu = (e) => {
  throw TypeError(e);
}, Dt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Qp(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Zp(t, i, r), r;
}, Jp = (e, t, i) => t.has(e) || Lu("Cannot " + i), ev = (e, t, i) => t.has(e) ? Lu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), wl = (e, t, i) => (Jp(e, t, "access private method"), i), co, cn;
let Be = class extends v {
  constructor() {
    super(...arguments), ev(this, co), this.displayValue = "", this._value = "", this._activeElementValue = null, this._onSlotChange = () => {
      wl(this, co, cn).call(this), this._updateSelection(), this.dispatchEvent(
        new De(De.INNER_SLOT_CHANGE)
      );
    }, this._onSelected = (e) => {
      this._selectedElement && (this._selectedElement.selected = !1, this._selectedElement.active = !1, this._selectedElement = void 0), this._selectedElement = e.composedPath()[0], this.value = this._selectedElement.value || "", this.displayValue = this._selectedElement.displayValue || "", this.dispatchEvent(new De(De.CHANGE));
    }, this._onDeselected = (e) => {
      const t = e.composedPath()[0];
      this._selectedElement === t && (this.value = "", this.displayValue = "", this.dispatchEvent(new De(De.CHANGE)));
    }, this._moveIndex = (e) => {
      const t = Math.min(
        Math.max(this._getActiveIndex + e, 0),
        this._options.length - 1
      );
      this._goToIndex(t);
    }, this._onKeyDown = (e) => {
      if (!(this._options.length <= 0))
        switch (e.code) {
          case "ArrowUp":
            e.preventDefault(), e.ctrlKey ? this._moveIndex(-10) : this._moveIndex(-1);
            break;
          case "ArrowDown":
            e.preventDefault(), e.ctrlKey ? this._moveIndex(10) : this._moveIndex(1);
            break;
          case "Home": {
            e.preventDefault(), this._goToIndex(0);
            break;
          }
          case "Enter": {
            e.preventDefault(), this._getActiveElement?.click();
            break;
          }
          //Space key
          case "Space": {
            e.preventDefault(), e.stopPropagation(), this._getActiveElement?.click();
            break;
          }
          case "End": {
            e.preventDefault(), this._goToIndex(this._options.length - 1);
            break;
          }
        }
    };
  }
  get value() {
    return this._value;
  }
  set value(e) {
    if (this._value === e) return;
    const t = this._value;
    this._value = e, this._updateSelection(), this.requestUpdate("value", t);
  }
  get for() {
    return this._for;
  }
  set for(e) {
    this._for && this._for.removeEventListener("keydown", this._onKeyDown), this._for = e, this._for && this._for.addEventListener("keydown", this._onKeyDown);
  }
  connectedCallback() {
    super.connectedCallback(), this._for || (this._for = this), this.addEventListener(pi.SELECTED, this._onSelected), this.addEventListener(pi.DESELECTED, this._onDeselected);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("keydown", this._onKeyDown), this.removeEventListener(pi.SELECTED, this._onSelected), this.removeEventListener(pi.DESELECTED, this._onDeselected);
  }
  _updateSelection() {
    this.displayValue = "";
    for (const e of this._options)
      e.value === this._value ? (this.displayValue = e.displayValue || "", e.selected = !0) : e.selected = !1;
  }
  get _getActiveIndex() {
    return this._activeElementValue === null ? -1 : this._options.findIndex(
      (e) => e.value === this._activeElementValue
    );
  }
  get _getActiveElement() {
    return this._activeElementValue === null ? null : this._options.find(
      (e) => e.value === this._activeElementValue
    );
  }
  _goToIndex(e) {
    if (this._options.length === 0) return;
    e = Math.min(Math.max(e, 0), this._options.length - 1);
    const t = this._options[e];
    this._activeElementValue = t.value, wl(this, co, cn).call(this), t && t.scrollIntoView({
      behavior: "auto",
      block: "nearest",
      inline: "nearest"
    });
  }
  render() {
    return l` <slot @slotchange=${this._onSlotChange}></slot> `;
  }
};
co = /* @__PURE__ */ new WeakSet();
cn = function() {
  for (let t = 0; t < this._activeOptions.length; t++)
    this._activeOptions[t].active = !1;
  const e = this._getActiveElement;
  e ? e.active = !0 : this._goToIndex(0);
};
Be.styles = [
  p`
      :host {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
      }
    `
];
Dt([
  a()
], Be.prototype, "value", 1);
Dt([
  a({ type: String })
], Be.prototype, "displayValue", 2);
Dt([
  a({ attribute: !1 })
], Be.prototype, "for", 1);
Dt([
  ct({
    flatten: !0,
    selector: "uui-combobox-list-option:not([disabled])"
  })
], Be.prototype, "_options", 2);
Dt([
  ct({
    flatten: !0,
    selector: "uui-combobox-list-option[active]"
  })
], Be.prototype, "_activeOptions", 2);
Dt([
  m()
], Be.prototype, "_value", 2);
Dt([
  m()
], Be.prototype, "_activeElementValue", 2);
Be = Dt([
  d("uui-combobox-list")
], Be);
var tv = Object.defineProperty, iv = Object.getOwnPropertyDescriptor, Fi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? iv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && tv(t, i, r), r;
};
let Ct = class extends Ti(
  Vr(v)
) {
  constructor() {
    super(), this._disabled = !1, this._displayValue = "", this.selectable = !0, this.deselectable = !1;
  }
  get value() {
    return this._value ? this._value : this.textContent?.trim() || "";
  }
  set value(e) {
    const t = this._value;
    this._value = e, this.requestUpdate("value", t);
  }
  get displayValue() {
    return this._displayValue ? this._displayValue : this.textContent?.trim() || "";
  }
  set displayValue(e) {
    const t = this._displayValue;
    this._displayValue = e, this.requestUpdate("displayValue", t);
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(e) {
    const t = this._disabled;
    this._disabled = e, this.selectable = !this._disabled, this.requestUpdate("disabled", t);
  }
  render() {
    return l`<slot></slot>`;
  }
};
Ct.styles = [
  p`
      :host {
        position: relative;
        cursor: pointer;
        margin: 1px var(--uui-size-2,6px);
        border-radius: var(--uui-border-radius,3px);
        outline: 2px solid transparent;
        outline-offset: -2px;
        padding: var(--uui-size-1,3px);
        padding-left: var(--uui-size-2,6px);
      }

      :host(:first-child) {
        margin-top: 6px;
      }
      :host(:last-child) {
        margin-bottom: 6px;
      }

      :host([selected]):host([active])::after {
        display: block;
        content: '';
        position: absolute;
        inset: 0px;
        outline: var(--uui-color-surface,#fff) solid 2px;
        outline-offset: -4px;
      }
      /*
      :host::before {
        display: block;
        content: '';
        opacity: 0;
        position: absolute;
        inset: 0;
        background-color: var(--uui-color-selected);
      }

      :host(:hover)::before {
        opacity: 0.15;
        border-radius: var(--uui-border-radius);
      } */

      :host(:hover) {
        background-color: var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ));
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }

      :host([disabled]) {
        cursor: auto;
        color: var(--uui-color-disabled-contrast,#c4c4c4);
        background-color: var(--uui-color-disabled,#f3f3f5);
      }

      :host([disabled]:hover) {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }

      :host([active]) {
        outline-color: var(--uui-color-focus,#3879ff);
      }

      :host([selected]) {
        color: var(--uui-color-selected-contrast,#fff);
        background-color: var(--uui-color-selected,#3544b1);
      }

      :host([selected]:hover) {
        color: var(--uui-color-selected-contrast,#fff);
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }
      :host([selected][disabled]) {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
    `
];
Fi([
  m()
], Ct.prototype, "_disabled", 2);
Fi([
  m()
], Ct.prototype, "_displayValue", 2);
Fi([
  a({ type: String })
], Ct.prototype, "value", 1);
Fi([
  a({ type: String, attribute: "display-value" })
], Ct.prototype, "displayValue", 1);
Fi([
  a({ type: Boolean, reflect: !0 })
], Ct.prototype, "disabled", 1);
Ct = Fi([
  d("uui-combobox-list-option")
], Ct);
class Ae extends O {
  static {
    this.SEARCH = "search";
  }
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var rv = Object.defineProperty, ov = Object.getOwnPropertyDescriptor, Tu = (e) => {
  throw TypeError(e);
}, ee = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? ov(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && rv(t, i, r), r;
}, la = (e, t, i) => t.has(e) || Tu("Cannot " + i), $ = (e, t, i) => (la(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Z = (e, t, i) => t.has(e) ? Tu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Nu = (e, t, i, o) => (la(e, t, "write to private field"), t.set(e, i), i), ho = (e, t, i) => (la(e, t, "access private method"), i), se, ui, vi, Vu, ar, To, po, vo, hn, No, Vo, dn, lr, ci, pn, fo, bo, vn, go;
let q = class extends je(v, "") {
  constructor() {
    super(...arguments), Z(this, vi), this.closeLabel = "Close", this.disabled = !1, this.hideExpandSymbol = !1, this.readonly = !1, this.placeholder = "", Z(this, se), Z(this, ui), this._displayValue = "", this._search = "", this._isPhone = !1, this._isOpen = !1, Z(this, ar, () => {
      this._isPhone = $(this, ui).matches;
    }), Z(this, po, () => requestAnimationFrame(() => this._input.focus())), Z(this, vo, () => requestAnimationFrame(() => {
      this.shadowRoot?.activeElement || $(this, ci).call(this);
    })), Z(this, hn, (e) => {
      e.preventDefault(), e.stopImmediatePropagation(), this.search = e.target.value, this.dispatchEvent(new Ae(Ae.SEARCH)), $(this, lr).call(this);
    }), Z(this, No, () => {
      this.value && this.value !== $(this, se)?.value && ho(this, vi, To).call(this);
    }), Z(this, Vo, () => {
      this.value = $(this, se)?.value || "", this.search = this.value ? this.search : "", $(this, ci).call(this), this.dispatchEvent(new Ae(Ae.CHANGE));
    }), Z(this, dn, () => {
      this.readonly || (this.open = !this.open);
    }), Z(this, lr, () => {
      this.open || this.readonly || (this.open = !0);
    }), Z(this, ci, () => {
      this.open && (this.open = !1, this.search = "", this._input.value = this._displayValue, this.dispatchEvent(new Ae(Ae.SEARCH)));
    }), Z(this, pn, (e) => {
      if (this.open === !1 && e.code === "Enter" && (e.preventDefault(), e.stopImmediatePropagation()), (e.code === "ArrowUp" || e.code === "ArrowDown") && $(this, lr).call(this), e.code === "Space") {
        if (this._isOpen) return;
        e.preventDefault(), e.stopImmediatePropagation(), $(this, lr).call(this);
      }
      e.code === "Escape" && $(this, ci).call(this);
    }), Z(this, fo, (e) => {
      e.key && e.key !== "Enter" || (e.preventDefault(), e.stopImmediatePropagation(), this.value = "", this.search = "", this._input.value = this._displayValue, this._input.focus(), this.dispatchEvent(new Ae(Ae.SEARCH)), this.dispatchEvent(new Ae(Ae.CHANGE)));
    }), Z(this, bo, () => l`<uui-input
      slot="trigger"
      id="combobox-input"
      label="combobox-input"
      type="text"
      .value=${this._displayValue}
      .placeholder=${this.placeholder}
      autocomplete="off"
      .disabled=${this.disabled}
      .readonly=${this.readonly}
      popovertarget="combobox-popover"
      @click=${$(this, dn)}
      @input=${$(this, hn)}
      @keydown=${$(this, pn)}>
      <slot name="input-prepend" slot="prepend"></slot>
      ${$(this, vn).call(this)}
      ${this.hideExpandSymbol ? C : l`<div id="expand-symbol-wrapper" slot="append">
            <uui-symbol-expand .open=${this._isOpen}></uui-symbol-expand>
          </div>`}
      <slot name="input-append" slot="append"></slot>
    </uui-input>`), Z(this, vn, () => this.disabled || this.readonly ? C : l`<uui-button
      id="clear-button"
      @click=${$(this, fo)}
      @keydown=${$(this, fo)}
      label="clear"
      slot="append"
      compact
      style="height: 100%;"
      tabindex=${this.value || this.search ? "" : "-1"}
      class=${this.value || this.search ? "visible" : ""}>
      <uui-icon name="remove" .fallback=${Xn.strings[0]}></uui-icon>
    </uui-button>`), Z(this, go, () => l`<div id="dropdown">
      <uui-scroll-container tabindex="-1" id="scroll-container">
        <slot @slotchange=${ho(this, vi, Vu)}></slot>
      </uui-scroll-container>
    </div>`);
  }
  get value() {
    return super.value;
  }
  set value(e) {
    super.value = e, typeof e == "string" && ho(this, vi, To).call(this);
  }
  get search() {
    return this._search;
  }
  set search(e) {
    if (this.search === e) return;
    const t = this._search;
    this._search = e, this.requestUpdate("search", t);
  }
  get open() {
    return this._isOpen;
  }
  set open(e) {
    const t = e;
    this._isOpen = e;
    const i = this._comboboxPopoverElement;
    if (i)
      if (e) {
        const o = this._input.offsetWidth;
        i.style.setProperty("--popover-width", `${o}px`), i.showPopover();
      } else
        i.hidePopover();
    this.requestUpdate("open", t);
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("blur", $(this, vo)), this.addEventListener("mousedown", $(this, po)), Nu(this, ui, window.matchMedia("(max-width: 600px)")), $(this, ar).call(this), $(this, ui).addEventListener("change", $(this, ar)), y(this, "uui-icon"), y(this, "uui-input"), y(this, "uui-button"), y(this, "uui-combobox-list"), y(this, "uui-scroll-container"), y(this, "uui-popover-container"), y(this, "uui-symbol-expand");
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("blur", $(this, vo)), this.removeEventListener("mousedown", $(this, po)), $(this, ui).removeEventListener("change", $(this, ar));
  }
  getFormElement() {
    return this._input;
  }
  async focus() {
    await this.updateComplete, this._input.focus();
  }
  async blur() {
    await this.updateComplete, this._input.blur();
  }
  async click() {
    await this.updateComplete, this._input.click();
  }
  render() {
    return this._isPhone && this.open ? l`<div id="phone-wrapper">
        <uui-button label="close" look="primary" @click=${$(this, ci)}>
          ${this.closeLabel}
        </uui-button>
        ${$(this, bo).call(this)} ${$(this, go).call(this)}
      </div>` : l`
        ${$(this, bo).call(this)}
        <uui-popover-container
          id="combobox-popover"
          popover="manual"
          placement="bottom-end">
          ${$(this, go).call(this)}
        </uui-popover-container>
      `;
  }
};
se = /* @__PURE__ */ new WeakMap();
ui = /* @__PURE__ */ new WeakMap();
vi = /* @__PURE__ */ new WeakSet();
Vu = function() {
  $(this, se) && ($(this, se).removeEventListener(
    De.CHANGE,
    $(this, Vo)
  ), $(this, se).removeEventListener(
    De.INNER_SLOT_CHANGE,
    $(this, No)
  ));
  const e = this._comboboxListElements?.[0];
  e && (Nu(this, se, e), $(this, se).for = this, $(this, se).addEventListener(
    De.CHANGE,
    $(this, Vo)
  ), $(this, se).addEventListener(
    De.INNER_SLOT_CHANGE,
    $(this, No)
  )), this.updateComplete.then(() => {
    ho(this, vi, To).call(this);
  });
};
ar = /* @__PURE__ */ new WeakMap();
To = function() {
  $(this, se) && ($(this, se).value = this.value, requestAnimationFrame(
    () => this._displayValue = $(this, se).displayValue || ""
  ));
};
po = /* @__PURE__ */ new WeakMap();
vo = /* @__PURE__ */ new WeakMap();
hn = /* @__PURE__ */ new WeakMap();
No = /* @__PURE__ */ new WeakMap();
Vo = /* @__PURE__ */ new WeakMap();
dn = /* @__PURE__ */ new WeakMap();
lr = /* @__PURE__ */ new WeakMap();
ci = /* @__PURE__ */ new WeakMap();
pn = /* @__PURE__ */ new WeakMap();
fo = /* @__PURE__ */ new WeakMap();
bo = /* @__PURE__ */ new WeakMap();
vn = /* @__PURE__ */ new WeakMap();
go = /* @__PURE__ */ new WeakMap();
q.styles = [
  p`
      :host {
        display: inline-flex;
      }

      #combobox-input {
        width: 100%;
        border-radius: var(--uui-size-1,3px);
      }

      #combobox-popover {
        width: var(--uui-dropdown-width, var(--popover-width, inherit));
      }

      #scroll-container {
        overflow-y: auto;
        width: 100%;
        max-height: var(--uui-combobox-popover-max-height, 500px);
      }
      #expand-symbol-wrapper {
        height: 100%;
        padding-right: var(--uui-size-space-3,9px);
        display: flex;
        justify-content: center;
      }

      #clear-button {
        opacity: 0;
        transition: opacity 80ms;
      }

      :host(:not([disabled]):not([readonly]):focus-within)
        #clear-button.visible,
      :host(:not([disabled]):not([readonly]):hover) #clear-button.visible {
        opacity: 1;
      }

      #dropdown {
        overflow: hidden;
        z-index: -1;
        background-color: var(
          --uui-combobox-popover-background-color,
          var(--uui-color-surface,#fff)
        );
        border: 1px solid var(--uui-color-border,#d8d7d9);
        border-radius: var(--uui-border-radius,3px);
        width: 100%;
        box-sizing: border-box;
        box-shadow: var(--uui-shadow-depth-3,0 10px 20px rgba(0,0,0,0.19) , 0 6px 6px rgba(0,0,0,0.23));
      }

      :host([disabled]) #caret {
        fill: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      #phone-wrapper {
        position: fixed;
        inset: 0;
        display: flex;
        flex-direction: column;
        z-index: 1;
        font-size: 1.1em;
      }

      #phone-wrapper #dropdown {
        display: flex;
      }

      #phone-wrapper #combobox-input {
        height: var(--uui-size-16,48px);
      }

      #phone-wrapper > uui-button {
        height: var(--uui-size-14,42px);
        width: 100%;
      }

      #phone-wrapper #scroll-container {
        max-height: unset;
      }
    `
];
ee([
  a({ attribute: "value", reflect: !0 })
], q.prototype, "value", 1);
ee([
  a({ type: String })
], q.prototype, "search", 1);
ee([
  a({ type: Boolean })
], q.prototype, "open", 1);
ee([
  a({ type: String, attribute: "close-label" })
], q.prototype, "closeLabel", 2);
ee([
  a({ type: Boolean, reflect: !0 })
], q.prototype, "disabled", 2);
ee([
  a({ type: Boolean, reflect: !1, attribute: "hide-expand-symbol" })
], q.prototype, "hideExpandSymbol", 2);
ee([
  a({ type: Boolean, reflect: !0 })
], q.prototype, "readonly", 2);
ee([
  a()
], q.prototype, "placeholder", 2);
ee([
  P("#combobox-input")
], q.prototype, "_input", 2);
ee([
  P("#combobox-popover")
], q.prototype, "_comboboxPopoverElement", 2);
ee([
  ct({
    flatten: !0,
    selector: "uui-combobox-list"
  })
], q.prototype, "_comboboxListElements", 2);
ee([
  m()
], q.prototype, "_displayValue", 2);
ee([
  m()
], q.prototype, "_search", 2);
ee([
  m()
], q.prototype, "_isPhone", 2);
ee([
  m()
], q.prototype, "_isOpen", 2);
q = ee([
  d("uui-combobox")
], q);
var sv = Object.defineProperty, nv = Object.getOwnPropertyDescriptor, ua = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? nv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && sv(t, i, r), r;
};
let Pr = class extends v {
  constructor() {
    super(...arguments), this.headline = null, this._headlineSlotHasContent = !1, this._headlineSlotChanged = (e) => {
      this._headlineSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
    };
  }
  /**
   * Renders a h3 with the headline slot nested
   * @returns {TemplateResult}
   * @protected
   * @method
   */
  renderHeadline() {
    return l` <h3
      style=${this._headlineSlotHasContent || this.headline !== null ? "" : "display: none"}>
      ${this.headline}
      <slot name="headline" @slotchange=${this._headlineSlotChanged}></slot>
    </h3>`;
  }
  /**
   * Renders default slot
   * @returns {TemplateResult}
   * @protected
   * @method
   */
  renderContent() {
    return l`<slot></slot>`;
  }
  /**
   * Renders actions slot
   * @returns {TemplateResult}
   * @protected
   * @method
   */
  renderActions() {
    return l`<slot id="actions" name="actions"></slot>`;
  }
  render() {
    return l`${this.renderHeadline()} ${this.renderContent()}
    ${this.renderActions()} `;
  }
};
Pr.styles = [
  p`
      :host {
        display: block;
        padding: var(--uui-size-10,30px) var(--uui-size-14,42px);
        color: var(--uui-color-text,#060606);
      }

      #actions {
        margin-top: var(--uui-size-8,24px);
        display: flex;
        justify-content: end;
        gap: var(--uui-size-4,12px);
      }
    `
];
ua([
  a({ type: String })
], Pr.prototype, "headline", 2);
ua([
  m()
], Pr.prototype, "_headlineSlotHasContent", 2);
Pr = ua([
  d("uui-dialog-layout")
], Pr);
var av = Object.getOwnPropertyDescriptor, lv = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? av(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let fn = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
fn.styles = [
  p`
      :host {
        position: relative;
        display: block;
        max-width: 580px;
        color: var(--uui-color-text,#060606);

        background-color: var(
          --uui-dialog-background-color,
          var(--uui-color-surface,#fff)
        );

        box-shadow: var(--uui-shadow-depth-5,0 19px 38px rgba(0,0,0,0.30) , 0 15px 12px rgba(0,0,0,0.22));
        border-radius: var(
          --uui-dialog-border-radius,
          calc(var(--uui-border-radius,3px) * 2)
        );
      }
    `
];
fn = lv([
  d("uui-dialog")
], fn);
var uv = Object.defineProperty, cv = Object.getOwnPropertyDescriptor, Bu = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? cv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && uv(t, i, r), r;
};
let Bo = class extends v {
  constructor() {
    super(...arguments), this.error = !1;
  }
  render() {
    return l`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      id="upload-icon">
      <path
        d=${this.error ? "M254.501 38.16c-120.308 0-217.838 97.53-217.838 217.838 0 120.31 97.53 217.838 217.838 217.838 120.31 0 217.838-97.528 217.838-217.838 0-120.308-97.528-217.838-217.838-217.838zm151.667 217.838c0 29.861-8.711 57.708-23.671 81.209L173.293 128.002c23.499-14.961 51.345-23.67 81.208-23.67 83.629.001 151.667 68.037 151.667 151.666zm-303.332 0c0-29.859 8.71-57.707 23.67-81.204l209.201 209.201c-23.498 14.96-51.346 23.671-81.206 23.671-83.632 0-151.665-68.04-151.665-151.668z" : "M206.491 364.184h99.013V223.676h92.922L255.997 51.111 113.575 223.676h92.916zM85.043 398.311h341.912v62.578H85.043z"} />
    </svg> `;
  }
};
Bo.styles = [
  p`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      #upload-icon {
        fill: var(--uui-color-default,#1b264f);
        width: 100px;
        transition: fill 0.3s ease;
        position: relative;
        z-index: 2;
      }

      :host([error]) #upload-icon {
        fill: var(--uui-color-invalid,#c31d4c);
      }
    `
];
Bu([
  a({ type: Boolean, reflect: !0 })
], Bo.prototype, "error", 2);
Bo = Bu([
  d("uui-symbol-file-dropzone")
], Bo);
class pt extends O {
  static {
    this.CHANGE = "change";
  }
  static {
    this.REJECT = "reject";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var hv = Object.defineProperty, dv = Object.getOwnPropertyDescriptor, Wi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? dv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && hv(t, i, r), r;
};
let Et = class extends He("", v) {
  constructor() {
    super(), this._acceptedFileExtensions = [], this._acceptedMimeTypes = [], this._accept = "", this.disallowFolderUpload = !1, this.multiple = !1, this.addEventListener("dragenter", this._onDragEnter, !1), this.addEventListener("dragleave", this._onDragLeave, !1), this.addEventListener("dragover", this._onDragOver, !1), this.addEventListener("drop", this._onDrop, !1);
  }
  set accept(e) {
    if (e) {
      const i = [], o = [];
      e.split(",").forEach((r) => {
        r = r.trim().toLowerCase(), /[a-z]+\/[a-z*]/s.test(r) ? i.push(r) : o.push(r.replace(/^\./, ""));
      }), this._acceptedMimeTypes = i, this._acceptedFileExtensions = o;
    } else
      this._acceptedMimeTypes = [], this._acceptedFileExtensions = [];
    const t = this._accept;
    this._accept = e, this.requestUpdate("accept", t);
  }
  get accept() {
    return this._accept;
  }
  /**
   * Opens the native file picker to select a file.
   * @method browse
   */
  browse() {
    this._input.click();
  }
  /**
   * Check if folder upload should be processed based on component settings.
   * @returns true if folder upload is allowed and multiple files are enabled
   */
  _shouldProcessFolder() {
    return !this.disallowFolderUpload && this.multiple;
  }
  async _getAllEntries(e) {
    const t = [...e].filter((i) => i?.kind === "file").map((i) => this._getEntry(i)).filter((i) => i !== null);
    return this._processRootEntries(t);
  }
  async _processRootEntries(e) {
    const t = [], i = [], o = [];
    for (const r of e)
      if (r.isDirectory)
        this._shouldProcessFolder() && t.push(await this._mkdir(r));
      else {
        const s = await this._getAsFile(r);
        this._isAccepted(s) ? i.push(s) : o.push(s);
      }
    return { files: i, folders: t, rejectedFiles: o };
  }
  /**
   * Get the filesystem entry (file or directory) from a DataTransferItem.
   * @remark Supports both WebKit and non-WebKit browsers.
   */
  _getEntry(e) {
    let t = null;
    return "webkitGetAsEntry" in e ? t = e.webkitGetAsEntry() : "getAsEntry" in e && (t = e.getAsEntry()), t;
  }
  // Process entries from a directory reader
  async _processEntries(e, t, i) {
    for (const o of e)
      if (o.isFile) {
        const r = await this._getAsFile(o);
        this._isAccepted(r) && i.push(r);
      } else if (o.isDirectory) {
        const r = await this._mkdir(o);
        t.push(r);
      }
  }
  // Read entries from a directory reader recursively
  async _readAllEntries(e, t, i) {
    return new Promise((o, r) => {
      e.readEntries(async (s) => {
        if (!s.length) {
          o();
          return;
        }
        await this._processEntries(s, t, i), await this._readAllEntries(e, t, i), o();
      }, r);
    });
  }
  // Make directory structure
  async _mkdir(e) {
    const t = e.createReader(), i = [], o = [];
    return await this._readAllEntries(t, i, o), { folderName: e.name, folders: i, files: o };
  }
  _isAccepted(e) {
    if (this._acceptedFileExtensions.length === 0 && this._acceptedMimeTypes.length === 0)
      return !0;
    const t = e.type.toLowerCase(), i = e.name.split(".").pop();
    if (i && this._acceptedFileExtensions.includes(i.toLowerCase()))
      return !0;
    for (const o of this._acceptedMimeTypes) {
      if (t === o)
        return !0;
      if (o.endsWith("/*") && t.startsWith(o.replace("*", "")))
        return !0;
    }
    return !1;
  }
  async _getAsFile(e) {
    return new Promise((t, i) => e.file(t, i));
  }
  async _onDrop(e) {
    e.preventDefault(), this._dropzone.classList.remove("hover");
    const t = e.dataTransfer?.items;
    if (t) {
      const i = await this._getAllEntries(t);
      if (this.multiple === !1 && i.files.length && (i.files = [i.files[0]], i.folders = [], i.rejectedFiles = []), i.rejectedFiles.length > 0 && this.dispatchEvent(
        new pt(pt.REJECT, {
          detail: { files: i.rejectedFiles, folders: [] }
        })
      ), !i.files.length && !i.folders.length)
        return;
      this.dispatchEvent(
        new pt(pt.CHANGE, {
          detail: {
            files: i.files,
            folders: i.folders
          }
        })
      );
    }
  }
  _onDragOver(e) {
    e.preventDefault();
  }
  _onDragEnter(e) {
    this._dropzone.classList.add("hover"), e.preventDefault();
  }
  _onDragLeave(e) {
    this._dropzone.classList.remove("hover"), e.preventDefault();
  }
  _onFileInputChange() {
    const e = this._input.files ? Array.from(this._input.files) : [];
    this.multiple === !1 && e.length > 1 && e.splice(1, e.length - 1);
    const t = e.filter((r) => this._isAccepted(r)), i = e.filter((r) => !this._isAccepted(r));
    i.length > 0 && (this.multiple || t.length === 0) && this.dispatchEvent(
      new pt(pt.REJECT, {
        detail: { files: i, folders: [] }
      })
    ), t.length && this.dispatchEvent(
      new pt(pt.CHANGE, {
        detail: {
          files: t,
          folders: []
        }
      })
    );
  }
  render() {
    return l`
      <div id="dropzone">
        <uui-symbol-file-dropzone id="symbol"></uui-symbol-file-dropzone>
        ${this.renderLabel()}
        <input
          @click=${(e) => e.stopImmediatePropagation()}
          id="input"
          type="file"
          accept=${this.accept}
          ?multiple=${this.multiple}
          @change=${this._onFileInputChange}
          aria-label="${this.label}" />
        <slot></slot>
      </div>
    `;
  }
};
Et.styles = [
  p`
      #dropzone {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        padding: var(--uui-size-4,12px);
        border: 3px solid transparent;
        margin: -3px;
        backdrop-filter: blur(2px);
      }
      #dropzone.hover {
        border-color: var(--uui-color-default,#1b264f);
      }
      #dropzone.hover::before {
        content: '';
        position: absolute;
        inset: 0;
        opacity: 0.2;
        border-color: var(--uui-color-default,#1b264f);
        background-color: var(--uui-color-default,#1b264f);
      }
      #symbol {
        color: var(--uui-color-default,#1b264f);
        max-width: 100%;
        max-height: 100%;
      }
      #input {
        position: absolute;
        width: 0px;
        height: 0px;
        opacity: 0;
        display: none;
      }
    `
];
Wi([
  P("#input")
], Et.prototype, "_input", 2);
Wi([
  P("#dropzone")
], Et.prototype, "_dropzone", 2);
Wi([
  a({ type: String })
], Et.prototype, "accept", 1);
Wi([
  a({
    type: Boolean,
    reflect: !0,
    attribute: "disallow-folder-upload"
  })
], Et.prototype, "disallowFolderUpload", 2);
Wi([
  a({ type: Boolean })
], Et.prototype, "multiple", 2);
Et = Wi([
  d("uui-file-dropzone")
], Et);
class pv {
  static humanFileSize(t, i = !1, o = 1) {
    const r = i ? 1e3 : 1024;
    if (Math.abs(t) < r)
      return t + " B";
    const s = i ? ["kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"] : ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
    let n = -1;
    const u = 10 ** o;
    do
      t /= r, ++n;
    while (Math.round(Math.abs(t) * u) / u >= r && n < s.length - 1);
    return t.toFixed(o) + " " + s[n];
  }
}
var vv = Object.defineProperty, fv = Object.getOwnPropertyDescriptor, We = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? fv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && vv(t, i, r), r;
};
let me = class extends v {
  constructor() {
    super(...arguments), this._name = "", this._url = "", this._extension = "", this._src = "", this._size = 0, this._isDirectory = !1;
  }
  get file() {
    return this._file;
  }
  set file(e) {
    const t = this._file;
    e instanceof File && (this._name = e.name.split(".")[0], this._extension = e.name.split(".")[1], this._isDirectory = !1, this._size = e.size, this._isFileAnImage(e) && (this._isImage = !0, this._getThumbnail(e).then((i) => {
      this._src = i;
    })), this.requestUpdate("file", t));
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-symbol-file-thumbnail"), y(this, "uui-symbol-folder"), y(this, "uui-symbol-file");
  }
  _openSource() {
    window.open(this._url, "_blank");
  }
  _fileTypeTemplate() {
    return this._isDirectory ? l`<uui-symbol-folder id="file-symbol"></uui-symbol-folder>` : this._isImage ? l`<uui-symbol-file-thumbnail
        .src=${this._src}
        .alt=${this._name}
        id="file-symbol"></uui-symbol-file-thumbnail>` : l`<uui-symbol-file
      id="file-symbol"
      .type=${this._extension}></uui-symbol-file>`;
  }
  _renderLongName() {
    const t = this._name.substring(0, this._name.length - 6), i = this._name.substring(
      this._name.length - 6,
      this._name.length
    );
    return l`
      <span
        id="file-name"
        class=${this._url ? "has-source" : ""}
        @click=${() => this._url ? this._openSource() : ""}
        @keydown=${() => ""}>
        <span id="file-name-start">${t}</span>
        <span id="file-name-end">${i}</span>
      </span>
    `;
  }
  _isFileAnImage(e) {
    return e ? e.type.split("/")[0] === "image" : !1;
  }
  async _getThumbnail(e) {
    return await new Promise((t) => {
      const i = new FileReader();
      i.readAsDataURL(e), i.onload = () => {
        t(i.result);
      };
    });
  }
  render() {
    return l`
      <slot id="actions" name="actions"></slot>
      ${this._fileTypeTemplate()}
      <div id="file-info">
        ${this._renderLongName()}
        <span id="file-size">
          ${this._size && !this._isDirectory ? l`${pv.humanFileSize(this._size, !0)}` : ""}
        </span>
      </div>
    `;
  }
};
me.styles = [
  p`
      :host {
        position: relative;
        display: grid;
        /* These have to be changed together */
        grid-template-rows: 100px 50px;
        width: 150px;
        height: 150px;
        /* --------------------------------- */
        box-sizing: border-box;
        aspect-ratio: 1;
        color: var(--uui-color-text,#060606);
      }

      :host(:hover) slot[name='actions']::slotted(*) {
        opacity: 1;
      }

      slot[name='actions']::slotted(*) {
        position: absolute;
        top: 8px;
        right: 8px;
        max-width: 100%;
        height: 32px;
        font-size: 13px;
        opacity: 0;
        z-index: 1;
        transition: opacity 150ms;
      }

      #file-symbol {
        aspect-ratio: 1 / 1;
        margin: auto;
        max-width: 100%;
        max-height: 100%;
      }

      #file-info {
        min-width: 0;
        display: flex;
        text-align: center;
        flex-direction: column;
        font-size: 1rem;
      }

      #file-name {
        display: flex;
        justify-content: center;
      }

      #file-name-start {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      #file-name-end {
        white-space: nowrap;
      }

      #file-size {
        opacity: 0.6;
      }

      .has-source:hover {
        text-decoration: underline;
        cursor: pointer;
      }
    `
];
We([
  m()
], me.prototype, "_name", 2);
We([
  m()
], me.prototype, "_url", 2);
We([
  m()
], me.prototype, "_extension", 2);
We([
  m()
], me.prototype, "_src", 2);
We([
  m()
], me.prototype, "_size", 2);
We([
  m()
], me.prototype, "_isDirectory", 2);
We([
  m()
], me.prototype, "_file", 2);
We([
  m()
], me.prototype, "_isImage", 2);
We([
  a({ attribute: !1 })
], me.prototype, "file", 1);
me = We([
  d("uui-file-preview")
], me);
var bv = Object.defineProperty, gv = Object.getOwnPropertyDescriptor, _s = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? gv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && bv(t, i, r), r;
};
let Oi = class extends v {
  constructor() {
    super(...arguments), this.description = null, this._labelSlotHasContent = !1, this._labelSlotChanged = (e) => {
      this._labelSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
    }, this._descriptionSlotHasContent = !1, this._descriptionSlotChanged = (e) => {
      this._descriptionSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
    };
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-form-validation-message");
  }
  render() {
    return l`
      <div id="label" style=${this._labelSlotHasContent ? "" : "display: none"}>
        <slot name="label" @slotchange=${this._labelSlotChanged}></slot>
      </div>
      <div
        id="description"
        style=${this._descriptionSlotHasContent || this.description !== null ? "" : "display: none"}>
        ${this.description}
        <slot
          name="description"
          @slotchange=${this._descriptionSlotChanged}></slot>
      </div>
      <uui-form-validation-message>
        <slot></slot>
        <slot name="message" slot="message"></slot>
      </uui-form-validation-message>
    `;
  }
};
Oi.styles = [
  p`
      :host {
        position: relative;
        display: block;
        margin-top: var(--uui-size-space-5,18px);
        margin-bottom: var(--uui-size-space-5,18px);
      }
      #label {
        margin-top: -5px;
        margin-bottom: 5px;
      }
      #description {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
        font-size: var(--uui-type-small-size,12px);
      }
      #label + #description {
        margin-top: -8px;
        min-height: 8px;
      }
    `
];
_s([
  a({ type: String })
], Oi.prototype, "description", 2);
_s([
  m()
], Oi.prototype, "_labelSlotHasContent", 2);
_s([
  m()
], Oi.prototype, "_descriptionSlotHasContent", 2);
Oi = _s([
  d("uui-form-layout-item")
], Oi);
class bn extends Bi {
  constructor(t) {
    if (super(t), this.it = C, t.type !== xe.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === C || t == null) return this._t = void 0, this.it = t;
    if (t === ne) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const i = [t];
    return i.raw = i, this._t = { _$litType$: this.constructor.resultType, strings: i, values: [] };
  }
}
bn.directiveName = "unsafeHTML", bn.resultType = 1;
const mo = Vi(bn);
var mv = Object.defineProperty, _v = Object.getOwnPropertyDescriptor, Hu = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? _v(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && mv(t, i, r), r;
};
let Ho = class extends v {
  constructor() {
    super(), this._for = null, this._messages = /* @__PURE__ */ new Map(), this._onControlInvalid = (e) => {
      const t = e.composedPath()[0];
      t.pristine === !1 ? this._messages.set(t, t.validationMessage) : this._messages.delete(t), this.requestUpdate("_messages");
    }, this._onControlValid = (e) => {
      const t = e.composedPath()[0];
      this._messages.delete(t), this.requestUpdate("_messages");
    }, this.for === null && (this.for = this);
  }
  get for() {
    return this._for;
  }
  set for(e) {
    let t = null;
    typeof e == "string" ? t = this.getRootNode()?.getElementById(e) : e instanceof HTMLElement && (t = e);
    const i = t ?? this, o = this._for;
    o !== i && (o !== null && (o.removeEventListener(
      Kr.INVALID,
      this._onControlInvalid
    ), o.removeEventListener(
      Kr.VALID,
      this._onControlValid
    )), this._for = i, this._for.addEventListener(
      Kr.INVALID,
      this._onControlInvalid
    ), this._for.addEventListener(
      Kr.VALID,
      this._onControlValid
    ));
  }
  render() {
    return l`
      <slot></slot>
      <div id="messages">
        ${ds(
      this._messages,
      (e) => l`<div>${mo(e[1])}</div>`
    )}
        <slot name="message"></slot>
      </div>
    `;
  }
};
Ho.styles = [
  p`
      #messages {
        color: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
    `
];
Hu([
  a({ reflect: !1, attribute: !0 })
], Ho.prototype, "for", 1);
Ho = Hu([
  d("uui-form-validation-message")
], Ho);
var yv = Object.getOwnPropertyDescriptor, wv = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? yv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let xl = class extends v {
  constructor() {
    super(...arguments), this._formElement = null;
  }
  getFormElement() {
    return this._formElement;
  }
  _onSlotChanged(e) {
    this._formElement && (this._formElement.removeEventListener("submit", this._onSubmit), this._formElement.removeEventListener("reset", this._onReset));
    const t = e.target.assignedNodes({ flatten: !0 }).filter((i) => i instanceof HTMLFormElement);
    this._formElement = t.length > 0 ? t[0] : null, this._formElement && (this._formElement.setAttribute("novalidate", ""), this._formElement.addEventListener("submit", this._onSubmit), this._formElement.addEventListener("reset", this._onReset));
  }
  _onSubmit(e) {
    if (e.target === null)
      return;
    const t = e.target;
    if (!t.checkValidity()) {
      t.setAttribute("submit-invalid", "");
      return;
    }
    t.removeAttribute("submit-invalid");
  }
  _onReset(e) {
    e.target !== null && e.target.removeAttribute("submit-invalid");
  }
  render() {
    return l`<slot @slotchange=${this._onSlotChanged}></slot>`;
  }
};
xl = wv([
  d("uui-form")
], xl);
class jo extends O {
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      composed: !0,
      ...i
    }), this.icon = null;
  }
  static {
    this.ICON_REQUEST = "icon-request";
  }
  acceptRequest(t) {
    this.icon = t, this.stopImmediatePropagation();
  }
}
var xv = Object.defineProperty, $v = Object.getOwnPropertyDescriptor, ti = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? $v(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && xv(t, i, r), r;
};
let ut = class extends v {
  constructor() {
    super(...arguments), this._name = null, this._retrievedNameIcon = !1, this._nameSvg = null, this.label = "", this.svg = null, this.fallback = null, this._useFallback = !1;
  }
  get name() {
    return this._name;
  }
  set name(e) {
    this._name = e, this.shadowRoot && this.requestIcon();
  }
  requestIcon() {
    if (this._name !== "" && this._name !== null) {
      const e = new jo(jo.ICON_REQUEST, {
        detail: { iconName: this._name }
      });
      this.dispatchEvent(e), e.icon !== null ? (this._retrievedNameIcon = !0, e.icon.then((t) => {
        this._useFallback = !1, this._nameSvg = t;
      })) : (this._retrievedNameIcon = !1, this._useFallback = !0);
    }
  }
  connectedCallback() {
    super.connectedCallback(), this._retrievedNameIcon === !1 && this.requestIcon();
  }
  disconnectedCallback() {
    this._retrievedNameIcon = !1;
  }
  firstUpdated() {
    this._retrievedNameIcon === !1 && this.requestIcon(), typeof this.label == "string" && this.label.length > 0 ? (this.setAttribute("role", "img"), this.setAttribute("aria-label", this.label), this.removeAttribute("aria-hidden")) : (this.removeAttribute("role"), this.removeAttribute("aria-label"), this.setAttribute("aria-hidden", "true"));
  }
  render() {
    return this._useFallback === !0 ? this.fallback === null ? l`<slot name="fallback"></slot>` : l`${mo(this.fallback)}` : this._nameSvg !== null ? l`${mo(this._nameSvg)}` : this.svg !== null ? l`${mo(this.svg)}` : l`<slot></slot>`;
  }
};
ut.styles = [
  p`
      :host {
        vertical-align: text-bottom;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.125em;
        height: 1.125em;
      }

      :host svg,
      ::slotted(svg) {
        color: var(
          --uui-icon-color-overwrite,
          var(--uui-icon-color, currentColor)
        );
        width: 100%;
      }

      :host-context(div[slot='prepend']) {
        margin-left: var(--uui-size-2, 6px);
      }

      :host-context(div[slot='append']) {
        margin-right: var(--uui-size-2, 6px);
      }
    `
];
ti([
  m()
], ut.prototype, "_nameSvg", 2);
ti([
  a()
], ut.prototype, "label", 2);
ti([
  a()
], ut.prototype, "name", 1);
ti([
  a({ attribute: !1 })
], ut.prototype, "svg", 2);
ti([
  a({ attribute: !1 })
], ut.prototype, "fallback", 2);
ti([
  m()
], ut.prototype, "_useFallback", 2);
ut = ti([
  d("uui-icon")
], ut);
class $l {
  constructor(t) {
    this.promise = new Promise((i, o) => {
      this.resolve = i, this.reject = o;
    }), t && this.resolve(t);
  }
  set svg(t) {
    this.resolve(t);
  }
}
class ju {
  constructor() {
    this.icons = {}, this._onIconRequest = (t) => {
      const i = this.getIcon(t.detail.iconName);
      i !== null && t.acceptRequest(i);
    };
  }
  /**
   * Attach an element to provide this registry. Use detach when disconnected.
   * @param {EventTarget} element the element of which to provide this icon-set.
   */
  attach(t) {
    t.addEventListener(
      jo.ICON_REQUEST,
      this._onIconRequest
    );
  }
  /**
   * Detach an element from providing this registry.
   * @param {EventTarget} element the element of which to stop providing this icon-set.
   */
  detach(t) {
    t.removeEventListener(
      jo.ICON_REQUEST,
      this._onIconRequest
    );
  }
  /**
   * Define a icon to be served by this registry.
   * @param {string} iconName the name to use for this icon.
   * @param {string} svgString the svg source for this icon.
   */
  defineIcon(t, i) {
    if (this.icons[t]) {
      this.icons[t].svg = i;
      return;
    }
    this.icons[t] = new $l(i);
  }
  /**
   * Retrieve the SVG source of an icon, Returns ´null´ if the name does not exist.
   * @param {string} iconName the name of the icon to retrieve.
   */
  getIcon(t) {
    return this.icons[t] || this.acceptIcon(t) ? this.icons[t].promise : null;
  }
  /**
   * Declare that this registry will be providing a icon for this name
   * @param {string} iconName the name of the icon to be provided.
   */
  provideIcon(t) {
    return this.icons[t] = new $l();
  }
  /**
   * extend this method to provide your own logic.
   * @param iconName
   * @returns
   */
  //@ts-ignore-start
  // eslint-disable-next-line
  acceptIcon(t) {
    return !1;
  }
  //@ts-ignore-end
  /**
     * Dynamic concept by extending this class:
     * extend getIcon in this way:
  
      protected acceptIcon(iconName: string): boolean {
  
        // Check if this is something we want to accept and provide.
        if(iconName === "myCustomIcon") {
  
          // Inform that we will be providing this.
          const icon = this.provideIcon(iconName);
  
          // When data is available set it on this icon object, this can be done at any point in time:
          icon.svg = "...";
  
          return true;
        }
  
        return false;
      }
    */
  getIconNames() {
    return Object.keys(this.icons);
  }
}
var kv = Object.defineProperty, Cv = Object.getOwnPropertyDescriptor, Ru = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Cv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && kv(t, i, r), r;
};
let Ro = class extends v {
  constructor() {
    super(), this._icons = {}, this._registry = new ju(), this._registry.attach(this);
  }
  get icons() {
    return this._icons;
  }
  set icons(e) {
    this._icons = e, this._registry && Object.entries(this._icons).forEach(
      ([t, i]) => this._registry.defineIcon(t, i)
    );
  }
  get registry() {
    return this._registry;
  }
  set registry(e) {
    this.registry && this.registry.detach(this), e.attach(this), this._registry = e;
  }
  render() {
    return l`<slot></slot>`;
  }
};
Ru([
  a({ attribute: !1 })
], Ro.prototype, "_icons", 2);
Ro = Ru([
  d("uui-icon-registry")
], Ro);
const Ev = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`, Pv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>`, Sv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>`, Ov = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg>`, Iv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`, Av = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /></svg>`, Uv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`, zv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m2 22 1-1h3l9-9" /><path d="M3 21v-3l9-9" /><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" /></svg>`, Mv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V6.5L15.5 2z" /><path d="M3 7.6v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8" /><path d="M15 2v5h5" /></svg>`, Dv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>`, Lv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>`, Tv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>`, Nv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>`, Vv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>`, Bv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /><path d="M2 10h20" /></svg>`, Hv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>`, jv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>`, Rv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>`, Fv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>`, Wv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="4" height="16" x="6" y="4" /><rect width="4" height="16" x="14" y="4" /></svg>`, Gv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>`, qv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>`, Kv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>`, Xv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>`, Yv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>`, Zv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>`, Qv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>`, Jv = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>`, ef = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></svg>`, tf = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>`, rf = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2" /><path d="M15 16v-2" /><path d="M8 9h2" /><path d="M20 9h2" /><path d="M17.8 11.8 19 13" /><path d="M15 9h0" /><path d="M17.8 6.2 19 5" /><path d="m3 21 9-9" /><path d="M12.2 6.2 11 5" /></svg>`, of = f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>`;
class sf extends ju {
  constructor() {
    super(), this.defineIcon("add", Ev.strings[0]), this.defineIcon("alert", Pv.strings[0]), this.defineIcon("attachment", Sv.strings[0]), this.defineIcon("calendar", Ov.strings[0]), this.defineIcon("check", Iv.strings[0]), this.defineIcon("clipboard", Av.strings[0]), this.defineIcon("code", Uv.strings[0]), this.defineIcon("colorpicker", zv.strings[0]), this.defineIcon("copy", Mv.strings[0]), this.defineIcon("delete", Dv.strings[0]), this.defineIcon("document", Lv.strings[0]), this.defineIcon("download", Tv.strings[0]), this.defineIcon("edit", Nv.strings[0]), this.defineIcon("favorite", Vv.strings[0]), this.defineIcon("folder", Bv.strings[0]), this.defineIcon("forbidden", Hv.strings[0]), this.defineIcon("info", jv.strings[0]), this.defineIcon("link", Rv.strings[0]), this.defineIcon("lock", Fv.strings[0]), this.defineIcon("pause", Wv.strings[0]), this.defineIcon("picture", Gv.strings[0]), this.defineIcon("play", qv.strings[0]), this.defineIcon("remove", Kv.strings[0]), this.defineIcon("search", Xv.strings[0]), this.defineIcon("see", Yv.strings[0]), this.defineIcon("settings", Zv.strings[0]), this.defineIcon("subtract", Qv.strings[0]), this.defineIcon("sync", Jv.strings[0]), this.defineIcon("unlock", ef.strings[0]), this.defineIcon("unsee", tf.strings[0]), this.defineIcon("wand", rf.strings[0]), this.defineIcon("wrong", of.strings[0]);
  }
}
var nf = Object.getOwnPropertyDescriptor, af = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? nf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let kl = class extends Ro {
  constructor() {
    super(), this.registry = new sf();
  }
};
kl = af([
  d("uui-icon-registry-essential")
], kl);
var lf = Object.defineProperty, uf = Object.getOwnPropertyDescriptor, Gi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? uf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && lf(t, i, r), r;
};
let Pt = class extends je(v) {
  constructor() {
    super(), this.accept = "", this.multiple = !1, this._files = [], this._updateFileWrappers = (e) => {
      let t = [];
      for (const i of e)
        this.multiple ? t.push(i) : t = [i];
      this._files = t;
    }, this.addEventListener("dragenter", () => this._setShowDropzone(!0)), this.addEventListener("dragleave", () => this._setShowDropzone(!1)), this.addEventListener("drop", () => this._setShowDropzone(!1));
  }
  get value() {
    return super.value;
  }
  set value(e) {
    if (super.value = e, e instanceof FormData) {
      const t = this.multiple ? e.getAll(this.name) : [e.get(this.name)];
      this._updateFileWrappers(t);
      return;
    }
    if (e instanceof File) {
      this._updateFileWrappers([e]);
      return;
    }
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon"), y(this, "uui-file-dropzone"), y(this, "uui-button"), y(this, "uui-action-bar"), y(this, "uui-file-preview");
  }
  getFormElement() {
    return this._dropZone;
  }
  /**
   * Removes focus from the input.
   */
  async blur() {
    await this.updateComplete, this._dropzone.blur();
  }
  /**
   * This method enables <label for="..."> to focus the input
   */
  async focus() {
    await this.updateComplete, this._dropzone.focus();
  }
  async click() {
    await this.updateComplete, this._dropzone.browse();
  }
  _handleClick(e) {
    e.stopImmediatePropagation(), this._dropzone.browse();
  }
  async _handleFilesChange(e) {
    const i = e.detail.files.filter(
      (r) => r instanceof File || r.isFile
    );
    if (!this.multiple) {
      const r = i[0], n = r instanceof File ? r : await this._getFile(r);
      if (this.value instanceof File) {
        this.value = n;
        return;
      }
      if (this.value instanceof FormData) {
        this.value.delete(this.name), this.value.append(this.name, n), this._updateFileWrappers([n]);
        return;
      }
    }
    let o = this.value;
    if (i.length > 0 && !(this.value instanceof FormData) && (o = new FormData()), o instanceof FormData)
      for (const r of i) {
        const s = r instanceof File;
        o.append(this.name, s ? r : await this._getFile(r));
      }
    this.value = o;
  }
  async _getFile(e) {
    return await new Promise(
      (t, i) => e.file(t, i)
    );
  }
  _removeFile(e) {
    const t = this._files[e];
    if (this.value instanceof FormData) {
      const o = this.value.getAll(this.name).filter((r) => r !== t);
      if (o.length === 0)
        this.value = "";
      else {
        this.value.delete(this.name);
        for (const r of o)
          this.value.append(this.name, r);
      }
      this._updateFileWrappers(o);
    }
    this.value instanceof File && (this.value = "", this._updateFileWrappers([]));
  }
  _setShowDropzone(e) {
    e ? this._dropZone.style.display = "flex" : this._dropZone.style.display = "none";
  }
  _renderFileItem(e, t) {
    return l`<uui-file-preview .file="${e}">
      <uui-action-bar slot="actions">
        <uui-button
          @click=${() => this._removeFile(t)}
          color="danger"
          label=${`Delete ${e.name}`}>
          <uui-icon name="delete" .fallback=${hd.strings[0]}></uui-icon>
        </uui-button>
      </uui-action-bar>
    </uui-file-preview>`;
  }
  _renderFiles() {
    return l`${ds(
      this._files,
      (e) => e.name + e.size,
      (e, t) => this._renderFileItem(e, t)
    )}`;
  }
  render() {
    return l`
      <uui-file-dropzone
        id="dropzone"
        ?multiple=${this.multiple}
        .accept=${this.accept}
        @change=${this._handleFilesChange}
        label="Drop files here"></uui-file-dropzone>
      <div id="files">
        ${this._renderFiles()}
        ${this._files.length === 0 || this.multiple ? l`<uui-button
              @click=${this._handleClick}
              id="add-button"
              look="placeholder"
              label="Add"></uui-button>` : C}
      </div>
    `;
  }
};
Pt.styles = [
  p`
      :host {
        width: 100%;
        height: 100%;
        position: relative;
        display: flex;
        box-sizing: border-box;
        border: 1px solid var(--uui-color-border,#d8d7d9);
      }

      #input {
        position: absolute;
        width: 0px;
        height: 0px;
        opacity: 0;
        display: none;
      }

      #files {
        display: grid;
        box-sizing: border-box;
        justify-items: center;
        width: 100%;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        grid-auto-rows: min-content;
        gap: 16px;
        padding: 16px;
        overflow: auto;
        max-height: 100%;
      }

      #dropzone {
        display: none;
        position: absolute;
        inset: 0px;
        z-index: 10;
        justify-content: center;
        align-items: center;
      }

      #add-button {
        width: 150px;
        height: 150px;
        display: flex;
        padding: 16px;
        box-sizing: border-box;
        justify-content: center;
        align-items: stretch;
      }
    `
];
Gi([
  P("#dropzone")
], Pt.prototype, "_dropzone", 2);
Gi([
  P("#dropzone")
], Pt.prototype, "_dropZone", 2);
Gi([
  a({ type: String })
], Pt.prototype, "accept", 2);
Gi([
  a({ type: Boolean })
], Pt.prototype, "multiple", 2);
Gi([
  m()
], Pt.prototype, "_files", 2);
Pt = Gi([
  d("uui-input-file")
], Pt);
class io extends O {
  static {
    this.CHANGE = "change";
  }
  static {
    this.INPUT = "input";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var cf = Object.defineProperty, hf = Object.getOwnPropertyDescriptor, Fu = (e) => {
  throw TypeError(e);
}, X = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? hf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && cf(t, i, r), r;
}, df = (e, t, i) => t.has(e) || Fu("Cannot " + i), pf = (e, t, i) => t.has(e) ? Fu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), vf = (e, t, i) => (df(e, t, "access private method"), i), gn, Wu;
let M = class extends je(
  He("", v),
  ""
) {
  constructor() {
    super(), pf(this, gn), this.minlengthMessage = (e) => `${e} characters left`, this.maxlengthMessage = (e, t) => `Maximum ${e} characters, ${t - e} too many.`, this.disabled = !1, this.readonly = !1, this.placeholder = "", this.autoWidth = !1, this.inputMode = "text", this.tabIndex = 0, this._type = "text", this.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0");
    }), this.addEventListener("blur", () => {
      this.style.setProperty("--uui-show-focus-outline", "");
    }), this.addEventListener("keydown", vf(this, gn, Wu)), this.addValidator(
      "tooShort",
      () => {
        const e = this.minlengthMessage;
        return typeof e == "function" ? e(
          this.minlength ? this.minlength - String(this.value).length : 0
        ) : e;
      },
      () => !!this.minlength && String(this.value).length < this.minlength
    ), this.addValidator(
      "tooLong",
      () => {
        const e = this.maxlengthMessage;
        return typeof e == "function" ? e(this.maxlength ?? 0, String(this.value).length) : e;
      },
      () => !!this.maxlength && String(this.value).length > this.maxlength
    ), this.updateComplete.then(() => {
      this.addFormControlElement(this._input);
    });
  }
  get type() {
    return this._type;
  }
  set type(e) {
    this._type = e;
  }
  /**
   * Removes focus from the input.
   */
  async blur() {
    await this.updateComplete, this._input.blur();
  }
  /**
   * This method enables <label for="..."> to focus the input
   */
  async focus() {
    await this.updateComplete, this._input.focus();
  }
  /**
   * Selects all the text in the input.
   */
  async select() {
    await this.updateComplete, this._input.select();
  }
  getFormElement() {
    return this.shadowRoot?.querySelector("input");
  }
  onInput(e) {
    e.stopPropagation(), this.value = e.target.value, this.dispatchEvent(new io(io.INPUT));
  }
  onChange(e) {
    e.stopPropagation(), this.pristine = !1, this.dispatchEvent(new io(io.CHANGE));
  }
  renderPrepend() {
    return l`<slot name="prepend"></slot>`;
  }
  renderAppend() {
    return l`<slot name="append"></slot>`;
  }
  render() {
    return l`
      ${this.renderPrepend()}
      ${this.autoWidth ? this.renderInputWithAutoWidth() : this.renderInput()}
      ${this.renderAppend()}
    `;
  }
  renderInputWithAutoWidth() {
    return l`<div id="autoWidth">
      ${this.renderInput()}${this.renderAutoWidthBackground()}
    </div>`;
  }
  renderInput() {
    return l`<input
      id="input"
      size=${g(this.autoWidth ? "1" : void 0)}
      .type=${this.type}
      .value=${this.value}
      .name=${this.name}
      pattern=${g(this.pattern)}
      min=${g(this.min)}
      max=${g(this.max)}
      step=${g(this.step)}
      spellcheck=${this.spellcheck}
      autocomplete=${g(this.autocomplete)}
      placeholder=${g(this.placeholder)}
      aria-label=${g(
      this.getAttribute("aria-label") || this.label || void 0
    )}
      aria-labelledby=${g(
      this.getAttribute("aria-labelledby") || void 0
    )}
      inputmode=${g(this.inputMode)}
      ?disabled=${this.disabled}
      ?autofocus=${this.autofocus}
      ?required=${this.required}
      ?readonly=${this.readonly}
      tabindex=${g(this.tabIndex)}
      @input=${this.onInput}
      @change=${this.onChange} />`;
  }
  renderAutoWidthBackground() {
    return l` <div id="auto" aria-hidden="true">${this.renderText()}</div>`;
  }
  renderText() {
    return l`${this.value.length > 0 ? this.value : this.placeholder}`;
  }
};
gn = /* @__PURE__ */ new WeakSet();
Wu = function(e) {
  this.type !== "color" && e.key == "Enter" && this.submit();
};
M.formAssociated = !0;
M.styles = [
  p`
      :host {
        position: relative;
        display: inline-flex;
        align-items: stretch;
        height: var(--uui-input-height, var(--uui-size-11,33px));
        text-align: left;
        color: var(--uui-color-text,#060606);
        color-scheme: var(--uui-color-scheme, normal);
        box-sizing: border-box;
        background-color: var(
          --uui-input-background-color,
          var(--uui-color-surface,#fff)
        );
        border: var(--uui-input-border-width, 1px) solid
          var(--uui-input-border-color, var(--uui-color-border,#d8d7d9));
        border-radius: var(--uui-border-radius,3px);
        min-width: 0;

        --uui-input-padding: 1px var(--uui-size-space-3,9px);
        --uui-button-height: 100%;
        --auto-width-text-margin-right: 0;
        --auto-width-text-margin-left: 0;
      }

      #autoWidth {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
        flex-grow: 1;
        flex-shrink: 1;
        min-width: 0;
      }

      #auto {
        border: 0 1px solid transparent;
        visibility: hidden;
        white-space: pre;
        z-index: -1;
        height: 0px;
        padding: 0 var(--uui-size-space-3,9px);
        margin: 0 var(--auto-width-text-margin-right) 0
          var(--auto-width-text-margin-left);
      }

      :host(:hover) {
        border-color: var(
          --uui-input-border-color-hover,
          var(--uui-color-border-standalone,#c2c2c2)
        );
      }
      /* TODO: Fix so we dont get double outline when there is focus on things in the slot. */
      :host(:focus-within) {
        border-color: var(
          --uui-input-border-color-focus,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }
      :host(:focus) {
        border-color: var(
          --uui-input-border-color-focus,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
      }
      :host([disabled]) {
        background-color: var(
          --uui-input-background-color-disabled,
          var(--uui-color-disabled,#f3f3f5)
        );
        border-color: var(
          --uui-input-border-color-disabled,
          var(--uui-color-disabled,#f3f3f5)
        );

        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) input {
        -webkit-text-fill-color: var(
          --uui-color-disabled-contrast,#c4c4c4
        ); /* required on Safari and IOS */
      }
      :host([readonly]) {
        background-color: var(
          --uui-input-background-color-readonly,
          var(--uui-color-disabled,#f3f3f5)
        );
        border-color: var(
          --uui-input-border-color-readonly,
          var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ))
        );
      }

      :host(:not([pristine]):invalid),
      /* polyfill support */
      :host(:not([pristine])[internals-invalid]) {
        border-color: var(--uui-color-invalid,#c31d4c);
      }

      input {
        font-family: inherit;
        padding: var(--uui-input-padding);
        font-size: inherit;
        color: inherit;
        border-radius: var(--uui-border-radius,3px);
        box-sizing: border-box;
        border: none;
        background: none;
        min-width: 0;
        flex-grow: 1;
        flex-shrink: 1;
        height: inherit;
        text-align: inherit;
        outline: none;
        text-overflow: ellipsis;
      }

      input[type='password']::-ms-reveal {
        display: none;
      }

      /* TODO: make sure color looks good, or remove it as an option as we want to provide color-picker component */
      input[type='color'] {
        width: 30px;
        padding: 0;
        border: none;
      }

      slot[name='prepend'],
      slot[name='append'] {
        display: flex;
        align-items: center;
        line-height: 1;
        height: 100%;
        min-width: 0;
      }

      ::slotted(uui-input),
      ::slotted(uui-input-lock) {
        height: 100%;
        --uui-input-border-width: 0;
      }
    `
];
X([
  a()
], M.prototype, "min", 2);
X([
  a({ type: Number })
], M.prototype, "minlength", 2);
X([
  a({ attribute: "minlength-message" })
], M.prototype, "minlengthMessage", 2);
X([
  a()
], M.prototype, "max", 2);
X([
  a({ type: Number })
], M.prototype, "maxlength", 2);
X([
  a({ attribute: "maxlength-message" })
], M.prototype, "maxlengthMessage", 2);
X([
  a({ type: Number })
], M.prototype, "step", 2);
X([
  a({ type: Boolean, reflect: !0 })
], M.prototype, "disabled", 2);
X([
  a({ type: Boolean, reflect: !0 })
], M.prototype, "readonly", 2);
X([
  a()
], M.prototype, "placeholder", 2);
X([
  a()
], M.prototype, "autocomplete", 2);
X([
  a({ type: Boolean, reflect: !0, attribute: "auto-width" })
], M.prototype, "autoWidth", 2);
X([
  a({ type: String })
], M.prototype, "type", 1);
X([
  a({ attribute: "inputmode" })
], M.prototype, "inputMode", 2);
X([
  a({ type: String })
], M.prototype, "pattern", 2);
X([
  a({ type: Number, reflect: !1, attribute: "tabindex" })
], M.prototype, "tabIndex", 2);
X([
  P("#input")
], M.prototype, "_input", 2);
M = X([
  d("uui-input")
], M);
class Cl extends O {
  static {
    this.LOCK_CHANGE = "lock-change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var ff = Object.defineProperty, bf = Object.getOwnPropertyDescriptor, Gu = (e) => {
  throw TypeError(e);
}, ys = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? bf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ff(t, i, r), r;
}, qu = (e, t, i) => t.has(e) || Gu("Cannot " + i), gf = (e, t, i) => (qu(e, t, "read from private field"), i ? i.call(e) : t.get(e)), mf = (e, t, i) => t.has(e) ? Gu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), _f = (e, t, i, o) => (qu(e, t, "write to private field"), t.set(e, i), i), _o;
let Ii = class extends M {
  constructor() {
    super(), mf(this, _o, !0), this.unlockLabel = "Unlock input", this.lockLabel = "Lock input", this.readonly = !0, this.tabIndex = -1;
  }
  set locked(e) {
    _f(this, _o, e), this.readonly = e, this.tabIndex = e ? -1 : 0;
  }
  get locked() {
    return gf(this, _o);
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon"), y(this, "uui-button");
  }
  _onLockToggle() {
    this.locked = !this.locked, this.pristine = !1, this.dispatchEvent(new Cl(Cl.LOCK_CHANGE)), this.locked || this._input?.focus();
  }
  renderIcon() {
    return this.locked === !0 ? l`<uui-icon name="lock" .fallback=${dd.strings[0]}></uui-icon>` : l`<uui-icon
          name="unlock"
          .fallback=${bd.strings[0]}></uui-icon>`;
  }
  renderPrepend() {
    return l`<uui-button
      .disabled=${this.disabled}
      @click=${this._onLockToggle}
      compact
      id="lock"
      label="${this.locked ? this.unlockLabel : this.lockLabel}">
      ${this.renderIcon()}
    </uui-button>`;
  }
};
_o = /* @__PURE__ */ new WeakMap();
Ii.styles = [
  ...M.styles,
  p`
      #lock {
        height: 100%;

        --uui-input-padding: 1px var(--uui-size-space-1,3px);
        --uui-button-padding-left-factor: 0.75;
        --uui-button-padding-right-factor: 0.75;
        font-size: 12px;
      }

      :host([locked]) #input {
        cursor: not-allowed;
        opacity: 0.55;
      }
    `
];
ys([
  a({ type: Boolean, reflect: !0 })
], Ii.prototype, "locked", 1);
ys([
  a({ type: String, reflect: !1, attribute: "unlock-label" })
], Ii.prototype, "unlockLabel", 2);
ys([
  a({ type: String, reflect: !1, attribute: "lock-label" })
], Ii.prototype, "lockLabel", 2);
Ii = ys([
  d("uui-input-lock")
], Ii);
var yf = Object.defineProperty, wf = Object.getOwnPropertyDescriptor, ca = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? wf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && yf(t, i, r), r;
};
let Sr = class extends M {
  constructor() {
    super(...arguments), this.passwordType = "password";
  }
  get type() {
    return this.passwordType;
  }
  set type(e) {
    this.passwordType = e;
  }
  _onPasswordToggle() {
    this.passwordType === "password" ? this.passwordType = "text" : this.passwordType = "password";
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon"), y(this, "uui-button"), this.hasAttribute("spellcheck") || (this.spellcheck = !1);
  }
  renderIcon() {
    return this.passwordType === "password" ? l`<uui-icon name="see" .fallback=${vd.strings[0]}></uui-icon>` : l`<uui-icon
          name="unsee"
          .fallback=${gd.strings[0]}></uui-icon>`;
  }
  renderAppend() {
    return l`<uui-button
      .disabled=${this.disabled}
      @click=${this._onPasswordToggle}
      compact
      label="${this.passwordType === "password" ? "Show password" : "Hide password"}"
      id="eye">
      ${this.renderIcon()}
    </uui-button>`;
  }
};
Sr.styles = [
  ...M.styles,
  p`
      #eye {
        height: 100%;
        margin-left: -6px;
      }

      #clear:hover {
        color: black;
      }
    `
];
ca([
  m()
], Sr.prototype, "passwordType", 2);
ca([
  a()
], Sr.prototype, "type", 1);
Sr = ca([
  d("uui-input-password")
], Sr);
var xf = Object.getOwnPropertyDescriptor, $f = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? xf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let mn = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
mn.styles = [
  p`
      :host {
        display: inline-block;
        font-family: inherit;
        font-size: var(--uui-size-4,12px);
        color: var(--uui-color-text,#060606);
      }

      ::slotted(*:first-child)uui-key {
        margin-left: 0px;
      }

      ::slotted(*:last-child)uui-key {
        margin-right: 0px;
      }
    `
];
mn = $f([
  d("uui-keyboard-shortcut")
], mn);
var kf = Object.getOwnPropertyDescriptor, Cf = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? kf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let _n = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
_n.styles = [
  p`
      :host {
        background: var(--uui-color-surface,#fff);
        border: 1px solid var(--uui-color-border,#d8d7d9);
        font-family: inherit;
        font-size: var(--uui-type-small-size,12px);
        color: var(--uui-color-text,#060606);
        border-radius: 5px;
        margin: 0px 5px;
        padding: 5px 7px;
        box-sizing: border-box;
        user-select: none;
        text-transform: lowercase;
      }
    `
];
_n = Cf([
  d("uui-key")
], _n);
var Ef = Object.defineProperty, Pf = Object.getOwnPropertyDescriptor, ws = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Pf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ef(t, i, r), r;
};
let Ai = class extends v {
  constructor() {
    super(), this.disabled = !1, this.for = null, this.required = !1, this.addEventListener("click", this._onClick);
  }
  _onClick() {
    if (this.disabled) return;
    const e = this.getForElement();
    e && (e.focus(), e.click());
  }
  getForElement() {
    return typeof this.for == "string" ? this.getRootNode()?.getElementById(this.for) || null : this.for || null;
  }
  render() {
    return l`
      <slot></slot>
      ${this.required ? l`<div id="required">*</div>` : ""}
    `;
  }
};
Ai.styles = [
  p`
      :host {
        font-weight: 700;
      }
      :host([for]) {
        cursor: pointer;
      }
      :host([disabled]) {
        cursor: default;
      }
      #required {
        display: inline;
        color: var(--uui-color-danger,#c31d4c);
        font-weight: 900;
      }
    `
];
ws([
  a({ type: Boolean, reflect: !0 })
], Ai.prototype, "disabled", 2);
ws([
  a({ reflect: !0, attribute: !0 })
], Ai.prototype, "for", 2);
ws([
  a({ type: Boolean, reflect: !0 })
], Ai.prototype, "required", 2);
Ai = ws([
  d("uui-label")
], Ai);
var Sf = Object.defineProperty, Of = Object.getOwnPropertyDescriptor, ha = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Of(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Sf(t, i, r), r;
};
let Or = class extends v {
  constructor() {
    super(...arguments), this._progress = 0, this._animationDuration = 1;
  }
  get progress() {
    return this._progress;
  }
  set progress(e) {
    const t = this._progress;
    this._progress = U(e, 0, 100), this.requestUpdate("progress", t);
  }
  get animationDuration() {
    return this._animationDuration;
  }
  set animationDuration(e) {
    const t = this._animationDuration;
    this._animationDuration = e >= 0 ? e : 1, this.requestUpdate("animationDuration", t);
  }
  render() {
    return l`
      ${this.progress ? l`<div
            id="bar"
            style="max-width: ${this.progress.toString()}%;"></div>` : ""}
      <div
        id="bar-anim"
        class=${this.progress ? "" : "animate"}
        style="animation-duration: ${this.animationDuration}s"></div>
      <div id="bar-background"></div>
    `;
  }
};
Or.styles = [
  p`
      :host {
        position: relative;
        display: block;
        width: 100%;
        height: 4px;
        overflow: hidden;
        color: var(--uui-color-default,#1b264f);
      }

      #bar,
      #bar-anim,
      #bar-background {
        position: absolute;
        inset: 0; /* top, left, bottom and right = 0*/
        height: 100%;
      }

      #bar-background,
      #bar {
        background: currentColor;
      }

      #bar {
        transition: max-width 120ms ease;
      }

      #bar-background {
        opacity: 0.3;
      }

      #bar-anim {
        transform: scaleX(0.4);
        animation: bar-loading 1s infinite linear;
        background: linear-gradient(
          -90deg,
          white 0%,
          white 25%,
          transparent 100%
        );
      }

      #bar-anim.animate {
        background: linear-gradient(
          -90deg,
          currentColor 0%,
          currentColor 25%,
          transparent 100%
        );
      }

      @keyframes bar-loading {
        0% {
          transform-origin: -175% 0%;
        }
        100% {
          transform-origin: 175% 0%;
        }
      }
    `
];
ha([
  a({ type: Number })
], Or.prototype, "progress", 1);
ha([
  a({ type: Number })
], Or.prototype, "animationDuration", 1);
Or = ha([
  d("uui-loader-bar")
], Or);
var If = Object.defineProperty, Af = Object.getOwnPropertyDescriptor, da = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Af(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && If(t, i, r), r;
};
let Ir = class extends v {
  constructor() {
    super(...arguments), this.progress = 0, this.showProgress = !1, this._resizeObserver = new ResizeObserver(() => this.onResize()), this._isLarge = !1;
  }
  _circleStyle() {
    return this.progress ? { strokeDasharray: `${this.progress} 100` } : { strokeDasharray: "100 100" };
  }
  firstUpdated() {
    this._resizeObserver.observe(this);
  }
  disconnectedCallback() {
    this._resizeObserver.disconnect();
  }
  onResize() {
    const e = this.clientHeight >= 30;
    this._isLarge != e && (this._isLarge = e, this.requestUpdate());
  }
  renderProgress() {
    return this._isLarge && this.progress && this.showProgress ? l`<span id="progress-display">${this.progress}</span>` : "";
  }
  render() {
    return l`
      <svg
        id="spinner"
        class=${this.progress ? "" : "animate"}
        viewBox="0 0 40 40"
        xmlns="http://www.w3.org/2000/svg">
        <circle id="bg" cx="50%" cy="50%" r="16" />
        <g>
          <circle
            id="circle"
            cx="50%"
            cy="50%"
            r="16"
            style=${at(this._circleStyle())} />
        </g>
      </svg>
      ${this.renderProgress()}
    `;
  }
};
Ir.styles = [
  p`
      :host {
        vertical-align: middle;
        line-height: 0;
        overflow: hidden;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        position: relative;
        width: 1em;
        height: 1em;
        color: var(--uui-color-default,#1b264f);
      }

      #spinner {
        width: 100%;
        height: 100%;
      }
      #spinner g {
        transform-origin: 50% 50%;
        animation: 18s linear infinite spinner-animation;
      }
      #spinner.animate g {
        animation: 800ms linear infinite spinner-animation;
      }

      @keyframes spinner-animation {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }

      #spinner.animate #circle {
        animation: 1400ms ease-in infinite circle-animation;
        /** ease-in */
      }

      @keyframes circle-animation {
        0% {
          stroke-dashoffset: -55;
        }
        38% {
          stroke-dashoffset: -88;
        }
        100% {
          stroke-dashoffset: -55;
        }
      }

      svg circle {
        fill: transparent;
        stroke: currentColor;
        stroke-width: 6px;
      }

      #bg {
        opacity: 0.5;
      }

      #circle {
        stroke-linecap: round;
        stroke-dasharray: 0 0;

        transform-origin: 50% 50%;
        transform: rotate(-90deg);
        transition: stroke-dasharray 120ms ease;
      }

      #progress-display {
        position: absolute;
        left: 0;
        top: 50%;
        right: 0;
        stroke: currentColor;
        transform: translateY(-50%);
        font-size: 0.3em;
        font-weight: 700;
        text-align: center;

        /* Center the text */
        padding-top: 0.09em;
      }
    `
];
da([
  a({ type: Number })
], Ir.prototype, "progress", 2);
da([
  a({ type: Boolean, reflect: !0, attribute: "show-progress" })
], Ir.prototype, "showProgress", 2);
Ir = da([
  d("uui-loader-circle")
], Ir);
var Uf = Object.getOwnPropertyDescriptor, zf = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Uf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let yn = class extends v {
  render() {
    return l`
      <div></div>
      <div></div>
      <div></div>
    `;
  }
};
yn.styles = [
  p`
      :host {
        color: var(--uui-color-default,#1b264f);
      }

      div {
        display: inline-block;
        width: var(--uui-size-2,6px);
        height: var(--uui-size-2,6px);
        border: 2px solid currentColor;
        border-radius: 100%;
        animation: loaderAnimation 1.4s infinite;
      }

      div:nth-child(1n) {
        animation-delay: 0s;
      }

      div:nth-child(2n) {
        animation-delay: 0.15s;
      }

      div:nth-child(3n) {
        animation-delay: 0.3s;
      }

      @keyframes loaderAnimation {
        0% {
          transform: scale(0.5);
          background-color: currentColor;
        }
        50% {
          transform: scale(1);
          background-color: transparent;
        }
        100% {
          transform: scale(0.5);
          background-color: currentColor;
        }
      }
    `
];
yn = zf([
  d("uui-loader")
], yn);
class mr extends O {
  static {
    this.SHOW_CHILDREN = "show-children";
  }
  static {
    this.HIDE_CHILDREN = "hide-children";
  }
  static {
    this.CLICK_LABEL = "click-label";
  }
}
var Mf = Object.defineProperty, Df = Object.getOwnPropertyDescriptor, Ku = (e) => {
  throw TypeError(e);
}, ye = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Df(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Mf(t, i, r), r;
}, Lf = (e, t, i) => t.has(e) || Ku("Cannot " + i), Tf = (e, t, i) => t.has(e) ? Ku("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Rs = (e, t, i) => (Lf(e, t, "access private method"), i), ur, wn, Xu;
let ae = class extends hs(
  Ti(Vr(He("label", v)))
) {
  constructor() {
    super(...arguments), Tf(this, ur), this.disabled = !1, this.showChildren = !1, this.hasChildren = !1, this.loading = !1, this.caretLabel = "Reveal the underlying items", this.iconSlotHasContent = !1, this._labelButtonChanged = (e) => {
      this.selectableTarget = e || this;
    }, this._iconSlotChanged = (e) => {
      this.iconSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
    }, this._onCaretClicked = () => {
      const e = this.showChildren ? mr.HIDE_CHILDREN : mr.SHOW_CHILDREN, t = new mr(e, { cancelable: !0 });
      this.dispatchEvent(t), !t.defaultPrevented && (this.showChildren = !this.showChildren);
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "menu"), y(this, "uui-symbol-expand"), y(this, "uui-loader-bar");
  }
  async focus() {
    await this.updateComplete, this.shadowRoot?.querySelector("#label-button")?.focus?.();
  }
  _renderLabelInside() {
    return l` <slot
        name="icon"
        id="icon"
        style=${this.iconSlotHasContent ? "" : "display: none;"}
        @slotchange=${this._iconSlotChanged}></slot>
      ${this.renderLabel()}
      <slot name="badge" id="badge"> </slot>`;
  }
  _renderLabelAsAnchor() {
    return this.disabled ? l` <span id="label-button" ${uo(this._labelButtonChanged)}>
        ${this._renderLabelInside()}
      </span>` : l` <a
      id="label-button"
      ${uo(this._labelButtonChanged)}
      href=${g(this.href)}
      target=${g(this.target || void 0)}
      rel=${g(
      this.rel || g(
        this.target === "_blank" ? "noopener noreferrer" : void 0
      )
    )}
      @click=${Rs(this, ur, wn)}
      ?disabled=${this.disabled}
      aria-label="${this.label}">
      ${this._renderLabelInside()}
    </a>`;
  }
  _renderLabelAsButton() {
    return l` <button
      id="label-button"
      ${uo(this._labelButtonChanged)}
      @click=${Rs(this, ur, wn)}
      ?disabled=${this.disabled}
      aria-label="${this.label}">
      ${this._renderLabelInside()}
    </button>`;
  }
  render() {
    return l`
      <div id="menu-item" aria-label="menuitem" role="menuitem">
        <div id="label-button-background"></div>
        ${this.hasChildren ? l`<button
              id="caret-button"
              aria-label=${this.caretLabel}
              @click=${this._onCaretClicked}>
              ${Rs(this, ur, Xu).call(this)}
            </button>` : ""}
        ${this.href && this.selectOnly !== !0 && this.selectable !== !0 ? this._renderLabelAsAnchor() : this._renderLabelAsButton()}

        <slot id="actions-container" name="actions"></slot>
        ${this.loading ? l`<uui-loader-bar id="loader"></uui-loader-bar>` : ""}
      </div>
      ${this.showChildren ? l`<slot></slot>` : ""}
    `;
  }
};
ur = /* @__PURE__ */ new WeakSet();
wn = function() {
  if (this.selectOnly) return;
  const e = new mr(mr.CLICK_LABEL);
  this.dispatchEvent(e);
};
Xu = function() {
  if (this.renderExpandSymbol) {
    const e = this.renderExpandSymbol();
    if (e)
      return e;
  }
  return l`<uui-symbol-expand
      aria-hidden="true"
      ?open=${this.showChildren}></uui-symbol-expand>`;
};
ae.styles = [
  p`
      :host {
        box-sizing: border-box;
        display: block;
        --uui-menu-item-child-indent: calc(var(--uui-menu-item-indent, 0) + 1);
        user-select: none;
        --flat-structure-reversed: calc(
          1 - var(--uui-menu-item-flat-structure, 0)
        );
      }

      #menu-item {
        position: relative;
        padding-left: calc(var(--uui-menu-item-indent, 0) * var(--uui-size-4,12px));
        display: grid;
        grid-template-columns:
          calc(var(--flat-structure-reversed) * var(--uui-size-8,24px))
          1fr;
        grid-template-rows: 1fr;
        white-space: nowrap;
      }

      /** Not active, not selected, not disabled: */
      :host(:not([active], [selected], [disabled], [select-mode='highlight']))
        #menu-item:has(#label-button:hover)
        #label-button-background {
        background-color: var(
          --uui-menu-item-background-color-hover,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
      }
      :host(:not([active], [selected], [disabled]))
        #menu-item
        #label-button:hover,
      :host(:not([active], [selected])) #menu-item #caret-button:hover {
        color: var(
          --uui-menu-item-color-hover,
          var(--uui-color-interactive-emphasis,#3544b1)
        );
      }

      /** Active */
      :host([active]) #label-button,
      :host([active]) #actions-container,
      :host([active]) #caret-button {
        color: var(
          --uui-menu-item-color-active,
          var(--uui-color-current-contrast,#1b264f)
        );
      }
      :host([active]) #label-button-background {
        background-color: var(
          --uui-menu-item-background-color-active,
          var(--uui-color-current,#f5c1bc)
        );
      }
      :host([active])
        #menu-item:has(#label-button:hover)
        #label-button-background,
      :host([active]) #caret-button:hover {
        background-color: var(
          --uui-menu-item-background-color-active-hover,
          var(--uui-color-current-emphasis,rgb(
    248,
    214,
    211
  ))
        );
      }

      /** Disabled */
      :host([disabled]) #menu-item {
        background-color: var(
          --uui-menu-item-background-color-disabled,
          var(--uui-color-disabled,#f3f3f5)
        );
      }

      /** Selected */
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #label-button,
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #actions-container,
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #caret-button {
        color: var(
          --uui-menu-item-color-selected,
          var(--uui-color-selected-contrast,#fff)
        );
      }
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #label-button-background {
        background-color: var(
          --uui-menu-item-background-color-selected,
          var(--uui-color-selected,#3544b1)
        );
      }
      /** Selected, not highlight mode */
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #menu-item:has(#label-button:hover)
        #label-button-background,
      :host([selected]:not([select-mode='highlight'], [disabled]))
        #caret-button:hover {
        background-color: var(
          --uui-menu-item-background-color-selected-hover,
          var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ))
        );
      }

      /** highlight mode, default */
      :host([select-mode='highlight']:not([disabled], [active], [selectable]))
        #menu-item:has(#label-button:hover)
        #label-button-background {
        border-radius: var(--uui-border-radius,3px);
        background-color: var(
          --uui-menu-item-background-color-highlight,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
      }

      /** highlight mode, active */
      :host([select-mode='highlight'][active]:not([disabled]))
        #menu-item
        #label-button-background {
        border-radius: var(--uui-border-radius,3px);
      }

      /** highlight mode, active & selected */
      :host([select-mode='highlight'][active][selected]:not([disabled]))
        #menu-item:has(#label-button:hover)
        #label-button-background {
        border-radius: var(--uui-border-radius,3px);
        background-color: var(
          --uui-menu-item-background-color-highlight-active-selected,
          var(--uui-color-current-emphasis,rgb(
    248,
    214,
    211
  ))
        );
      }

      /** highlight mode, selected */
      :host([select-mode='highlight'][selected]:not([disabled]))
        #menu-item
        #label-button,
      :host([select-mode='highlight'][selected]:not([disabled]))
        #menu-item
        #actions-container,
      :host([select-mode='highlight'][selected]:not([disabled]))
        #menu-item
        #caret-button {
        color: var(
          --uui-menu-item-color-highlight-selected,
          var(--uui-color-interactive,#1b264f)
        );
      }
      :host([select-mode='highlight'][selectable][selected]:not([disabled]))
        #menu-item
        #label-button:hover {
        color: var(
          --uui-menu-item-background-color-highlight-selectable-selected,
          var(--uui-color-interactive-emphasis,#3544b1)
        );
      }

      /** highlight mode, selected, selectable caret hover */
      :host([selected][selectable][select-mode='highlight']:not([active]))
        #menu-item
        #caret-button:hover {
        border-radius: var(--uui-border-radius,3px);
        background-color: var(
          --uui-menu-item-background-color-highlight-selectable-selected,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
        color: var(
          --uui-menu-item-color-highlight-selectable-selected,
          var(--uui-color-interactive-emphasis,#3544b1)
        );
      }

      /** Highlight borders */

      :host([select-mode='highlight']:not([disabled]))
        #menu-item
        #label-button-background::after {
        border-radius: var(--uui-border-radius,3px);
        position: absolute;
        content: '';
        inset: 1px;
        border: 2px solid
          var(--uui-menu-item-border-color-highlight, var(--uui-color-selected,#3544b1));
        opacity: 0;
      }

      :host([select-mode='highlight'][selectable][selected]:not([disabled]))
        #menu-item
        #caret-button:hover::after {
        border-top-left-radius: var(--uui-border-radius,3px);
        border-bottom-left-radius: var(--uui-border-radius,3px);
        position: absolute;
        content: '';
        inset: 1px 0 1px 1px;
        border: 2px solid
          var(--uui-menu-item-border-color-highlight, var(--uui-color-selected,#3544b1));
        border-right: none;
      }

      :host([select-mode='highlight'][selected]:not([disabled]))
        #menu-item
        #label-button-background::after {
        opacity: 1;
      }

      :host([select-mode='highlight'][selectable]:not([disabled]))
        #menu-item:has(#label-button:hover)
        #label-button-background::after {
        opacity: 0.33;
      }
      :host([select-mode='highlight'][selected]:not([disabled]))
        #menu-item:has(#label-button:hover)
        #label-button-background::after {
        opacity: 0.66;
      }

      /** Buttons */

      :host([disabled]) #label-button {
        cursor: default;
        opacity: 0.5;
      }

      button {
        display: inline-flex;
        align-items: center;

        font-family: inherit;
        font-size: inherit;

        padding: 0;
        text-align: left;
        border: none;
        color: inherit;
        background-color: transparent;
        cursor: pointer;
        min-height: var(--uui-size-12,36px);
      }

      #label-button {
        position: relative;
        flex-grow: 1;
        grid-column-start: 2;
        white-space: nowrap;
        overflow: hidden;
        padding-right: var(--uui-size-space-3,9px);
        padding-left: calc(
          var(--uui-menu-item-flat-structure) * var(--uui-size-space-3,9px)
        );
        display: inline-flex;
        align-items: center;
        text-decoration: none;
        color: currentColor;
        min-height: var(--uui-size-12,36px);
        font-weight: inherit;
      }

      #label-button .label {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      span#label-button {
        pointer-events: none; /* avoid hovering state on this. */
      }

      #caret-button {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: end;
        padding-inline-end: 3px;
        color: var(--uui-color-interactive,#1b264f);
      }

      #label-button-background {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: var(--uui-menu-item-border-radius, 0px);
      }

      #actions-container {
        opacity: 0;
        width: 0;
        grid-column-start: 3;
        overflow: hidden;
      }
      :host(:not([disabled])) #menu-item:hover #actions-container,
      :host(:not([disabled])) #menu-item:focus #actions-container,
      :host(:not([disabled])) #menu-item:focus-within #actions-container {
        opacity: 1;
        width: auto;
      }

      #loader {
        position: absolute;
        width: 100%;
        bottom: 0;
      }

      #icon {
        display: inline-flex;
        margin-right: var(--uui-size-2,6px);
      }
      :host([selected]:not([select-mode='highlight'], [disabled])) #icon {
        --uui-icon-color-overwrite: currentColor;
      }

      #badge {
        font-size: 12px;
        --uui-badge-position: relative;
        --uui-badge-position: auto;
        display: block;
        margin-left: 6px;
      }

      /** Focus styling */

      :host([select-mode='highlight']) #label-button:focus-visible {
        outline: none;
        overflow: initial;
      }

      :host([select-mode='highlight']) #label-button:focus-visible::after {
        content: '';
        border-radius: calc(var(--uui-border-radius,3px) - 1px);
        position: absolute;
        inset: 3px 3px 3px -5px;
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      :host([select-mode='highlight']) #caret-button:focus-visible {
        outline: none;
        overflow: initial;
      }

      :host([select-mode='highlight']) #caret-button:focus-visible::after {
        content: '';
        position: absolute;
        inset: 3px;
        border-radius: calc(var(--uui-border-radius,3px) - 1px);
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      /** Slots */

      slot:not([name]) {
        position: relative;
        display: block;
        width: 100%;
      }
      slot:not([name]) {
        --uui-menu-item-indent: var(--uui-menu-item-child-indent);
      }

      slot[name='actions'] {
        display: flex;
        align-items: center;
        --uui-button-height: calc(var(--uui-size-base-unit) * 4);
        margin-right: var(--uui-size-base-unit);
      }

      @keyframes fadeIn {
        100% {
          opacity: 1;
        }
      }

      uui-loader-bar {
        opacity: 0;
        animation: fadeIn 120ms ease-in 60ms forwards;
      }
    `
];
ye([
  a({ type: Boolean, reflect: !0 })
], ae.prototype, "disabled", 2);
ye([
  a({ type: Boolean, reflect: !0, attribute: "show-children" })
], ae.prototype, "showChildren", 2);
ye([
  a({ type: Boolean, attribute: "has-children" })
], ae.prototype, "hasChildren", 2);
ye([
  a({ type: Boolean, attribute: "loading" })
], ae.prototype, "loading", 2);
ye([
  a({ type: String })
], ae.prototype, "href", 2);
ye([
  a({ type: String })
], ae.prototype, "target", 2);
ye([
  a({ type: String })
], ae.prototype, "rel", 2);
ye([
  a({ type: String, attribute: "select-mode", reflect: !0 })
], ae.prototype, "selectMode", 2);
ye([
  a({ type: String, attribute: "caret-label" })
], ae.prototype, "caretLabel", 2);
ye([
  a({ attribute: !1 })
], ae.prototype, "renderExpandSymbol", 2);
ye([
  m()
], ae.prototype, "iconSlotHasContent", 2);
ae = ye([
  d("uui-menu-item")
], ae);
var Nf = Object.defineProperty, Vf = Object.getOwnPropertyDescriptor, qi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Vf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Nf(t, i, r), r;
};
const Bf = "uui:modal-open", cr = "uui:modal-close", Hf = "uui:modal-close-end";
class Ee extends v {
  constructor() {
    super(...arguments), this.isOpen = !1, this.isClosing = !1, this.index = 0, this.uniqueIndex = 0, this._transitionDuration = 250, this.open = (t) => {
      t?.preventDefault(), t?.stopImmediatePropagation();
      const i = new CustomEvent(Bf, {
        cancelable: !0
      }), o = new CustomEvent("open", {
        cancelable: !0
      });
      this.dispatchEvent(i), this.dispatchEvent(o), !(i.defaultPrevented || o.defaultPrevented) && this._openModal();
    }, this.close = (t) => {
      t?.preventDefault(), t?.stopImmediatePropagation();
      const i = new CustomEvent(cr, {
        cancelable: !0
      });
      this.dispatchEvent(i), !i.defaultPrevented && this.forceClose();
    };
  }
  get transitionDuration() {
    return this._transitionDuration;
  }
  set transitionDuration(t) {
    this._transitionDuration = t, this.style.setProperty(
      "--uui-modal-transition-duration",
      this._transitionDuration + "ms"
    );
  }
  firstUpdated(t) {
    super.firstUpdated(t), this.isClosing || this.open();
  }
  _openModal() {
    this.isOpen = !0, this._dialogElement?.showModal(), this._dialogElement?.addEventListener("cancel", this.close);
  }
  forceClose() {
    this.isClosing = !0, this.isOpen = !1, this._dialogElement?.close(), this.dispatchEvent(new CustomEvent("close-end")), this.dispatchEvent(new CustomEvent(Hf)), this.remove();
  }
  static {
    this.styles = [
      p`
      dialog {
        display: block;
        margin: 0;
        padding: 0;
        max-width: unset;
        max-height: unset;
        border: none;
        background: none;
        color: var(--uui-color-text,#060606);
      }
      dialog::backdrop {
        background: none;
        opacity: 0;
      }
      dialog::after {
        content: '';
        position: absolute;
        inset: 0;
        background-color: var(--uui-modal-color-backdrop, rgba(0, 0, 0, 0.5));
        pointer-events: none;
        opacity: 1;
        transition: opacity var(--uui-modal-transition-duration, 250ms);
        z-index: 1;
      }
      :host([index='0']) dialog::after {
        opacity: 0;
      }
    `
    ];
  }
}
qi([
  P("dialog")
], Ee.prototype, "_dialogElement", 2);
qi([
  a({ type: Boolean, reflect: !0, attribute: "is-open" })
], Ee.prototype, "isOpen", 2);
qi([
  a({ type: Boolean, reflect: !0, attribute: "is-closing" })
], Ee.prototype, "isClosing", 2);
qi([
  a({ type: Number, reflect: !0 })
], Ee.prototype, "index", 2);
qi([
  a({ type: Number, reflect: !0, attribute: "unique-index" })
], Ee.prototype, "uniqueIndex", 2);
qi([
  a({ type: Number, attribute: "transition-duration" })
], Ee.prototype, "transitionDuration", 1);
var jf = Object.defineProperty, Rf = Object.getOwnPropertyDescriptor, Yu = (e) => {
  throw TypeError(e);
}, Zu = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Rf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && jf(t, i, r), r;
}, Ff = (e, t, i) => t.has(e) || Yu("Cannot " + i), El = (e, t, i) => (Ff(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Wf = (e, t, i) => t.has(e) ? Yu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), yo, xn;
let Ar = class extends Ee {
  constructor() {
    super(...arguments), Wf(this, yo), this.size = "full";
  }
  firstUpdated(e) {
    super.firstUpdated(e), this.style.setProperty("--uui-modal-offset", -El(this, yo, xn) + "px");
  }
  updated(e) {
    super.updated(e), this.uniqueIndex > 10 ? this.setAttribute("hide", "") : this.removeAttribute("hide");
  }
  forceClose() {
    this.isClosing || (this.isClosing = !0, this.style.setProperty("--uui-modal-offset", -El(this, yo, xn) + "px"), setTimeout(() => {
      super.forceClose();
    }, this.transitionDuration));
  }
  render() {
    return l`<dialog>
      <slot></slot>
    </dialog>`;
  }
};
yo = /* @__PURE__ */ new WeakSet();
xn = function() {
  return this._dialogElement?.getBoundingClientRect().width ?? 0;
};
Ar.styles = [
  ...Ee.styles,
  p`
      :host {
        outline: none;
        --uui-modal-sidebar-left-gap: 24px;
        --uui-modal-sidebar-background: var(--uui-color-surface,#fff);
      }
      @media (min-width: 600px) {
        :host {
          --uui-modal-sidebar-left-gap: 64px;
        }
      }
      dialog {
        height: 100%;
        width: 100%;
        box-sizing: border-box;
        max-width: calc(100% - var(--uui-modal-sidebar-left-gap));
        margin-left: auto;
        right: var(--uui-modal-offset);
        transition: right var(--uui-modal-transition-duration, 250ms);
        background: var(
          --uui-modal-sidebar-background,
          var(--uui-color-surface,#fff)
        );
      }
      :host([index='0']) dialog {
        box-shadow: var(--uui-shadow-depth-5,0 19px 38px rgba(0,0,0,0.30) , 0 15px 12px rgba(0,0,0,0.22));
      }
      :host(:not([index='0'])) dialog {
        outline: 1px solid rgba(0, 0, 0, 0.1);
      }
      :host([hide]) dialog {
        display: none;
      }
      :host([size='large']) dialog {
        max-width: min(1200px, calc(100% - var(--uui-modal-sidebar-left-gap)));
      }
      :host([size='medium']) dialog {
        max-width: min(800px, calc(100% - var(--uui-modal-sidebar-left-gap)));
      }
      :host([size='small']) dialog {
        max-width: min(500px, calc(100% - var(--uui-modal-sidebar-left-gap)));
      }
    `
];
Zu([
  a({ reflect: !0 })
], Ar.prototype, "size", 2);
Ar = Zu([
  d("uui-modal-sidebar")
], Ar);
var Gf = Object.defineProperty, qf = Object.getOwnPropertyDescriptor, Qu = (e) => {
  throw TypeError(e);
}, Ki = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? qf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Gf(t, i, r), r;
}, Ju = (e, t, i) => t.has(e) || Qu("Cannot " + i), tr = (e, t, i) => (Ju(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Fs = (e, t, i) => t.has(e) ? Qu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ro = (e, t, i) => (Ju(e, t, "access private method"), i), $n, hi, di, kn, Cn;
let St = class extends v {
  constructor() {
    super(), Fs(this, di), this.sidebarGap = 64, this.transitionDurationMS = 250, Fs(this, $n, () => {
      const e = this._modals ?? [];
      if (this._modals = this.modalSlot?.assignedElements({ flatten: !0 }).filter(
        (o) => o instanceof Ee
      ) ?? [], e.filter(
        (o) => this._modals.indexOf(o) === -1
      ).forEach(
        (o) => o.removeEventListener(cr, tr(this, hi))
      ), this._modals.filter(
        (o) => e.indexOf(o) === -1
      ).forEach(
        (o) => o.addEventListener(cr, tr(this, hi))
      ), this._sidebars = this._modals.filter(
        (o) => o instanceof Ar
      ), this._modals.length === 0) {
        this.removeAttribute("backdrop");
        return;
      }
      ro(this, di, kn).call(this), ro(this, di, Cn).call(this);
    }), Fs(this, hi, (e) => {
      if (e.stopImmediatePropagation(), e.target?.removeEventListener(
        cr,
        tr(this, hi)
      ), !this._modals || this._modals.length <= 1) {
        this.removeAttribute("backdrop");
        return;
      }
      ro(this, di, kn).call(this), ro(this, di, Cn).call(this);
    }), this.addEventListener(cr, tr(this, hi));
  }
  firstUpdated(e) {
    super.firstUpdated(e), this.style.setProperty(
      "--uui-modal-transition-duration",
      this.transitionDurationMS + "ms"
    );
  }
  render() {
    return l`<slot @slotchange=${tr(this, $n)}></slot>`;
  }
};
$n = /* @__PURE__ */ new WeakMap();
hi = /* @__PURE__ */ new WeakMap();
di = /* @__PURE__ */ new WeakSet();
kn = function() {
  this.setAttribute("backdrop", "");
  const e = this._modals?.filter((t) => !t.isClosing).reverse() ?? [];
  e?.forEach((t, i) => {
    t.index = i, t.transitionDuration = this.transitionDurationMS;
  }), e?.forEach((t) => {
    const i = e?.filter(
      (o) => o.constructor.name === t.constructor.name
    );
    t.uniqueIndex = i?.indexOf(t) ?? 0;
  });
};
Cn = function() {
  requestAnimationFrame(() => {
    let e = 0;
    const t = this._sidebars?.filter((i) => !i.isClosing).reverse() ?? [];
    for (let i = 0; i < t.length; i++) {
      const o = t[i], r = t[i + 1], s = e;
      if (o.updateComplete.then(() => {
        o.style.setProperty(
          "--uui-modal-offset",
          s + "px"
        );
      }), r?.hasAttribute("hide")) break;
      const n = o.shadowRoot?.querySelector("dialog")?.getBoundingClientRect().width ?? 0, u = r?.shadowRoot?.querySelector("dialog")?.getBoundingClientRect().width ?? 0, c = n + e + this.sidebarGap - u;
      e = c > 0 ? c : 0;
    }
  });
};
St.styles = p`
    :host {
      position: fixed;
      --uui-modal-color-backdrop: rgba(0, 0, 0, 0.5);
    }
    :host::after {
      content: '';
      position: fixed;
      inset: 0;
      background-color: var(--uui-modal-color-backdrop, rgba(0, 0, 0, 0.5));
      opacity: 0;
      pointer-events: none;
      transition: opacity var(--uui-modal-transition-duration, 250ms);
    }
    :host([backdrop])::after {
      opacity: 1;
    }
  `;
Ki([
  P("slot")
], St.prototype, "modalSlot", 2);
Ki([
  m()
], St.prototype, "_modals", 2);
Ki([
  m()
], St.prototype, "_sidebars", 2);
Ki([
  a({ type: Number })
], St.prototype, "sidebarGap", 2);
Ki([
  a({ type: Number })
], St.prototype, "transitionDurationMS", 2);
St = Ki([
  d("uui-modal-container")
], St);
var Kf = Object.getOwnPropertyDescriptor, Xf = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Kf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let En = class extends Ee {
  render() {
    return l`
      <dialog>
        <slot></slot>
      </dialog>
    `;
  }
};
En.styles = [
  ...Ee.styles,
  p`
      :host {
        outline: none;
        --uui-modal-dialog-background: var(--uui-color-surface,#fff);
      }
      dialog {
        margin: auto;
        max-width: 100%;
        max-height: 100%;
        border-radius: var(
          --uui-modal-dialog-border-radius,
          calc(var(--uui-border-radius,3px) * 4)
        );
        background: var(
          --uui-modal-dialog-background,
          var(--uui-color-surface,#fff)
        );
      }
      :host([index='0']) dialog {
        box-shadow: var(--uui-shadow-depth-5,0 19px 38px rgba(0,0,0,0.30) , 0 15px 12px rgba(0,0,0,0.22));
      }
      :host(:not([index='0'])) dialog {
        outline: 1px solid rgba(0, 0, 0, 0.1);
      }
    `
];
En = Xf([
  d("uui-modal-dialog")
], En);
class ni extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Yf = Object.defineProperty, Zf = Object.getOwnPropertyDescriptor, he = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Zf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Yf(t, i, r), r;
};
const Qf = 45, Ws = (e, t, i) => Math.min(Math.max(e, t), i), Jf = (e, t) => Array.from({ length: t - e + 1 }, (i, o) => e + o);
let re = class extends v {
  constructor() {
    super(...arguments), this._observer = new ResizeObserver(this._calculateRange.bind(this)), this.label = "", this.ariaLabel = "", this.firstLabel = "First", this.previousLabel = "Previous", this.nextLabel = "Next", this.lastLabel = "Last", this._total = 100, this._range = 0, this._visiblePages = [], this._current = 1;
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "navigation"), this._visiblePages = this._generateVisiblePages(this.current), y(this, "uui-button"), y(this, "uui-button-group");
  }
  disconnectedCallback() {
    this._observer.disconnect();
  }
  firstUpdated() {
    this._observer.observe(this._pagesGroup), this.updateLabel(), this._calculateRange();
  }
  willUpdate(e) {
    (e.has("current") || e.has("label")) && this.updateLabel();
  }
  updateLabel() {
    this.ariaLabel = `${this.label || "Pagination navigation"}. Current page: ${this.current}.`;
  }
  _calculateRange() {
    const e = this.offsetWidth, t = Array.from(this._navButtons).reduce(
      (r, s) => r + s.getBoundingClientRect().width,
      0
    ), o = (e - t) / Qf / 2;
    this._range = Math.max(1, Math.floor(o)), this._visiblePages = this._generateVisiblePages(this.current);
  }
  _generateVisiblePages(e) {
    const t = e < this._range ? 1 : e < this.total - this._range ? e - this._range : this.total - this._range * 2, i = e <= this._range ? this._range * 2 + 1 : e < this.total - this._range ? e + this._range : this.total;
    return Jf(
      Ws(t, 1, this.total),
      Ws(i, 1, this.total)
    );
  }
  get total() {
    return this._total;
  }
  set total(e) {
    this._total = e, this._visiblePages = this._generateVisiblePages(this._current), this.requestUpdate("total", e);
  }
  get current() {
    return this._current;
  }
  set current(e) {
    const t = this._current;
    this._current = Ws(e, 1, this.total), this._visiblePages = this._generateVisiblePages(this._current), this.requestUpdate("current", t);
  }
  /**
   * This method will change the page to a next one.
   * @memberof UUIPaginationElement
   */
  goToNextPage() {
    this.current++, this.dispatchEvent(new ni(ni.CHANGE));
  }
  /**
   * Change the page to a previous one.
   * @memberof UUIPaginationElement
   */
  goToPreviousPage() {
    this.current--, this.dispatchEvent(new ni(ni.CHANGE));
  }
  /**
   * Change the page to the one passed as an argument to this method.
   * @param {number} page
   * @memberof UUIPaginationElement
   */
  goToPage(e) {
    this.current = e, this.dispatchEvent(new ni(ni.CHANGE));
  }
  /** When having limited display of page-buttons and clicking a page-button that changes the current range, the focus stays on the position of the clicked button which is not anymore representing the number clicked, therefore we move focus to the button that represents the current page. */
  focusActivePage() {
    requestAnimationFrame(() => {
      const e = this.renderRoot.querySelector(".active");
      e && e.focus();
    });
  }
  renderFirst() {
    return l`<uui-button
      compact
      look="outline"
      class="nav"
      role="listitem"
      label=${this.firstLabel}
      ?disabled=${this._current === 1}
      @click=${() => this.goToPage(1)}></uui-button>`;
  }
  renderPrevious() {
    return l`<uui-button
      compact
      look="outline"
      class="nav"
      role="listitem"
      label=${this.previousLabel}
      ?disabled=${this._current === 1}
      @click=${this.goToPreviousPage}></uui-button>`;
  }
  renderNext() {
    return l`<uui-button
      compact
      look="outline"
      role="listitem"
      class="nav"
      label=${this.nextLabel}
      ?disabled=${this._current === this.total}
      @click=${this.goToNextPage}></uui-button>`;
  }
  renderLast() {
    return l`
      <uui-button
        compact
        look="outline"
        role="listitem"
        class="nav"
        label=${this.lastLabel}
        ?disabled=${this.total === this._current}
        @click=${() => this.goToPage(this.total)}></uui-button>
    `;
  }
  renderDots() {
    return l`<uui-button
      compact
      look="outline"
      role="listitem"
      tabindex="-1"
      class="dots"
      label="More pages"
      >...</uui-button
    > `;
  }
  renderPage(e) {
    return l`<uui-button
      compact
      look="outline"
      role="listitem"
      label="Go to page ${e}"
      class=${"page" + (e === this._current ? " active" : "")}
      tabindex=${e === this._current ? "-1" : ""}
      @click=${() => {
      e !== this._current && (this.goToPage(e), this.focusActivePage());
    }}>
      ${e}
    </uui-button>`;
  }
  renderNavigationLeft() {
    return l` ${this.renderFirst()} ${this.renderPrevious()}
    ${this._visiblePages.includes(1) ? "" : this.renderDots()}`;
  }
  renderNavigationRight() {
    return l`${this._visiblePages.includes(this.total) ? "" : this.renderDots()}
    ${this.renderNext()} ${this.renderLast()}`;
  }
  render() {
    return l`<uui-button-group role="list" id="pages">
      ${this.renderNavigationLeft()}
      ${this._visiblePages.map(
      (e) => this.renderPage(e)
    )}
      ${this.renderNavigationRight()}
    </uui-button-group>
    `;
  }
};
re.styles = [
  p`
      uui-button-group {
        width: 100%;
      }

      uui-button {
        --uui-button-border-color: var(--uui-color-border-standalone,#c2c2c2);
        --uui-button-border-color-hover: var(--uui-color-interactive-emphasis,#3544b1);
        --uui-button-border-color-disabled: var(--uui-color-border-standalone,#c2c2c2);
      }

      .page {
        min-width: 36px;
        max-width: 72px;
      }
      .page.active {
        --uui-button-background-color: var(--uui-color-current,#f5c1bc);
      }

      .nav {
        min-width: 72px;
      }

      .dots {
        pointer-events: none;
      }

      .active {
        pointer-events: none;
      }
    `
];
he([
  nh("uui-button.nav")
], re.prototype, "_navButtons", 2);
he([
  P("#pages")
], re.prototype, "_pagesGroup", 2);
he([
  a()
], re.prototype, "label", 2);
he([
  a({ reflect: !0, attribute: "aria-label" })
], re.prototype, "ariaLabel", 2);
he([
  a()
], re.prototype, "firstLabel", 2);
he([
  a()
], re.prototype, "previousLabel", 2);
he([
  a()
], re.prototype, "nextLabel", 2);
he([
  a()
], re.prototype, "lastLabel", 2);
he([
  a({ type: Number })
], re.prototype, "total", 1);
he([
  m()
], re.prototype, "_range", 2);
he([
  m()
], re.prototype, "_visiblePages", 2);
he([
  a({ type: Number })
], re.prototype, "current", 1);
re = he([
  d("uui-pagination")
], re);
class Pl extends O {
  static {
    this.CLOSE = "close";
  }
}
var eb = Object.defineProperty, tb = Object.getOwnPropertyDescriptor, jr = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? tb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && eb(t, i, r), r;
};
function oo(e, t, i) {
  return e < t ? t : e > i ? i : e;
}
let Zt = class extends v {
  constructor() {
    super(...arguments), this.scrollEventHandler = this._updatePlacement.bind(this), this._open = !1, this._placement = "bottom-start", this._currentPlacement = null, this._scrollParents = [], this.margin = 0, this._onTriggerSlotChanged = (e) => {
      this._trigger = e.target.assignedElements({
        flatten: !0
      })[0];
    }, this._intersectionCallback = (e) => {
      e.forEach((t) => {
        t.isIntersecting === !1 && (this._startScrollListener(), this._updatePlacement());
      });
    }, this._onKeyUp = (e) => {
      if (e.key === "Escape") {
        this._triggerPopoverClose();
        return;
      }
    }, this._onDocumentClick = (e) => {
      e.composedPath().includes(this) || this._triggerPopoverClose();
    };
  }
  get placement() {
    return this._placement;
  }
  set placement(e) {
    const t = this._placement;
    this._placement = e || "bottom-start", this._currentPlacement = null, this._updatePlacement(), this.requestUpdate("placement", t);
  }
  get open() {
    return this._open;
  }
  set open(e) {
    const t = this._open;
    this._open = e, e ? this._openPopover() : this._closePopover(), this.requestUpdate("open", t);
  }
  connectedCallback() {
    super.connectedCallback(), this._getScrollParents();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("mousedown", this._onDocumentClick), document.removeEventListener("keyup", this._onKeyUp), document.removeEventListener("scroll", this.scrollEventHandler), this.intersectionObserver && (this.intersectionObserver.disconnect(), delete this.intersectionObserver), this._scrollParents = [];
  }
  _openPopover() {
    this.containerElement && (this.containerElement.style.opacity = "0", document.addEventListener("mousedown", this._onDocumentClick), document.addEventListener("keyup", this._onKeyUp), this._currentPlacement = null, requestAnimationFrame(() => {
      this._updatePlacement(), this._createIntersectionObserver(), this.containerElement.style.opacity = "1";
    }));
  }
  _closePopover() {
    this.intersectionObserver && (this.intersectionObserver.disconnect(), delete this.intersectionObserver), document.removeEventListener("mousedown", this._onDocumentClick), document.removeEventListener("keyup", this._onKeyUp), this._currentPlacement = null;
  }
  // Use this when changing the open state from within this component.
  _triggerPopoverClose() {
    const e = new Pl(Pl.CLOSE, {
      cancelable: !0
    });
    this.dispatchEvent(e), !e.defaultPrevented && (this.open = !1);
  }
  _getScrollParents() {
    this._scrollParents = [];
    const e = this.shadowRoot.host;
    let t = getComputedStyle(e);
    if (t.position === "fixed")
      return;
    const i = t.position === "absolute", o = /(auto|scroll)/;
    let r = e;
    for (; r; ) {
      if (t = getComputedStyle(r), i && t.position === "static") {
        r = this._getAncestorElement(r);
        continue;
      }
      if (o.test(t.overflow + t.overflowY + t.overflowX) && this._scrollParents.push(r), t.position === "fixed")
        return;
      r = this._getAncestorElement(r);
    }
    this._scrollParents.push(document.body);
  }
  _getAncestorElement(e) {
    return e?.parentElement ? e.parentElement : e?.getRootNode()?.host;
  }
  _createIntersectionObserver() {
    if (this.intersectionObserver)
      return;
    const e = {
      root: null,
      rootMargin: "0px",
      threshold: 1
    };
    this.intersectionObserver = new IntersectionObserver(
      this._intersectionCallback,
      e
    ), this.intersectionObserver.observe(this.containerElement);
  }
  _startScrollListener() {
    this._scrollParents.forEach((e) => {
      e.addEventListener("scroll", this.scrollEventHandler);
    }), document.addEventListener("scroll", this.scrollEventHandler);
  }
  _stopScrollListener() {
    this._scrollParents.forEach((e) => {
      e.removeEventListener("scroll", this.scrollEventHandler);
    }), document.removeEventListener("scroll", this.scrollEventHandler);
  }
  _updatePlacement() {
    if (!this.shadowRoot)
      return;
    const e = this.containerElement;
    if (!e)
      return;
    const t = this.containerElement?.getBoundingClientRect(), i = this._trigger?.getBoundingClientRect();
    if (i != null && t != null) {
      const o = this._scrollParents.map(
        (Oe) => Oe.getBoundingClientRect()
      );
      this._currentPlacement = this._currentPlacement || this._placement, this._placement !== "auto" && (this._currentPlacement = this._managePlacementFlip(
        this._currentPlacement,
        t,
        o
      ));
      let r = this._currentPlacement.indexOf("top") !== -1, s = this._currentPlacement.indexOf("bottom") !== -1, n = this._currentPlacement.indexOf("left") !== -1, u = this._currentPlacement.indexOf("right") !== -1;
      const c = this._currentPlacement.indexOf("-start") !== -1, h = this._currentPlacement.indexOf("-end") !== -1;
      let _ = 0.5, b = 0.5, E = 0.5, x = 0.5, I = 0, Y = 0;
      if (this.placement === "auto") {
        const Oe = this._scrollParents[0], Qi = Oe.clientWidth, Nt = Oe.clientHeight, ii = i.x - t.width, ri = Qi - (i.x + i.width) - t.width, Ps = i.y - t.height, Rr = Nt - (i.y + i.height) - t.height;
        let Fr = 0.5, Wr = 0.5;
        const Mc = Math.max(ii, ri);
        let Ea = Math.max(Ps, Rr);
        Rr > Ps && Rr > this.margin && (Ea += 9999), Mc > Ea ? (ii > ri ? (Fr = 0, n = !0) : (Fr = 1, u = !0), I = this.margin) : (Ps > Rr ? (Wr = 0, r = !0) : (Wr = 1, s = !0), Y = this.margin), _ = Fr, b = Wr, E = 1 - Fr, x = 1 - Wr;
      } else
        r && (x = 1, b = 0), s && (x = 0, b = 1), (r || s) && (Y = this.margin, c && (E = 0, _ = 0), h && (E = 1, _ = 1)), n && (E = 1, _ = 0), u && (E = 0, _ = 1), (n || u) && (I = this.margin, c && (x = 0, b = 0), h && (x = 1, b = 1));
      const Ge = -t.width * E + i.width * _ - I * (E * 2 - 1), ht = -t.height * x + i.height * b - Y * (x * 2 - 1);
      let Se = Ge, dt = ht;
      r || s ? (this._scrollParents.forEach((Oe, Qi) => {
        const Nt = Oe === document.body ? 0 : o[Qi].x, ii = -i.x + Nt, ri = Oe.clientWidth - i.x - i.width + Ge + Nt - (t.width - i.width) * (1 - _);
        Se = oo(Se, ii, ri);
      }), Se = oo(Se, -t.width, i.width)) : (n || u) && (this._scrollParents.forEach((Oe, Qi) => {
        const Nt = Oe === document.body ? 0 : o[Qi].y, ii = -i.y + Nt, ri = Oe.clientHeight - i.y - i.height + ht + Nt - (t.height - i.height) * (1 - b);
        dt = oo(dt, ii, ri);
      }), dt = oo(dt, -t.height, i.height)), (this._positionX !== Se || this._positionY !== dt) && (this._positionX = Se, this._positionY = dt, Ge === Se && ht === dt && this._stopScrollListener(), e.style.left = `${this._positionX}px`, e.style.top = `${this._positionY}px`);
    }
  }
  _managePlacementFlip(e, t, i) {
    const r = e.split("-"), s = r[0], n = r[1] || null;
    let u;
    return this._scrollParents.some((c, h) => {
      const _ = c === document.body ? 0 : i[h].x, b = c === document.body ? 0 : i[h].y;
      return s === "top" && t.y - 2 <= b ? (u = "bottom", !0) : s === "bottom" && t.y + t.height + 2 >= c.clientHeight + b ? (u = "top", !0) : s === "left" && t.x - 2 <= _ ? (u = "right", !0) : s === "right" && t.x + t.width + 2 >= c.clientWidth + _ ? (u = "left", !0) : !1;
    }), u ? (this._startScrollListener(), u + (n ? `-${n}` : "")) : e;
  }
  render() {
    return l`
      <slot
        id="trigger"
        name="trigger"
        @slotchange=${this._onTriggerSlotChanged}></slot>
      <div id="container">
        ${this._open ? l`<slot name="popover"></slot>` : ""}
      </div>
    `;
  }
};
Zt.styles = [
  p`
      :host {
        position: relative;
        display: inline-block;
        width: 100%;
      }
      #container {
        position: absolute;
        width: 100%;
        z-index: var(--uui-popover-z-index, 1);
      }
      slot[name='popover'] {
        display: block;
      }
      #trigger {
        position: relative;
        width: 100%;
      }

      slot[name='trigger']::slotted(uui-button) {
        --uui-button-border-radius: var(
          --uui-popover-toggle-slot-button-border-radius
        );
        --uui-button-merge-border-left: var(
          --uui-popover-toggle-slot-button-merge-border-left
        );
      }
    `
];
jr([
  P("#container")
], Zt.prototype, "containerElement", 2);
jr([
  a({ type: Number })
], Zt.prototype, "margin", 2);
jr([
  a({ type: String, reflect: !0 })
], Zt.prototype, "placement", 1);
jr([
  a({ type: Boolean, reflect: !0 })
], Zt.prototype, "open", 1);
Zt = jr([
  d("uui-popover")
], Zt);
var ib = Object.defineProperty, rb = Object.getOwnPropertyDescriptor, ec = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? rb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ib(t, i, r), r;
};
const ob = (e, t, i) => Math.min(Math.max(e, t), i);
let Fo = class extends v {
  constructor() {
    super(...arguments), this._progress = 0;
  }
  get progress() {
    return this._progress;
  }
  set progress(e) {
    const t = this._progress;
    this._progress = ob(e, 0, 100), this.requestUpdate("progress", t);
  }
  _getProgressStyle() {
    return { width: `${this._progress}%` };
  }
  render() {
    return l`
      <div id="bar" style=${at(this._getProgressStyle())}></div>
    `;
  }
};
Fo.styles = [
  p`
      :host {
        width: 100%;
        height: 4px;
        position: relative;
        overflow: hidden;
        background: var(--uui-color-surface-alt,#f3f3f5);
        border-radius: 100px;
        display: inline-block;
      }

      #bar {
        transition: width 250ms ease;
        background: var(--uui-color-positive,#0b8152);
        height: 100%;
        width: 0%;
      }
    `
];
ec([
  a({ type: Number })
], Fo.prototype, "progress", 1);
Fo = ec([
  d("uui-progress-bar")
], Fo);
class Wo extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var sb = Object.defineProperty, nb = Object.getOwnPropertyDescriptor, tc = (e) => {
  throw TypeError(e);
}, Lt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? nb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && sb(t, i, r), r;
}, ab = (e, t, i) => t.has(e) || tc("Cannot " + i), lb = (e, t, i) => t.has(e) ? tc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Sl = (e, t, i) => (ab(e, t, "access private method"), i), wo, ic, rc;
let ke = class extends v {
  constructor() {
    super(), lb(this, wo), this.name = "", this.value = "", this.label = "", this.checked = !1, this.disabled = !1, this.readonly = !1, this.addEventListener("keydown", Sl(this, wo, ic));
  }
  focus() {
    this._inputElement.focus();
  }
  click() {
    this._inputElement.click();
  }
  /**
   * Call to uncheck the element
   * @method uncheck
   */
  uncheck() {
    this.checked = !1;
  }
  /**
   * Call to check the element.
   * @method uncheck
   */
  check() {
    this.checked = !0;
  }
  /**
   * Call to make the element focusable, this sets tabindex to 0.
   * @method makeFocusable
   */
  makeFocusable() {
    this.disabled || this.removeAttribute("tabindex");
  }
  /**
   * Call to make the element focusable, this sets tabindex to -1.
   * @method makeUnfocusable
   */
  makeUnfocusable() {
    this.disabled || this.setAttribute("tabindex", "-1");
  }
  render() {
    return l` <label>
      <input
        id="input"
        type="radio"
        name=${this.name}
        value=${this.value}
        .checked=${this.checked}
        .disabled=${this.disabled || this.readonly}
        @change=${Sl(this, wo, rc)} />
      <div id="button"></div>
      <div id="label">
        ${this.label ? l`<span>${this.label}</span>` : l`<slot></slot>`}
      </div>
    </label>`;
  }
};
wo = /* @__PURE__ */ new WeakSet();
ic = function(e) {
  e.key === " " && (e.preventDefault(), !this.disabled && !this.readonly && this._inputElement?.click());
};
rc = function(e) {
  e.stopPropagation();
  const t = this._inputElement.checked;
  this.checked = t, t && this.focus(), this.dispatchEvent(new Wo(Wo.CHANGE));
};
ke.styles = [
  ps,
  p`
      :host {
        display: block;
        box-sizing: border-box;
        font-family: inherit;
        color: currentColor;
        --uui-radio-button-size: var(--uui-size-6,18px);
        margin: var(--uui-size-2,6px) 0;
      }

      label {
        position: relative;
        box-sizing: border-box;
        user-select: none;
        display: flex;
        align-items: center;
        cursor: pointer;
        line-height: 18px;
      }

      :host([readonly]) label {
        cursor: default;
      }

      #input {
        width: 0;
        height: 0;
        opacity: 0;
        margin: 0;
      }

      .label {
        margin-top: 2px;
      }

      #button {
        box-sizing: border-box;
        display: inline-block;
        width: var(--uui-radio-button-size, 18px);
        height: var(--uui-radio-button-size, 18px);
        background-color: var(--uui-color-surface,#fff);
        border: 1px solid var(--uui-color-border-standalone,#c2c2c2);
        border-radius: 100%;
        margin-right: calc(var(--uui-size-2,6px) * 2);
        position: relative;
        flex: 0 0 var(--uui-radio-button-size);
      }

      #button::after {
        content: '';
        width: calc(var(--uui-radio-button-size) / 2);
        height: calc(var(--uui-radio-button-size) / 2);
        background-color: var(--uui-color-selected,#3544b1);
        border-radius: 100%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        transition: all 0.15s ease-in-out;
      }

      :host(:hover) #button {
        border: 1px solid var(--uui-color-border-emphasis,#a1a1a1);
      }

      :host(:focus) {
        outline: none;
      }
      :host(:focus-within) input:focus-visible + #button {
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      input:checked ~ #button::after {
        transform: translate(-50%, -50%) scale(1);
      }

      input:checked ~ #button {
        border: 1px solid var(--uui-color-selected,#3544b1);
      }

      input:checked:hover ~ #button {
        border: 1px solid var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      input:checked:hover ~ #button::after {
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      :host([disabled]) label {
        cursor: not-allowed;
        opacity: 0.5;
      }
      :host([disabled]) .label {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      :host([disabled]) input ~ #button {
        border: 1px solid var(--uui-color-disabled-contrast,#c4c4c4);
      }

      :host([disabled]) input:checked ~ #button {
        border: 1px solid var(--uui-color-disabled-contrast,#c4c4c4);
      }

      :host([disabled]) input:checked ~ #button::after {
        background-color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      :host([disabled]:active) #button {
        animation: ${vs};
      }

      @media (prefers-reduced-motion) {
        :host([disabled]:active) #button {
          animation: none;
        }

        #button::after {
          transition: none;
        }
      }
    `
];
Lt([
  P("#input")
], ke.prototype, "_inputElement", 2);
Lt([
  a({ type: String })
], ke.prototype, "name", 2);
Lt([
  a({ type: String })
], ke.prototype, "value", 2);
Lt([
  a({ type: String })
], ke.prototype, "label", 2);
Lt([
  a({ type: Boolean, reflect: !0 })
], ke.prototype, "checked", 2);
Lt([
  a({ type: Boolean, reflect: !0 })
], ke.prototype, "disabled", 2);
Lt([
  a({ type: Boolean, reflect: !0 })
], ke.prototype, "readonly", 2);
ke = Lt([
  d("uui-radio")
], ke);
class Ol extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var ub = Object.defineProperty, cb = Object.getOwnPropertyDescriptor, oc = (e) => {
  throw TypeError(e);
}, pa = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? cb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ub(t, i, r), r;
}, va = (e, t, i) => t.has(e) || oc("Cannot " + i), w = (e, t, i) => (va(e, t, "read from private field"), i ? i.call(e) : t.get(e)), vt = (e, t, i) => t.has(e) ? oc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), xo = (e, t, i, o) => (va(e, t, "write to private field"), t.set(e, i), i), B = (e, t, i) => (va(e, t, "access private method"), i), j, z, Pn, Sn, Go, qo, On, L, sc, fa, In, ba, ga, qt, nc, ac, Ur;
const hb = "ArrowLeft", db = "ArrowUp", pb = "ArrowRight", vb = "ArrowDown", fb = " ", bb = "Enter";
let Ui = class extends je(v, "") {
  constructor() {
    super(), vt(this, L), this.disabled = !1, this.readonly = !1, vt(this, j, null), vt(this, z, []), vt(this, Pn, (e) => {
      w(this, z)?.forEach((t) => {
        t !== e.target ? t.makeUnfocusable() : t.makeFocusable();
      });
    }), vt(this, Sn, (e) => {
      this.contains(e.relatedTarget) || w(this, j) === null && w(this, z)?.forEach((t) => {
        t.makeFocusable();
      });
    }), vt(this, Go, () => {
      this.pristine = !1;
    }), vt(this, qo, (e) => {
      e.target.checked === !0 && (this.value = e.target.value, B(this, L, Ur).call(this));
    }), vt(this, On, (e) => {
      switch (e.key) {
        case hb:
        case db: {
          e.preventDefault(), B(this, L, nc).call(this);
          break;
        }
        case pb:
        case vb: {
          e.preventDefault(), B(this, L, ac).call(this);
          break;
        }
        case fb: {
          w(this, j) === null && (this.value = B(this, L, qt).call(this, 1, !1)?.value, B(this, L, Ur).call(this));
          break;
        }
        case bb:
          this.submit();
      }
    }), this.addEventListener("keydown", w(this, On)), this.addEventListener("focusin", w(this, Pn)), this.addEventListener("focusout", w(this, Sn)), this.updateComplete.then(() => {
      B(this, L, In).call(this, this.value);
    });
  }
  get value() {
    return super.value;
  }
  set value(e) {
    super.value = e, B(this, L, In).call(this, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "radiogroup");
  }
  updated(e) {
    super.updated(e), e.has("disabled") && B(this, L, ba).call(this, this.disabled), e.has("readonly") && B(this, L, ga).call(this, this.readonly), e.has("name") && B(this, L, fa).call(this, e.get("name"));
  }
  /**
   * This method enables <label for="..."> to focus the select
   */
  async focus() {
    await this.updateComplete, w(this, j) !== null ? w(this, z)[w(this, j)]?.focus() : B(this, L, qt).call(this, 1, !1)?.focus();
  }
  async blur() {
    await this.updateComplete, w(this, j) !== null ? w(this, z)[w(this, j)]?.blur() : B(this, L, qt).call(this, 1, !1)?.blur();
  }
  async click() {
    await this.updateComplete, w(this, j) !== null ? w(this, z)[w(this, j)]?.click() : B(this, L, qt).call(this, 1, !1)?.click();
  }
  getFormElement() {
    if (w(this, z) && w(this, j))
      return w(this, z)[w(this, j)];
  }
  render() {
    return l` <slot @slotchange=${B(this, L, sc)}></slot> `;
  }
};
j = /* @__PURE__ */ new WeakMap();
z = /* @__PURE__ */ new WeakMap();
Pn = /* @__PURE__ */ new WeakMap();
Sn = /* @__PURE__ */ new WeakMap();
Go = /* @__PURE__ */ new WeakMap();
qo = /* @__PURE__ */ new WeakMap();
On = /* @__PURE__ */ new WeakMap();
L = /* @__PURE__ */ new WeakSet();
sc = function(e) {
  if (e.stopPropagation(), w(this, z)?.forEach((i) => {
    i.removeEventListener(
      Wo.CHANGE,
      // @ts-ignore TODO: fix typescript error
      w(this, qo)
    ), i.removeEventListener("blur", w(this, Go));
  }), xo(this, j, null), xo(this, z, e.target.assignedElements({ flatten: !0 }).filter((i) => i instanceof ke)), w(this, z).length === 0) return;
  w(this, z).forEach((i) => {
    i.addEventListener(
      Wo.CHANGE,
      // @ts-ignore TODO: fix typescript error
      w(this, qo)
    ), i.addEventListener("blur", w(this, Go));
  }), B(this, L, fa).call(this, this.name), this.disabled && B(this, L, ba).call(this, !0), this.readonly && B(this, L, ga).call(this, !0);
  const t = w(this, z).filter((i) => i.checked === !0);
  if (t.length > 1 && (w(this, z).forEach((i) => {
    i.checked = !1;
  }), this.value = "", console.error(
    "There can only be one checked radio among the <" + this.nodeName + "> children",
    this
  )), t.length === 1) {
    const i = t[0];
    this.value = i.value, xo(this, j, w(this, z).indexOf(i));
  }
};
fa = function(e) {
  w(this, z)?.forEach((t) => t.name = e);
};
In = function(e) {
  const t = [];
  w(this, z).forEach((i, o) => {
    i.value === e ? (i.checked = !0, i.makeFocusable(), xo(this, j, o)) : (i.checked = !1, t.push(i));
  }), w(this, j) !== null && t.forEach((i) => i.makeUnfocusable());
};
ba = function(e) {
  w(this, z)?.forEach((t) => t.disabled = e);
};
ga = function(e) {
  w(this, z)?.forEach((t) => t.readonly = e);
};
qt = function(e = 1, t = !0) {
  if (!w(this, z) || w(this, z).length === 0) return null;
  const i = w(this, z).length;
  let o = w(this, j) ?? 0;
  for (let r = 0; r < i + 1; r++) {
    if (!t || r > 0) {
      const s = w(this, z)[o];
      if (!s.disabled && !s.readonly)
        return s;
    }
    o = (o + e + i) % i;
  }
  return null;
};
nc = function() {
  this.value = B(this, L, qt).call(this, -1)?.value ?? "", w(this, z)[w(this, j) ?? 0]?.focus(), B(this, L, Ur).call(this);
};
ac = function() {
  this.value = B(this, L, qt).call(this)?.value ?? "", w(this, z)[w(this, j) ?? 0]?.focus(), B(this, L, Ur).call(this);
};
Ur = function() {
  this.pristine = !1, this.dispatchEvent(new Ol(Ol.CHANGE));
};
Ui.formAssociated = !0;
Ui.styles = [
  p`
      :host {
        display: inline-block;
        padding-right: 3px;
        border: 1px solid transparent;
        border-radius: var(--uui-border-radius,3px);
      }

      :host(:not([pristine]):invalid),
      /* polyfill support */
      :host(:not([pristine])[internals-invalid]) {
        border: 1px solid var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
    `
];
pa([
  a({ type: Boolean, reflect: !0 })
], Ui.prototype, "disabled", 2);
pa([
  a({ type: Boolean, reflect: !0 })
], Ui.prototype, "readonly", 2);
Ui = pa([
  d("uui-radio-group")
], Ui);
class ft extends O {
  static {
    this.INPUT = "input";
  }
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var gb = Object.defineProperty, mb = Object.getOwnPropertyDescriptor, lc = (e) => {
  throw TypeError(e);
}, V = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? mb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && gb(t, i, r), r;
}, uc = (e, t, i) => t.has(e) || lc("Cannot " + i), _b = (e, t, i) => (uc(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Il = (e, t, i) => t.has(e) ? lc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ai = (e, t, i) => (uc(e, t, "access private method"), i), bt, Ft, An;
const Gs = {
  TOP: 3,
  CENTER: 2
}, ir = 18, yi = 3, et = 12, yb = 24, qs = (e) => {
  const t = e.toString().indexOf(".");
  return t >= 0 ? e.toString().length - t - 1 : 0;
};
let D = class extends je(v, "") {
  /** Constructor and Validator */
  constructor() {
    super(), Il(this, bt), this.disabled = !1, this.readonly = !1, this._min = 0, this._max = 0, this.hideStepValues = !1, this._step = 1, this._movement = !1, this.startPoint = {
      mouse: 0,
      low: 0,
      high: 0
    }, this._lowInputValue = 0, this._highInputValue = 0, this._trackWidth = 0, this._lowValuePercentStart = 0, this._highValuePercentEnd = 100, Il(this, An, (e) => {
      e.key == "Enter" && this.submit();
    }), this._onTouchStart = (e) => {
      if (this.disabled) return;
      const t = e.composedPath()[0];
      if (t !== this._outerTrack)
        if (t === this._innerColor || t === this._innerColorThumb)
          window.addEventListener("touchend", this._onTouchEnd), window.addEventListener("touchcancel", this._onTouchEnd), window.addEventListener("touchmove", this._onTouchMove), this._movement = !0, this._saveStartPoints(e.touches[0].pageX);
        else {
          const i = this._getClickedValue(e.touches[0].pageX), o = Math.abs(this._lowInputValue - i), r = Math.abs(this._highInputValue - i);
          o < r ? this.setValueLow(i) : this.setValueHigh(i);
        }
    }, this._onTouchMove = (e) => {
      this._dragBothValuesByMousePos(e.touches[0].pageX);
    }, this._onTouchEnd = () => {
      this._movement = !1, this.onChanged(), window.removeEventListener("touchend", this._onTouchEnd), window.removeEventListener("touchcancel", this._onTouchEnd), window.removeEventListener("touchmove", this._onTouchMove);
    }, this._onMouseDown = (e) => {
      if (this.disabled || this.readonly) return;
      const t = e.composedPath()[0];
      if (t !== this._outerTrack)
        if (t === this._innerColor || t === this._innerColorThumb)
          window.addEventListener("mouseup", this._onMouseUp), window.addEventListener("mousemove", this._onMouseMove), this._movement = !0, this._saveStartPoints(e.pageX);
        else {
          const i = this._getClickedValue(e.pageX), o = Math.abs(this._lowInputValue - i), r = Math.abs(this._highInputValue - i);
          o < r ? this.setValueLow(i) : this.setValueHigh(i);
        }
    }, this._onMouseMove = (e) => {
      e.preventDefault(), this._dragBothValuesByMousePos(e.pageX);
    }, this._onMouseUp = () => {
      this._movement = !1, this.onChanged(), window.removeEventListener("mouseup", this._onMouseUp), window.removeEventListener("mousemove", this._onMouseMove);
    }, this.addEventListener("keydown", _b(this, An)), this.addEventListener("mousedown", this._onMouseDown), this.addEventListener("touchstart", this._onTouchStart), window.addEventListener("resize", () => {
      this._trackWidth = this._outerTrack?.offsetWidth;
    });
  }
  get min() {
    return this._min;
  }
  set min(e) {
    this._min = e, ai(this, bt, Ft).call(this);
  }
  get max() {
    return this._max;
  }
  set max(e) {
    this._max = e, ai(this, bt, Ft).call(this);
  }
  get step() {
    return this._step;
  }
  set step(e) {
    this._step = e, ai(this, bt, Ft).call(this);
  }
  get minGap() {
    return this._minGap;
  }
  set minGap(e) {
    this._minGap = e, ai(this, bt, Ft).call(this);
  }
  get maxGap() {
    return this._maxGap;
  }
  set maxGap(e) {
    this._maxGap = e, ai(this, bt, Ft).call(this);
  }
  get value() {
    return super.value;
  }
  set value(e) {
    super.value = e, ai(this, bt, Ft).call(this);
  }
  setValueLow(e) {
    e = U(
      e,
      this.maxGap ? this._highInputValue - this.maxGap > this.min ? this._highInputValue - this.maxGap : this.min : this.min,
      this.minGap ? this._highInputValue - this.minGap : this._highInputValue - this.step
    ), this.setValue(e, this._highInputValue);
  }
  setValueHigh(e) {
    e = U(
      e,
      this.minGap ? this._lowInputValue + this.minGap : this._lowInputValue + this.step,
      this.maxGap ? this.maxGap + this._lowInputValue < this.max ? this.maxGap + this._lowInputValue : this.max : this.max
    ), this.setValue(this._lowInputValue, e);
  }
  setValue(e, t, i) {
    if (i) {
      const o = this.startPoint.high - this.startPoint.low;
      e = U(e, this.min, this.max - o), t = U(t, this.min + o, this.max);
    }
    this._inputLow.value = e.toString(), this._inputHigh.value = t.toString(), this.value = `${e},${t}`;
  }
  getFormElement() {
    return this._currentFocus ? this._currentFocus : this._inputLow;
  }
  async focus() {
    await this.updateComplete, this.getFormElement().focus();
  }
  async blur() {
    await this.updateComplete, this.getFormElement().blur();
  }
  connectedCallback() {
    super.connectedCallback(), this.value || (this.value = `${this._min},${this._max}`);
  }
  firstUpdated(e) {
    super.updated(e), this._trackWidth = this._outerTrack.offsetWidth, this._runPropertiesChecks();
  }
  _runPropertiesChecks() {
    if (new RegExp(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/).test(this.value) || console.error("Range slider (Value error occurred): Bad input"), this._highInputValue === this._lowInputValue && console.error(
      "Range slider (Value error occurred): Low-end and high-end value should never be equal. Use <uui-slider></uui-slider> instead."
    ), this._lowInputValue > this._highInputValue && console.error(
      "Range slider (Value error occurred): Low-end value should never be higher than high-end value."
    ), (this._highInputValue > this._max || this._highInputValue < this._min) && (this.setValueHigh(this._max), console.warn(
      `Conflict with the high-end value and max value. High-end value has been converted to the max value (${this._max})`
    )), (this._lowInputValue < this._min || this._lowInputValue > this._max) && (this.setValueLow(this._min), console.warn(
      `Conflict with the low-end value and min value. Low-end value has been converted to the min value (${this._min})`
    )), this._step <= 0 && (this._step = 1, console.warn(
      "Property step needs a value higher than 0. Converted the step value to 1 (default)"
    )), (this._max - this._min) / this._step % 1 !== 0 && console.error(
      "Conflict with step value and the min and max values. May experience bad side effects"
    ), this._minGap && this._minGap < this._step && (this._minGap = void 0, console.warn(
      "Conflict with min-gap and step value. The min-gap needs to be higher than the step value. Removed the min-gap property."
    )), this._minGap && this._maxGap && this._minGap > this._maxGap && (this._minGap = void 0, this._maxGap = void 0, console.warn(
      "Conflict with min-gap and max-gap. Removed the min-gap and max-gap properties."
    )), this._minGap && this._max - this._min < this._minGap && (this._minGap = void 0, console.warn(
      "Conflict with the min-gap and the total range. Removed the min-gap."
    )), this._maxGap && this._highInputValue - this._lowInputValue > this._maxGap && (this.setValueHigh(this._lowInputValue + this._maxGap), console.warn(
      `Conflict with value and max-gap. High-end value has been converted to the highest possible value based on the low-end value and the max gap value (${this._highInputValue})`
    )), this._minGap && this._highInputValue - this._lowInputValue < this._minGap) {
      const t = this._minGap;
      this._highInputValue - t < this._min ? (this.setValueHigh(this._lowInputValue + t), console.warn(
        `Conflict with value and min gap. High-end value has been converted to the lowest possible value based on the low-end value and the min gap value (${this._highInputValue}).`
      )) : (this.setValueLow(this._highInputValue - t), console.warn(
        `Conflict with value and min gap. Low-end value has been converted to the highest possible value based on the high-end value and the min gap value (${this._lowInputValue}).`
      ));
    }
  }
  _updateInnerColor() {
    const e = this._max - this._min, t = this._lowInputValue - this._min, i = this._highInputValue - this._min, o = t / e * 100, r = 100 - i / e * 100;
    this._lowValuePercentStart = U(o, 0, 100), this._highValuePercentEnd = U(r, 0, 100);
  }
  _getClickedValue(e) {
    const t = this._outerTrack.getBoundingClientRect().left, r = (e - t - et) / (this._trackWidth - et * 2) * (this._max - this._min) + this._min;
    return Math.round(r / this._step) * this._step;
  }
  /** Drag both thumbs logics */
  _saveStartPoints(e) {
    this.startPoint = {
      mouse: e,
      low: this._lowInputValue,
      high: this._highInputValue
    };
  }
  _dragBothValuesByMousePos(e) {
    const t = this._outerTrack.offsetWidth, i = e - this.startPoint.mouse, o = this._max - this._min, r = i / (t + et * 2), s = Math.round(r * o / this._step) * this._step, n = this.startPoint.low + s, u = this.startPoint.high + s;
    this.setValue(n, u, !0), this.dispatchEvent(new ft(ft.INPUT));
  }
  /** Input Events */
  _onLowInput(e) {
    this.disabled && e.preventDefault(), this.readonly && e.preventDefault(), this._currentFocus = this._inputLow;
    const t = Number(e.target.value);
    this.setValueLow(t), this.dispatchEvent(new ft(ft.INPUT));
  }
  _onHighInput(e) {
    this.disabled && e.preventDefault(), this.readonly && e.preventDefault(), this._currentFocus = this._inputHigh;
    const t = Number(e.target.value);
    this.setValueHigh(t), this.dispatchEvent(new ft(ft.INPUT));
  }
  /** Change Events */
  _onLowChange() {
    this.setValueLow(Number(this._inputLow.value)), this.onChanged();
  }
  _onHighChange() {
    this.setValueHigh(Number(this._inputHigh.value)), this.onChanged();
  }
  onChanged() {
    this.pristine = !1, this.dispatchEvent(new ft(ft.CHANGE));
  }
  /** Render */
  render() {
    return l`
      <div id="range-slider">
        ${this._renderNativeInputs()}
        <div id="inner-track">
          <div
            id="inner-color-thumb"
            class="${this._movement ? "active" : ""}"
            style="left: ${this._lowValuePercentStart}%; right: ${this._highValuePercentEnd}%">
            ${this._renderThumbValues()}
            <div class="${this._movement ? "color active" : "color"}"></div>
          </div>
          ${this._renderSteps()}
        </div>
      </div>
    `;
  }
  _renderThumbValues() {
    return l`<div class="thumb-values">
      <span
        ><span
          >${this._lowInputValue.toFixed(qs(this._step))}</span
        ></span
      >
      <span
        ><span
          >${this._highInputValue.toFixed(qs(this._step))}</span
        ></span
      >
    </div>`;
  }
  _renderSteps() {
    const e = (this._max - this._min) / this._step, t = (this._trackWidth - et * 2) / e;
    if (t < yb || e % 1 !== 0) return;
    let i = 0;
    const o = new Array(e + 1).fill(t).map((r) => r * i++);
    return l`<div class="step-wrapper">
      <svg height="100%" width="100%">
        <rect x="9" y="9" height="${yi}" rx="2" />
        ${this._renderStepCircles(o)}
      </svg>
      ${this._renderStepValues(e)}
    </div>`;
  }
  _renderStepValues(e) {
    if (this.hideStepValues || e > 20) return;
    let t = 0;
    const i = new Array(e + 1).fill(this._step).map(
      (o) => (this._min + o * t++).toFixed(qs(this._step))
    );
    return l`<div class="step-values">
      ${i.map((o) => l`<span><span>${o}</span></span>`)}
    </div>`;
  }
  _renderStepCircles(e) {
    const t = this._trackWidth / (this._max - this._min);
    return f`${e.map((i) => {
      const o = i + et, r = this._lowInputValue - this._min, s = this._highInputValue - this._min;
      return o / t >= r && o / t <= s ? f`<circle class="track-step filled" cx="${o}" cy="${yi * 2}" r="4.5" />` : f`<circle class="track-step regular" cx="${o}" cy="${yi * 2}" r="4.5" />`;
    })}`;
  }
  _renderNativeInputs() {
    return l` <div class="native-wrapper">
      <input
        id="inputLow"
        class="${this._movement ? "focus" : ""}"
        type="range"
        min=${this._min}
        max=${this._max}
        step=${this._step}
        .value=${this._lowInputValue.toString()}
        aria-label="${this.label} low-end value"
        ?disabled="${this.disabled || this.readonly}"
        @input=${this._onLowInput}
        @change=${this._onLowChange} />
      <input
        id="inputHigh"
        class="${this._movement ? "focus" : ""}"
        type="range"
        min="${this._min}"
        max="${this._max}"
        step="${this._step}"
        .value=${this._highInputValue.toString()}
        aria-label="${this.label} high-end value"
        ?disabled="${this.disabled || this.readonly}"
        @input=${this._onHighInput}
        @change=${this._onHighChange} />
    </div>`;
  }
};
bt = /* @__PURE__ */ new WeakSet();
Ft = function() {
  const e = this.value.split(",");
  let t = Number(e[0]) || 0, i = Number(e[1]) || 0;
  i = U(i, this._min, this._max), t = this._min + Math.round((t - this._min) / this._step) * this._step, i = this._min + Math.round((i - this._min) / this._step) * this._step, this._lowInputValue = U(
    t,
    this._min,
    this._minGap ? i - this._minGap : i - this._step
  ), this._highInputValue = U(
    i,
    this._minGap ? this._lowInputValue + this._minGap : this._lowInputValue + this._step,
    Math.min(this._maxGap ? t + this._maxGap : this._max, this._max)
  ), this._updateInnerColor(), this.requestUpdate();
};
An = /* @__PURE__ */ new WeakMap();
D.formAssociated = !0;
D.styles = [
  p`
      :host {
        --color-interactive: var(--uui-color-selected,#3544b1);
        --color-hover: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
        --color-focus: var(--uui-color-focus,#3879ff);
        min-height: 30px;
      }

      :host([error]) {
        --color-interactive: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
        --color-hover: var(--uui-color-invalid,#c31d4c);
      }

      #range-slider {
        min-height: 30px;
        box-sizing: border-box;
        position: relative;
        display: flex;
        align-items: center;
      }

      /** Track */

      #inner-track {
        user-select: none;
        background-color: var(--uui-color-border-standalone,#c2c2c2);
        position: absolute;
        height: 3px;
        left: ${et}px; /* Match TRACK_MARGIN */
        right: ${et}px; /* Match TRACK_MARGIN */
      }

      :host(:not([disabled]):hover) #inner-track,
      :host(:not([disabled]):active) #inner-track {
        background-color: var(--uui-color-border-emphasis,#a1a1a1);
      }

      #inner-color-thumb {
        margin: -9px 0 0;
        position: absolute;
        display: flex;
        flex-direction: column;
        justify-content: center;
        height: ${ir}px;
        cursor: grab;
        user-select: none;
        z-index: ${Gs.CENTER};
      }

      :host([disabled]) #inner-color-thumb,
      :host([readonly]) #inner-color-thumb {
        cursor: default;
      }

      /** Colored part of track */

      :host([disabled]) #range-slider #inner-color-thumb .color {
        background-color: var(--uui-palette-mine-grey,#3e3e3e) !important;
      }

      #inner-color-thumb:focus .color {
        background-color: var(--color-focus);
      }

      #inner-color-thumb:hover .color,
      #inner-color-thumb .color.active {
        background-color: var(--color-hover);
      }

      :host(:not([readonly])) #inner-color-thumb:hover .color {
        height: ${yi * 2}px;
        background-color: var(--color-hover);
        transform: translateY(-${yi / 2}px);
      }

      .color {
        user-select: none;
        position: absolute;
        inset-inline: 0;
        height: ${yi}px;
        top: 50%;
        transform: translateY(0);
        background-color: var(--color-interactive);
        transition: height 60ms;
      }

      :host([error]) .color {
        background-color: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
      :host([error]) #inner-color-thumb:hover ~ .color,
      :host([error]) #inner-color-thumb:focus ~ .color {
        background-color: var(--uui-color-invalid-emphasis,rgb(
    223,
    42,
    93
  ));
      }

      /** Steps */
      .step-wrapper {
        margin: 0 ${-1 * et}px;
        height: 11px;
        position: absolute;
        left: 0;
        right: 0;
        top: -10px;
      }

      /** Step circles */
      .track-step {
        fill: var(--uui-color-border,#d8d7d9);
      }

      :host(:not([disabled]):hover) #inner-track .track-step.regular,
      :host(:not([disabled]):active) #inner-track .track-step.regular {
        fill: var(--uui-color-border-emphasis,#a1a1a1);
      }

      :host .track-step.filled {
        fill: var(--color-interactive);
      }

      :host([error]) .track-step.filled {
        fill: var(--uui-color-invalid-emphasis,rgb(
    223,
    42,
    93
  ));
      }

      :host #inner-color-thumb.active ~ .step-wrapper .track-step.filled,
      :host #inner-color-thumb:hover ~ .step-wrapper .track-step.filled {
        fill: var(--color-hover);
      }

      :host([disabled]) #range-slider .track-step.filled {
        fill: var(--uui-palette-mine-grey,#3e3e3e) !important;
      }

      /** Step values */

      .step-values {
        box-sizing: border-box;
        margin: 0 ${et}px; /* Match TRACK_MARGIN */
        display: flex;
        justify-content: space-between;
        font-size: var(--uui-type-small-size,12px);
      }

      .step-values > span {
        position: relative;
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      .step-values > span > span {
        position: absolute;
        transform: translateX(-50%);
      }

      /** Input */

      .native-wrapper {
        position: relative;
        width: 100%;
        inset-inline: 0px;
        margin: -22px 5px 0 1px;
      }

      input {
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        pointer-events: none;
        position: absolute;
        cursor: pointer;
        background-color: transparent;
        inset-inline: 0;
        width: 100%;
        border-radius: 20px;
      }

      input:focus-within {
        outline: none;
      }

      /** Thumb values */
      .thumb-values {
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        color: var(--color-interactive);
        font-weight: bold;
        transition: 120ms opacity;
        opacity: 0;
      }

      .thumb-values > span {
        width: 0;
      }

      .thumb-values > span > span {
        bottom: 15px;
        position: absolute;
        transform: translateX(-50%);
      }

      :host([disabled]) .thumb-values {
        color: var(--uui-palette-mine-grey,#3e3e3e);
      }

      :host([readonly]) .thumb-values {
        opacity: 1;
      }

      #range-slider:hover .thumb-values {
        opacity: 1;
      }

      /** Native thumbs */
      /** Chrome */
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        pointer-events: all;
        cursor: grab;
        position: relative;
        z-index: ${Gs.TOP};
        width: ${ir}px;
        height: ${ir}px;
        border-radius: 24px;
        border: none;
        background-color: var(--color-interactive);
        overflow: visible;
        box-shadow:
          inset 0 0 0 2px var(--color-interactive),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }

      :host([disabled]) input::-webkit-slider-thumb,
      :host([readonly]) input::-webkit-slider-thumb {
        cursor: default;
      }

      input:focus-within::-webkit-slider-thumb,
      input.focus::-webkit-slider-thumb {
        background-color: var(--color-focus);
        box-shadow:
          inset 0 0 0 2px var(--color-focus),
          inset 0 0 0 4px var(--uui-color-surface,#fff),
          0 0 0 2px var(--color-focus);
      }
      input::-webkit-slider-thumb:hover {
        background-color: var(--color-hover);
        box-shadow:
          inset 0 0 0 2px var(--color-hover),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }

      :host([disabled]) #range-slider input::-webkit-slider-thumb {
        background-color: var(--uui-palette-mine-grey,#3e3e3e);
        box-shadow:
          inset 0 0 0 2px var(--uui-palette-mine-grey,#3e3e3e),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }

      /** Mozilla */

      input::-moz-range-thumb {
        -moz-appearance: none;
        pointer-events: all;
        cursor: grab;
        position: relative;
        z-index: ${Gs.TOP};
        width: ${ir}px;
        height: ${ir}px;
        border-radius: 24px;
        border: none;
        background-color: var(--color-interactive);
        overflow: visible;
        box-shadow:
          inset 0 0 0 2px var(--color-interactive),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }
      :host([disabled]) input::-moz-range-thumb,
      :host([readonly]) input::-moz-range-thumb {
        cursor: default;
      }

      input:focus-within::-moz-range-thumb,
      input.focus::-moz-range-thumb {
        background-color: var(--color-focus);
        box-shadow:
          inset 0 0 0 2px var(--color-focus),
          inset 0 0 0 4px var(--uui-color-surface,#fff),
          0 0 0 2px var(--color-focus);
      }
      input::-moz-range-thumb:hover {
        background-color: var(--color-hover);
        box-shadow:
          inset 0 0 0 2px var(--color-hover),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }

      :host([disabled]) #range-slider input::-moz-range-thumb {
        background-color: var(--uui-palette-mine-grey,#3e3e3e);
        box-shadow:
          inset 0 0 0 2px var(--uui-palette-mine-grey,#3e3e3e),
          inset 0 0 0 4px var(--uui-color-surface,#fff);
      }
    `
];
V([
  a({ type: String })
], D.prototype, "label", 2);
V([
  a({ type: Boolean, reflect: !0 })
], D.prototype, "disabled", 2);
V([
  a({ type: Boolean, reflect: !0 })
], D.prototype, "readonly", 2);
V([
  a({ type: Number })
], D.prototype, "min", 1);
V([
  a({ type: Number })
], D.prototype, "max", 1);
V([
  a({ type: Boolean, attribute: "hide-step-values" })
], D.prototype, "hideStepValues", 2);
V([
  a({ type: Number })
], D.prototype, "step", 1);
V([
  a({ type: Number, attribute: "min-gap" })
], D.prototype, "minGap", 1);
V([
  a({ type: Number, attribute: "max-gap" })
], D.prototype, "maxGap", 1);
V([
  a({ type: String })
], D.prototype, "value", 1);
V([
  m()
], D.prototype, "_movement", 2);
V([
  m()
], D.prototype, "_lowInputValue", 2);
V([
  m()
], D.prototype, "_highInputValue", 2);
V([
  m()
], D.prototype, "_trackWidth", 2);
V([
  m()
], D.prototype, "_lowValuePercentStart", 2);
V([
  m()
], D.prototype, "_highValuePercentEnd", 2);
V([
  P("#range-slider")
], D.prototype, "_outerTrack", 2);
V([
  P("#inputLow")
], D.prototype, "_inputLow", 2);
V([
  P("#inputHigh")
], D.prototype, "_inputHigh", 2);
V([
  P(".color")
], D.prototype, "_innerColor", 2);
V([
  P("#inner-color-thumb")
], D.prototype, "_innerColorThumb", 2);
D = V([
  d("uui-range-slider")
], D);
var wb = Object.getOwnPropertyDescriptor, xb = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? wb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Un = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
Un.styles = [
  p`
      :host {
        display: block;
      }

      ::slotted(*:not(:first-child)) {
        margin-top: 1px;
      }
      ::slotted(*:not(:first-child))::before {
        content: '';
        position: absolute;
        top: -1px;
        left: 0;
        right: 0;
        border-top: 1px solid var(--uui-color-border,#d8d7d9);
      }
    `
];
Un = xb([
  d("uui-ref-list")
], Un);
class so extends O {
  static {
    this.OPEN = "open";
  }
}
var $b = Object.defineProperty, kb = Object.getOwnPropertyDescriptor, xs = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? kb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && $b(t, i, r), r;
};
let Ot = class extends hs(
  Ti(v)
) {
  constructor() {
    super(...arguments), this.disabled = !1, this.readonly = !1, this.error = !1;
  }
  handleOpenClick(e) {
    e.stopPropagation(), this.dispatchEvent(new so(so.OPEN));
  }
  handleOpenKeydown(e) {
    e.key !== " " && e.key !== "Enter" || (e.preventDefault(), e.stopPropagation(), this.dispatchEvent(new so(so.OPEN)));
  }
};
Ot.styles = [
  p`
      :host {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        font-size: var(--uui-font-size);

        box-sizing: border-box;
        border-radius: var(--uui-border-radius,3px);
        background-color: var(--uui-color-surface,#fff);
        --uui-card-before-opacity: 0;
        transition: --uui-card-before-opacity 120ms;
      }

      :host([selectable]:focus-visible) {
        outline-color: var(--uui-color-focus,#3879ff);
        outline-width: var(--uui-card-border-width);
        outline-style: solid;
        outline-offset: var(--uui-card-border-width);
      }

      :host([error]) {
        border: 1px solid var(--uui-color-invalid,#c31d4c);
      }

      :host([standalone]) {
        border: 1px solid var(--uui-color-border,#d8d7d9);
      }

      :host([selectable]) {
        cursor: pointer;
      }
      :host([selectable]) #select-border {
        position: absolute;
        z-index: 2;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        pointer-events: none;
        opacity: 0;
        transition: opacity 120ms;
      }
      :host([selectable]) #select-border::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        border: 2px solid var(--uui-color-selected,#3544b1);
        border-radius: calc(var(--uui-border-radius,3px) + 2px);
        box-shadow:
          0 0 4px 0 var(--uui-color-selected,#3544b1),
          inset 0 0 2px 0 var(--uui-color-selected,#3544b1);
      }
      :host([selected]) #select-border {
        opacity: 1;
      }
      :host([selectable]:not([selected]):hover) #select-border {
        opacity: 0.33;
      }
      :host([selectable][selected]:hover) #select-border {
        opacity: 0.8;
      }

      :host([selectable]:not([selected])) #open-part:hover + #select-border {
        opacity: 0;
      }
      :host([selectable][selected]) #open-part:hover + #select-border {
        opacity: 1;
      }

      :host([selectable]:not([selected]):hover) #select-border::after {
        animation: not-selected--hover 1.2s infinite;
      }
      @keyframes not-selected--hover {
        0%,
        100% {
          opacity: 0.66;
        }
        50% {
          opacity: 1;
        }
      }

      :host([selectable][selected]:hover) #select-border::after {
        animation: selected--hover 1.4s infinite;
      }
      @keyframes selected--hover {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.66;
        }
      }
      :host([selectable]) #open-part:hover + #select-border::after {
        animation: none;
      }

      :host([select-only]) *,
      :host([select-only]) ::slotted(*) {
        pointer-events: none;
      }

      button {
        font-size: inherit;
        font-family: inherit;
        border: 0;
        padding: 0;
        background-color: transparent;
        text-align: left;
        color: var(--uui-color-text,#060606);
      }
      a {
        text-decoration: none;
        color: inherit;
      }

      button:focus,
      a:focus {
        outline-offset: var(--uui-card-border-width);
        border-radius: var(--uui-border-radius,3px);
        outline: 2px solid var(--uui-color-focus,#3879ff);
      }

      slot[name='actions']::slotted(*) {
        --uui-button-height: calc(var(--uui-size-2,6px) * 4);
      }

      slot[name='actions']::slotted(*:first-child) {
        margin-right: var(--uui-size-2,6px);
      }
      slot[name='actions'] {
        display: flex;
        align-items: center;
      }
      #tag-container::slotted(*:first-child) {
        margin: calc(var(--uui-size-2,6px));
      }
      #actions-container::slotted(*:first-child) {
        margin: calc(var(--uui-size-2,6px));
      }
      #actions-container {
        opacity: 0;
        transition: opacity 120ms;
      }
      :host(:hover) #actions-container,
      :host(:focus) #actions-container,
      :host(:focus-within) #actions-container {
        opacity: 1;
      }

      :host([standalone]:not([disabled]):hover) {
        border-color: var(--uui-color-border-emphasis,#a1a1a1);
      }

      :host([disabled]) #open-part {
        cursor: default;
      }

      :host([standalone][disabled]) {
        border-color: var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ));
      }

      slot[name='tag'] {
        display: flex;
        justify-content: flex-end;
        align-items: center;
      }
    `
];
xs([
  a({ type: Boolean, reflect: !0 })
], Ot.prototype, "disabled", 2);
xs([
  a({ type: Boolean, reflect: !0 })
], Ot.prototype, "readonly", 2);
xs([
  a({ type: Boolean, reflect: !0 })
], Ot.prototype, "error", 2);
Ot = xs([
  d("uui-ref")
], Ot);
var Cb = Object.defineProperty, Eb = Object.getOwnPropertyDescriptor, cc = (e) => {
  throw TypeError(e);
}, Tt = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Eb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Cb(t, i, r), r;
}, Pb = (e, t, i) => t.has(e) || cc("Cannot " + i), Sb = (e, t, i) => t.has(e) ? cc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), wt = (e, t, i) => (Pb(e, t, "access private method"), i), Ne, hc, dc, $s, pc, vc, fc;
let N = class extends Ot {
  constructor() {
    super(...arguments), Sb(this, Ne), this.name = "", this.detail = "", this._iconSlotHasContent = !1, this.fallbackIcon = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    id="icon">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  </svg>`;
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon");
  }
  async focus() {
    await this.updateComplete, this._openPart?.focus();
  }
  renderDetail() {
    return l`<small id="detail"
      >${this.detail}<slot name="detail"></slot
    ></small>`;
  }
  render() {
    return l`
      ${wt(this, Ne, fc).call(this)}
      <!-- Select border must be right after #open-part -->
      <div id="select-border"></div>

      <slot></slot>
      <slot name="tag" id="tag-container"></slot>
      <slot name="actions" id="actions-container"></slot>
    `;
  }
};
Ne = /* @__PURE__ */ new WeakSet();
hc = function(e) {
  this._iconSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
};
dc = function() {
  return l`<uui-icon .svg="${this.fallbackIcon}"></uui-icon>`;
};
$s = function() {
  return l`
      <span id="content" class="uui-text">
        <span id="icon">
          <slot name="icon" @slotchange=${wt(this, Ne, hc)}></slot>
          ${this._iconSlotHasContent === !1 ? wt(this, Ne, dc).call(this) : ""}
        </span>
        <div id="info">
          <div id="name">${this.name}<slot name="name"></slot></div>
          ${this.renderDetail()}
        </div>
      </span>
    `;
};
pc = function() {
  return l`<a
      id="open-part"
      class="uui-text"
      tabindex=${this.disabled ? C : "0"}
      href=${g(this.disabled ? void 0 : this.href)}
      target=${g(this.target || void 0)}
      rel=${g(
    this.rel || g(
      this.target === "_blank" ? "noopener noreferrer" : void 0
    )
  )}>
      ${wt(this, Ne, $s).call(this)}
    </a>`;
};
vc = function() {
  return l`
      <button
        type="button"
        id="open-part"
        class="uui-text"
        tabindex="0"
        @click=${this.handleOpenClick}
        @keydown=${this.handleOpenKeydown}
        ?disabled=${this.disabled}>
        ${wt(this, Ne, $s).call(this)}
      </button>
    `;
};
fc = function() {
  return this.readonly ? l`${wt(this, Ne, $s).call(this)}` : this.href ? wt(this, Ne, pc).call(this) : wt(this, Ne, vc).call(this);
};
N.styles = [
  ...Ot.styles,
  p`
      :host {
        min-width: 250px;
        padding: 1px;
      }

      #actions-container {
        --uui-focus-outline-color: var(--uui-color-focus,#3879ff);
      }

      #content {
        display: flex;
        flex-grow: 1;
        align-items: center;
        line-height: 1.2em;
        padding: calc(var(--uui-size-3,9px));
        width: calc(100% - 2 * var(--uui-size-3,9px));
      }

      #open-part {
        color: inherit;
        text-decoration: none;
        cursor: pointer;
        display: flex;
        flex-grow: 1;
        width: calc(100%);
        margin: 0 0 1px 0;
      }

      #icon {
        font-size: 1.2em;
        margin-right: var(--uui-size-1,3px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #info {
        display: flex;
        flex-direction: column;
        align-items: start;
        justify-content: center;
        height: 100%;
        padding-left: var(--uui-size-2,6px);
        max-width: calc(100% - 2 * var(--uui-size-3,9px) - var(--uui-size-2,6px));
        margin-top: 1px;
      }

      #detail {
        opacity: 0.6;
        line-height: 1.2em;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        max-width: calc(100%);
      }

      :host([selectable]) #open-part {
        flex-grow: 0;
        padding: 0;
        margin: calc(var(--uui-size-2,6px));

        #content {
          padding: 0;
        }
      }

      :host(:not([disabled])) #open-part:hover #icon {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      :host(:not([disabled])) #open-part:hover #name {
        text-decoration: underline;
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }
      :host(:not([disabled])) #open-part:hover #detail {
        color: var(--uui-color-interactive-emphasis,#3544b1);
      }

      :host([disabled]) #icon {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) #name {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) #detail {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
    `
];
Tt([
  a({ type: String })
], N.prototype, "name", 2);
Tt([
  a({ type: String })
], N.prototype, "detail", 2);
Tt([
  a({ type: String })
], N.prototype, "href", 2);
Tt([
  a({ type: String })
], N.prototype, "target", 2);
Tt([
  a({ type: String })
], N.prototype, "rel", 2);
Tt([
  P("#open-part")
], N.prototype, "_openPart", 2);
Tt([
  m()
], N.prototype, "_iconSlotHasContent", 2);
N = Tt([
  d("uui-ref-node")
], N);
var Ob = Object.defineProperty, Ib = Object.getOwnPropertyDescriptor, bc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ib(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ob(t, i, r), r;
};
let Ko = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M142.212 397.267l106.052-48.024L398.479 199.03l-26.405-26.442-90.519 90.517-15.843-15.891 90.484-90.486-16.204-16.217-150.246 150.243-47.534 106.513zm74.904-100.739l23.285-23.283 3.353 22.221 22.008 3.124-23.283 23.313-46.176 20.991 20.813-46.366zm257.6-173.71L416.188 64.3l-49.755 49.785 58.504 58.503 49.779-49.77zM357.357 300.227h82.826v116.445H68.929V300.227h88.719v-30.648H38.288v177.733h432.537V269.578H357.357v30.649z"></path></svg>', this.alias = "";
  }
  renderDetail() {
    const e = [];
    return this.alias !== "" && e.push(this.alias), this.detail !== "" && e.push(this.detail), l`<small id="detail"
      >${e.join(" | ")}<slot name="detail"></slot
    ></small>`;
  }
};
Ko.styles = [...N.styles];
bc([
  a({ type: String })
], Ko.prototype, "alias", 2);
Ko = bc([
  d("uui-ref-node-data-type")
], Ko);
var Ab = Object.defineProperty, Ub = Object.getOwnPropertyDescriptor, gc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ub(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ab(t, i, r), r;
};
let Xo = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M49.035 60.434h413.93v33.592H49.035zm0 82.005h86.578v86.577H49.035zm163.677 0h86.576v86.577h-86.576zm163.676 0h86.576v86.577h-86.576zM49.035 282.984h413.93v33.593H49.035zm0 82.006h86.578v86.576H49.035zm163.677 0h86.576v86.576h-86.576zm163.676 0h86.576v86.576h-86.576z"></path></svg>', this.alias = "";
  }
  renderDetail() {
    const e = [];
    return this.alias !== "" && e.push(this.alias), this.detail !== "" && e.push(this.detail), l`<small id="detail"
      >${e.join(" | ")}<slot name="detail"></slot
    ></small>`;
  }
};
Xo.styles = [...N.styles];
gc([
  a({ type: String })
], Xo.prototype, "alias", 2);
Xo = gc([
  d("uui-ref-node-document-type")
], Xo);
var zb = Object.getOwnPropertyDescriptor, Mb = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? zb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let zn = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M444.72 215.28H67.28c-11.04 0-20-8.96-20-20V64.896c0-11.04 8.96-20 20-20h377.44c11.04 0 20 8.96 20 20V195.28c0 11.056-8.96 20-20 20zm-357.44-40h337.44V84.896H87.28v90.384zm185.504 215.696c0-6.848.704-13.504 1.936-20H87.28v-90.384h337.44v12.496a108.098 108.098 0 0140 31.36v-63.856c0-11.04-8.96-20-20-20H67.28c-11.04 0-20 8.96-20 20v130.384c0 11.04 8.96 20 20 20h207.44c-1.232-6.496-1.936-13.152-1.936-20zm107.552-76.128c-41.968 0-76.112 34.16-76.112 76.128s34.144 76.128 76.112 76.128 76.128-34.16 76.128-76.128-34.144-76.128-76.128-76.128zm46.016 80.464a7.293 7.293 0 01-7.296 7.296h-27.072v27.088a7.293 7.293 0 01-7.296 7.296H376a7.293 7.293 0 01-7.296-7.296v-27.088h-27.072a7.293 7.293 0 01-7.296-7.296v-8.672a7.293 7.293 0 017.296-7.296h27.072v-27.088A7.293 7.293 0 01376 344.96h8.688a7.293 7.293 0 017.296 7.296v27.088h27.072a7.293 7.293 0 017.296 7.296v8.672z"></path></svg>';
  }
};
zn.styles = [...N.styles];
zn = Mb([
  d("uui-ref-node-form")
], zn);
var Db = Object.defineProperty, Lb = Object.getOwnPropertyDescriptor, mc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Lb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Db(t, i, r), r;
};
let Yo = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M331.135 98.375c3.677 14.798 4.045 16.031 3.702 31.225-.138 5.855-3.5 32.936-2.586 41.242.751 6.851 2.46 7.395 5.162 13.041 4.705 9.824 3.13 23.376 1.325 33.282-.988 5.42-3.076 13.136-6.248 17.561-3.497 4.876-10.498 4.913-13.592 10.602-4.459 8.195-1.941 19.692-4.752 28.54-3.193 10.033-11.325 10.738-11.938 23.867 3.986.562 7.962 1.134 11.938 1.703 3.99 8.484 11.297 25.552 18.759 30.688 6.25 1.705 12.505 3.411 18.752 5.113 21.907 8.982 46.251 19.732 68.204 28.987 19.991 8.434 43.927 11.439 51.151 32.396 0 14.229 1.343 47.849.976 66.497H36.514c-.367-18.648.974-52.268.974-66.497 7.226-20.957 31.16-23.963 51.151-32.396 21.953-9.255 46.297-20.005 68.201-28.987 6.25-1.702 12.506-3.408 18.754-5.113 7.461-5.136 14.77-22.203 18.76-30.688l8.877-2.158c-2.017-11.206-8.954-12.078-11.845-20.01a91882.59 91882.59 0 00-3.408-35.806c.055.563-8.163-1.497-9.238-2.171-11.58-7.256-11.816-36.723-12.931-48.978-.508-5.603 7.283-10.193 5.118-20.465-12.69-60.138 5.486-88.282 34.229-97.614 19.95-8.083 57.198-23.074 91.941-1.703l8.621 7.991 13.952 2.405c7 4.041 11.465 17.446 11.465 17.446z"></path></svg>', this.groupName = "";
  }
  renderDetail() {
    const e = [];
    return this.detail !== "" && e.push(this.detail), this.groupName !== "" && e.push(this.groupName), l`<small id="detail"
      >${e.join(" | ")}<slot name="detail"></slot
    ></small>`;
  }
};
Yo.styles = [...N.styles];
mc([
  a({ type: String, attribute: "group-name" })
], Yo.prototype, "groupName", 2);
Yo = mc([
  d("uui-ref-node-member")
], Yo);
var Tb = Object.defineProperty, Nb = Object.getOwnPropertyDescriptor, ma = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Nb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Tb(t, i, r), r;
};
let zr = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M161.08 106.29l-70.073 40.452 165.498 95.545 70.076-40.453L161.08 106.29zm259.851 41.077L255.435 51.815l-63.578 36.709 165.499 95.542 63.575-36.699zm-150.11 122.19V459.43l164.966-95.238V174.32l-164.966 95.237zM75.082 364.191l164.959 95.234V268.32L75.082 173.09v191.101z"></path></svg>', this.version = "", this.author = "";
  }
  renderDetail() {
    const e = [];
    return this.detail !== "" && e.push(this.detail), this.version !== "" && e.push(this.version), this.author !== "" && e.push(this.author), l`<small id="detail"
      >${e.join(" | ")}<slot name="detail"></slot
    ></small>`;
  }
};
zr.styles = [...N.styles];
ma([
  a({ type: String })
], zr.prototype, "version", 2);
ma([
  a({ type: String })
], zr.prototype, "author", 2);
zr = ma([
  d("uui-ref-node-package")
], zr);
var Vb = Object.defineProperty, Bb = Object.getOwnPropertyDescriptor, _c = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Bb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Vb(t, i, r), r;
};
let Zo = class extends N {
  constructor() {
    super(...arguments), this.fallbackIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M331.135 98.375c3.677 14.798 4.045 16.031 3.702 31.225-.138 5.855-3.5 32.936-2.586 41.242.751 6.851 2.46 7.395 5.162 13.041 4.705 9.824 3.13 23.376 1.325 33.282-.988 5.42-3.076 13.136-6.248 17.561-3.497 4.876-10.498 4.913-13.592 10.602-4.459 8.195-1.941 19.692-4.752 28.54-3.193 10.033-11.325 10.738-11.938 23.867 3.986.562 7.962 1.134 11.938 1.703 3.99 8.484 11.297 25.552 18.759 30.688 6.25 1.705 12.505 3.411 18.752 5.113 21.907 8.982 46.251 19.732 68.204 28.987 19.991 8.434 43.927 11.439 51.151 32.396 0 14.229 1.343 47.849.976 66.497H36.514c-.367-18.648.974-52.268.974-66.497 7.226-20.957 31.16-23.963 51.151-32.396 21.953-9.255 46.297-20.005 68.201-28.987 6.25-1.702 12.506-3.408 18.754-5.113 7.461-5.136 14.77-22.203 18.76-30.688l8.877-2.158c-2.017-11.206-8.954-12.078-11.845-20.01a91882.59 91882.59 0 00-3.408-35.806c.055.563-8.163-1.497-9.238-2.171-11.58-7.256-11.816-36.723-12.931-48.978-.508-5.603 7.283-10.193 5.118-20.465-12.69-60.138 5.486-88.282 34.229-97.614 19.95-8.083 57.198-23.074 91.941-1.703l8.621 7.991 13.952 2.405c7 4.041 11.465 17.446 11.465 17.446z"></path></svg>', this.groupName = "";
  }
  renderDetail() {
    const e = [];
    return this.detail !== "" && e.push(this.detail), this.groupName !== "" && e.push(this.groupName), l`<small id="detail"
      >${e.join(" | ")}<slot name="detail"></slot
    ></small>`;
  }
};
Zo.styles = [...N.styles];
_c([
  a({ type: String, attribute: "group-name" })
], Zo.prototype, "groupName", 2);
Zo = _c([
  d("uui-ref-node-user")
], Zo);
var Hb = Object.defineProperty, jb = Object.getOwnPropertyDescriptor, yc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? jb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Hb(t, i, r), r;
};
let Qo = class extends v {
  constructor() {
    super(...arguments), this.enforceScroll = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "0");
  }
  render() {
    return l`<slot></slot>`;
  }
};
Qo.styles = [
  p`
      :host {
        display: block;
        scrollbar-width: thin;
        scrollbar-color: var(--uui-color-disabled-contrast,#c4c4c4)
          var(--uui-color-surface,#fff);
        overflow-y: auto;
      }

      :host([enforce-scroll]) {
        overflow-y: scroll;
      }

      :host::-webkit-scrollbar {
        width: 6px;
        height: 6px; /* needed for horizontal scrollbar */
      }

      :host::-webkit-scrollbar-track {
        background: var(--uui-color-surface,#fff);
        border-radius: 3px;
      }
      :host::-webkit-scrollbar-thumb {
        background-color: var(--uui-color-disabled-contrast,#c4c4c4);
        border-radius: 3px;
      }
    `
];
yc([
  a({ type: Boolean, reflect: !0, attribute: "enforce-scroll" })
], Qo.prototype, "enforceScroll", 2);
Qo = yc([
  d("uui-scroll-container")
], Qo);
class Al extends O {
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Rb = Object.defineProperty, Fb = Object.getOwnPropertyDescriptor, Pe = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Fb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Rb(t, i, r), r;
};
let ce = class extends je(v, "") {
  constructor() {
    super(), this.placeholder = "", this.disabled = !1, this.readonly = !1, this.error = !1, this.options = [], this._groups = [], this.disabledGroups = "", this._disabledGroups = [], this._values = [], this.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0");
    }), this.addEventListener("blur", () => {
      this.style.setProperty("--uui-show-focus-outline", "");
    });
  }
  /**
   * This method enables <label for="..."> to focus the select
   */
  async focus() {
    await this.updateComplete, this._input.focus();
  }
  async blur() {
    await this.updateComplete, this._input.blur();
  }
  /**
   * This method enables <label for="..."> to open the select
   */
  async click() {
    await this.updateComplete, this._input.click();
  }
  getFormElement() {
    return this._input;
  }
  connectedCallback() {
    super.connectedCallback(), this.label || console.warn(this.tagName + " needs a `label`", this);
  }
  _createDisabledGroups() {
    this.disabledGroups.length !== 0 && (this._disabledGroups = this.disabledGroups.split(","));
  }
  _extractGroups() {
    this.options.length !== 0 && (this._groups = Array.from(
      new Set(
        this.options.filter((e) => e.group).map((e) => e.group)
      )
    ));
  }
  willUpdate(e) {
    if (e.has("options")) {
      this._extractGroups(), this._values = this.options.map((i) => i.value);
      const t = this.options.find((i) => i.selected);
      this.value = t ? t.value : "";
    }
    e.has("value") && (this.value = this._values.includes(this.value) ? this.value : ""), e.has("disabledGroups") && this._createDisabledGroups();
  }
  setValue(e) {
    e.stopPropagation();
    const t = e.target;
    e.target && (this.value = t.value), this.dispatchEvent(
      new Al(Al.CHANGE, {
        bubbles: !0,
        composed: !1
      })
    );
  }
  _renderOption(e, t, i, o) {
    return l`<option
      value="${t}"
      ?selected=${i}
      ?disabled=${o}>
      ${e}
    </option>`;
  }
  _renderGrouped() {
    return this._groups.length === 0 ? C : l`
      ${this._groups.map(
      (e) => l`<optgroup
            label=${e}
            ?disabled=${this._disabledGroups.some(
        (t) => t.toLowerCase() === e.toLowerCase()
      )}>
            ${this.options.map(
        (t) => t.group === e ? this._renderOption(
          t.name,
          t.value,
          t.selected,
          t.disabled
        ) : ""
      )}
          </optgroup>`
    )}
    `;
  }
  _getDisplayValue() {
    return this.options.find((e) => e.value === this.value)?.name || this.value;
  }
  render() {
    return this.readonly ? l`<span>${this._getDisplayValue()}</span>` : l` <select
      id="native"
      aria-label=${this.label}
      @change=${this.setValue}
      ?disabled=${this.disabled}
      .name=${this.name}
      .value=${this.value}>
      <option disabled selected value="" hidden>${this.placeholder}</option>
      ${this._renderGrouped()}
      ${this.options.filter((e) => !e.group).map(
      (e) => this._renderOption(
        e.name,
        e.value,
        e.selected,
        e.disabled
      )
    )}
    </select>`;
  }
};
ce.styles = [
  p`
      :host {
        display: inline-block;
        position: relative;
        font-family: inherit;
      }

      #native {
        display: inline-block;
        font-family: inherit;
        font-size: var(--uui-select-font-size, inherit);
        height: var(--uui-select-height, var(--uui-size-11,33px));
        padding: var(--uui-select-padding-y, var(--uui-size-1,3px))
          var(--uui-select-padding-x, var(--uui-size-2,6px));
        color: var(--uui-select-text-color, var(--uui-color-text,#060606));
        box-sizing: border-box;
        border-radius: var(--uui-border-radius,3px);
        border: 1px solid
          var(--uui-select-border-color, var(--uui-color-border,#d8d7d9));
        transition: all 150ms ease;
        width: 100%;
        background-color: var(
          --uui-select-background-color,
          var(--uui-color-surface,#fff)
        );
      }

      #native:focus {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-select-outline-color, var(--uui-color-focus,#3879ff));
      }

      #native[disabled] {
        cursor: not-allowed;
        background-color: var(
          --uui-select-disabled-background-color,
          var(--uui-color-disabled,#f3f3f5)
        );
      }

      #native:hover {
        border: 1px solid
          var(--uui-select-border-color-hover, var(--uui-color-border-emphasis,#a1a1a1));
      }

      option:checked {
        background: var(
          --uui-select-selected-option-background-color,
          var(--uui-color-selected,#3544b1)
        );
        color: var(
          --uui-select-selected-option-color,
          var(--uui-color-selected-contrast,#fff)
        );
      }

      #caret {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
      }

      :host([error]) #native {
        border: 1px solid var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }

      :host([error]) #native[disabled] {
        border: 1px solid var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
    `
];
Pe([
  a({ type: String })
], ce.prototype, "label", 2);
Pe([
  a()
], ce.prototype, "placeholder", 2);
Pe([
  a({ type: Boolean, reflect: !0 })
], ce.prototype, "disabled", 2);
Pe([
  a({ type: Boolean, reflect: !0 })
], ce.prototype, "readonly", 2);
Pe([
  a({ type: Boolean, reflect: !0 })
], ce.prototype, "error", 2);
Pe([
  a({ type: Array, attribute: !1 })
], ce.prototype, "options", 2);
Pe([
  m()
], ce.prototype, "_groups", 2);
Pe([
  a()
], ce.prototype, "disabledGroups", 2);
Pe([
  m()
], ce.prototype, "_disabledGroups", 2);
Pe([
  P("#native")
], ce.prototype, "_input", 2);
ce = Pe([
  d("uui-select")
], ce);
const Wb = p`
  input[type='range'] {
    left: 0;
    position: absolute;
    top: 0;
    height: 100%;
    width: 100%;
    z-index: 2;

    height: 100%;
    -webkit-appearance: none;
    margin: 0px;
    padding: 0px;
    border: 0 none;
    background: transparent;
    color: transparent;
    overflow: visible;
    border: none;
  }
  input[type='range']:focus {
    outline: none;
  }
  input[type='range']::-webkit-slider-runnable-track {
    width: 100%;
    height: 100%;
    -webkit-appearance: none;
    margin: 0px;
    padding: 0px;
    border: none;
    background: transparent;
    color: transparent;
    overflow: visible;
    order: none;
  }

  input[type='range']:focus::-webkit-slider-runnable-track {
    background: transparent;
    border: none;
  }

  input[type='range']::-moz-range-track {
    width: 100%;
    height: 100%;
    -moz-appearance: none;
    margin: 0px;
    padding: 0px;
    border: 0 none;
    background: transparent;
    color: transparent;
    overflow: visible;
  }

  input[type='range']::-ms-track {
    width: 100%;
    height: 100%;
    -webkit-appearance: none;
    margin: 0px;
    padding: 0px;
    border: 0 none;
    background: transparent;
    color: transparent;
    overflow: visible;
  }
  input[type='range']::-ms-fill-lower,
  input[type='range']::-ms-fill-upper {
    background: transparent;
    border: 0 none;
  }

  input[type='range']::-ms-tooltip {
    display: none;
  }

  input[type='range']::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 12px;
    border: 0 none;
    background: transparent;
    cursor: pointer;
  }

  input[type='range']::-webkit-slider-thumb {
    width: 18px;
    height: 18px;
    border-radius: 12px;
    border: 0 none;
    background: transparent;
    cursor: pointer;
    -webkit-appearance: none;
  }

  input[type='range']::-ms-thumb {
    width: 18px;
    height: 18px;
    border-radius: 12px;
    border: 0 none;
    background: transparent;
    cursor: pointer;
  }

  input[type='range']:focus::-ms-fill-lower {
    background: transparent;
  }
  input[type='range']:focus::-ms-fill-upper {
    background: transparent;
  }
`;
class no extends O {
  static {
    this.INPUT = "input";
  }
  static {
    this.CHANGE = "change";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Gb = Object.defineProperty, qb = Object.getOwnPropertyDescriptor, wc = (e) => {
  throw TypeError(e);
}, oe = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? qb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Gb(t, i, r), r;
}, _a = (e, t, i) => t.has(e) || wc("Cannot " + i), Ul = (e, t, i) => (_a(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Ks = (e, t, i) => t.has(e) ? wc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), zl = (e, t, i, o) => (_a(e, t, "write to private field"), t.set(e, i), i), Kb = (e, t, i) => (_a(e, t, "access private method"), i), $o, ko, Mn, xc;
const _r = 12, Ml = 24, Xb = (e, t, i) => Array.from({ length: (t - e) / i + 1 }, (o, r) => e + r * i), Yb = (e) => {
  const t = e.toString().indexOf(".");
  return t >= 0 ? e.toString().length - t - 1 : 0;
};
let K = class extends je(v, "") {
  constructor() {
    super(), Ks(this, Mn), Ks(this, $o, 0), this.hideStepValues = !1, this.hideValueLabel = !1, this.min = 0, this.max = 100, Ks(this, ko, 1), this.disabled = !1, this.readonly = !1, this._stepWidth = 0, this.onWindowResize = () => {
      this._stepWidth = this._calculateStepWidth();
    }, this._steps = [], this._sliderPosition = "0%", this.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0");
    }), this.addEventListener("blur", () => {
      this.style.setProperty("--uui-show-focus-outline", "");
    }), this.addEventListener("keydown", Kb(this, Mn, xc));
  }
  get step() {
    return Ul(this, ko);
  }
  set step(e) {
    zl(this, ko, e), zl(this, $o, (e.toString().split(".")[1] || []).length);
  }
  get value() {
    return super.value;
  }
  set value(e) {
    if (e instanceof File)
      return;
    const t = super.value;
    let i = e ? parseFloat(e) : 0;
    i = Math.min(Math.max(i, this.min), this.max), this.step > 0 && (i = Math.round(i / this.step) * this.step), super.value = i.toFixed(Ul(this, $o)).toString(), this._calculateSliderPosition(), this.requestUpdate("value", t);
  }
  /**
   * This method enables <label for="..."> to focus the select
   */
  async focus() {
    await this.updateComplete, this._input.focus();
  }
  async blur() {
    await this.updateComplete, this._input.blur();
  }
  /**
   * This method enables <label for="..."> to open the select
   */
  async click() {
    await this.updateComplete, this._input.click();
  }
  getFormElement() {
    return this._input;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("resize", this.onWindowResize), this.label || console.warn(this.tagName + " needs a `label`", this);
  }
  disconnectedCallback() {
    window.removeEventListener("resize", this.onWindowResize), super.disconnectedCallback();
  }
  firstUpdated() {
    this._calculateSliderPosition(), this._updateSteps();
  }
  updated(e) {
    super.updated(e), (e.get("max") || e.get("min") || e.get("step")) && (this.value = this.value, this._updateSteps());
  }
  _updateSteps() {
    this._steps = Xb(this.min, this.max, this.step), this._stepWidth = this._calculateStepWidth();
  }
  _calculateStepWidth() {
    return (this._track.getBoundingClientRect().width - _r * 2) / (this._steps.length - 1);
  }
  _calculateSliderPosition() {
    const e = (parseFloat(super.value || "0") - this.min) / (this.max - this.min);
    this._sliderPosition = `${Math.floor(e * 1e5) / 1e3}%`;
  }
  _onInput(e) {
    e.stopPropagation(), this.value = this._input.value, this.dispatchEvent(new no(no.INPUT));
  }
  _onChange(e) {
    e.stopPropagation(), this.pristine = !1, this.dispatchEvent(new no(no.CHANGE));
  }
  renderTrackSteps() {
    return f`
  ${this._steps.map((e) => {
      if (this._stepWidth >= Ml) {
        const t = Math.round(
          _r + this._stepWidth * this._steps.indexOf(e)
        );
        return f`<circle class="track-step" cx="${t}" cy="50%" r="4.5" />`;
      }
      return f``;
    })}
`;
  }
  renderStepValues() {
    return this.hideStepValues ? C : l`<div id="step-values">
      ${this._steps.map(
      (e) => l` <span
            ><span>
              ${this._steps.length <= 20 && this._stepWidth >= Ml ? e.toFixed(Yb(this.step)) : C}
            </span></span
          >`
    )}
    </div>`;
  }
  render() {
    return l`
      <input
        id="input"
        type="range"
        min="${this.min}"
        max="${this.max}"
        .value="${this.value}"
        aria-label="${this.label}"
        step="${+this.step}"
        ?disabled=${this.disabled || this.readonly}
        ?readonly=${this.readonly}
        @input=${this._onInput}
        @change=${this._onChange} />
      <div id="track" aria-hidden="true">
        <svg height="100%" width="100%">
          <rect x="9" y="9" height="3" rx="2" />
          ${this.renderTrackSteps()}
        </svg>

        <div id="track-inner" aria-hidden="true">
          <div id="thumb" style=${at({ left: this._sliderPosition })}>
            ${this.hideValueLabel ? null : l`<div id="thumb-label">${this.value}</div>`}
          </div>
        </div>
      </div>
      ${this.renderStepValues()}
    `;
  }
};
$o = /* @__PURE__ */ new WeakMap();
ko = /* @__PURE__ */ new WeakMap();
Mn = /* @__PURE__ */ new WeakSet();
xc = function(e) {
  e.key == "Enter" && this.submit();
};
K.formAssociated = !0;
K.styles = [
  cd,
  Wb,
  p`
      :host {
        display: inline-block;
        width: 100%;
        position: relative;
        min-height: 30px;
        user-select: none;
      }

      input {
        box-sizing: border-box;
        height: 18px;
      }

      #track {
        position: relative;
        height: 18px;
        width: 100%;
        display: flex;
      }

      #track svg {
        height: 21px;
        border-radius: 10px;
        background-color: var(--uui-color-surface,#fff);
      }
      #track svg rect {
        width: calc(100% - 18px);
        fill: var(--uui-color-border-standalone,#c2c2c2);
      }
      input:hover ~ #track svg rect {
        fill: var(--uui-color-border-emphasis,#a1a1a1);
      }

      input:focus ~ #track #thumb {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }

      .track-step {
        fill: var(--uui-color-border,#d8d7d9);
      }

      input:hover ~ #track svg .track-step {
        fill: var(--uui-color-border-emphasis,#a1a1a1);
      }

      #track-inner {
        position: absolute;
        left: ${_r}px; /* Match TRACK_MARGIN */
        right: ${_r}px; /* Match TRACK_MARGIN */
      }

      #thumb {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        top: 2px;
        bottom: 0;
        left: 0;
        height: 17px;
        width: 17px;
        margin-left: -8px;
        margin-right: -8px;
        border-radius: 50%;
        box-sizing: border-box;

        background-color: var(--uui-color-surface,#fff);
        border: 2px solid var(--uui-color-selected,#3544b1);
      }
      :host([disabled]) #thumb {
        background-color: var(--uui-color-disabled,#f3f3f5);
        border-color: var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ));
      }

      #thumb:after {
        content: '';
        height: 9px;
        width: 9px;
        border-radius: 50%;
        background-color: var(--uui-color-selected,#3544b1);
      }

      :host([disabled]) #thumb:after {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }

      #thumb-label {
        position: absolute;
        box-sizing: border-box;
        font-weight: 700;
        bottom: 15px;
        left: 50%;
        width: 40px;
        margin-left: -20px;
        text-align: center;
        opacity: 0;
        transition: 120ms opacity;
        color: var(--uui-color-selected,#3544b1);
      }

      input:focus ~ #track #thumb-label,
      input:hover ~ #track #thumb-label {
        opacity: 1;
      }

      #step-values {
        margin: 0 ${_r}px; /* Match TRACK_MARGIN */
        margin-top: 6px;
        display: flex;
        align-items: flex-end;
        box-sizing: border-box;
      }

      #step-values > span {
        flex-basis: 0;
        flex-grow: 1;
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      #step-values > span > span {
        transform: translateX(-50%);
        display: inline-block;
        text-align: center;
        font-size: var(--uui-type-small-size,12px);
      }

      #step-values > span:last-child {
        width: 0;
        flex-grow: 0;
      }

      :host(:not([pristine]):invalid) #thumb {
        border-color: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
      :host(:not([pristine]):invalid) #thumb:after {
        background-color: var(--uui-color-invalid,#c31d4c);
      }

      // readonly
      :host([readonly]) #thumb {
        background-color: var(--uui-color-disabled,#f3f3f5);
        border-color: var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ));
      }

      :host([readonly]) #thumb-label {
        opacity: 1;
      }
    `
];
oe([
  a({ type: Boolean, attribute: "hide-step-values" })
], K.prototype, "hideStepValues", 2);
oe([
  a({ type: Boolean, attribute: "hide-value-label" })
], K.prototype, "hideValueLabel", 2);
oe([
  a({ type: Number })
], K.prototype, "min", 2);
oe([
  a({ type: Number })
], K.prototype, "max", 2);
oe([
  a({ type: Number })
], K.prototype, "step", 1);
oe([
  a({ type: String })
], K.prototype, "value", 1);
oe([
  a({ type: Boolean, reflect: !0 })
], K.prototype, "disabled", 2);
oe([
  a({ type: Boolean, reflect: !0 })
], K.prototype, "readonly", 2);
oe([
  a({ type: String })
], K.prototype, "label", 2);
oe([
  P("#input")
], K.prototype, "_input", 2);
oe([
  P("#track")
], K.prototype, "_track", 2);
oe([
  m()
], K.prototype, "_stepWidth", 2);
oe([
  m()
], K.prototype, "_steps", 2);
oe([
  m()
], K.prototype, "_sliderPosition", 2);
K = oe([
  d("uui-slider")
], K);
var Zb = Object.defineProperty, Qb = Object.getOwnPropertyDescriptor, $c = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Qb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Zb(t, i, r), r;
};
let Jo = class extends v {
  constructor() {
    super(...arguments), this.open = !1;
  }
  render() {
    return l`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="m4 9 8 8 8-8"></path>
    </svg>`;
  }
};
Jo.styles = [
  p`
      :host {
        display: inline-flex;
        width: 12px;
        vertical-align: middle;
      }

      svg {
        transform: rotate(-90deg);
        transform-origin: 50% 50%;
        transition: transform 100ms cubic-bezier(0.1, 0, 0.9, 1);
        width: 100%;
        height: 100%;
      }

      :host([open]) svg {
        transform: rotate(0deg);
      }
    `
];
$c([
  a({ type: Boolean, reflect: !0 })
], Jo.prototype, "open", 2);
Jo = $c([
  d("uui-symbol-expand")
], Jo);
var Jb = Object.defineProperty, eg = Object.getOwnPropertyDescriptor, ya = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? eg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Jb(t, i, r), r;
};
let Mr = class extends v {
  constructor() {
    super(...arguments), this.src = "", this.alt = "";
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-icon");
  }
  render() {
    return this.src ? l`<img src=${this.src} alt=${this.alt} />` : l`<uui-icon
          name="picture"
          .fallback=${pd.strings[0]}></uui-icon>`;
  }
};
Mr.styles = [
  p`
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }

      img {
        object-fit: contain;
        height: 100%;
        width: 100%;
      }

      uui-icon {
        width: 100%;
        height: 100%;
        max-width: 100%;
        display: flex;
        max-height: 100%;
        justify-content: center;
        color: var(--uui-color-surface,#fff);
        background: var(--uui-color-surface-alt,#f3f3f5);
      }
    `
];
ya([
  a({ type: String })
], Mr.prototype, "src", 2);
ya([
  a({ type: String })
], Mr.prototype, "alt", 2);
Mr = ya([
  d("uui-symbol-file-thumbnail")
], Mr);
var tg = Object.defineProperty, ig = Object.getOwnPropertyDescriptor, kc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? ig(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && tg(t, i, r), r;
};
let es = class extends v {
  constructor() {
    super(...arguments), this.type = "";
  }
  render() {
    return l`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="0.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        id="icon">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      </svg>

      ${this.type ? l`<small id="file-type" class="uui-small"
            >${this.type.toUpperCase()}</small
          >` : ""}
    `;
  }
};
es.styles = [
  Nr,
  p`
      :host {
        position: relative;
        display: block;
        box-sizing: border-box;
      }

      #file-type {
        position: absolute;
        bottom: 20%;
        left: 12%;
        margin-left: calc(var(--uui-size-3,9px) * -1);
        padding: 0px var(--uui-size-3,9px);
        font-weight: 700;
        background-color: var(--uui-color-surface-alt,#f3f3f5);
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        border-radius: var(--uui-border-radius,3px);
      }

      #icon {
        width: 100%;
        color: var(--uui-color-border-standalone,#c2c2c2);
      }
    `
];
kc([
  a({ type: String })
], es.prototype, "type", 2);
es = kc([
  d("uui-symbol-file")
], es);
var rg = Object.getOwnPropertyDescriptor, og = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? rg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Dn = class extends v {
  render() {
    return l`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="0.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      id="icon">
      <path
        d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>`;
  }
};
Dn.styles = [
  p`
      :host {
        display: block;
        position: relative;
        box-sizing: border-box;
      }

      #icon {
        width: 100%;
        color: var(--uui-color-border-standalone,#c2c2c2);
      }
    `
];
Dn = og([
  d("uui-symbol-folder")
], Dn);
var sg = Object.defineProperty, ng = Object.getOwnPropertyDescriptor, Cc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? ng(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && sg(t, i, r), r;
};
let ts = class extends v {
  constructor() {
    super(...arguments), this.open = !1;
  }
  render() {
    return f`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      ${this.open === !0 ? f`<path d="M457.915 242.222H269.053l-.004-78.416c0-33.277-12.63-63.824-33.538-86.175-20.82-22.357-50.579-36.756-83.391-36.731-32.814-.024-62.57 14.375-83.391 36.731-20.915 22.351-33.541 52.897-33.547 86.175v103.859H96.19v-13.476l-35.656-35.656H96.19v-54.728c0-17.765 6.717-33.406 17.084-44.502 10.463-11.09 23.927-17.37 38.845-17.394 14.916.024 28.375 6.304 38.837 17.394 10.375 11.096 17.092 26.738 17.087 44.502v78.416h-26.189c-9.159 0-16.582 7.426-16.582 16.585v194.53c0 9.158 7.423 16.583 16.582 16.583h276.06c9.164 0 16.587-7.425 16.587-16.583v-194.53c.001-9.159-7.422-16.584-16.586-16.584z"></path>` : f`<path d="M404.84 246.573h-22.084l-.002-73.603c0-36.675-13.921-70.311-36.917-94.892-22.91-24.584-55.547-40.367-91.539-40.336-36.003-.031-68.643 15.752-91.55 40.336-23.001 24.582-36.918 58.217-36.925 94.892v73.603h-22.082c-9.16 0-16.585 7.421-16.585 16.583v194.531c0 9.158 7.425 16.585 16.585 16.585H404.84c9.162 0 16.586-7.427 16.586-16.585V263.156c0-9.161-7.424-16.583-16.586-16.583zm-218.013-73.602c0-21.167 8.012-39.893 20.468-53.219 12.552-13.316 28.896-20.982 47.003-21.007 18.095.025 34.438 7.685 46.987 21.007 12.455 13.326 20.467 32.052 20.467 53.219v73.603H186.827v-73.603z"></path>`}
    </svg>`;
  }
};
ts.styles = [
  p`
      :host {
        display: inline-block;
        vertical-align: middle;
        width: 1em;
      }

      svg {
        fill: currentColor;
      }
    `
];
Cc([
  a({ type: Boolean, reflect: !0 })
], ts.prototype, "open", 2);
ts = Cc([
  d("uui-symbol-lock")
], ts);
var ag = Object.defineProperty, lg = Object.getOwnPropertyDescriptor, Ec = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? lg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && ag(t, i, r), r;
};
let is = class extends Vr(v) {
  constructor() {
    super(...arguments), this.descending = !1;
  }
  render() {
    return l` <svg
        id="up"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="m4 9 8 8 8-8"></path>
      </svg>
      <svg
        id="down"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="m4 9 8 8 8-8"></path>
      </svg>`;
  }
};
is.styles = [
  p`
      :host {
        position: relative;
        display: inline-block;
        width: 0.9em;
        height: 1em;
        //vertical-align: middle;
        pointer-events: none;
      }

      svg {
        position: absolute;
        left: 0;
        top: 50%;
        width: 0.9em;
        transform-origin: 50% 50%;
        transition:
          transform 120ms ease-in-out,
          opacity 120ms,
          margin-top 240ms;
        opacity: 0;
        margin-top: -8em;
      }

      #up {
        transform: rotate(180deg);
        margin-top: -1.05em;
      }
      #down {
        margin-top: -0.55em;
      }
      :host([active]) #up {
        margin-top: calc(-0.8em - (0.25em * var(--uui-symbol-sort-hover, 0)));
      }
      :host([active]) #down {
        margin-top: calc(-0.8em + (0.25em * var(--uui-symbol-sort-hover, 0)));
      }

      :host(:hover) {
        --uui-symbol-sort-hover: 1;
      }
      :host(:not([active])) #up,
      :host(:not([active])) #down {
        opacity: calc(0.25 * var(--uui-symbol-sort-hover, 0));
      }

      :host([active]:not([descending])) #down {
        opacity: 1;
      }
      :host([active]:not([descending])) #up {
        opacity: calc(0.25 * var(--uui-symbol-sort-hover, 0));
      }

      :host([active][descending]) #up {
        opacity: 1;
      }
      :host([active][descending]) #down {
        opacity: calc(0.25 * var(--uui-symbol-sort-hover, 0));
      }
    `
];
Ec([
  a({ type: Boolean, reflect: !0 })
], is.prototype, "descending", 2);
is = Ec([
  d("uui-symbol-sort")
], is);
var ug = Object.getOwnPropertyDescriptor, cg = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? ug(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Ln = class extends v {
  /* consider select-only attribute on this level? */
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "table");
  }
  render() {
    return l`<slot></slot>`;
  }
};
Ln.styles = [
  p`
      :host {
        display: table;
        width: 100%;
        border-radius: var(--uui-border-radius,3px);
        background-color: var(--uui-color-surface,#fff);
        cursor: default;
      }
    `
];
Ln = cg([
  d("uui-table")
], Ln);
var hg = Object.defineProperty, dg = Object.getOwnPropertyDescriptor, ks = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? dg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && hg(t, i, r), r;
};
let It = class extends v {
  constructor() {
    super(...arguments), this.disableChildInteraction = !1, this.noPadding = !1, this.clipText = !1, this._observer = new ResizeObserver(() => {
      this._detectOverflow();
    });
  }
  _detectOverflow() {
    this.scrollWidth > this.clientWidth ? this.setAttribute("title", this.innerText) : this.removeAttribute("title");
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "cell");
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._observer.disconnect();
  }
  updated(e) {
    super.updated(e), e.has("clipText") && (this.clipText ? (this._detectOverflow(), this._observer.observe(this)) : this._observer.disconnect());
  }
  render() {
    return l` <slot @slotchange=${this._detectOverflow}></slot>`;
  }
};
It.styles = [
  p`
      :host {
        position: relative;
        display: table-cell;
        height: var(--uui-table-cell-height, var(--uui-size-12,36px));
        padding: var(
          --uui-table-cell-padding,
          var(--uui-size-3,9px) var(--uui-size-5,15px)
        );
        border-top: 1px solid var(--uui-color-border,#d8d7d9);
        vertical-align: middle;
      }

      :host([clip-text]) {
        max-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        box-sizing: border-box;
      }

      :host([disable-child-interaction]) ::slotted(*) {
        pointer-events: none;
      }

      :host([disable-child-interaction])::after {
        content: '';
        position: absolute;
        inset: 0;
      }

      :host([no-padding]) {
        padding: 0;
      }
    `
];
ks([
  a({
    type: Boolean,
    reflect: !0,
    attribute: "disable-child-interaction"
  })
], It.prototype, "disableChildInteraction", 2);
ks([
  a({ type: Boolean, reflect: !0, attribute: "no-padding" })
], It.prototype, "noPadding", 2);
ks([
  a({ type: Boolean, reflect: !0, attribute: "clip-text" })
], It.prototype, "clipText", 2);
It = ks([
  d("uui-table-cell")
], It);
var pg = Object.getOwnPropertyDescriptor, vg = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? pg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Tn = class extends v {
};
Tn.styles = [
  p`
      :host {
        display: table-column;
      }
    `
];
Tn = vg([
  d("uui-table-column")
], Tn);
var fg = Object.getOwnPropertyDescriptor, bg = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? fg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Nn = class extends It {
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "columnheader");
  }
};
Nn.styles = [
  ...It.styles,
  p`
      :host {
        border-top: none;
      }
    `
];
Nn = bg([
  d("uui-table-head-cell")
], Nn);
var gg = Object.getOwnPropertyDescriptor, mg = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? gg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Vn = class extends v {
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "row");
  }
  render() {
    return l`<slot></slot>`;
  }
};
Vn.styles = [
  p`
      :host {
        display: table-header-group;
        font-weight: bold;
      }
    `
];
Vn = mg([
  d("uui-table-head")
], Vn);
var _g = Object.defineProperty, yg = Object.getOwnPropertyDescriptor, Pc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? yg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && _g(t, i, r), r;
};
let rs = class extends hs(
  Ti(v)
) {
  constructor() {
    super();
    let e = !1;
    this.addEventListener("blur", () => {
      e === !1 && this.style.setProperty("--uui-show-focus-outline", "1"), e = !1;
    }), this.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0"), e = !0;
    }), this.addEventListener("mouseup", () => {
      e = !1;
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "row");
  }
  updated(e) {
    e.has("selectOnly") && this.updateChildSelectOnly();
  }
  updateChildSelectOnly() {
    this.slotCellNodes && this.slotCellNodes.forEach((e) => {
      e.disableChildInteraction !== void 0 && (e.disableChildInteraction = this.selectOnly);
    });
  }
  render() {
    return l` <slot @slotchanged=${this.updateChildSelectOnly}></slot> `;
  }
};
rs.styles = [
  p`
      :host {
        display: table-row;
        position: relative;
        outline-offset: -3px;
        border-radius: var(--uui-border-radius,3px);
      }

      :host([selectable]) {
        cursor: pointer;
      }

      :host(:focus) {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }
      :host([selected]) {
        outline: 2px solid
          var(--uui-table-row-color-selected, var(--uui-color-selected,#3544b1));
      }
      :host([selected]:focus) {
        outline-color: var(--uui-color-focus,#3879ff);
      }
    `
];
Pc([
  ct({
    flatten: !0,
    selector: "uui-table-cell, [uui-table-cell], [role=cell]"
  })
], rs.prototype, "slotCellNodes", 2);
rs = Pc([
  d("uui-table-row")
], rs);
var wg = Object.defineProperty, xg = Object.getOwnPropertyDescriptor, Xi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? xg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && wg(t, i, r), r;
};
let At = class extends Vr(He("", v)) {
  constructor() {
    super(), this.disabled = !1, this.orientation = "horizontal", this.addEventListener("click", this.onHostClick);
  }
  onHostClick(e) {
    this.disabled && (e.preventDefault(), e.stopImmediatePropagation());
  }
  render() {
    return this.href ? l`
          <a
            id="button"
            href=${g(this.disabled ? void 0 : this.href)}
            target=${g(this.target || void 0)}
            rel=${g(
      this.rel || g(
        this.target === "_blank" ? "noopener noreferrer" : void 0
      )
    )}
            role="tab">
            <slot name="icon"></slot>
            ${this.renderLabel()}
            <slot name="extra"></slot>
          </a>
        ` : l`
          <button
            type="button"
            id="button"
            ?disabled=${this.disabled}
            role="tab">
            <slot name="icon"></slot>
            ${this.renderLabel()}
            <slot name="extra"></slot>
          </button>
        `;
  }
};
At.styles = [
  p`
      :host {
        color: var(--uui-tab-text, var(--uui-color-interactive,#1b264f));
        font-family: inherit;
        width: fit-content;
      }

      #button {
        position: relative;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        min-height: var(--uui-size-12,36px);
        min-width: 70px;
        padding: var(--uui-size-3,9px)
          var(--uui-tab-padding-horizontal, var(--uui-size-5,15px));
        border: none;
        font-size: inherit;
        background: none;
        color: inherit;
        cursor: pointer;
        font-family: inherit;

        /* for anchor tag: */
        text-decoration: none;
        line-height: normal;
      }

      :host([orientation='vertical']) #button {
        min-height: var(--uui-size-14,42px);
        padding: var(--uui-size-2,6px)
          var(--uui-tab-padding-horizontal, var(--uui-size-5,15px));
      }

      :host(:not([disabled])) #button:hover {
        color: var(--uui-tab-text-hover, var(--uui-color-default-emphasis,#3544b1));
      }

      :host(:not([disabled])) #button:active {
        box-shadow:
          inset 0 2px 4px rgba(0, 0, 0, 0.15),
          0 1px 2px rgba(0, 0, 0, 0.05);
      }

      :host([active]) {
        color: var(--uui-tab-text-active, unset);
      }

      :host([disabled]) #button {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
        cursor: default;
      }

      #button::before {
        content: '';
        position: absolute;
        background-color: var(--uui-color-current,#f5c1bc);
        opacity: 0;
      }
      :host([active]) #button::before {
        opacity: 1;
      }

      /* HORIZONTAL */
      :host([orientation='horizontal']) #button::before {
        left: auto;
        right: auto;
        border-radius: var(--uui-border-radius,3px) var(--uui-border-radius,3px) 0 0;
        height: 0px;
        width: calc(100% - 14px);
        bottom: 0;
        transition:
          opacity linear 120ms,
          height ease-in-out 120ms;
      }
      :host([active][orientation='horizontal']) #button::before {
        height: 4px;
      }

      /* VERTICAL */
      :host([orientation='vertical']) #button::before {
        top: auto;
        bottom: auto;
        border-radius: 0 var(--uui-border-radius,3px) var(--uui-border-radius,3px) 0;
        height: calc(100% - 12px);
        width: 0px;
        left: 0;
        transition:
          opacity linear 120ms,
          width ease-in-out 120ms;
      }
      :host([active][orientation='vertical']) #button::before {
        width: 4px;
      }

      #button:hover::before {
        background-color: var(--uui-color-current-emphasis,rgb(
    248,
    214,
    211
  ));
      }
      :host([disabled]) #button::before {
        background-color: var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ));
      }

      slot[name='icon']::slotted(*) {
        font-size: 20px;
        margin-bottom: var(--uui-size-2,6px);
      }

      slot.label {
        /* TODO: Find a better selector */
        text-align: center;
        display: flex;
        width: 100%;
        flex-direction: column;
      }

      :host([orientation='vertical']) slot.label {
        text-align: left;
      }
    `
];
Xi([
  a({ type: Boolean, reflect: !0 })
], At.prototype, "disabled", 2);
Xi([
  a({ type: String })
], At.prototype, "href", 2);
Xi([
  a({ type: String })
], At.prototype, "target", 2);
Xi([
  a({ type: String })
], At.prototype, "rel", 2);
Xi([
  a({ type: String, reflect: !0 })
], At.prototype, "orientation", 2);
At = Xi([
  d("uui-tab")
], At);
var $g = Object.defineProperty, kg = Object.getOwnPropertyDescriptor, Sc = (e) => {
  throw TypeError(e);
}, Yi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? kg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && $g(t, i, r), r;
}, wa = (e, t, i) => t.has(e) || Sc("Cannot " + i), S = (e, t, i) => (wa(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Ue = (e, t, i) => t.has(e) ? Sc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), yr = (e, t, i, o) => (wa(e, t, "write to private field"), t.set(e, i), i), le = (e, t, i) => (wa(e, t, "access private method"), i), Cs, Ve, it, wi, zi, os, Dr, wr, ie, Oc, Ic, xa, Ac, Mi, Es, Uc, $a, Bn;
let Ut = class extends v {
  constructor() {
    super(...arguments), Ue(this, ie), Ue(this, Cs, 0), this.dropdownContentDirection = "vertical", Ue(this, Ve, []), Ue(this, it, []), Ue(this, wi, /* @__PURE__ */ new Map()), Ue(this, zi, []), Ue(this, os, new ResizeObserver(le(this, ie, Ic).bind(this))), Ue(this, Dr, []), Ue(this, wr, !1), Ue(this, Mi, (e) => {
      const t = e.currentTarget;
      if (le(this, ie, Bn).call(this, t)) {
        t.active = !0;
        const i = S(this, wi).get(t);
        i && (i.active = !0), [
          ...S(this, Ve),
          ...S(this, it)
        ].filter((s) => s !== t && s !== i).forEach((s) => {
          le(this, ie, Bn).call(this, s) && (s.active = !1);
        }), S(this, it).some(
          (s) => s.active && s !== i
        ) ? this._moreButtonElement.classList.add("active-inside") : this._moreButtonElement.classList.remove("active-inside");
      }
    });
  }
  connectedCallback() {
    super.connectedCallback(), le(this, ie, Oc).call(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), S(this, os).unobserve(this), le(this, ie, xa).call(this);
  }
  render() {
    return l`
      <div id="main">
        <div id="grid" role="tablist">
          <slot @slotchange=${le(this, ie, Ac)}></slot>
        </div>
        <uui-button
          popovertarget="popover-container"
          style="display: none"
          id="more-button"
          label="More"
          compact>
          <uui-symbol-more></uui-symbol-more>
        </uui-button>
      </div>
      <uui-popover-container
        id="popover-container"
        popover
        placement="bottom-end">
        <div id="hidden-tabs-container" role="tablist">
          ${ds(S(this, it), (e) => l`${e}`)}
        </div>
      </uui-popover-container>
    `;
  }
};
Cs = /* @__PURE__ */ new WeakMap();
Ve = /* @__PURE__ */ new WeakMap();
it = /* @__PURE__ */ new WeakMap();
wi = /* @__PURE__ */ new WeakMap();
zi = /* @__PURE__ */ new WeakMap();
os = /* @__PURE__ */ new WeakMap();
Dr = /* @__PURE__ */ new WeakMap();
wr = /* @__PURE__ */ new WeakMap();
ie = /* @__PURE__ */ new WeakSet();
Oc = async function() {
  y(this, "uui-button"), y(this, "uui-popover-container"), y(this, "uui-symbol-more"), await this.updateComplete, S(this, os).observe(this._mainElement);
};
Ic = function(e) {
  const t = Number.parseFloat(
    this.style.getPropertyValue("--uui-tab-group-gap")
  );
  (Number.isNaN(t) ? 0 : t) !== S(this, Cs) ? le(this, ie, Es).call(this) : le(this, ie, $a).call(this, e[0].contentBoxSize[0].inlineSize);
};
xa = function() {
  S(this, Ve).forEach((e) => {
    e.removeEventListener("click", S(this, Mi)), S(this, Dr).forEach((t) => t.disconnect());
  }), S(this, Dr).length = 0, S(this, zi).length = 0;
};
Ac = function() {
  le(this, ie, xa).call(this), le(this, ie, Uc).call(this), S(this, Ve).forEach((e) => {
    e.addEventListener("click", S(this, Mi));
    const t = new ResizeObserver(
      le(this, ie, Es).bind(this)
    );
    t.observe(e), S(this, Dr).push(t);
  });
};
Mi = /* @__PURE__ */ new WeakMap();
Es = async function() {
  if (S(this, wr)) return;
  yr(this, wr, !0), requestAnimationFrame(() => {
    yr(this, wr, !1);
  }), await this.updateComplete;
  const e = Number.parseFloat(
    this.style.getPropertyValue("--uui-tab-group-gap")
  ), t = Number.isNaN(e) ? 0 : e;
  yr(this, Cs, t);
  let i = 0;
  for (let r = 0; r < S(this, Ve).length; r++)
    S(this, Ve)[r].style.display = "", i += S(this, Ve)[r].offsetWidth, S(this, zi)[r] = i, i += t;
  const o = 2;
  this._mainElement.style.width = i - t + o + "px", le(this, ie, $a).call(this, this._mainElement.offsetWidth);
};
Uc = function() {
  yr(this, Ve, this._slottedNodes ? this._slottedNodes : []), le(this, ie, Es).call(this);
};
$a = function(e) {
  const t = this._moreButtonElement.offsetWidth, i = e - (t || 0);
  S(this, it).forEach((s) => {
    s.removeEventListener("click", S(this, Mi));
  }), yr(this, it, []), S(this, wi).clear();
  let o = !1;
  const r = S(this, zi).length;
  for (let s = 0; s < r; s++) {
    const n = S(this, zi)[s], u = S(this, Ve)[s];
    if (n <= (s === r - 1 ? e : i))
      u.style.display = "";
    else {
      const c = u.cloneNode(!0);
      c.addEventListener("click", S(this, Mi)), c.classList.add("hidden-tab"), c.style.display = "", c.orientation = this.dropdownContentDirection, S(this, wi).set(c, u), S(this, wi).set(u, c), S(this, it).push(c), u.style.display = "none", u.active && (o = !0);
    }
  }
  S(this, it).length === 0 ? (this._moreButtonElement.style.display = "none", this._popoverContainerElement.hidePopover()) : this._moreButtonElement.style.display = "", o ? this._moreButtonElement.classList.add("active-inside") : this._moreButtonElement.classList.remove("active-inside"), this.requestUpdate();
};
Bn = function(e) {
  return typeof e == "object" && "active" in e && typeof e.active == "boolean";
};
Ut.styles = [
  p`
      :host {
        min-width: 0;
        display: flex;
        height: 100%;
      }

      #main {
        display: flex;
        justify-content: space-between;
        overflow: hidden;
      }

      #grid {
        width: 1fr;
        display: flex;
        height: 100%;
        min-height: 48px;
        overflow: hidden;
        text-wrap: nowrap;
        color: var(--uui-tab-text);
        gap: var(--uui-tab-group-gap, 0);
      }

      #popover-container {
        --uui-tab-text: var(--uui-tab-group-dropdown-tab-text, unset);
        --uui-tab-text-hover: var(
          --uui-tab-group-dropdown-tab-text-hover,
          unset
        );
        --uui-tab-text-active: var(
          --uui-tab-group-dropdown-tab-text-active,
          unset
        );
      }

      ::slotted(*:not(:last-of-type)) {
        border-right: 1px solid var(--uui-tab-divider, none);
      }

      .hidden-tab {
        width: 100%;
      }

      #hidden-tabs-container {
        width: fit-content;
        display: flex;
        flex-direction: column;
        background-color: var(
          --uui-tab-group-dropdown-background,
          var(--uui-color-surface,#fff)
        );
        border-radius: var(--uui-border-radius,3px);
        box-shadow: var(--uui-shadow-depth-3,0 10px 20px rgba(0,0,0,0.19) , 0 6px 6px rgba(0,0,0,0.23));
        overflow: hidden;
      }
      :host([dropdown-direction='horizontal']) #hidden-tabs-container {
        flex-direction: row;
      }

      #more-button {
        position: relative;

        --uui-button-contrast: var(--uui-tab-text);
        --uui-button-contrast-hover: var(--uui-tab-text-hover);
        --uui-button-background-color: transparent;
        --uui-button-background-color-hover: transparent;
      }
      #more-button::before {
        content: '';
        position: absolute;
        bottom: 0;
        width: 100%;
        background-color: var(--uui-color-current,#f5c1bc);
        height: 0px;
        border-radius: 3px 3px 0 0;
        opacity: 0;
        transition:
          opacity ease-in 120ms,
          height ease-in 120ms;
      }
      #more-button.active-inside::before {
        opacity: 1;
        height: 4px;
        transition:
          opacity 120ms,
          height ease-out 120ms;
      }
    `
];
Yi([
  P("#more-button")
], Ut.prototype, "_moreButtonElement", 2);
Yi([
  P("#popover-container")
], Ut.prototype, "_popoverContainerElement", 2);
Yi([
  P("#main")
], Ut.prototype, "_mainElement", 2);
Yi([
  ct({
    flatten: !0,
    selector: "uui-tab, [uui-tab], [role=tab]"
  })
], Ut.prototype, "_slottedNodes", 2);
Yi([
  a({
    type: String,
    reflect: !0,
    attribute: "dropdown-content-direction"
  })
], Ut.prototype, "dropdownContentDirection", 2);
Ut = Yi([
  d("uui-tab-group")
], Ut);
class C0 extends O {
}
class E0 extends O {
}
var Cg = Object.defineProperty, Eg = Object.getOwnPropertyDescriptor, ka = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Eg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Cg(t, i, r), r;
};
let Lr = class extends v {
  constructor() {
    super(...arguments), this.color = "default", this.look = "primary";
  }
  render() {
    return l`<slot></slot>`;
  }
};
Lr.styles = [
  p`
      :host {
        display: inline-block;
        font-size: var(--uui-tag-font-size, var(--uui-type-small-size,12px));
        font-weight: 700;
        line-height: 1;
        padding: var(
          --uui-tag-padding,
          var(--uui-size-space-1,3px) calc(var(--uui-size-space-1,3px) + 0.5em)
        );
        border-radius: 100px;
        user-select: none;
        border-radius: var(--uui-tag-border-radius, var(--uui-size-4,12px));
        border: 1px solid var(--uui-tag-border-color, transparent);
      }

      slot {
        display: block;
        align-content: center;
        margin: 2px;
      }

      :host {
        --color: var(--uui-color-default,#1b264f);
        --color-standalone: var(--uui-color-default-standalone,rgb(
    28,
    35,
    59
  ));
        --color-contrast: var(--uui-color-default-contrast,#fff);
      }
      :host([color='positive']) {
        --color: var(--uui-color-positive,#0b8152);
        --color-standalone: var(--uui-color-positive-standalone,rgb(
    10,
    115,
    73
  ));
        --color-contrast: var(--uui-color-positive-contrast,#fff);
      }
      :host([color='warning']) {
        --color: var(--uui-color-warning,#fbd142);
        --color-standalone: var(--uui-color-warning-standalone,#a17700);
        --color-contrast: var(--uui-color-warning-contrast,#000);
      }
      :host([color='danger']) {
        --color: var(--uui-color-danger,#c31d4c);
        --color-standalone: var(--uui-color-danger-standalone,rgb(
    174,
    30,
    71
  ));
        --color-contrast: var(--uui-color-danger-contrast,white);
      }
      :host([color='invalid']) {
        --color: var(--uui-color-invalid,#c31d4c);
        --color-standalone: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
        --color-contrast: var(--uui-color-invalid-contrast,white);
      }

      :host {
        background-color: var(--uui-color-surface,#fff);
        color: var(--color-standalone);
        border-color: transparent;
      }
      :host([look='primary']) {
        background-color: var(--color);
        color: var(--color-contrast);
        border-color: transparent;
      }
      :host([look='secondary']) {
        background-color: var(--uui-color-surface-alt,#f3f3f5);
        color: var(--color-standalone);
        border-color: transparent;
      }
      :host([look='outline']) {
        background-color: transparent;
        color: var(--color-standalone);
        border-color: var(--color-standalone);
      }
      :host([look='placeholder']) {
        border-style: dashed;
        background-color: transparent;
        color: var(--color-standalone);
        border-color: var(--uui-color-border-standalone,#c2c2c2);
      }
    `
];
ka([
  a({ reflect: !0 })
], Lr.prototype, "color", 2);
ka([
  a({ reflect: !0 })
], Lr.prototype, "look", 2);
Lr = ka([
  d("uui-tag")
], Lr);
class Dl extends O {
  static {
    this.CHANGE = "change";
  }
  static {
    this.INPUT = "input";
  }
  constructor(t, i = {}) {
    super(t, {
      bubbles: !0,
      ...i
    });
  }
}
var Pg = Object.defineProperty, Sg = Object.getOwnPropertyDescriptor, te = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Sg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Pg(t, i, r), r;
};
let R = class extends je(v, "") {
  constructor() {
    super(), this.placeholder = "", this.disabled = !1, this.readonly = !1, this.name = "", this.error = !1, this.minlengthMessage = (e) => `${e} characters left`, this.maxlengthMessage = (e, t) => `Maximum ${e} characters, ${t - e} too many.`, this.autoHeight = !1, this._autoHeightRafId = null, this.addEventListener("mousedown", () => {
      this.style.setProperty("--uui-show-focus-outline", "0");
    }), this.addEventListener("blur", () => {
      this.style.setProperty("--uui-show-focus-outline", "");
    }), this.addValidator(
      "tooShort",
      () => {
        const e = this.minlengthMessage;
        return typeof e == "function" ? e(
          this.minlength ? this.minlength - String(this.value).length : 0
        ) : e;
      },
      () => !!this.minlength && String(this.value).length < this.minlength
    ), this.addValidator(
      "tooLong",
      () => {
        const e = this.maxlengthMessage;
        return typeof e == "function" ? e(this.maxlength ?? 0, String(this.value).length) : e;
      },
      () => !!this.maxlength && String(this.value).length > this.maxlength
    );
  }
  set value(e) {
    const t = super.value;
    super.value = e, this.autoHeight && this.isConnected && t !== e && (this._autoHeightRafId !== null && cancelAnimationFrame(this._autoHeightRafId), this._autoHeightRafId = requestAnimationFrame(() => {
      this._autoHeightRafId = null, this.autoUpdateHeight();
    }));
  }
  get value() {
    return String(super.value);
  }
  connectedCallback() {
    super.connectedCallback(), this.label || console.warn(this.tagName + " needs a `label`", this), this.autoHeight && requestAnimationFrame(() => {
      this.autoUpdateHeight();
    });
  }
  /**
   * This method enables <label for="..."> to focus the select
   */
  async focus() {
    await this.updateComplete, this._textarea.focus();
  }
  async blur() {
    await this.updateComplete, this._textarea.blur();
  }
  /**
   * This method enables <label for="..."> to open the select
   */
  async click() {
    await this.updateComplete, this._textarea.click();
  }
  getFormElement() {
    return this._textarea;
  }
  onInput(e) {
    this.value = e.target.value;
  }
  onChange(e) {
    e.stopPropagation(), this.pristine = !1, this.dispatchEvent(new Dl(Dl.CHANGE));
  }
  autoUpdateHeight() {
    const e = this.shadowRoot.host, t = this._textarea, i = e.scrollTop, o = getComputedStyle(e).height;
    e.style.display = "block", e.style.height = o, t.style.height = "auto", t.scrollHeight + 2 > t.clientHeight ? t.style.height = t.scrollHeight + 2 + "px" : t.scrollHeight + 2 < t.clientHeight && t.style.removeProperty("height"), e.style.removeProperty("display"), e.style.removeProperty("height"), e.scrollTop = i;
  }
  render() {
    return l`
      <textarea
        id="textarea"
        rows=${g(this.rows)}
        cols=${g(this.cols)}
        .value=${String(this.value)}
        .name=${this.name}
        wrap=${g(this.wrap)}
        placeholder=${this.placeholder}
        aria-label=${this.label}
        .disabled=${this.disabled}
        ?readonly=${this.readonly}
        @input=${this.onInput}
        @change=${this.onChange}>
      </textarea>
    `;
  }
};
R.formAssociated = !0;
R.styles = [
  p`
      :host {
        position: relative;
      }
      :host([error]) textarea,
      :host([error]) textarea[disabled] {
        border: 1px solid var(--uui-color-invalid,#c31d4c) !important;
      }
      :host(:not([pristine]):invalid) textarea,
      /* polyfill support */
      :host(:not([pristine])[internals-invalid]) textarea {
        border-color: var(--uui-color-invalid,#c31d4c);
      }
      :host([auto-height]) textarea {
        resize: none;
      }

      .label {
        display: inline-block;
        margin-bottom: var(--uui-size-1,3px);
        font-weight: bold;
      }

      textarea[readonly] {
        border-color: var(
          --uui-textarea-border-color-readonly,
          var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ))
        );
        background-color: var(
          --uui-textarea-background-color-readonly,
          var(--uui-color-disabled,#f3f3f5)
        );
      }
      textarea[disabled] {
        cursor: not-allowed;
        background-color: var(
          --uui-textarea-background-color-disabled,
          var(--uui-color-disabled,#f3f3f5)
        );
        border-color: var(
          --uui-textarea-border-color-disabled,
          var(--uui-color-disabled,#f3f3f5)
        );

        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      textarea {
        color: var(--uui-color-text,#060606);
        font-family: inherit;
        line-height: var(--uui-size-6,18px);
        box-sizing: border-box;
        min-width: 100%;
        max-width: 100%;
        font-size: inherit;
        padding: var(--uui-size-2,6px);
        border: 1px solid
          var(--uui-textarea-border-color, var(--uui-color-border,#d8d7d9)); /** Note: Specified border size is needed and hardcoded in autoUpdateHeight() */
        border-radius: var(--uui-border-radius,3px);
        outline: none;
        min-height: var(--uui-textarea-min-height);
        max-height: var(--uui-textarea-max-height);
        background-color: var(
          --uui-textarea-background-color,
          var(--uui-color-surface,#fff)
        );
      }
      :host(:hover)
        textarea:not([readonly]):not([disabled])
        :host(:focus-within)
        textarea,
      :host(:focus) textarea {
        border-color: var(
          --uui-textarea-border-color,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
      }
      textarea:focus {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }
    `
];
te([
  a()
], R.prototype, "placeholder", 2);
te([
  a({ type: Boolean, reflect: !0 })
], R.prototype, "disabled", 2);
te([
  a({ type: Boolean, reflect: !0 })
], R.prototype, "readonly", 2);
te([
  a({ type: String })
], R.prototype, "name", 2);
te([
  a({ type: Boolean, reflect: !0 })
], R.prototype, "error", 2);
te([
  a({ type: Number })
], R.prototype, "minlength", 2);
te([
  a({ attribute: "minlength-message" })
], R.prototype, "minlengthMessage", 2);
te([
  a({ type: Number })
], R.prototype, "maxlength", 2);
te([
  a({ attribute: "maxlength-message" })
], R.prototype, "maxlengthMessage", 2);
te([
  P("#textarea")
], R.prototype, "_textarea", 2);
te([
  a({ type: Boolean, attribute: "auto-height", reflect: !0 })
], R.prototype, "autoHeight", 2);
te([
  a({ type: String })
], R.prototype, "label", 2);
te([
  a({ type: Number })
], R.prototype, "rows", 2);
te([
  a({ type: Number })
], R.prototype, "cols", 2);
te([
  a({ type: String })
], R.prototype, "wrap", 2);
R = te([
  d("uui-textarea")
], R);
class ze extends O {
  static {
    this.OPENING = "opening";
  }
  static {
    this.OPENED = "opened";
  }
  static {
    this.CLOSING = "closing";
  }
  static {
    this.CLOSED = "closed";
  }
}
var Og = Object.defineProperty, Ig = Object.getOwnPropertyDescriptor, Zi = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ig(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Og(t, i, r), r;
};
let zt = class extends v {
  constructor() {
    super(), this.color = "", this._autoClose = null, this._onOpenTimerComplete = () => {
      this._open && (this.open = !1);
    }, this._timer = null, this._pauseTimer = !1, this.isOpen = !1, this._open = !1, this._animate = !1, this._requestAnimationUpdate = 0, this.addEventListener("keyup", (e) => {
      e.key === "Escape" && (this.open = !1);
    });
  }
  get autoClose() {
    return this._autoClose;
  }
  set autoClose(e) {
    this._autoClose = e, e !== null ? (this._timer === null ? this._timer = new id(this._onOpenTimerComplete, e) : this._timer.setDuration(e), this._pauseTimer === !1 && this.isOpen === !0 && this._animate === !1 && this._timer.start()) : (this._timer?.destroy(), this._timer = null);
  }
  /**
   * Pause the auto close timer.
   */
  pauseAutoClose() {
    this._pauseTimer = !0, this._timer !== null && this._timer.pause();
  }
  /**
   * Resume the auto close timer.
   */
  resumeAutoClose() {
    this._pauseTimer = !1, this._timer !== null && this.isOpen === !0 && this._animate === !1 && this._timer.restart();
  }
  get open() {
    return this._open;
  }
  set open(e) {
    e === !0 ? this._makeOpen() : this._makeClose();
  }
  connectedCallback() {
    super.connectedCallback(), y(this, "uui-button"), y(this, "uui-icon");
  }
  _getAnimationDuration() {
    return parseInt(
      getComputedStyle(this).getPropertyValue(
        "--uui-toast-notification-animation-duration"
      ),
      10
    ) || 480;
  }
  _makeOpen() {
    this._open !== !0 && (this._open = !0, this.updateComplete.then(() => {
      this._open === !0 && (cancelAnimationFrame(this._requestAnimationUpdate), this._requestAnimationUpdate = requestAnimationFrame(() => {
        clearTimeout(this._animationTimeout), this.isOpen = !0, this.setAttribute("is-open", ""), this.style.height = this._toastEl.getBoundingClientRect().height + "px", this._animate = !0, this.dispatchEvent(
          new ze(ze.OPENING)
        ), this._animationTimeout = window.setTimeout(() => {
          this.isOpen === !0 && (this.style.height = "auto", this._animate = !1, this._pauseTimer === !1 && this._timer?.start(), this.dispatchEvent(
            new ze(ze.OPENED)
          ));
        }, this._getAnimationDuration());
      }));
    }));
  }
  _makeClose() {
    if (this._open === !1)
      return;
    const e = new ze(
      ze.CLOSING,
      { cancelable: !0 }
    );
    this.dispatchEvent(e), e.defaultPrevented !== !0 && (this._open = !1, this._timer?.pause(), cancelAnimationFrame(this._requestAnimationUpdate), this.isOpen === !0 && (this._requestAnimationUpdate = requestAnimationFrame(() => {
      clearTimeout(this._animationTimeout), this.isOpen = !1, this.removeAttribute("is-open"), this.style.height = this._toastEl.getBoundingClientRect().height + "px", this._animate = !0, requestAnimationFrame(() => {
        this.style.height = "0";
      }), this._animationTimeout = window.setTimeout(() => {
        this.isOpen === !1 && (this._animate = !1, this.dispatchEvent(
          new ze(ze.CLOSED)
        ), this.parentNode && this.parentNode.removeChild(this));
      }, this._getAnimationDuration());
    })));
  }
  render() {
    return l`
      <div id="toast" class=${this._animate ? "animate" : ""}>
        <div>
          <div id="close">
            <uui-button
              .label=${"close"}
              .color=${this.color}
              .look=${this.color ? "primary" : "default"}
              @click=${() => this.open = !1}>
              <uui-icon
                name="remove"
                .fallback=${Xn.strings[0]}></uui-icon>
            </uui-button>
          </div>
          <slot></slot>
        </div>
      </div>
    `;
  }
};
zt.styles = [
  Nr,
  p`
      :host {
        --uui-toast-notification-margin: var(--uui-size-space-2,6px);

        position: relative;
        display: block;
        width: 100%;
        max-width: 400px;
        margin: 0 var(--uui-toast-notification-margin);
        box-sizing: border-box;

        height: 0;
        pointer-events: none;

        transition: height
          var(--uui-toast-notification-animation-duration, 480ms) ease-in-out;
      }
      :host([is-open]) {
        pointer-events: all;
        transition-timing-function: cubic-bezier(
          0.19,
          1,
          0.22,
          1
        ); /* easeOutExpo */
      }

      #toast {
        position: relative;
        display: block;
        padding: calc(var(--uui-toast-notification-margin) * 0.5) 0;
        width: 100%;
        max-width: 400px;
      }
      #toast.animate {
        position: absolute;
      }

      #toast > div {
        position: relative;
        display: block;

        box-sizing: border-box;
        box-shadow: var(--uui-shadow-depth-1,0 1px 3px rgba(0,0,0,0.12) , 0 1px 2px rgba(0,0,0,0.24));
        background-color: var(--uui-color-surface,#fff);
        padding: var(--uui-size-layout-1,24px);
        padding-right: var(--uui-size-layout-1,24px);
        padding-left: var(--uui-size-layout-3,42px);
        border-radius: calc(var(--uui-border-radius,3px) * 2);

        opacity: 0;
        transition: opacity
          var(--uui-toast-notification-animation-duration, 480ms);
      }
      :host([is-open]) #toast > div {
        opacity: 1;
      }

      #close {
        float: right;
        margin-top: -6px;
        margin-left: var(--uui-size-space-1,3px);
        margin-bottom: -4px;
      }

      #close > uui-button {
        --uui-button-border-radius: 50px 50px 50px 50px;
        --uui-button-padding-left-factor: 1.5;
        --uui-button-padding-right-factor: 1.5;
      }

      :host #toast > div {
        background-color: var(--uui-color-surface,#fff);
        color: var(--uui-color-text,#060606);
        border-color: var(--uui-color-surface,#fff);
      }
      :host([color='default']) #toast > div {
        background-color: var(--uui-color-default,#1b264f);
        color: var(--uui-color-default-contrast,#fff);
        border-color: var(--uui-color-default-standalone,rgb(
    28,
    35,
    59
  ));
      }
      :host([color='positive']) #toast > div {
        background-color: var(--uui-color-positive,#0b8152);
        color: var(--uui-color-positive-contrast,#fff);
        border-color: var(--uui-color-positive-standalone,rgb(
    10,
    115,
    73
  ));
      }
      :host([color='warning']) #toast > div {
        background-color: var(--uui-color-warning,#fbd142);
        color: var(--uui-color-warning-contrast,#000);
        border-color: var(--uui-color-warning-standalone,#a17700);
      }
      :host([color='danger']) #toast > div {
        background-color: var(--uui-color-danger,#c31d4c);
        color: var(--uui-color-danger-contrast,white);
        border-color: var(--uui-color-danger-standalone,rgb(
    174,
    30,
    71
  ));
      }
      :host([color='invalid']) #toast > div {
        background-color: var(--uui-color-invalid,#c31d4c);
        color: var(--uui-color-invalid-contrast,white);
        border-color: var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
    `
];
Zi([
  a({ reflect: !0 })
], zt.prototype, "color", 2);
Zi([
  a({ type: Number })
], zt.prototype, "autoClose", 1);
Zi([
  P("#toast")
], zt.prototype, "_toastEl", 2);
Zi([
  m()
], zt.prototype, "_animate", 2);
Zi([
  a({ type: Boolean, reflect: !0 })
], zt.prototype, "open", 1);
zt = Zi([
  d("uui-toast-notification")
], zt);
var Ag = Object.defineProperty, Ug = Object.getOwnPropertyDescriptor, zc = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Ug(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && Ag(t, i, r), r;
};
let ss = class extends v {
  constructor() {
    super(...arguments), this._autoClose = null, this._autoClosePause = !1, this.pauseAutoClose = () => {
      this._autoClosePause = !0, this._toasts?.forEach((e) => e.pauseAutoClose());
    }, this.resumeAutoClose = () => {
      this.matches(":focus-within:not(:focus)") === !1 && (this._autoClosePause = !1, this._toasts?.forEach((e) => e.resumeAutoClose()));
    }, this.onToastClosed = (e) => {
      this.removeToast(e.target);
    }, this._toasts = [], this.onSlotChanged = (e) => {
      const t = [...this._toasts];
      this._toasts = e.target.assignedElements({ flatten: !0 }).filter(
        (r) => r.nodeName === "UUI-TOAST-NOTIFICATION"
      ), t.filter(
        (r) => this._toasts.indexOf(r) === -1
      ).forEach((r) => {
        r.removeEventListener(
          ze.CLOSED,
          this.onToastClosed
        ), r.removeEventListener("mouseenter", this.pauseAutoClose), r.removeEventListener("mouseleave", this.resumeAutoClose), r.removeEventListener("focus", this.pauseAutoClose), r.removeEventListener("blur", this.resumeAutoClose);
      }), this._toasts.filter(
        (r) => t.indexOf(r) === -1
      ).forEach((r) => {
        r.addEventListener(
          ze.CLOSED,
          this.onToastClosed
        ), r.addEventListener("mouseenter", this.pauseAutoClose), r.addEventListener("mouseleave", this.resumeAutoClose), r.addEventListener("focus", this.pauseAutoClose), r.addEventListener("blur", this.resumeAutoClose), this._autoClose && (r.autoClose = this._autoClose), this._autoClosePause === !0 && r.pauseAutoClose(), r.open = !0;
      });
    };
  }
  get autoClose() {
    return this._autoClose;
  }
  set autoClose(e) {
    this._autoClose = e, this._toasts?.forEach((t) => t.autoClose = e);
  }
  /**
   * Instantly remove a toast element.
   * @param  {UUIToastNotificationElement} toast The toast element to remove
   */
  removeToast(e) {
    if (!e)
      e = this._toasts[this._toasts.length - 1];
    else if (this._toasts.indexOf(e) === -1) {
      console.warn(
        "Toast-notification",
        e,
        "could not be removed as it is not a child of this toast-notification-container",
        this
      );
      return;
    }
    this.removeChild(e);
  }
  /**
   * Close a toast element, this will animate out and then be removed.
   * @param  {UUIToastNotificationElement} toast The toast element to close and remove
   */
  closeToast(e) {
    let t = e;
    t || (t = this._toasts[this._toasts.length - 1]), t.open = !1;
  }
  render() {
    return l` <slot @slotchange=${this.onSlotChanged}></slot> `;
  }
};
ss.styles = [
  p`
      :host {
        position: absolute;
        overflow: hidden;
        max-width: 100%;
        height: 100%;

        pointer-events: none;
        box-sizing: border-box;
      }

      slot {
        display: flex;
        flex-direction: column;
        align-items: end;

        height: 100%;
        box-sizing: border-box;

        padding-top: var(--uui-size-space-1,3px);
        padding-bottom: var(--uui-size-space-1,3px);
      }
      :host([bottom-up]) slot {
        justify-content: end;
      }
      :host([left-align]) slot {
        align-items: start;
      }
    `
];
zc([
  a({ type: Number, reflect: !0, attribute: "auto-close" })
], ss.prototype, "_autoClose", 2);
ss = zc([
  d("uui-toast-notification-container")
], ss);
var zg = Object.defineProperty, Mg = Object.getOwnPropertyDescriptor, Ca = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Mg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = (o ? n(t, i, r) : n(r)) || r);
  return o && r && zg(t, i, r), r;
};
let Tr = class extends v {
  constructor() {
    super(...arguments), this.headline = "", this._headlineSlotHasContent = !1, this._headlineSlotChanged = (e) => {
      this._headlineSlotHasContent = e.target.assignedNodes({ flatten: !0 }).length > 0;
    };
  }
  render() {
    return l`
      <div id="message" class="uui-text">
        <h5
          style=${this._headlineSlotHasContent || this.headline && this.headline !== "" ? "" : "display: none"}>
          ${this.headline}
          <slot name="headline" @slotchange=${this._headlineSlotChanged}></slot>
        </h5>
        <slot></slot>
        <slot id="actions" name="actions"></slot>
      </div>
    `;
  }
};
Tr.styles = [
  Nr,
  p`
      #message {
        margin-bottom: calc(var(--uui-size-space-1,3px) * -1);
      }
      #message::after {
        content: '';
        display: block;
        clear: both;
      }
      #actions {
        /*
        display: flex;
        width: 100%;
        justify-content: flex-end;
        */
        display: block;
        float: right;

        margin-top: var(--uui-size-space-4,12px);
        margin-bottom: calc(var(--uui-size-space-2,6px) * -1);
      }
    `
];
Ca([
  a({ type: String })
], Tr.prototype, "headline", 2);
Ca([
  m()
], Tr.prototype, "_headlineSlotHasContent", 2);
Tr = Ca([
  d("uui-toast-notification-layout")
], Tr);
var Dg = Object.getOwnPropertyDescriptor, Lg = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Dg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let ns = class extends Re {
  constructor() {
    super("switch");
  }
  renderCheckbox() {
    return l`
      <div id="toggle">
        <div id="icon-checked">${fs}</div>
        <div id="icon-unchecked">${Xn}</div>
      </div>
    `;
  }
};
ns.formAssociated = !0;
ns.styles = [
  ...Re.styles,
  ps,
  p`
      :host {
        --uui-toggle-size: 18px;
        --uui-toggle-switch-width: calc(2 * var(--uui-toggle-size));
      }

      #toggle {
        position: relative;
        grid-area: 'input';
        display: flex;
        align-items: center;

        flex-shrink: 0;

        width: var(--uui-toggle-switch-width);
        height: var(--uui-toggle-size);
        border-radius: 100px;

        background-color: var(
          --uui-toggle-background-color,
          var(--uui-color-border,#d8d7d9)
        );
        border: 1px solid
          var(--uui-toggle-border-color, var(--uui-color-border-standalone,#c2c2c2));
        font-size: calc(var(--uui-toggle-size) * 0.6);
      }

      label:hover input:not([disabled]) ~ #toggle {
        border-color: var(
          --uui-toggle-border-color-hover,
          var(--uui-color-border-emphasis,#a1a1a1)
        );
        background-color: var(
          --uui-toggle-background-color-hover,
          var(--uui-color-border,#d8d7d9)
        );
      }

      label:focus #toggle {
        border-color: var(
          --uui-toggle-border-color-focus,
          var(--uui-color-focus,#3879ff)
        );
        background-color: var(
          --uui-toggle-background-color-focus,
          var(--uui-color-surface-emphasis,rgb(
    250,
    250,
    250
  ))
        );
      }

      input:checked ~ #toggle {
        background-color: var(--uui-color-selected,#3544b1);
      }

      label:hover input:checked:not([disabled]) ~ #toggle {
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      label:focus input:checked ~ #toggle {
        background-color: var(--uui-color-selected-emphasis,rgb(
    70,
    86,
    200
  ));
      }

      #icon-checked,
      #icon-unchecked {
        position: absolute;
        vertical-align: middle;
        width: 1em;
        height: 1em;
        line-height: 0;
        transition: color 120ms;
      }

      #icon-checked {
        margin-left: -0.5em;
        left: calc((var(--uui-toggle-size) + 1px) * 0.5);
        color: var(--uui-color-interactive,#1b264f);
      }

      #icon-unchecked {
        margin-right: -0.5em;
        right: calc((var(--uui-toggle-size) + 1px) * 0.5);
        color: var(--uui-color-interactive,#1b264f);
      }

      input:checked ~ #toggle #icon-checked {
        color: var(--uui-color-selected-contrast,#fff);
      }

      #toggle::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: calc(var(--uui-toggle-size) - 4px);
        height: calc(var(--uui-toggle-size) - 4px);
        border-radius: 100px;
        background-color: var(--uui-color-selected-contrast,#fff);
        transition:
          width 120ms ease,
          left 120ms ease,
          transform 120ms ease,
          background-color 120ms;
      }

      input:checked ~ #toggle::after {
        left: calc(100% - 2px);
        transform: translateX(-100%);
      }

      input:focus ~ #toggle {
        outline: calc(2px * var(--uui-show-focus-outline, 1)) solid
          var(--uui-color-focus,#3879ff);
      }

      :host(:not([disabled], [readonly])) label:active #toggle::after {
        /** Stretch when mouse down */
        width: calc(1.06 * var(--uui-toggle-size));
      }

      :host([disabled]) #toggle {
        background-color: var(--uui-color-disabled-standalone,rgb(
    226,
    226,
    226
  ));
      }
      :host([disabled]) input:checked ~ #toggle {
        background-color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) #toggle::after {
        background-color: var(--uui-color-disabled,#f3f3f5);
      }
      :host([disabled]) #toggle #icon-unchecked {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }
      :host([disabled]) label:active #toggle {
        animation: ${vs};
      }
      :host([disabled]) input:checked #toggle #icon-checked {
        color: var(--uui-color-disabled-contrast,#c4c4c4);
      }

      :host(:not([pristine]):invalid) #toggle,
      :host(:not([pristine]):invalid) label:hover #toggle,
      /* polyfill support */
      :host(:not([pristine])[internals-invalid]) #toggle,
      :host(:not([pristine])[internals-invalid]) label:hover #toggle {
        border: 1px solid var(--uui-color-invalid-standalone,rgb(
    174,
    30,
    71
  ));
      }
    `
];
ns = Lg([
  d("uui-toggle")
], ns);
var Tg = Object.getOwnPropertyDescriptor, Ng = (e, t, i, o) => {
  for (var r = o > 1 ? void 0 : o ? Tg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (r = n(r) || r);
  return r;
};
let Hn = class extends v {
  render() {
    return l`<slot></slot>`;
  }
};
Hn.styles = [
  p`
      :host(:not(:focus-within)) {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        clip: rect(0 0 0 0) !important;
        clip-path: inset(50%) !important;
        border: none !important;
        overflow: hidden !important;
        white-space: nowrap !important;
        padding: 0 !important;
      }
    `
];
Hn = Ng([
  d("uui-visually-hidden")
], Hn);
export {
  e0 as ActiveMixin,
  t0 as LabelMixin,
  p0 as PopoverTargetMixin,
  r0 as SelectOnlyMixin,
  i0 as SelectableMixin,
  n0 as Timer,
  Ys as UUIActionBarElement,
  xt as UUIAvatarElement,
  $i as UUIAvatarGroupElement,
  ki as UUIBadgeElement,
  Gg as UUIBlinkAnimationValue,
  Wg as UUIBlinkKeyframes,
  Re as UUIBooleanInputElement,
  Ha as UUIBooleanInputEvent,
  st as UUIBoxElement,
  Ci as UUIBreadcrumbItemElement,
  So as UUIBreadcrumbsElement,
  Ei as UUIButtonCopyTextElement,
  Q as UUIButtonElement,
  kr as UUIButtonGroupElement,
  lt as UUIButtonInlineCreateElement,
  Ka as UUIButtonInlineCreateEvent,
  Pi as UUICardBlockTypeElement,
  Si as UUICardContentNodeElement,
  J as UUICardElement,
  Yr as UUICardEvent,
  Xt as UUICardMediaElement,
  Er as UUICardUserElement,
  Mo as UUICaretElement,
  Io as UUICheckboxElement,
  ge as UUIColorAreaElement,
  ol as UUIColorAreaEvent,
  Jr as UUIColorPickerChangeEvent,
  T as UUIColorPickerElement,
  ue as UUIColorSliderElement,
  yl as UUIColorSliderEvent,
  kt as UUIColorSwatchElement,
  Yt as UUIColorSwatchesElement,
  to as UUIColorSwatchesEvent,
  q as UUIComboboxElement,
  Ae as UUIComboboxEvent,
  Be as UUIComboboxListElement,
  De as UUIComboboxListEvent,
  Ct as UUIComboboxListOptionElement,
  Xr as UUICopyTextEvent,
  fn as UUIDialogElement,
  Pr as UUIDialogLayoutElement,
  Rl as UUIEvent,
  Et as UUIFileDropzoneElement,
  pt as UUIFileDropzoneEvent,
  me as UUIFilePreviewElement,
  oi as UUIFormControlEvent,
  o0 as UUIFormControlMixin,
  xl as UUIFormElement,
  Oi as UUIFormLayoutItemElement,
  Ho as UUIFormValidationMessageElement,
  Kg as UUIHorizontalPulseAnimationValue,
  qg as UUIHorizontalPulseKeyframes,
  Yg as UUIHorizontalShakeAnimationValue,
  Xg as UUIHorizontalShakeKeyframes,
  ut as UUIIconElement,
  $l as UUIIconHost,
  ju as UUIIconRegistry,
  Ro as UUIIconRegistryElement,
  sf as UUIIconRegistryEssential,
  kl as UUIIconRegistryEssentialElement,
  jo as UUIIconRequestEvent,
  M as UUIInputElement,
  io as UUIInputEvent,
  Pt as UUIInputFileElement,
  Ii as UUIInputLockElement,
  Cl as UUIInputLockEvent,
  Sr as UUIInputPasswordElement,
  b0 as UUIInterfaceColorValues,
  g0 as UUIInterfaceHeadingValues,
  f0 as UUIInterfaceLookValues,
  _n as UUIKeyElement,
  mn as UUIKeyboardShortcutElement,
  Ai as UUILabelElement,
  Or as UUILoaderBarElement,
  Ir as UUILoaderCircleElement,
  yn as UUILoaderElement,
  ae as UUIMenuItemElement,
  mr as UUIMenuItemEvent,
  Hf as UUIModalCloseEndEvent,
  cr as UUIModalCloseEvent,
  St as UUIModalContainerElement,
  En as UUIModalDialogElement,
  Ee as UUIModalElement,
  Bf as UUIModalOpenEvent,
  Ar as UUIModalSidebarElement,
  re as UUIPaginationElement,
  ni as UUIPaginationEvent,
  nt as UUIPopoverContainerElement,
  Zt as UUIPopoverElement,
  Fo as UUIProgressBarElement,
  ke as UUIRadioElement,
  Wo as UUIRadioEvent,
  Ui as UUIRadioGroupElement,
  Ol as UUIRadioGroupEvent,
  D as UUIRangeSliderElement,
  Ot as UUIRefElement,
  so as UUIRefEvent,
  Un as UUIRefListElement,
  Ko as UUIRefNodeDataTypeElement,
  Xo as UUIRefNodeDocumentTypeElement,
  N as UUIRefNodeElement,
  zn as UUIRefNodeFormElement,
  Yo as UUIRefNodeMemberElement,
  zr as UUIRefNodePackageElement,
  Zo as UUIRefNodeUserElement,
  $t as UUIResponsiveContainerElement,
  Qo as UUIScrollContainerElement,
  ce as UUISelectElement,
  Al as UUISelectEvent,
  Gr as UUISelectableEvent,
  K as UUISliderElement,
  no as UUISliderEvent,
  Jo as UUISymbolExpandElement,
  Bo as UUISymbolFileDropzoneElement,
  es as UUISymbolFileElement,
  Mr as UUISymbolFileThumbnailElement,
  Dn as UUISymbolFolderElement,
  ts as UUISymbolLockElement,
  rn as UUISymbolMoreElement,
  is as UUISymbolSortElement,
  At as UUITabElement,
  C0 as UUITabEvent,
  Ut as UUITabGroupElement,
  E0 as UUITabGroupEvent,
  It as UUITableCellElement,
  Tn as UUITableColumnElement,
  Ln as UUITableElement,
  Nn as UUITableHeadCellElement,
  Vn as UUITableHeadElement,
  rs as UUITableRowElement,
  Lr as UUITagElement,
  Nr as UUITextStyles,
  R as UUITextareaElement,
  Dl as UUITextareaEvent,
  mh as UUITimer,
  ss as UUIToastNotificationContainerElement,
  zt as UUIToastNotificationElement,
  ze as UUIToastNotificationEvent,
  Tr as UUIToastNotificationLayoutElement,
  ns as UUIToggleElement,
  Hn as UUIVisuallyHiddenElement,
  $h as UUI_VERSION,
  u0 as clamp,
  v0 as defineElement,
  a0 as demandCustomElement,
  l0 as drag,
  _h as findAncestorByAttributeValue,
  c0 as reverseNumberInRange,
  d0 as slotHasContent,
  h0 as toHex
};
//# sourceMappingURL=index.js.map

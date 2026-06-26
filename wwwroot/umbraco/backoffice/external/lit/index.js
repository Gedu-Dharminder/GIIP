const j = globalThis, Q = j.ShadowRoot && (j.ShadyCSS === void 0 || j.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, tt = /* @__PURE__ */ Symbol(), lt = /* @__PURE__ */ new WeakMap();
let St = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== tt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Q && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = lt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && lt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Gt = (s) => new St(typeof s == "string" ? s : s + "", void 0, tt), ve = (s, ...t) => {
  const e = s.length === 1 ? s[0] : t.reduce(((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + s[r + 1]), s[0]);
  return new St(e, s, tt);
}, Vt = (s, t) => {
  if (Q) s.adoptedStyleSheets = t.map(((e) => e instanceof CSSStyleSheet ? e : e.styleSheet));
  else for (const e of t) {
    const i = document.createElement("style"), n = j.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, s.appendChild(i);
  }
}, ut = Q ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Gt(e);
})(s) : s;
const { is: Kt, defineProperty: Wt, getOwnPropertyDescriptor: Xt, getOwnPropertyNames: Zt, getOwnPropertySymbols: Yt, getPrototypeOf: Jt } = Object, V = globalThis, dt = V.trustedTypes, Ft = dt ? dt.emptyScript : "", Qt = V.reactiveElementPolyfillSupport, O = (s, t) => s, q = { toAttribute(s, t) {
  switch (t) {
    case Boolean:
      s = s ? Ft : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, t) {
  let e = s;
  switch (t) {
    case Boolean:
      e = s !== null;
      break;
    case Number:
      e = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(s);
      } catch {
        e = null;
      }
  }
  return e;
} }, et = (s, t) => !Kt(s, t), $t = { attribute: !0, type: String, converter: q, reflect: !1, useDefault: !1, hasChanged: et };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), V.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let P = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = $t) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && Wt(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: r } = Xt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: n, set(o) {
      const a = n?.call(this);
      r?.call(this, o), this.requestUpdate(t, a, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? $t;
  }
  static _$Ei() {
    if (this.hasOwnProperty(O("elementProperties"))) return;
    const t = Jt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(O("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(O("properties"))) {
      const e = this.properties, i = [...Zt(e), ...Yt(e)];
      for (const n of i) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, n] of e) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const n = this._$Eu(e, i);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) e.unshift(ut(n));
    } else t !== void 0 && e.push(ut(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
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
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Vt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(((t) => t.hostConnected?.()));
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach(((t) => t.hostDisconnected?.()));
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : q).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : q;
      this._$Em = n;
      const a = o.fromAttribute(e, r.type);
      this[n] = a ?? this._$Ej?.get(n) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, i) {
    if (t !== void 0) {
      const n = this.constructor, r = this[t];
      if (i ??= n.getPropertyOptions(t), !((i.hasChanged ?? et)(r, e) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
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
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, r] of i) {
        const { wrapped: o } = r, a = this[n];
        o !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, r, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach(((i) => i.hostUpdate?.())), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach(((e) => e.hostUpdated?.())), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
    this._$Eq &&= this._$Eq.forEach(((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
P.elementStyles = [], P.shadowRootOptions = { mode: "open" }, P[O("elementProperties")] = /* @__PURE__ */ new Map(), P[O("finalized")] = /* @__PURE__ */ new Map(), Qt?.({ ReactiveElement: P }), (V.reactiveElementVersions ??= []).push("2.1.1");
const st = globalThis, z = st.trustedTypes, pt = z ? z.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, it = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, nt = "?" + v, te = `<${nt}>`, S = document, N = () => S.createComment(""), H = (s) => s === null || typeof s != "object" && typeof s != "function", rt = Array.isArray, Tt = (s) => rt(s) || typeof s?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ft = /-->/g, _t = />/g, E = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), yt = /'/g, At = /"/g, Pt = /^(?:script|style|textarea|title)$/i, ot = (s) => (t, ...e) => ({ _$litType$: s, strings: t, values: e }), Ce = ot(1), Ee = ot(2), we = ot(3), f = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), mt = /* @__PURE__ */ new WeakMap(), w = S.createTreeWalker(S, 129);
function xt(s, t) {
  if (!rt(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return pt !== void 0 ? pt.createHTML(t) : t;
}
const Mt = (s, t) => {
  const e = s.length - 1, i = [];
  let n, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = U;
  for (let a = 0; a < e; a++) {
    const h = s[a];
    let l, $, c = -1, p = 0;
    for (; p < h.length && (o.lastIndex = p, $ = o.exec(h), $ !== null); ) p = o.lastIndex, o === U ? $[1] === "!--" ? o = ft : $[1] !== void 0 ? o = _t : $[2] !== void 0 ? (Pt.test($[2]) && (n = RegExp("</" + $[2], "g")), o = E) : $[3] !== void 0 && (o = E) : o === E ? $[0] === ">" ? (o = n ?? U, c = -1) : $[1] === void 0 ? c = -2 : (c = o.lastIndex - $[2].length, l = $[1], o = $[3] === void 0 ? E : $[3] === '"' ? At : yt) : o === At || o === yt ? o = E : o === ft || o === _t ? o = U : (o = E, n = void 0);
    const u = o === E && s[a + 1].startsWith("/>") ? " " : "";
    r += o === U ? h + te : c >= 0 ? (i.push(l), h.slice(0, c) + it + h.slice(c) + v + u) : h + v + (c === -2 ? a : u);
  }
  return [xt(s, r + (s[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class k {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const a = t.length - 1, h = this.parts, [l, $] = Mt(t, e);
    if (this.el = k.createElement(l, i), w.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (n = w.nextNode()) !== null && h.length < a; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const c of n.getAttributeNames()) if (c.endsWith(it)) {
          const p = $[o++], u = n.getAttribute(c).split(v), _ = /([.?@])?(.*)/.exec(p);
          h.push({ type: 1, index: r, name: _[2], strings: u, ctor: _[1] === "." ? Ot : _[1] === "?" ? Rt : _[1] === "@" ? Nt : D }), n.removeAttribute(c);
        } else c.startsWith(v) && (h.push({ type: 6, index: r }), n.removeAttribute(c));
        if (Pt.test(n.tagName)) {
          const c = n.textContent.split(v), p = c.length - 1;
          if (p > 0) {
            n.textContent = z ? z.emptyScript : "";
            for (let u = 0; u < p; u++) n.append(c[u], N()), w.nextNode(), h.push({ type: 2, index: ++r });
            n.append(c[p], N());
          }
        }
      } else if (n.nodeType === 8) if (n.data === nt) h.push({ type: 2, index: r });
      else {
        let c = -1;
        for (; (c = n.data.indexOf(v, c + 1)) !== -1; ) h.push({ type: 7, index: r }), c += v.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = S.createElement("template");
    return i.innerHTML = t, i;
  }
}
function T(s, t, e = s, i) {
  if (t === f) return t;
  let n = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const r = H(t) ? void 0 : t._$litDirective$;
  return n?.constructor !== r && (n?._$AO?.(!1), r === void 0 ? n = void 0 : (n = new r(s), n._$AT(s, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = n : e._$Cl = n), n !== void 0 && (t = T(s, n._$AS(s, t.values), n, i)), t;
}
let Ut = class {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, n = (t?.creationScope ?? S).importNode(e, !0);
    w.currentNode = n;
    let r = w.nextNode(), o = 0, a = 0, h = i[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let l;
        h.type === 2 ? l = new M(r, r.nextSibling, this, t) : h.type === 1 ? l = new h.ctor(r, h.name, h.strings, this, t) : h.type === 6 && (l = new Ht(r, this, t)), this._$AV.push(l), h = i[++a];
      }
      o !== h?.index && (r = w.nextNode(), o++);
    }
    return w.currentNode = S, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
};
class M {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = T(this, t, e), H(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== f && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Tt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && H(this._$AH) ? this._$AA.nextSibling.data = t : this.T(S.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = k.createElement(xt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(e);
    else {
      const r = new Ut(n, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = mt.get(t.strings);
    return e === void 0 && mt.set(t.strings, e = new k(t)), e;
  }
  k(t) {
    rt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const r of t) n === e.length ? e.push(i = new M(this.O(N()), this.O(N()), this, this.options)) : i = e[n], i._$AI(r), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = t.nextSibling;
      t.remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class D {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, r) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(t, e = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = T(this, t, e, 0), o = !H(t) || t !== this._$AH && t !== f, o && (this._$AH = t);
    else {
      const a = t;
      let h, l;
      for (t = r[0], h = 0; h < r.length - 1; h++) l = T(this, a[i + h], e, h), l === f && (l = this._$AH[h]), o ||= !H(l) || l !== this._$AH[h], l === d ? t = d : t !== d && (t += (l ?? "") + r[h + 1]), this._$AH[h] = l;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ot extends D {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Rt extends D {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class Nt extends D {
  constructor(t, e, i, n, r) {
    super(t, e, i, n, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = T(this, t, e, 0) ?? d) === f) return;
    const i = this._$AH, n = t === d && i !== d || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== d && (i === d || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ht {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    T(this, t);
  }
}
const ee = { M: it, P: v, A: nt, C: 1, L: Mt, R: Ut, D: Tt, V: T, I: M, H: D, N: Rt, U: Nt, B: Ot, F: Ht }, se = st.litHtmlPolyfillSupport;
se?.(k, M), (st.litHtmlVersions ??= []).push("3.3.1");
const kt = (s, t, e) => {
  const i = e?.renderBefore ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = e?.renderBefore ?? null;
    i._$litPart$ = n = new M(t.insertBefore(N(), r), r, void 0, e ?? {});
  }
  return n._$AI(s), n;
};
const ht = globalThis;
let B = class extends P {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = kt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return f;
  }
};
B._$litElement$ = !0, B.finalized = !0, ht.litElementHydrateSupport?.({ LitElement: B });
const ie = ht.litElementPolyfillSupport;
ie?.({ LitElement: B });
const Pe = { _$AK: (s, t, e) => {
  s._$AK(t, e);
}, _$AL: (s) => s._$AL };
(ht.litElementVersions ??= []).push("4.2.1");
const xe = !1;
const Me = (s) => (t, e) => {
  e !== void 0 ? e.addInitializer((() => {
    customElements.define(s, t);
  })) : customElements.define(s, t);
};
const ne = { attribute: !0, type: String, converter: q, reflect: !1, hasChanged: et }, re = (s = ne, t, e) => {
  const { kind: i, metadata: n } = e;
  let r = globalThis.litPropertyMetadata.get(n);
  if (r === void 0 && globalThis.litPropertyMetadata.set(n, r = /* @__PURE__ */ new Map()), i === "setter" && ((s = Object.create(s)).wrapped = !0), r.set(e.name, s), i === "accessor") {
    const { name: o } = e;
    return { set(a) {
      const h = t.get.call(this);
      t.set.call(this, a), this.requestUpdate(o, h, s);
    }, init(a) {
      return a !== void 0 && this.C(o, void 0, s, a), a;
    } };
  }
  if (i === "setter") {
    const { name: o } = e;
    return function(a) {
      const h = this[o];
      t.call(this, a), this.requestUpdate(o, h, s);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function oe(s) {
  return (t, e) => typeof e == "object" ? re(s, t, e) : ((i, n, r) => {
    const o = n.hasOwnProperty(r);
    return n.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(n, r) : void 0;
  })(s, t, e);
}
function Ue(s) {
  return oe({ ...s, state: !0, attribute: !1 });
}
function Oe(s) {
  return (t, e) => {
    const i = typeof t == "function" ? t : t[e];
    Object.assign(i, s);
  };
}
const x = (s, t, e) => (e.configurable = !0, e.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(s, t, e), e);
function Re(s, t) {
  return (e, i, n) => {
    const r = (o) => o.renderRoot?.querySelector(s) ?? null;
    if (t) {
      const { get: o, set: a } = typeof i == "object" ? e : n ?? /* @__PURE__ */ (() => {
        const h = /* @__PURE__ */ Symbol();
        return { get() {
          return this[h];
        }, set(l) {
          this[h] = l;
        } };
      })();
      return x(e, i, { get() {
        let h = o.call(this);
        return h === void 0 && (h = r(this), (h !== null || this.hasUpdated) && a.call(this, h)), h;
      } });
    }
    return x(e, i, { get() {
      return r(this);
    } });
  };
}
let he;
function Ne(s) {
  return (t, e) => x(t, e, { get() {
    return (this.renderRoot ?? (he ??= document.createDocumentFragment())).querySelectorAll(s);
  } });
}
function He(s) {
  return (t, e) => x(t, e, { async get() {
    return await this.updateComplete, this.renderRoot?.querySelector(s) ?? null;
  } });
}
function ke(s) {
  return (t, e) => {
    const { slot: i, selector: n } = s ?? {}, r = "slot" + (i ? `[name=${i}]` : ":not([name])");
    return x(t, e, { get() {
      const o = this.renderRoot?.querySelector(r), a = o?.assignedElements(s) ?? [];
      return n === void 0 ? a : a.filter(((h) => h.matches(n)));
    } });
  };
}
function Le(s) {
  return (t, e) => {
    const { slot: i } = s ?? {}, n = "slot" + (i ? `[name=${i}]` : ":not([name])");
    return x(t, e, { get() {
      return this.renderRoot?.querySelector(n)?.assignedNodes(s) ?? [];
    } });
  };
}
const { I: ae } = ee, ce = (s) => s === null || typeof s != "object" && typeof s != "function", gt = (s, t) => s?._$litType$ !== void 0, le = (s) => s?._$litType$?.h != null, Lt = (s) => s.strings === void 0, vt = () => document.createComment(""), C = (s, t, e) => {
  const i = s._$AA.parentNode, n = t === void 0 ? s._$AB : t._$AA;
  if (e === void 0) {
    const r = i.insertBefore(vt(), n), o = i.insertBefore(vt(), n);
    e = new ae(r, o, s, s.options);
  } else {
    const r = e._$AB.nextSibling, o = e._$AM, a = o !== s;
    if (a) {
      let h;
      e._$AQ?.(s), e._$AM = s, e._$AP !== void 0 && (h = s._$AU) !== o._$AU && e._$AP(h);
    }
    if (r !== n || a) {
      let h = e._$AA;
      for (; h !== r; ) {
        const l = h.nextSibling;
        i.insertBefore(h, n), h = l;
      }
    }
  }
  return e;
}, b = (s, t, e = s) => (s._$AI(t, e), s), ue = {}, L = (s, t = ue) => s._$AH = t, Y = (s) => s._$AH, X = (s) => {
  s._$AR(), s._$AA.remove();
}, It = (s) => {
  s._$AR();
};
const A = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, y = (s) => (...t) => ({ _$litDirective$: s, values: t });
let m = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
const R = (s, t) => {
  const e = s._$AN;
  if (e === void 0) return !1;
  for (const i of e) i._$AO?.(t, !1), R(i, t);
  return !0;
}, G = (s) => {
  let t, e;
  do {
    if ((t = s._$AM) === void 0) break;
    e = t._$AN, e.delete(s), s = t;
  } while (e?.size === 0);
}, Dt = (s) => {
  for (let t; t = s._$AM; s = t) {
    let e = t._$AN;
    if (e === void 0) t._$AN = e = /* @__PURE__ */ new Set();
    else if (e.has(s)) break;
    e.add(s), pe(t);
  }
};
function de(s) {
  this._$AN !== void 0 ? (G(this), this._$AM = s, Dt(this)) : this._$AM = s;
}
function $e(s, t = !1, e = 0) {
  const i = this._$AH, n = this._$AN;
  if (n !== void 0 && n.size !== 0) if (t) if (Array.isArray(i)) for (let r = e; r < i.length; r++) R(i[r], !1), G(i[r]);
  else i != null && (R(i, !1), G(i));
  else R(this, s);
}
const pe = (s) => {
  s.type == A.CHILD && (s._$AP ??= $e, s._$AQ ??= de);
};
class at extends m {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(t, e, i) {
    super._$AT(t, e, i), Dt(this), this.isConnected = t._$AU;
  }
  _$AO(t, e = !0) {
    t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), e && (R(this, t), G(this));
  }
  setValue(t) {
    if (Lt(this._$Ct)) this._$Ct._$AI(t, this);
    else {
      const e = [...this._$Ct._$AH];
      e[this._$Ci] = t, this._$Ct._$AI(e, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
}
const fe = async (s, t) => {
  for await (const e of s) if (await t(e) === !1) return;
};
class jt {
  constructor(t) {
    this.G = t;
  }
  disconnect() {
    this.G = void 0;
  }
  reconnect(t) {
    this.G = t;
  }
  deref() {
    return this.G;
  }
}
let Bt = class {
  constructor() {
    this.Y = void 0, this.Z = void 0;
  }
  get() {
    return this.Y;
  }
  pause() {
    this.Y ??= new Promise(((t) => this.Z = t));
  }
  resume() {
    this.Z?.(), this.Y = this.Z = void 0;
  }
};
let qt = class extends at {
  constructor() {
    super(...arguments), this._$CK = new jt(this), this._$CX = new Bt();
  }
  render(t, e) {
    return f;
  }
  update(t, [e, i]) {
    if (this.isConnected || this.disconnected(), e === this._$CJ) return f;
    this._$CJ = e;
    let n = 0;
    const { _$CK: r, _$CX: o } = this;
    return fe(e, (async (a) => {
      for (; o.get(); ) await o.get();
      const h = r.deref();
      if (h !== void 0) {
        if (h._$CJ !== e) return !1;
        i !== void 0 && (a = i(a, n)), h.commitValue(a, n), n++;
      }
      return !0;
    })), f;
  }
  commitValue(t, e) {
    this.setValue(t);
  }
  disconnected() {
    this._$CK.disconnect(), this._$CX.pause();
  }
  reconnected() {
    this._$CK.reconnect(this), this._$CX.resume();
  }
};
const Be = y(qt);
const qe = y(class extends qt {
  constructor(s) {
    if (super(s), s.type !== A.CHILD) throw Error("asyncAppend can only be used in child expressions");
  }
  update(s, t) {
    return this._$Ctt = s, super.update(s, t);
  }
  commitValue(s, t) {
    t === 0 && It(this._$Ctt);
    const e = C(this._$Ctt);
    b(e, s);
  }
});
const bt = (s) => le(s) ? s._$litType$.h : s.strings, ze = y(class extends m {
  constructor(s) {
    super(s), this.et = /* @__PURE__ */ new WeakMap();
  }
  render(s) {
    return [s];
  }
  update(s, [t]) {
    const e = gt(this.it) ? bt(this.it) : null, i = gt(t) ? bt(t) : null;
    if (e !== null && (i === null || e !== i)) {
      const n = Y(s).pop();
      let r = this.et.get(e);
      if (r === void 0) {
        const o = document.createDocumentFragment();
        r = kt(d, o), r.setConnected(!1), this.et.set(e, r);
      }
      L(r, [n]), C(r, void 0, n);
    }
    if (i !== null) {
      if (e === null || e !== i) {
        const n = this.et.get(i);
        if (n !== void 0) {
          const r = Y(n).pop();
          It(s), C(s, void 0, r), L(s, [r]);
        }
      }
      this.it = t;
    } else this.it = void 0;
    return this.render(t);
  }
});
const Ge = (s, t, e) => {
  for (const i of t) if (i[0] === s) return (0, i[1])();
  return e?.();
};
const Ve = y(class extends m {
  constructor(s) {
    if (super(s), s.type !== A.ATTRIBUTE || s.name !== "class" || s.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(s) {
    return " " + Object.keys(s).filter(((t) => s[t])).join(" ") + " ";
  }
  update(s, [t]) {
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), s.strings !== void 0 && (this.nt = new Set(s.strings.join(" ").split(/\s/).filter(((i) => i !== ""))));
      for (const i in t) t[i] && !this.nt?.has(i) && this.st.add(i);
      return this.render(t);
    }
    const e = s.element.classList;
    for (const i of this.st) i in t || (e.remove(i), this.st.delete(i));
    for (const i in t) {
      const n = !!t[i];
      n === this.st.has(i) || this.nt?.has(i) || (n ? (e.add(i), this.st.add(i)) : (e.remove(i), this.st.delete(i)));
    }
    return f;
  }
});
const _e = {}, Ke = y(class extends m {
  constructor() {
    super(...arguments), this.ot = _e;
  }
  render(s, t) {
    return t();
  }
  update(s, [t, e]) {
    if (Array.isArray(t)) {
      if (Array.isArray(this.ot) && this.ot.length === t.length && t.every(((i, n) => i === this.ot[n]))) return f;
    } else if (this.ot === t) return f;
    return this.ot = Array.isArray(t) ? Array.from(t) : t, this.render(t, e);
  }
});
const We = (s) => s ?? d;
function* Xe(s, t) {
  const e = typeof t == "function";
  if (s !== void 0) {
    let i = -1;
    for (const n of s) i > -1 && (yield e ? t(i) : t), i++, yield n;
  }
}
const Ze = y(class extends m {
  constructor() {
    super(...arguments), this.key = d;
  }
  render(s, t) {
    return this.key = s, t;
  }
  update(s, [t, e]) {
    return t !== this.key && (L(s), this.key = t), e;
  }
});
const Ye = y(class extends m {
  constructor(s) {
    if (super(s), s.type !== A.PROPERTY && s.type !== A.ATTRIBUTE && s.type !== A.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Lt(s)) throw Error("`live` bindings can only contain a single expression");
  }
  render(s) {
    return s;
  }
  update(s, [t]) {
    if (t === f || t === d) return t;
    const e = s.element, i = s.name;
    if (s.type === A.PROPERTY) {
      if (t === e[i]) return f;
    } else if (s.type === A.BOOLEAN_ATTRIBUTE) {
      if (!!t === e.hasAttribute(i)) return f;
    } else if (s.type === A.ATTRIBUTE && e.getAttribute(i) === t + "") return f;
    return L(s), t;
  }
});
function* Je(s, t) {
  if (s !== void 0) {
    let e = 0;
    for (const i of s) yield t(i, e++);
  }
}
function* Fe(s, t, e = 1) {
  const i = t === void 0 ? 0 : s;
  t ??= s;
  for (let n = i; e > 0 ? n < t : t < n; n += e) yield n;
}
const Qe = () => new ye();
let ye = class {
};
const Z = /* @__PURE__ */ new WeakMap(), es = y(class extends at {
  render(s) {
    return d;
  }
  update(s, [t]) {
    const e = t !== this.G;
    return e && this.G !== void 0 && this.rt(void 0), (e || this.lt !== this.ct) && (this.G = t, this.ht = s.options?.host, this.rt(this.ct = s.element)), d;
  }
  rt(s) {
    if (this.isConnected || (s = void 0), typeof this.G == "function") {
      const t = this.ht ?? globalThis;
      let e = Z.get(t);
      e === void 0 && (e = /* @__PURE__ */ new WeakMap(), Z.set(t, e)), e.get(this.G) !== void 0 && this.G.call(this.ht, void 0), e.set(this.G, s), s !== void 0 && this.G.call(this.ht, s);
    } else this.G.value = s;
  }
  get lt() {
    return typeof this.G == "function" ? Z.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
  }
  disconnected() {
    this.lt === this.ct && this.rt(void 0);
  }
  reconnected() {
    this.rt(this.ct);
  }
});
const Ct = (s, t, e) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = t; n <= e; n++) i.set(s[n], n);
  return i;
}, ss = y(class extends m {
  constructor(s) {
    if (super(s), s.type !== A.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(s, t, e) {
    let i;
    e === void 0 ? e = t : t !== void 0 && (i = t);
    const n = [], r = [];
    let o = 0;
    for (const a of s) n[o] = i ? i(a, o) : o, r[o] = e(a, o), o++;
    return { values: r, keys: n };
  }
  render(s, t, e) {
    return this.dt(s, t, e).values;
  }
  update(s, [t, e, i]) {
    const n = Y(s), { values: r, keys: o } = this.dt(t, e, i);
    if (!Array.isArray(n)) return this.ut = o, r;
    const a = this.ut ??= [], h = [];
    let l, $, c = 0, p = n.length - 1, u = 0, _ = r.length - 1;
    for (; c <= p && u <= _; ) if (n[c] === null) c++;
    else if (n[p] === null) p--;
    else if (a[c] === o[u]) h[u] = b(n[c], r[u]), c++, u++;
    else if (a[p] === o[_]) h[_] = b(n[p], r[_]), p--, _--;
    else if (a[c] === o[_]) h[_] = b(n[c], r[_]), C(s, h[_ + 1], n[c]), c++, _--;
    else if (a[p] === o[u]) h[u] = b(n[p], r[u]), C(s, n[c], n[p]), p--, u++;
    else if (l === void 0 && (l = Ct(o, u, _), $ = Ct(a, c, p)), l.has(a[c])) if (l.has(a[p])) {
      const g = $.get(o[u]), K = g !== void 0 ? n[g] : null;
      if (K === null) {
        const ct = C(s, n[c]);
        b(ct, r[u]), h[u] = ct;
      } else h[u] = b(K, r[u]), C(s, n[c], K), n[g] = null;
      u++;
    } else X(n[p]), p--;
    else X(n[c]), c++;
    for (; u <= _; ) {
      const g = C(s, h[_ + 1]);
      b(g, r[u]), h[u++] = g;
    }
    for (; c <= p; ) {
      const g = n[c++];
      g !== null && X(g);
    }
    return this.ut = o, L(s, h), f;
  }
});
const zt = "important", Ae = " !" + zt, is = y(class extends m {
  constructor(s) {
    if (super(s), s.type !== A.ATTRIBUTE || s.name !== "style" || s.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(s) {
    return Object.keys(s).reduce(((t, e) => {
      const i = s[e];
      return i == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
    }), "");
  }
  update(s, [t]) {
    const { style: e } = s.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const i of this.ft) t[i] == null && (this.ft.delete(i), i.includes("-") ? e.removeProperty(i) : e[i] = null);
    for (const i in t) {
      const n = t[i];
      if (n != null) {
        this.ft.add(i);
        const r = typeof n == "string" && n.endsWith(Ae);
        i.includes("-") || r ? e.setProperty(i, r ? n.slice(0, -11) : n, r ? zt : "") : e[i] = n;
      }
    }
    return f;
  }
});
const ns = y(class extends m {
  constructor(s) {
    if (super(s), s.type !== A.CHILD) throw Error("templateContent can only be used in child bindings");
  }
  render(s) {
    return this.vt === s ? f : (this.vt = s, document.importNode(s.content, !0));
  }
});
let I = class extends m {
  constructor(t) {
    if (super(t), this.it = d, t.type !== A.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === d || t == null) return this._t = void 0, this.it = t;
    if (t === f) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
};
I.directiveName = "unsafeHTML", I.resultType = 1;
const os = y(I);
class J extends I {
}
J.directiveName = "unsafeMath", J.resultType = 3;
const hs = y(J);
class F extends I {
}
F.directiveName = "unsafeSVG", F.resultType = 2;
const as = y(F);
const Et = (s) => !ce(s) && typeof s.then == "function", wt = 1073741823;
class me extends at {
  constructor() {
    super(...arguments), this._$Cwt = wt, this._$Cbt = [], this._$CK = new jt(this), this._$CX = new Bt();
  }
  render(...t) {
    return t.find(((e) => !Et(e))) ?? f;
  }
  update(t, e) {
    const i = this._$Cbt;
    let n = i.length;
    this._$Cbt = e;
    const r = this._$CK, o = this._$CX;
    this.isConnected || this.disconnected();
    for (let a = 0; a < e.length && !(a > this._$Cwt); a++) {
      const h = e[a];
      if (!Et(h)) return this._$Cwt = a, h;
      a < n && h === i[a] || (this._$Cwt = wt, n = 0, Promise.resolve(h).then((async (l) => {
        for (; o.get(); ) await o.get();
        const $ = r.deref();
        if ($ !== void 0) {
          const c = $._$Cbt.indexOf(h);
          c > -1 && c < $._$Cwt && ($._$Cwt = c, $.setValue(l));
        }
      })));
    }
    return f;
  }
  disconnected() {
    this._$CK.disconnect(), this._$CX.pause();
  }
  reconnected() {
    this._$CK.reconnect(this), this._$CX.resume();
  }
}
const cs = y(me);
function ls(s, t, e) {
  return s ? t(s) : e?.(s);
}
export {
  at as AsyncDirective,
  qt as AsyncReplaceDirective,
  St as CSSResult,
  B as LitElement,
  P as ReactiveElement,
  I as UnsafeHTMLDirective,
  me as UntilDirective,
  Pe as _$LE,
  ee as _$LH,
  Vt as adoptStyles,
  qe as asyncAppend,
  Be as asyncReplace,
  ze as cache,
  Ge as choose,
  Ve as classMap,
  Qe as createRef,
  ve as css,
  Me as customElement,
  q as defaultConverter,
  y as directive,
  Oe as eventOptions,
  ut as getCompatibleStyle,
  Ke as guard,
  Ce as html,
  We as ifDefined,
  xe as isServer,
  Xe as join,
  Ze as keyed,
  Ye as live,
  Je as map,
  we as mathml,
  f as noChange,
  et as notEqual,
  d as nothing,
  oe as property,
  Re as query,
  Ne as queryAll,
  ke as queryAssignedElements,
  Le as queryAssignedNodes,
  He as queryAsync,
  Fe as range,
  es as ref,
  kt as render,
  ss as repeat,
  re as standardProperty,
  Ue as state,
  is as styleMap,
  Q as supportsAdoptingStyleSheets,
  Ee as svg,
  ns as templateContent,
  Gt as unsafeCSS,
  os as unsafeHTML,
  hs as unsafeMathML,
  as as unsafeSVG,
  cs as until,
  ls as when
};
//# sourceMappingURL=index.js.map

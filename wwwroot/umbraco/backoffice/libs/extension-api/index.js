import { UmbControllerBase as y } from "@umbraco-cms/backoffice/class-api";
import { jsonStringComparison as O, UmbBasicState as b } from "@umbraco-cms/backoffice/observable-api";
import { ManifestService as E } from "@umbraco-cms/backoffice/external/backend-api";
import { tryExecute as _ } from "@umbraco-cms/backoffice/resources";
import { UMB_SERVER_CONTEXT as I } from "@umbraco-cms/backoffice/server";
import { ReplaySubject as U, map as f, distinctUntilChanged as u, switchMap as B, of as $, combineLatest as g } from "@umbraco-cms/backoffice/external/rxjs";
async function M(s) {
  const t = typeof s;
  if (t === "function") {
    if (s.prototype)
      return s;
    {
      const i = await s();
      if (typeof i == "object" && i != null) {
        const e = ("api" in i ? i.api : void 0) || ("default" in i ? i.default : void 0);
        if (e && typeof e == "function")
          return e;
      }
    }
  } else if (t === "string") {
    const i = await import(
      /* @vite-ignore */
      s
    );
    if (i && typeof i == "object") {
      const e = ("api" in i ? i.api : void 0) || ("default" in i ? i.default : void 0);
      if (e && typeof e == "function")
        return e;
    }
  } else if (t === "object" && s !== null) {
    const i = s, e = ("api" in i ? i.api : void 0) || ("default" in i ? i.default : void 0);
    if (e && typeof e == "function")
      return e;
  }
}
async function T(s, t, i, e) {
  const n = t.api ?? t.js ?? e;
  if (!n) {
    console.error(
      `-- Extension of alias "${t.alias}" did not succeed creating an API class instance, missing a JavaScript file via the 'api' or 'js' property, using either an 'api' or 'default' export.`,
      t
    );
    return;
  }
  const o = await M(n);
  if (o) {
    const r = (typeof i == "function" ? i(t) : i) ?? [];
    return new o(s, ...r);
  }
  console.error(
    `-- Extension of alias "${t.alias}" did not succeed instantiating an API class instance via the extension manifest 'api' or 'js' property, using either an 'api' or 'default' export.`,
    t
  );
}
async function V(s) {
  const t = typeof s;
  if (t === "function") {
    if (s.prototype)
      return s;
    {
      const i = await s();
      if (typeof i == "object" && i !== null) {
        const e = ("element" in i ? i.element : void 0) || ("default" in i ? i.default : void 0);
        if (e && typeof e == "function")
          return e;
      }
    }
  } else if (t === "string") {
    const i = await import(
      /* @vite-ignore */
      s
    );
    if (i && typeof i == "object") {
      const e = ("element" in i ? i.element : void 0) || ("default" in i ? i.default : void 0);
      if (e && typeof e == "function")
        return e;
    }
  } else if (t === "object" && s !== null) {
    const i = s, e = ("element" in i ? i.element : void 0) || ("default" in i ? i.default : void 0);
    if (e && typeof e == "function")
      return e;
  }
}
async function N(s, t, i, e) {
  const n = s.api ?? s.js ?? e;
  if (!n)
    return console.error(
      `-- Extension of alias "${s.alias}" did not succeed creating an api class instance, missing a JavaScript file via the 'api' or 'js' property, using either a 'api' or 'default'(not supported on the JS property) export`,
      s
    ), {};
  const o = M(n);
  let r, h;
  const a = s.element ?? s.js;
  if (a) {
    const l = V(a), c = await Promise.all([o, l]);
    r = c[0];
    const d = c[1];
    d ? h = new d() : console.error(
      `-- Extension of alias "${s.alias}" did not succeed creating an element class instance via the extension manifest property 'element' or 'js', using either a 'element' or 'default'(not supported on the JS property) export`,
      s
    );
  } else
    r = await o;
  if (!h && s.elementName && (h = document.createElement(s.elementName)), !h && i && (h = document.createElement(i)), h && r) {
    const l = (typeof t == "function" ? t(s) : t) ?? [], c = new r(h, ...l);
    return { element: h, api: c };
  }
  return console.error(
    !h && r ? a ? `-- Extension of alias "${s.alias}" did not succeed creating an Element with Api, Api was created but the imported Element JS file did not export a 'element' or 'default'. Alternatively define the 'elementName' in the manifest.` : `-- Extension of alias "${s.alias}" did not succeed creating an Element with Api, Api was created but the Element was missing a JavaScript file via the 'element' or the 'js' property. Alternatively define a Element Name in 'elementName' in the manifest.` : h && !r ? n ? `-- Extension of alias "${s.alias}" did not succeed creating an Element with Api, Element was created but the imported Api JS file did not export a 'api' or 'default'.` : `-- Extension of alias "${s.alias}" did not succeed creating an Element with Api, Element was created but the Api is missing a JavaScript file via the 'api' or 'js' property.` : `-- Extension of alias "${s.alias}" did not succeed creating an Element with Api, neither an Element or Api was created, missing one or two JavaScript files via the 'element' and 'api' or the 'js' property or with just 'api' and the Element Name in 'elementName' in the manifest.`,
    s
  ), {};
}
async function z(s, t) {
  const i = s.element ?? s.js;
  if (i) {
    const e = await V(i);
    if (e)
      return new e();
    s.elementName || console.error(
      `-- Extension of alias "${s.alias}" did not succeed creating an element class instance via the extension manifest property '${i}'. The imported Element JS file did not export a 'element' or 'default'. Alternatively define the 'elementName' in the manifest.`,
      s
    );
  }
  if (s.elementName)
    return document.createElement(s.elementName);
  if (t)
    return document.createElement(t);
  console.error(
    `-- Extension of alias "${s.alias}" did not succeed creating an Element, missing a JavaScript file via the 'element' or 'js' property. Alternatively define a Element Name in 'elementName' in the manifest.`,
    s
  );
}
function tt(s) {
  return s !== null && typeof s == "object" && "onInit" in s;
}
function it(s) {
  return s !== null && typeof s == "object" && "onUnload" in s;
}
async function et(s) {
  const t = typeof s;
  if (t === "function") {
    const i = await s();
    if (typeof i == "object" && i != null) {
      const e = ("css" in i ? i.css : void 0) || ("default" in i ? i.default : void 0);
      if (e && typeof e == "string")
        return e;
    }
  } else if (t === "string") {
    const i = await import(
      /* @vite-ignore */
      s
    );
    if (typeof i == "object" && i != null) {
      const e = ("css" in i ? i.css : void 0) || ("default" in i ? i.default : void 0);
      if (e && typeof e == "string")
        return e;
    }
  }
}
async function C(s) {
  if (typeof s == "function") {
    const t = await s();
    if (typeof t == "object" && t != null)
      return t;
  } else if (typeof s == "string") {
    const t = await import(
      /* @vite-ignore */
      s
    );
    if (typeof t == "object" && t != null)
      return t;
  } else if (typeof s == "object" && s != null)
    return s;
}
const w = /* @__PURE__ */ Symbol(), K = /* @__PURE__ */ Symbol();
class x extends y {
  constructor(t, i, e, n, o) {
    super(t, e + "_" + n), this.#t = [], this.#a = [], this.#s = [], this.hasConditions = async () => (await this.#i.asPromise(), (this.#o?.conditions ?? []).length > 0), this.#d = (r) => {
      r.forEach(this.#u);
    }, this.#u = async (r) => {
      if (!this.#o) return;
      const a = (this.#o.conditions ?? []).filter(
        (d) => d.alias === r.alias
      ), l = await Promise.all(
        a.map((d) => this.#g(r, d))
      );
      if (!this.#e) {
        l.forEach((d) => d?.destroy());
        return;
      }
      const c = this.#s.length;
      l.filter((d) => d !== void 0).forEach((d) => {
        this.#s.find((S) => S.config === d?.config) ? d?.destroy() : this.#s.push(d);
      }), c !== this.#s.length && this.#f();
    }, this.#f = async () => {
      if (this.#o === void 0)
        return;
      let r = this.#r ?? !1;
      const h = this.#m() && this.#s.some((a) => a.permitted === !1) === !1;
      if (this._isConditionsPositive = h, h === !0) {
        if (this.#r !== !0) {
          const a = await this._conditionsAreGood();
          if (a === !1 || this._isConditionsPositive === !1) {
            this._conditionsAreBad();
            return;
          }
          r = this.#r ?? !1, this.#r = a;
        }
      } else if (this.#r !== !1) {
        if (await this._conditionsAreBad(), this._isConditionsPositive === !0)
          return;
        r = this.#r ?? !1, this.#r = !1;
      }
      r !== this.#r && this.#r !== void 0 && (this.#r === !0 && (this.#t.forEach((a) => a()), this.#t = []), this.#h?.(this.#r, this));
    }, this.#e = i, this.#n = n, this.#h = o;
  }
  #t;
  #i;
  #e;
  #n;
  #a;
  #o;
  #s;
  #h;
  #r;
  get weight() {
    return this.#o?.weight ?? 0;
  }
  get permitted() {
    return this.#r ?? !1;
  }
  get manifest() {
    return this.#o;
  }
  get alias() {
    return this.#n;
  }
  get overwrites() {
    return this.#a;
  }
  _init() {
    this.#i = this.observe(
      this.#e.byAlias(this.#n),
      (t) => {
        t ? (t.overwrites && (typeof t.overwrites == "string" ? this.#a = [t.overwrites] : Array.isArray(t.overwrites) && (this.#a = t.overwrites)), this.#l(t)) : (this.#o = void 0, this.#p(), this.#a = [], this.#c());
      },
      K
    );
  }
  asPromise() {
    return new Promise((t) => {
      this.#r === !0 ? t() : this.#t.push(t);
    });
  }
  #c() {
    this.#s === void 0 || this.#s.length === 0 || (this.#s.forEach((t) => t.destroy()), this.#s = [], this.removeUmbControllerByAlias(w));
  }
  #l(t) {
    const i = t.conditions ?? [], e = this.#o;
    this.#o = t;
    const n = i.map((r) => r.alias).filter((r, h, a) => a.indexOf(r) === h), o = this.#s.length;
    this.#s = this.#s.filter((r) => {
      const h = i.find((a) => a === r.config);
      return h || r.destroy(), h;
    }), i.length > 0 ? this.observe(
      this.#e.byTypeAndAliases("condition", n),
      this.#d,
      w
    ) : this.removeUmbControllerByAlias(w), this.#r ? o === this.#s.length && o === i.length && O(e, t) === !1 && this.#h?.(this.#r, this) : this.#f();
  }
  #d;
  #u;
  async #g(t, i) {
    if (!this.#s.find((n) => n.config === i)) {
      const n = await T(this, t, [
        {
          manifest: t,
          config: i,
          onChange: this.#f
        }
      ]);
      if (n)
        return n;
    }
  }
  #m() {
    return this.#o !== void 0 && this.#s.length === (this.#o.conditions ?? []).length;
  }
  #f;
  equal(t) {
    return t?.manifest === this.#o;
  }
  /*
  public hostConnected(): void {
  	super.hostConnected();
  	// Should not be nesecary as conditions would be reactive to connectedCallback, as they will use consumeContext. [NL]
  	//this.#onConditionsChangedCallback();
  }
  */
  /*
  public override hostDisconnected(): void {
  	super.hostDisconnected();
  	this._isConditionsPositive = false;
  	if (this.#isPermitted === true) {
  		this._conditionsAreBad();
  		this.#isPermitted = false;
  		this.#onPermissionChanged?.(false, this as unknown as SubClassType);
  	}
  }
  */
  #p() {
    this.#r === !0 && (this.#r = void 0, this._conditionsAreBad(), this.#h?.(!1, this));
  }
  destroy() {
    this.#e && (this.#o = void 0, this.#t = [], this.#p(), this.#r = void 0, this._isConditionsPositive = !1, this.#a = [], this.#c(), this.#h = void 0, this.#e = void 0, super.destroy());
  }
}
class v extends y {
  constructor(t, i, e, n, o, r, h = {}) {
    super(t, r ?? "extensionsInitializer_" + (Array.isArray(e) ? e.join("_") : e)), this.#t = [], this.#a = !1, this._extensions = [], this.#s = [], this.#c = (a) => {
      if (!a) {
        this._extensions.forEach((l) => {
          l.destroy();
        }), this._extensions.length = 0, this.#s.length = 0;
        return;
      }
      a.length === 0 && this.#h === void 0 && (this.#h = [], this.#o?.(this.#h)), this._extensions = this._extensions.filter((l) => a.find((c) => c.alias === l.alias) ? !0 : (l.destroy(), !1)), a.forEach((l) => {
        this._extensions.find((d) => d.alias === l.alias) || this._extensions.push(this._createController(l));
      });
    }, this._extensionChanged = (a, l) => {
      let c = !1;
      const d = this.#s?.indexOf(l);
      a ? d === -1 && (this.#s.push(l), c = !0) : d >= 0 && (this.#s.splice(d, 1), c = !0), c && (this.#r || (this.#r = requestAnimationFrame(this.#l)));
    }, this.#l = () => {
      if (this.#r = void 0, this.#s === void 0) return;
      let a = [...this.#s];
      this.#s.forEach((l) => {
        l.overwrites.length > 0 && l.overwrites.forEach((c) => {
          this.#d(a, c);
        });
      }), a.sort((l, c) => c.weight - l.weight), this.#a && a.length > 1 && (a = [a[0]]), this.#h = a, this.#h.length > 0 && (this.#t.forEach((l) => l()), this.#t = []), this.#o?.(this.#h);
    }, this.#i = i, this.#e = e, this.#n = n, this.#o = o, this.#a = h.single ?? !1;
  }
  #t;
  #i;
  #e;
  #n;
  #a;
  #o;
  #s;
  #h;
  #r;
  asPromise() {
    return new Promise((t) => {
      this.#s.length > 0 ? t() : this.#t.push(t);
    });
  }
  _init() {
    let t;
    Array.isArray(this.#e) ? this.#n ? t = this.#i.byTypesAndFilter(this.#e, this.#n) : t = this.#i.byTypes(this.#e) : this.#n ? t = this.#i.byTypeAndFilter(
      this.#e,
      this.#n
    ) : t = this.#i.byType(this.#e), this.observe(t, this.#c, "_observeManifests");
  }
  #c;
  #l;
  #d(t, i) {
    const e = t.findIndex((n) => n.alias === i);
    if (e !== -1) {
      const n = t[e];
      t.splice(e, 1), n.overwrites.length > 0 && n.overwrites.forEach((o) => {
        this.#d(t, o);
      });
    }
  }
  hostDisconnected() {
    super.hostDisconnected(), this.#r && (cancelAnimationFrame(this.#r), this.#l());
  }
  destroy() {
    if (!this.#i) return;
    const t = this.#h?.length ?? 0;
    this._extensions.forEach((i) => i.destroy()), this._extensions = void 0, this.#s = void 0, this.#h = void 0, this.#r && (cancelAnimationFrame(this.#r), this.#r = void 0), t > 0 && this.#o?.([]), this.#t.length = 0, this.#n = void 0, this.#o = void 0, this.#i = void 0, super.destroy();
  }
}
class R extends x {
  #t;
  #i;
  /**
   * The api that is created for this extension.
   * @readonly
   * @type {(class | undefined)}
   */
  get api() {
    return this.#t;
  }
  /**
   * The props that are passed to the class.
   * @type {Record<string, any>}
   * @memberof UmbExtensionApiController
   * @example
   * ```ts
   * const controller = new UmbExtensionApiController(host, extensionRegistry, alias, [], onPermissionChanged);
   * controller.props = { foo: 'bar' };
   * ```
   * Is equivalent to:
   * ```ts
   * controller.component.foo = 'bar';
   * ```
   */
  /*
  #properties?: Record<string, unknown>;
  get properties() {
  	return this.#properties;
  }
  set properties(newVal) {
  	this.#properties = newVal;
  	// TODO: we could optimize this so we only re-set the changed props.
  	this.#assignProperties();
  }
  */
  constructor(t, i, e, n, o) {
    super(t, i, "extApi_", e, o), this.#i = n, this._init();
  }
  /*
  	#assignProperties = () => {
  		if (!this._api || !this.#properties) return;
  
  		// TODO: we could optimize this so we only re-set the updated props.
  		Object.keys(this.#properties).forEach((key) => {
  			(this._api as any)[key] = this.#properties![key];
  		});
  	};
  	*/
  async _conditionsAreGood() {
    const t = this.manifest, i = await T(
      this._host,
      t,
      this.#i
    );
    return this._isConditionsPositive ? (this.#t = i, this.#t ? (this.#t.manifest = t, !0) : (console.warn("Manifest did not provide any useful data for a api class to construct."), !1)) : !1;
  }
  async _conditionsAreBad() {
    this.#t && ("destroy" in this.#t && this.#t.destroy(), this.#t = void 0);
  }
  destroy() {
    super.destroy(), this.#i = void 0;
  }
}
class st extends v {
  //
  #t;
  /*
  	#props?: Record<string, unknown>;
  
  	public get properties() {
  		return this.#props;
  	}
  	public set properties(props: Record<string, unknown> | undefined) {
  		this.#props = props;
  		this._extensions.forEach((controller) => {
  			controller.properties = props;
  		});
  	}
  	*/
  #i;
  constructor(t, i, e, n, o, r, h, a) {
    super(t, i, e, o, r, h, a), this.#t = i, this.#i = n, this._init();
  }
  _createController(t) {
    return new R(
      this,
      this.#t,
      t.alias,
      this.#i,
      this._extensionChanged
    );
  }
  destroy() {
    super.destroy(), this.#i = void 0, this.#t = void 0;
  }
}
class J extends x {
  #t;
  #i;
  /**
   * The component that is created for this extension.
   * @readonly
   * @type {(HTMLElement | undefined)}
   */
  get component() {
    return this.#i;
  }
  /**
   * The props that are passed to the component.
   * @type {Record<string, any>}
   * @memberof UmbElementExtensionController
   * @example
   * ```ts
   * const controller = new UmbElementExtensionController(host, extensionRegistry, alias, onPermissionChanged);
   * controller.props = { foo: 'bar' };
   * ```
   * Is equivalent to:
   * ```ts
   * controller.component.foo = 'bar';
   * ```
   */
  #e;
  get properties() {
    return this.#e;
  }
  set properties(t) {
    this.#e = t, this.#n();
  }
  constructor(t, i, e, n, o) {
    super(t, i, "extElement_", e, n), this.#t = o, this._init();
  }
  #n = () => {
    !this.#i || !this.#e || Object.keys(this.#e).forEach((t) => {
      this.#i[t] = this.#e[t];
    });
  };
  async _conditionsAreGood() {
    const t = this.manifest, i = await z(t, this.#t);
    return this._isConditionsPositive ? (this.#i = i, this.#i ? (this.#n(), this.#i.manifest = t, !0) : (console.warn("Manifest did not provide any useful data for a web component to be created."), !1)) : !1;
  }
  async _conditionsAreBad() {
    this.#i && ("destroy" in this.#i && this.#i.destroy(), this.#i = void 0);
  }
  destroy() {
    super.destroy(), this.#e = void 0;
  }
}
class nt extends v {
  //
  #t;
  #i;
  #e;
  get properties() {
    return this.#e;
  }
  set properties(t) {
    this.#e = t, this._extensions.forEach((i) => {
      i.properties = t;
    });
  }
  constructor(t, i, e, n, o, r, h, a) {
    super(t, i, e, n, o, r, a), this.#t = i, this.#i = h, this._init();
  }
  _createController(t) {
    const i = new J(
      this,
      this.#t,
      t.alias,
      this._extensionChanged,
      this.#i
    );
    return i.properties = this.#e, i;
  }
  destroy() {
    super.destroy(), this.#e = void 0, this.#t = void 0;
  }
}
class W extends x {
  constructor(t, i, e, n) {
    super(t, i, "extManifest_", e, n), this._init();
  }
  async _conditionsAreGood() {
    return !0;
  }
  async _conditionsAreBad() {
  }
}
class ot extends v {
  //
  #t;
  constructor(t, i, e, n, o, r, h) {
    super(t, i, e, n, o, r, h), this.#t = i, this._init();
  }
  _createController(t) {
    return new W(
      this,
      this.#t,
      t.alias,
      this._extensionChanged
    );
  }
  destroy() {
    super.destroy(), this.#t = void 0;
  }
}
class F extends x {
  #t;
  #i;
  #e;
  #n;
  #a;
  /**
   * The component that is created for this extension.
   * @readonly
   * @type {(HTMLElement | undefined)}
   */
  get component() {
    return this.#e;
  }
  /**
   * The api that is created for this extension.
   * @readonly
   * @type {(class | undefined)}
   */
  get api() {
    return this.#n;
  }
  /**
   * The props that are passed to the component.
   * @type {Record<string, any>}
   * @memberof UmbElementExtensionController
   * @example
   * ```ts
   * const controller = new UmbElementExtensionController(host, extensionRegistry, alias, onPermissionChanged);
   * controller.elementProps = { foo: 'bar' };
   * ```
   * Is equivalent to:
   * ```ts
   * controller.component.foo = 'bar';
   * ```
   */
  #o;
  get elementProps() {
    return this.#o;
  }
  set elementProps(t) {
    this.#o = t, this.#h();
  }
  /**
   * The props that are passed to the api.
   * @type {Record<string, any>}
   * @memberof UmbElementExtensionController
   * @example
   * ```ts
   * const controller = new UmbElementExtensionController(host, extensionRegistry, alias, onPermissionChanged);
   * controller.apiProperties = { foo: 'bar' };
   * ```
   * Is equivalent to:
   * ```ts
   * controller.api.foo = 'bar';
   * ```
   */
  #s;
  get apiProps() {
    return this.#s;
  }
  set apiProps(t) {
    this.#s = t, this.#r();
  }
  constructor(t, i, e, n, o, r, h) {
    super(t, i, "extApiAndElement_", e, o), this.#a = n, this.#t = r, this.#i = h, this._init();
  }
  #h = () => {
    !this.#e || !this.#o || Object.keys(this.#o).forEach((t) => {
      this.#e[t] = this.#o[t];
    });
  };
  #r = () => {
    !this.#n || !this.#s || Object.keys(this.#s).forEach((t) => {
      this.#n[t] = this.#s[t];
    });
  };
  async _conditionsAreGood() {
    const t = this.manifest, { element: i, api: e } = await N(t, this.#a, this.#t, this.#i);
    return this._isConditionsPositive ? (this.#n = e, this.#n ? (this.#r(), this.#n.manifest = t) : console.warn("Manifest did not provide any useful data for a api to be created."), this.#e = i, this.#e ? (this.#h(), this.#e.manifest = t, this.#n && (this.#e.api = e), !0) : (console.warn("Manifest did not provide any useful data for a web component to be created."), !1)) : (e?.destroy?.(), i && "destroy" in i && i.destroy(), !1);
  }
  async _conditionsAreBad() {
    this.#e && ("destroy" in this.#e && this.#e.destroy(), this.#e = void 0), this.#n && ("destroy" in this.#n && this.#n.destroy(), this.#n = void 0);
  }
  destroy() {
    super.destroy(), this.#a = void 0, this.#o = void 0;
  }
}
class rt extends v {
  //
  #t;
  #i;
  #e;
  #n;
  #a;
  #o;
  get elementProperties() {
    return this.#a;
  }
  set elementProperties(t) {
    this.#a = t, this._extensions.forEach((i) => {
      i.elementProps = t;
    });
  }
  get apiProperties() {
    return this.#o;
  }
  set apiProperties(t) {
    this.#o = t, this._extensions.forEach((i) => {
      i.apiProps = t;
    });
  }
  constructor(t, i, e, n, o, r, h, a, l, c) {
    super(t, i, e, o, r, h, c), this.#t = i, this.#n = n, this.#i = a, this.#e = l, this._init();
  }
  _createController(t) {
    const i = new F(
      this,
      this.#t,
      t.alias,
      this.#n,
      this._extensionChanged,
      this.#i,
      this.#e
    );
    return i.elementProps = this.#a, i.apiProps = this.#o, i;
  }
  destroy() {
    super.destroy(), this.#n = void 0, this.#a = void 0, this.#o = void 0, this.#t = void 0;
  }
}
function at(s) {
  return typeof s == "object" && s !== null && "api" in s;
}
function ht(s) {
  return typeof s == "object" && s !== null && "default" in s;
}
function lt(s) {
  return typeof s == "object" && s !== null && "element" in s;
}
function D(s) {
  return typeof s == "object" && s !== null && "alias" in s;
}
function dt(s) {
  return typeof s == "object" && s !== null && s.elementName !== void 0;
}
class k extends y {
  #t;
  constructor(t, i) {
    super(t, k.name), this.#t = i;
  }
  /**
   * Registers all extensions from the server.
   * This is used to register all extensions that are available to the user (including private extensions).
   * @remark Users must have the BACKOFFICE_ACCESS permission to access this method.
   */
  async registerAllExtensions() {
    const { data: t } = await _(this, E.getManifestManifest());
    t && await this.#i(t);
  }
  /**
   * Registers all private extensions from the server.
   * This is used to register all private extensions that are available to the user.
   * @remark Users must have the BACKOFFICE_ACCESS permission to access this method.
   */
  async registerPrivateExtensions() {
    const { data: t } = await _(this, E.getManifestManifestPrivate(), {
      disableNotifications: !0
    });
    t && await this.#i(t);
  }
  /**
   * Registers all public extensions from the server.
   * This is used to register all extensions that are available to the user (excluding private extensions) such as login extensions.
   * @remark Any user can access this method without any permissions.
   */
  async registerPublicExtensions() {
    const { data: t } = await _(this, E.getManifestManifestPublic(), {
      disableNotifications: !0
    });
    t && await this.#i(t);
  }
  async #i(t) {
    const i = [], e = await this.getContext(I);
    if (!e)
      throw new Error("Server context is not available");
    const n = e?.getServerUrl();
    t?.forEach((o) => {
      o.extensions?.forEach((r) => {
        D(r) && ("js" in r && typeof r.js == "string" && !r.js.startsWith("http") && (r.js = `${n}${r.js}`), "element" in r && typeof r.element == "string" && !r.element.startsWith("http") && (r.element = `${n}${r.element}`), "api" in r && typeof r.api == "string" && !r.api.startsWith("http") && (r.api = `${n}${r.api}`), i.push(r));
      });
    }), this.#t.registerMany(i);
  }
}
class G extends y {
  constructor(t, i, e) {
    super(t), this.#t = /* @__PURE__ */ new Map(), this.#i = new U(1), this.loaded = this.#i.asObservable(), this.host = t, this.extensionRegistry = i, this.observe(i.byType(e), async (n) => {
      this.#t.forEach((o) => {
        n.find((r) => r.alias === o.alias) || (this.unloadExtension(o), this.#t.delete(o.alias));
      }), await Promise.all(
        n.map((o) => {
          if (!this.#t.has(o.alias))
            return this.#t.set(o.alias, o), this.instantiateExtension(o);
        })
      ), this.#i.next();
    });
  }
  #t;
  #i;
}
class ct extends G {
  constructor(t, i) {
    super(t, i, "bundle");
  }
  async instantiateExtension(t) {
    if (t.js) {
      const i = await C(t.js);
      i && Object.keys(i).forEach((e) => {
        const n = i[e];
        Array.isArray(n) ? this.extensionRegistry.registerMany(n) : typeof n == "object" && this.extensionRegistry.register(n);
      });
    }
  }
  async unloadExtension(t) {
    if (t.js) {
      const i = await C(t.js);
      i && Object.keys(i).forEach((e) => {
        const n = i[e];
        Array.isArray(n) ? this.extensionRegistry.unregisterMany(n.map((o) => o.alias)) : typeof n == "object" && this.extensionRegistry.unregister(n.alias);
      });
    }
  }
}
function p(s, t) {
  return !(s.length !== t.length || s.some((i) => {
    const e = t.find((n) => n.alias === i.alias);
    return !e || i.conditions?.length !== e.conditions?.length ? !0 : i !== e;
  }));
}
function m(s, t) {
  return !(s.length !== t.length || t.some((i) => {
    const e = s.find((n) => n.alias === i.alias);
    return e === void 0 || e !== i || e.alias !== i.alias || e.__isMatchedWithKind !== i.__isMatchedWithKind || e.conditions?.length !== i.conditions?.length;
  }));
}
function P(s, t) {
  return !(s === void 0 || s !== t || s.alias !== t.alias || s.conditions?.length !== t.conditions?.length);
}
function j(s, t) {
  return !(s === void 0 || s !== t || s.alias !== t.alias || s.__isMatchedWithKind !== t.__isMatchedWithKind || s.conditions?.length !== t.conditions?.length);
}
const A = (s, t) => (t.weight || 0) - (s.weight || 0);
class ft {
  constructor() {
    this.MANIFEST_TYPES = void 0, this._extensions = new b([]), this.extensions = this._extensions.asObservable(), this._kinds = new b([]), this.kinds = this._kinds.asObservable(), this.#t = [], this.#i = /* @__PURE__ */ new Map(), this.#n = (t) => !this.#t.includes(t.alias);
  }
  #t;
  #i;
  #e(t) {
    const i = this.#i.get(t.alias);
    if (i) {
      if (t = { ...t }, t.conditions)
        for (const e of i)
          t.conditions.push(e);
      else
        t.conditions = i;
      this.#i.delete(t.alias);
    }
    return t;
  }
  defineKind(t) {
    if (this._extensions.getValue().find(
      (o) => o.alias === t.alias
    )) {
      console.error(`Extension Kind with alias ${t.alias} is already registered`);
      return;
    }
    const n = this._kinds.getValue().filter(
      (o) => !(o.matchType === t.matchType && o.matchKind === t.matchKind)
    );
    n.push(t), this._kinds.setValue(n);
  }
  /**
   * Exclude an extension from being available.
   * Notice if you are looking to replace, then you can achieve such via the `overwrites` property in the manifest.
   * @param {string} alias - The alias of the extension to exclude.
   */
  exclude(t) {
    this.#t.push(t), this._extensions.setValue(this._extensions.getValue().filter(this.#n));
  }
  #n;
  /**
   * Register an extension.
   * @param {(ManifestBase | ManifestKind<ManifestBase>)} manifest - The extension to register.
   * @memberof UmbExtensionRegistry
   */
  register(t) {
    if (!this.#a(t))
      return;
    if (t.type === "kind") {
      this.defineKind(t);
      return;
    }
    this.#o(t) && this._extensions.setValue([
      ...this._extensions.getValue(),
      this.#e(t)
    ]);
  }
  /**
   * Get all registered extensions.
   * @returns {Array<ManifestBase>} - All registered extensions.
   * @memberof UmbExtensionRegistry
   */
  getAllExtensions() {
    return this._extensions.getValue();
  }
  /**
   * Register many extensions.
   * @param {(Array<ManifestBase | ManifestKind<ManifestBase>>)} manifests - The extensions to register.
   * @memberof UmbExtensionRegistry
   */
  registerMany(t) {
    t.forEach((i) => this.register(i));
  }
  /**
   * Unregister many extensions with the given aliases.
   * Notice it is more secure to exclude it, only unregister extensions that you provided.
   * @param {Array<string>} aliases - The aliases of the extensions to unregister.
   * @memberof UmbExtensionRegistry
   */
  unregisterMany(t) {
    t.forEach((i) => this.unregister(i));
  }
  /**
   * Unregister an extension with the given alias.
   * Notice it is more secure to exclude it, only unregister extensions that you provided.
   * @param {string} alias - The alias of the extension to unregister.
   * @memberof UmbExtensionRegistry
   */
  unregister(t) {
    const i = this._kinds.getValue().filter((n) => n.alias !== t), e = this._extensions.getValue().filter((n) => n.alias !== t);
    this._kinds.setValue(i), this._extensions.setValue(e);
  }
  /**
   * Check if an extension with the given alias is registered.
   * @param {string} alias - The alias of the extension to check.
   * @returns {boolean} - true if an extension with the given alias is registered.
   * @memberof UmbExtensionRegistry
   */
  isRegistered(t) {
    return !!(this._extensions.getValue().find((i) => i.alias === t) || this._kinds.getValue().find((i) => i.alias === t));
  }
  /**
   * Clears all extensions and kinds from the registry.
   * @memberof UmbExtensionRegistry
   */
  clear() {
    this._extensions.setValue([]), this._kinds.setValue([]);
  }
  #a(t) {
    return t.type ? t.alias ? !0 : (console.error("Extension is missing alias", t), !1) : (console.error("Extension is missing type", t), !1);
  }
  #o(t) {
    return this.#n(t) ? this._extensions.getValue().find((n) => n.alias === t.alias) ? (console.error(`Extension with alias ${t.alias} is already registered`), !1) : !0 : !1;
  }
  #s(t) {
    return this.kinds.pipe(
      f((i) => i.filter((e) => e.matchType === t)),
      u(p)
    );
  }
  #h(t) {
    return this.extensions.pipe(
      f((i) => i.filter((e) => e.type === t)),
      u(p)
    );
  }
  #r(t) {
    return this.kinds.pipe(
      f((i) => i.filter((e) => t.indexOf(e.matchType) !== -1)),
      u(p)
    );
  }
  #c(t) {
    return this.extensions.pipe(
      f((i) => i.filter((e) => t.indexOf(e.type) !== -1)),
      u(p)
    );
  }
  #l([
    t,
    i
  ]) {
    if (t) {
      const e = i.find((n) => n.matchKind === t.kind)?.manifest;
      if (e) {
        const n = { __isMatchedWithKind: !0, ...e, ...t };
        return e.meta && (n.meta = { ...e.meta, ...t.meta }), n;
      }
    }
    return t;
  }
  #d([
    t,
    i
  ]) {
    return t.map((e) => {
      const n = i.find((o) => o.matchKind === e.kind)?.manifest;
      if (n) {
        const o = { __isMatchedWithKind: !0, ...n, ...e };
        return n.meta && (o.meta = { ...n.meta, ...e.meta }), o;
      }
      return e;
    }).sort(A);
  }
  /**
   * Get an observable that provides an extension matching the given alias.
   * @param {string} alias - The alias of the extension to get.
   * @returns {Observable<ManifestBase | undefined>} - An observable of the extension that matches the alias.
   */
  byAlias(t) {
    return this.extensions.pipe(
      f((i) => i.find((e) => e.alias === t)),
      u(P),
      B((i) => i?.kind ? this.#s(i.type).pipe(f((e) => this.#l([i, e]))) : $(i)),
      u(j)
    );
  }
  /**
   * Get an extension that matches the given alias, this will not return an observable, it is a one of retrieval if it exists at the given point in time.
   * @param {string} alias - The alias of the extension to get.
   * @returns {ManifestBase | undefined} - The extension manifest that matches the alias.
   */
  getByAlias(t) {
    const i = this._extensions.getValue().find((e) => e.alias === t);
    return i?.kind ? this.#l([i, this._kinds.getValue()]) : i;
  }
  /**
   * Get an observable that provides extensions matching the given type and alias.
   * @param {string} type - The type of the extensions to get.
   * @param {string} alias - The alias of the extensions to get.
   * @returns {Observable<ManifestBase | undefined>} - An observable of the extensions that matches the type and alias.
   */
  byTypeAndAlias(t, i) {
    return g([
      this.extensions.pipe(
        f((e) => e.find((n) => n.type === t && n.alias === i)),
        u(P)
      ),
      this.#s(t)
    ]).pipe(
      f(this.#l),
      u(j)
    );
  }
  /**
   * Get an observable that provides extensions matching the given type and alias.
   * @param {string} type - The type of the extensions to get.
   * @param {Array<string>} aliases - The aliases of the extensions to get.
   * @returns {Observable<ManifestBase | undefined>} - An observable of the extensions that matches the type and one of the aliases.
   */
  byTypeAndAliases(t, i) {
    return g([
      this.extensions.pipe(
        f((e) => e.filter((n) => n.type === t && i.indexOf(n.alias) !== -1)),
        u(p)
      ),
      this.#s(t)
    ]).pipe(
      f(this.#d),
      u(m)
    );
  }
  /**
   * Get an observable of extensions by type and a given filter method.
   * This will return the all extensions that matches the type and which filter method returns true.
   * The filter method will be called for each extension manifest of the given type, and the first argument to it is the extension manifest.
   * @param {string} type - The type of the extension to get.
   * @param {(ext: ManifestBase) => boolean} filter - The filter method to use to filter the extensions.
   * @returns {Observable<Array<ManifestBase>>} - An observable of the extensions that matches the type and filter method.
   */
  byTypeAndFilter(t, i) {
    return g([
      this.extensions.pipe(
        f((e) => e.filter((n) => n.type === t && i(n))),
        u(p)
      ),
      this.#s(t)
    ]).pipe(
      f(this.#d),
      u(m)
    );
  }
  /**
   * Get an extensions by type and a given filter method.
   * This will return the all extensions that matches the type and which filter method returns true.
   * The filter method will be called for each extension manifest of the given type, and the first argument to it is the extension manifest.
   * @param {string} type - The type of the extension to get.
   * @param {(ext: ManifestBase) => boolean} filter - The filter method to use to filter the extensions.
   * @returns {Observable<Array<ManifestBase>>} - An observable of the extensions that matches the type and filter method.
   */
  getByTypeAndFilter(t, i) {
    const e = this._extensions.getValue().filter((o) => o.type === t && i(o));
    if (e.length === 0)
      return [];
    const n = this._kinds.getValue();
    return e.map((o) => o?.kind ? this.#l([o, n]) ?? o : o).sort(A);
  }
  /**
   * Get an observable of extensions by types and a given filter method.
   * This will return the all extensions that matches the types and which filter method returns true.
   * The filter method will be called for each extension manifest of the given types, and the first argument to it is the extension manifest.
   * @param {Array<string>} types - The types of the extensions to get.
   * @param {(ext: ManifestBase) => boolean} filter - The filter method to use to filter the extensions
   * @returns {Observable<Array<ManifestBase>>} - An observable of the extensions that matches the type and filter method
   */
  byTypesAndFilter(t, i) {
    return g([
      this.extensions.pipe(
        f(
          (e) => e.filter(
            (n) => t.indexOf(n.type) !== -1 && i(n)
          )
        ),
        u(p)
      ),
      this.#r(t)
    ]).pipe(
      f(this.#d),
      u(m)
    );
  }
  /**
   * Get an observable that provides extensions matching the given type.
   * @param {string} type - The type of the extensions to get.
   * @returns {Observable<ManifestBase | undefined>} - An observable of the extensions that matches the type.
   */
  byType(t) {
    return g([this.#h(t), this.#s(t)]).pipe(
      f(this.#d),
      u(m)
    );
  }
  /**
   * Get all extensions that matches the given extension type.
   * @param {string} type  - The type of the extension to get.
   * @returns {ManifestBase | undefined} - The extension manifest that matches the alias.
   */
  getByType(t) {
    const i = this._extensions.getValue().filter((n) => n.type === t);
    if (i.length === 0)
      return [];
    const e = this._kinds.getValue();
    return i.map((n) => n?.kind ? this.#l([n, e]) ?? n : n).sort(A);
  }
  /**
   * Get an observable that provides extensions matching given types.
   * @param {Array<string>} types - The types of the extensions to get.
   * @returns {Observable<ManifestBase | undefined>} - An observable of the extensions that matches the types.
   */
  byTypes(t) {
    return g([this.#c(t), this.#r(t)]).pipe(
      f(this.#d),
      u(m)
    );
  }
  /**
   * Append a new condition to an existing extension
   * Useful to add a condition for example the Save And Publish workspace action shipped by core.
   * @param {string} alias - The alias of the extension to append the condition to.
   * @param  {UmbConditionConfigBase} newCondition - The condition to append to the extension.
   */
  appendCondition(t, i) {
    this.appendConditions(t, [i]);
  }
  /**
   * Appends an array of conditions to an existing extension
   * @param {string} alias  - The alias of the extension to append the condition to
   * @param {Array<UmbConditionConfigBase>} newConditions  - An array of conditions to be appended to an extension manifest.
   */
  appendConditions(t, i) {
    const e = this.#i.get(t);
    this.#i.set(
      t,
      e ? [...e, ...i] : i
    );
    const n = [...this._extensions.getValue()];
    for (const o of n)
      if (o.alias === t) {
        n[n.indexOf(o)] = this.#e(o), this._extensions.setValue(n);
        break;
      }
  }
}
export {
  x as UmbBaseExtensionInitializer,
  v as UmbBaseExtensionsInitializer,
  ct as UmbBundleExtensionInitializer,
  R as UmbExtensionApiInitializer,
  F as UmbExtensionElementAndApiInitializer,
  J as UmbExtensionElementInitializer,
  G as UmbExtensionInitializerBase,
  W as UmbExtensionManifestInitializer,
  ft as UmbExtensionRegistry,
  st as UmbExtensionsApiInitializer,
  rt as UmbExtensionsElementAndApiInitializer,
  nt as UmbExtensionsElementInitializer,
  ot as UmbExtensionsManifestInitializer,
  k as UmbServerExtensionRegistrator,
  T as createExtensionApi,
  z as createExtensionElement,
  N as createExtensionElementWithApi,
  at as hasApiExport,
  ht as hasDefaultExport,
  lt as hasElementExport,
  tt as hasInitExport,
  it as hasOnUnloadExport,
  D as isManifestBaseType,
  dt as isManifestElementNameType,
  M as loadManifestApi,
  V as loadManifestElement,
  et as loadManifestPlainCss,
  C as loadManifestPlainJs
};
//# sourceMappingURL=index.js.map

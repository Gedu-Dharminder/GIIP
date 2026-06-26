const u = "umb:context-provide";
class p extends Event {
  constructor(t) {
    super(u, { bubbles: !0, composed: !0 }), this.contextAlias = t;
  }
  clone() {
    return new p(this.contextAlias);
  }
}
const b = (i) => i.type === u, m = "umb:context-unprovided";
class E extends Event {
  constructor(t, e) {
    super(m, { bubbles: !0, composed: !0 }), this.contextAlias = t, this.instance = e;
  }
}
const x = (i) => i.type === m, a = "umb:context-request", d = "umb:debug-contexts";
class C extends Event {
  constructor(t, e, s, n = !0) {
    super(a, { bubbles: !0, composed: !0, cancelable: !0 }), this.contextAlias = t, this.apiAlias = e, this.callback = s, this.stopAtContextMatch = n;
  }
  clone() {
    return new C(
      this.contextAlias,
      this.apiAlias,
      this.callback,
      this.stopAtContextMatch
    );
  }
}
class S extends Event {
  constructor(t) {
    super(d, { bubbles: !0, composed: !0, cancelable: !1 }), this.callback = t;
  }
}
class A {
  /**
   * Creates an instance of UmbContextConsumer.
   * @param {Element} host - The host element.
   * @param {string} contextIdentifier - The context identifier, an alias or a Context Token.
   * @param {UmbContextCallback} callback - The callback.
   * @memberof UmbContextConsumer
   */
  constructor(t, e, s) {
    this.#t = !1, this.#l = !0, this._onResponse = (o) => {
      if (this.#i === o)
        return this.#b(), !0;
      if (o === void 0)
        throw new Error("Not allowed to set context api instance to undefined.");
      if (this.#p) {
        if (this.#p(o))
          return this.setInstance(o), !0;
      } else
        return this.setInstance(o), !0;
      return !1;
    }, this.#v = (o) => {
      b(o) && this.#d === o.contextAlias && this.request();
    }, this.#C = (o) => {
      x(o) && this.#d === o.contextAlias && o.instance === this.#i && (this.#f(window), this.#A());
    }, typeof t == "function" ? this._retrieveHost = t : this._retrieveHost = () => t;
    const n = e.toString().split("#");
    this.#d = n[0], this.#m = n[1] ?? "default", this.#o = s, this.#p = e.getDiscriminator?.();
  }
  #t;
  #e;
  #s;
  #n;
  #l;
  #o;
  #u;
  #a;
  #h;
  #r;
  #i;
  get instance() {
    return this.#i;
  }
  #d;
  #m;
  #p;
  getHostElement() {
    return this._retrieveHost();
  }
  /**
   * @public
   * @memberof UmbContextConsumer
   * @description Make the consumption skip the contexts provided by the Host element.
   * @returns {UmbContextConsumer} - The current instance of the UmbContextConsumer.
   */
  skipHost() {
    return this.#n = !0, this;
  }
  /**
   * @public
   * @memberof UmbContextConsumer
   * @description Pass beyond any context aliases that matches this.
   * The default behavior is to stop at first Context Alias match, this is to avoid receiving unforeseen descending contexts.
   * @returns {UmbContextConsumer} - The current instance of the UmbContextConsumer.
   */
  passContextAliasMatches() {
    return this.#l = !1, this;
  }
  async setInstance(t) {
    this.#i = t, this.#f(t.getHostElement()), await this.#o?.(t), this.#b();
  }
  #b() {
    this.#h && this.#i !== void 0 && (this.#h(this.#i), this.#u = void 0, this.#a = void 0, this.#h = void 0, this.#r = void 0), this.#o || this.destroy();
  }
  #w() {
    if (this.#r) {
      const t = this._retrieveHost();
      this.#r?.(
        `Context could not be found. (Context Alias: ${this.#d} with API Alias: ${this.#m}). Controller is hosted on ${t?.parentNode?.nodeName ?? "Not attached node"} > ${t?.nodeName}`
      ), this.#u = void 0, this.#a = void 0, this.#h = void 0, this.#r = void 0;
    }
    this.#o || this.destroy();
  }
  /**
   * @public
   * @memberof UmbContextConsumer
   * @param {UmbContextConsumerAsPromiseOptionsType} options - Prevent the promise from timing out.
   * @description Get the context as a promise.
   * @returns {UmbContextConsumer} - A promise that resolves when the context is consumed.
   */
  asPromise(t) {
    return this.#u ?? (this.#u = new Promise((e, s) => {
      this.#i ? (this.#a = void 0, this.#h = void 0, this.#r = void 0, e(this.#i)) : (this.#a = t, this.#h = e, this.#r = s);
    }));
  }
  /**
   * @public
   * @memberof UmbContextConsumer
   * @description Request the context from the host element.
   */
  request() {
    this.#e !== void 0 && cancelAnimationFrame(this.#e);
    const t = this._retrieveHost();
    if (t && !t.isConnected) {
      console.warn("UmbContextConsumer: Attempting to request context on disconnected element", t);
      return;
    }
    const e = new C(
      this.#d,
      this.#m,
      this._onResponse,
      this.#l
    );
    (this.#n ? t?.parentNode : t)?.dispatchEvent(e), this.#h && this.#a?.preventTimeout !== !0 && (this.#e = requestAnimationFrame(() => {
      this.#w(), this.#e = void 0;
    }));
  }
  hostConnected() {
    this.#t = !0, this.#s && (this.#s.abort(), this.#s = void 0), this.#f(window), this.request();
  }
  hostDisconnected() {
    if (!this.#t) return;
    this.#t = !1, this.#e !== void 0 && (cancelAnimationFrame(this.#e), this.#e = void 0), this.#s?.abort(), this.#f(void 0);
    const t = this.#s = new AbortController();
    queueMicrotask(() => {
      t.signal.aborted || this.#E();
    });
  }
  #E() {
    if (this.#s = void 0, this.#A(), this.#r) {
      const t = this._retrieveHost();
      this.#r(
        `Context request was cancelled, host was disconnected. (Context Alias: ${this.#d} with API Alias: ${this.#m}). Controller is hosted on ${t?.parentNode?.nodeName ?? "Not attached node"} > ${t?.nodeName}`
      );
    }
    this.#u = void 0, this.#a = void 0, this.#h = void 0, this.#r = void 0;
  }
  // The current scope of which is being listened to for context providing/unproviding, this is usually the host element or the provided context's host element. [NL]
  #c;
  #f(t) {
    this.#c !== t && (this.#x(), this.#c = t, this.#c?.addEventListener(u, this.#v), this.#c?.addEventListener(m, this.#C));
  }
  // dismantle the current scope event listening:
  #x() {
    this.#c && (this.#c.removeEventListener(u, this.#v), this.#c.removeEventListener(m, this.#C));
  }
  #v;
  #C;
  #A() {
    this.#i !== void 0 && (this.#i = void 0, this.#o?.(void 0));
  }
  destroy() {
    this.#e !== void 0 && cancelAnimationFrame(this.#e), this.#s?.abort(), this.#s = void 0, this.#x(), this.#E(), this.#c = void 0, this._retrieveHost = void 0, this.#t = !1, this.#o = void 0, this.#i = void 0, this.#p = void 0;
  }
}
class l extends A {
  #t = /* @__PURE__ */ Symbol();
  #e;
  get controllerAlias() {
    return this.#t;
  }
  constructor(t, e, s) {
    super(() => t.getHostElement(), e, s), this.#e = t, t.addUmbController(this);
  }
  destroy() {
    this.#e?.removeUmbController(this), this.#e = void 0, super.destroy();
  }
}
function T(i) {
  const { context: t, callback: e, subscribe: s = !0 } = i;
  return ((n, o) => {
    if (typeof o == "object") {
      w(n, o, t, e, s);
      return;
    }
    y(n, o, t, e, s);
  });
}
function w(i, t, e, s, n) {
  if (!("addInitializer" in t)) {
    console.warn(
      "@consumeContext decorator: Standard decorator context does not support addInitializer. This should not happen with modern decorators."
    );
    return;
  }
  t.addInitializer(function() {
    queueMicrotask(() => {
      n ? new l(this, e, (o) => {
        i.set.call(this, o), s?.(o);
      }) : new l(this, e, s).asPromise().then((r) => {
        i.set.call(this, r);
      });
    });
  });
}
function y(i, t, e, s, n) {
  const o = i.constructor;
  if (o.addInitializer) {
    o.addInitializer((r) => {
      queueMicrotask(() => {
        n ? new l(r, e, (h) => {
          r[t] = h, s?.(h);
        }) : new l(r, e, s).asPromise().then((c) => {
          r[t] = c;
        });
      });
    });
    return;
  }
  if ("hostConnected" in i && typeof i.hostConnected == "function") {
    const r = i.hostConnected;
    i.hostConnected = function() {
      if (this.__consumeControllers || (this.__consumeControllers = /* @__PURE__ */ new Map()), !this.__consumeControllers.has(t))
        if (n) {
          const h = new l(this, e, (c) => {
            this[t] = c, s?.(c);
          });
          this.__consumeControllers.set(t, h);
        } else
          new l(this, e, s).asPromise().then((c) => {
            this[t] = c;
          });
      r?.call(this);
    };
    return;
  }
  console.warn(
    `@consumeContext applied to ${o.name}.${t} but neither addInitializer nor hostConnected is available. Make sure the class extends UmbLitElement, UmbControllerBase, or implements UmbController with hostConnected.`
  );
}
function k(i) {
  const t = new Array();
  for (const [e, s] of i) {
    const n = _(s);
    t.push({ alias: e, type: typeof s, data: n });
  }
  return t;
}
function _(i) {
  let t = { type: "unknown" };
  if (typeof i == "function")
    t = { ...t, type: "function" };
  else if (typeof i == "object") {
    t = { ...t, type: "object" };
    const e = g(i);
    if (e.length) {
      t = { ...t, methods: e };
      const s = [];
      for (const n in i) {
        if (n.startsWith("_"))
          continue;
        const o = i[n];
        switch (typeof o) {
          case "string":
          case "boolean":
          case "number":
            s.push({ key: n, value: o, type: typeof o });
            break;
          case "object":
            const h = o && "subscribe" in o && typeof o.subscribe == "function", c = o instanceof HTMLElement;
            let f = "Complex Object";
            c ? f = `Web Component <${o.tagName.toLowerCase()}>` : h && (f = "Observable"), s.push({ key: n, type: typeof o, value: f });
            break;
          default:
            s.push({ key: n, type: typeof o });
            break;
        }
      }
      t = { ...t, properties: s.sort((n, o) => n.key.localeCompare(o.key)) };
    }
  } else
    t = { ...t, type: "primitive", value: i };
  return t;
}
function g(i) {
  const t = (r, h) => !!(Object.getOwnPropertyDescriptor(r, h) || {}).get, e = (r, h) => typeof r[h] == "function", s = (r) => r !== Object.prototype && Object.getOwnPropertyNames(r).filter((h) => t(r, h) || e(r, h)).concat(s(Object.getPrototypeOf(r)) || []), n = (r) => Array.from(new Set(s(r)));
  return (typeof i.prototype > "u" ? n(i) : Object.getOwnPropertyNames(i.prototype)).filter((r) => r !== "constructor" && !r.startsWith("_")).sort();
}
class U {
  #t;
  #e;
  #s;
  #n;
  /**
   * Method to enable comparing the context providers by the instance they provide.
   * Note this method should have a unique name for the provider controller, for it not to be confused with a consumer.
   * @returns {*}
   */
  providerInstance() {
    return this.#n;
  }
  /**
   * Creates an instance of UmbContextProvider.
   * @param {EventTarget} eventTarget - the host element for this context provider
   * @param {string | UmbContextToken} contextIdentifier - a string or token to identify the context
   * @param {*} instance - the instance to provide
   * @memberof UmbContextProvider
   */
  constructor(t, e, s) {
    this.#t = t;
    const n = e.toString().split("#");
    this.#e = n[0], this.#s = n[1] ?? "default", this.#n = s;
  }
  /**
   * @memberof UmbContextProvider
   */
  hostConnected() {
    this.#t.addEventListener(a, this.#l), this.#t.addEventListener(d, this.#o), this.#t.dispatchEvent(new p(this.#e));
  }
  /**
   * @memberof UmbContextProvider
   */
  hostDisconnected() {
    this.#t.removeEventListener(a, this.#l), this.#t.removeEventListener(d, this.#o), this.#t.dispatchEvent(new E(this.#e, this.#n));
  }
  /**
   * @private
   * @param {UmbContextRequestEvent} event - the event to handle
   * @memberof UmbContextProvider
   */
  #l = ((t) => {
    t.contextAlias === this.#e && (t.stopAtContextMatch && t.stopPropagation(), this.#s === t.apiAlias && t.callback(this.#n) && t.stopImmediatePropagation());
  });
  /**
   * @private
   * @param {UmbContextRequestEvent} event - the event to append awareness to
   * @memberof UmbContextProvider
   */
  #o = (t) => {
    t.instances || (t.instances = /* @__PURE__ */ new Map()), t.instances.has(this.#e) || t.instances.set(this.#e, this.#n);
  };
  destroy() {
    this.#t?.removeEventListener(a, this.#l), this.#t?.removeEventListener(d, this.#o), this.#n = void 0, this.#t = void 0;
  }
}
class v extends U {
  #t;
  #e;
  get controllerAlias() {
    return this.#e;
  }
  constructor(t, e, s) {
    super(t.getHostElement(), e, s), this.#t = t, this.#e = e.toString() + "_" + s.constructor?.name;
    const n = t.getUmbControllers((o) => o.controllerAlias === this.controllerAlias);
    if (n.length > 0 && n[0].providerInstance?.() === s)
      throw new Error(
        `Context API: The context of '${this.controllerAlias}' and instance '${s.constructor?.name ?? "unnamed"}' is already provided by another Context Provider Controller.`
      );
    t.addUmbController(this);
  }
  destroy() {
    if (this.#t) {
      const t = this.#t;
      this.#t = void 0, t.removeUmbController(this);
    }
    super.destroy();
  }
}
function I(i) {
  const { context: t } = i;
  return ((e, s) => {
    if (typeof s == "object")
      return P(e, t);
    N(e, s, t);
  });
}
function P(i, t) {
  return {
    get() {
      return i.get.call(this);
    },
    set(e) {
      return i.set.call(this, e);
    },
    init(e) {
      return queueMicrotask(() => {
        new v(this, t, e);
      }), e;
    }
  };
}
function N(i, t, e) {
  const s = i.constructor;
  if (s.addInitializer) {
    s.addInitializer((n) => {
      queueMicrotask(() => {
        const o = n[t];
        new v(n, e, o);
      });
    });
    return;
  }
  if ("hostConnected" in i && typeof i.hostConnected == "function") {
    const n = i.hostConnected;
    i.hostConnected = function() {
      if (this.__provideControllers || (this.__provideControllers = /* @__PURE__ */ new Map()), !this.__provideControllers.has(t)) {
        const o = this[t];
        new v(this, e, o), this.__provideControllers.set(t, !0);
      }
      n?.call(this);
    };
    return;
  }
  console.warn(
    `@provideContext applied to ${s.name}.${t} but neither addInitializer nor hostConnected is available. Make sure the class extends UmbLitElement, UmbControllerBase, or implements UmbController with hostConnected.`
  );
}
class M {
  #t;
  #e;
  /**
   * Creates an instance of UmbContextBoundary.
   * @param {EventTarget} eventTarget - the host element for this context provider
   * @param {string | UmbContextToken} contextIdentifier - a string or token to identify the context
   * @param {*} instance - the instance to provide
   * @memberof UmbContextBoundary
   */
  constructor(t, e) {
    this.#t = t;
    const s = e.toString().split("#");
    this.#e = s[0], this.#t.addEventListener(a, this.#s);
  }
  /**
   * @private
   * @param {UmbContextRequestEvent} event - the event to handle
   * @memberof UmbContextBoundary
   */
  #s = ((t) => {
    t.contextAlias === this.#e && t.stopAtContextMatch && t.stopPropagation();
  });
  /**
   * @memberof UmbContextBoundary
   */
  hostConnected() {
    this.#t.dispatchEvent(new p(this.#e));
  }
  /**
   * @memberof UmbContextBoundary
   */
  hostDisconnected() {
  }
  destroy() {
    this.#t = void 0;
  }
}
class L extends M {
  #t;
  #e;
  get controllerAlias() {
    return this.#e;
  }
  constructor(t, e) {
    if (super(t.getHostElement(), e), this.#t = t, this.#e = "umbContextBoundary_" + e.toString(), t.getUmbControllers((n) => n.controllerAlias === this.controllerAlias).length > 0)
      throw new Error(
        `Context API: The context boundary of '${this.controllerAlias}' is already provided by another Context Provider Controller.`
      );
    t.addUmbController(this);
  }
  destroy() {
    this.#t && (this.#t.removeUmbController(this), this.#t = void 0), super.destroy();
  }
}
class $ {
  /**
   * @param contextAlias   	Unique identifier for the context
   * @param apiAlias   			Unique identifier for the api
   * @param discriminator   A discriminator that will be used to discriminate the API — testing if the API lives up to a certain requirement. If the API does not meet the requirement then the consumer will not receive this API.
   */
  constructor(t, e = "default", s) {
    this.contextAlias = t, this.apiAlias = e, this.TYPE = void 0, this.#t = s;
  }
  #t;
  /**
   * Get the discriminator method for the token
   * @returns the discriminator method
   */
  getDiscriminator() {
    return this.#t;
  }
  /**
   * This method must always return the unique alias of the token since that
   * will be used to look up the token in the injector.
   * @returns the unique alias of the token
   */
  toString() {
    return this.contextAlias + "#" + this.apiAlias;
  }
}
export {
  u as UMB_CONTEXT_PROVIDE_EVENT_TYPE,
  a as UMB_CONTEXT_REQUEST_EVENT_TYPE,
  m as UMB_CONTEXT_UNPROVIDED_EVENT_TYPE,
  d as UMB_DEBUG_CONTEXT_EVENT_TYPE,
  M as UmbContextBoundary,
  L as UmbContextBoundaryController,
  A as UmbContextConsumer,
  l as UmbContextConsumerController,
  S as UmbContextDebugRequest,
  p as UmbContextProvideEventImplementation,
  U as UmbContextProvider,
  v as UmbContextProviderController,
  C as UmbContextRequestEventImplementation,
  $ as UmbContextToken,
  E as UmbContextUnprovidedEventImplementation,
  T as consumeContext,
  k as contextData,
  b as isUmbContextProvideEventType,
  x as isUmbContextUnprovidedEventType,
  I as provideContext
};
//# sourceMappingURL=index.js.map

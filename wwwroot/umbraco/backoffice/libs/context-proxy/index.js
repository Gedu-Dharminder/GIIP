import { UmbControllerBase as n } from "@umbraco-cms/backoffice/class-api";
import { UMB_CONTEXT_REQUEST_EVENT_TYPE as e, UMB_CONTEXT_PROVIDE_EVENT_TYPE as i } from "@umbraco-cms/backoffice/context-api";
const r = /* @__PURE__ */ Symbol();
class d extends n {
  #t;
  #s;
  #e = [];
  constructor(t, s, o) {
    super(t, r), this.#t = s, this.#s = o, s && (s.addEventListener(e, this.#i), s.addEventListener(i, this.#o));
  }
  /* We do not currently have a good enough control to ensure that the proxy is last, meaning if another context is provided at this element, it might respond after the proxy event has been dispatched.
  To avoid such you can declare context aliases to be ignorer by the proxy.
  */
  setIgnoreContextAliases(t) {
    return this.#e = t, this;
  }
  #i = (t) => {
    const s = this.#s();
    s && !this.#e.includes(t.contextAlias) && (t.stopImmediatePropagation(), s.dispatchEvent(t.clone()));
  };
  #o = (t) => {
    const s = this.#s();
    s && (t.stopPropagation(), s.dispatchEvent(t.clone()));
  };
  destroy() {
    super.destroy(), this.#t && (this.#t.removeEventListener(e, this.#i), this.#t.removeEventListener(i, this.#o));
  }
}
export {
  d as UmbContextProxyController
};
//# sourceMappingURL=index.js.map

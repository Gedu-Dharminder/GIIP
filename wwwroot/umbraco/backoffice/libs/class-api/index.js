import { UmbControllerHostMixin as h } from "@umbraco-cms/backoffice/controller-api";
import { UmbContextProviderController as m, UmbContextConsumerController as n } from "@umbraco-cms/backoffice/context-api";
import { simpleHashCode as l, UmbObserverController as C } from "@umbraco-cms/backoffice/observable-api";
const d = (o) => {
  class r extends h(o) {
    constructor(s, t) {
      super(), this._host = s, this._controllerAlias = t ?? /* @__PURE__ */ Symbol(), this._host.addUmbController(this);
    }
    getHostElement() {
      return this._host?.getHostElement();
    }
    get controllerAlias() {
      return this._controllerAlias;
    }
    observe(s, t, e) {
      if (e === void 0 && t ? e = l(t.toString()) : e === null && (e = void 0), s)
        return new C(
          this,
          s,
          t,
          e
        );
      t?.(void 0), this.removeUmbControllerByAlias(e);
    }
    provideContext(s, t) {
      return new m(this, s, t);
    }
    consumeContext(s, t) {
      return new n(this, s, t);
    }
    async getContext(s, t) {
      const e = new n(this, s);
      return t && (t.passContextAliasMatches && e.passContextAliasMatches(), t.skipHost && e.skipHost()), e.asPromise(t);
    }
    destroy() {
      this._host && this._host.removeUmbController(this), super.destroy(), this._host && (this._host = void 0);
    }
  }
  return r;
};
class u extends d(EventTarget) {
}
class b extends u {
  constructor(r, i) {
    super(r, i.toString()), this.provideContext(i, this);
  }
}
export {
  d as UmbClassMixin,
  b as UmbContextBase,
  u as UmbControllerBase
};
//# sourceMappingURL=index.js.map

import { UmbLocalizationController as s } from "@umbraco-cms/backoffice/localization-api";
import { UmbControllerHostElementMixin as m } from "@umbraco-cms/backoffice/controller-api";
import { UmbContextProviderController as C, UmbContextConsumerController as o } from "@umbraco-cms/backoffice/context-api";
import { simpleHashCode as x, UmbObserverController as l } from "@umbraco-cms/backoffice/observable-api";
const p = (i) => {
  class n extends m(i) {
    #e;
    get localize() {
      return this.#e ??= new s(this);
    }
    observe(r, e, t) {
      if (t === void 0 && e ? t = x(e.toString()) : t === null && (t = void 0), r)
        return new l(
          this,
          r,
          e,
          t
        );
      e?.(void 0), this.removeUmbControllerByAlias(t);
    }
    provideContext(r, e) {
      return new C(this, r, e);
    }
    consumeContext(r, e) {
      return new o(this, r, e);
    }
    async getContext(r, e) {
      const t = new o(this, r);
      return e && (e.passContextAliasMatches && t.passContextAliasMatches(), e.skipHost && t.skipHost()), t.asPromise(e);
    }
  }
  return n;
};
export {
  p as UmbElementMixin
};
//# sourceMappingURL=index.js.map

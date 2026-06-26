import { property as p, customElement as x, ifDefined as ke, html as l, css as M, when as ye, nothing as R, query as dt, state as m, queryAssignedElements as er, unsafeHTML as tr, until as rr } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as P } from "@umbraco-cms/backoffice/lit-element";
import { umbExtensionsRegistry as me, UmbAppEntryPointExtensionInitializer as ar } from "@umbraco-cms/backoffice/extension-registry";
import { UmbRepositoryBase as or } from "@umbraco-cms/backoffice/repository";
import { UmbLocalizationController as ir } from "@umbraco-cms/backoffice/localization-api";
import { isProblemDetailsLike as sr } from "@umbraco-cms/backoffice/resources";
import { UmbContextBase as nr, UmbControllerBase as ur } from "@umbraco-cms/backoffice/class-api";
import { UmbContextToken as lr } from "@umbraco-cms/backoffice/context-api";
import { UmbBundleExtensionInitializer as dr, UmbServerExtensionRegistrator as cr } from "@umbraco-cms/backoffice/extension-api";
import { UUIIconRegistryEssential as hr } from "@umbraco-cms/backoffice/external/uui";
import { UmbServerConnection as pr, UmbServerContext as mr } from "@umbraco-cms/backoffice/server";
import { firstValueFrom as fr } from "@umbraco-cms/backoffice/external/rxjs";
import "@umbraco-cms/backoffice/localization";
const gr = {
  bodySerializer: (t) => JSON.stringify(
    t,
    (e, r) => typeof r == "bigint" ? r.toString() : r
  )
}, wr = ({
  onRequest: t,
  onSseError: e,
  onSseEvent: r,
  responseTransformer: o,
  responseValidator: a,
  sseDefaultRetryDelay: s,
  sseMaxRetryAttempts: i,
  sseMaxRetryDelay: n,
  sseSleepFn: d,
  url: c,
  ...u
}) => {
  let f;
  const K = d ?? ((h) => new Promise((v) => setTimeout(v, h)));
  return { stream: async function* () {
    let h = s ?? 3e3, v = 0;
    const q = u.signal ?? new AbortController().signal;
    for (; !q.aborted; ) {
      v++;
      const ee = u.headers instanceof Headers ? u.headers : new Headers(u.headers);
      f !== void 0 && ee.set("Last-Event-ID", f);
      try {
        const B = {
          redirect: "follow",
          ...u,
          body: u.serializedBody,
          headers: ee,
          signal: q
        };
        let $ = new Request(c, B);
        t && ($ = await t(c, B));
        const b = await (u.fetch ?? globalThis.fetch)($);
        if (!b.ok)
          throw new Error(
            `SSE failed: ${b.status} ${b.statusText}`
          );
        if (!b.body) throw new Error("No body in SSE response");
        const z = b.body.pipeThrough(new TextDecoderStream()).getReader();
        let Ee = "";
        const Ne = () => {
          try {
            z.cancel();
          } catch {
          }
        };
        q.addEventListener("abort", Ne);
        try {
          for (; ; ) {
            const { done: Qt, value: Xt } = await z.read();
            if (Qt) break;
            Ee += Xt;
            const He = Ee.split(`

`);
            Ee = He.pop() ?? "";
            for (const Yt of He) {
              const Kt = Yt.split(`
`), he = [];
              let Ge;
              for (const y of Kt)
                if (y.startsWith("data:"))
                  he.push(y.replace(/^data:\s*/, ""));
                else if (y.startsWith("event:"))
                  Ge = y.replace(/^event:\s*/, "");
                else if (y.startsWith("id:"))
                  f = y.replace(/^id:\s*/, "");
                else if (y.startsWith("retry:")) {
                  const Ze = Number.parseInt(
                    y.replace(/^retry:\s*/, ""),
                    10
                  );
                  Number.isNaN(Ze) || (h = Ze);
                }
              let F, Je = !1;
              if (he.length) {
                const y = he.join(`
`);
                try {
                  F = JSON.parse(y), Je = !0;
                } catch {
                  F = y;
                }
              }
              Je && (a && await a(F), o && (F = await o(F))), r?.({
                data: F,
                event: Ge,
                id: f,
                retry: h
              }), he.length && (yield F);
            }
          }
        } finally {
          q.removeEventListener("abort", Ne), z.releaseLock();
        }
        break;
      } catch (B) {
        if (e?.(B), i !== void 0 && v >= i)
          break;
        const $ = Math.min(
          h * 2 ** (v - 1),
          n ?? 3e4
        );
        await K($);
      }
    }
  }() };
}, vr = (t) => {
  switch (t) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, br = (t) => {
  switch (t) {
    case "form":
      return ",";
    case "pipeDelimited":
      return "|";
    case "spaceDelimited":
      return "%20";
    default:
      return ",";
  }
}, yr = (t) => {
  switch (t) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, ct = ({
  allowReserved: t,
  explode: e,
  name: r,
  style: o,
  value: a
}) => {
  if (!e) {
    const n = (t ? a : a.map((d) => encodeURIComponent(d))).join(br(o));
    switch (o) {
      case "label":
        return `.${n}`;
      case "matrix":
        return `;${r}=${n}`;
      case "simple":
        return n;
      default:
        return `${r}=${n}`;
    }
  }
  const s = vr(o), i = a.map((n) => o === "label" || o === "simple" ? t ? n : encodeURIComponent(n) : Ce({
    allowReserved: t,
    name: r,
    value: n
  })).join(s);
  return o === "label" || o === "matrix" ? s + i : i;
}, Ce = ({
  allowReserved: t,
  name: e,
  value: r
}) => {
  if (r == null)
    return "";
  if (typeof r == "object")
    throw new Error(
      "Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these."
    );
  return `${e}=${t ? r : encodeURIComponent(r)}`;
}, ht = ({
  allowReserved: t,
  explode: e,
  name: r,
  style: o,
  value: a,
  valueOnly: s
}) => {
  if (a instanceof Date)
    return s ? a.toISOString() : `${r}=${a.toISOString()}`;
  if (o !== "deepObject" && !e) {
    let d = [];
    Object.entries(a).forEach(([u, f]) => {
      d = [
        ...d,
        u,
        t ? f : encodeURIComponent(f)
      ];
    });
    const c = d.join(",");
    switch (o) {
      case "form":
        return `${r}=${c}`;
      case "label":
        return `.${c}`;
      case "matrix":
        return `;${r}=${c}`;
      default:
        return c;
    }
  }
  const i = yr(o), n = Object.entries(a).map(
    ([d, c]) => Ce({
      allowReserved: t,
      name: o === "deepObject" ? `${r}[${d}]` : d,
      value: c
    })
  ).join(i);
  return o === "label" || o === "matrix" ? i + n : n;
}, _r = /\{[^{}]+\}/g, Cr = ({ path: t, url: e }) => {
  let r = e;
  const o = e.match(_r);
  if (o)
    for (const a of o) {
      let s = !1, i = a.substring(1, a.length - 1), n = "simple";
      i.endsWith("*") && (s = !0, i = i.substring(0, i.length - 1)), i.startsWith(".") ? (i = i.substring(1), n = "label") : i.startsWith(";") && (i = i.substring(1), n = "matrix");
      const d = t[i];
      if (d == null)
        continue;
      if (Array.isArray(d)) {
        r = r.replace(
          a,
          ct({ explode: s, name: i, style: n, value: d })
        );
        continue;
      }
      if (typeof d == "object") {
        r = r.replace(
          a,
          ht({
            explode: s,
            name: i,
            style: n,
            value: d,
            valueOnly: !0
          })
        );
        continue;
      }
      if (n === "matrix") {
        r = r.replace(
          a,
          `;${Ce({
            name: i,
            value: d
          })}`
        );
        continue;
      }
      const c = encodeURIComponent(
        n === "label" ? `.${d}` : d
      );
      r = r.replace(a, c);
    }
  return r;
}, xr = ({
  baseUrl: t,
  path: e,
  query: r,
  querySerializer: o,
  url: a
}) => {
  const s = a.startsWith("/") ? a : `/${a}`;
  let i = (t ?? "") + s;
  e && (i = Cr({ path: e, url: i }));
  let n = r ? o(r) : "";
  return n.startsWith("?") && (n = n.substring(1)), n && (i += `?${n}`), i;
};
function Pr(t) {
  const e = t.body !== void 0;
  if (e && t.bodySerializer)
    return "serializedBody" in t ? t.serializedBody !== void 0 && t.serializedBody !== "" ? t.serializedBody : null : t.body !== "" ? t.body : null;
  if (e)
    return t.body;
}
const $r = async (t, e) => {
  const r = typeof e == "function" ? await e(t) : e;
  if (r)
    return t.scheme === "bearer" ? `Bearer ${r}` : t.scheme === "basic" ? `Basic ${btoa(r)}` : r;
}, pt = ({
  allowReserved: t,
  array: e,
  object: r
} = {}) => (a) => {
  const s = [];
  if (a && typeof a == "object")
    for (const i in a) {
      const n = a[i];
      if (n != null)
        if (Array.isArray(n)) {
          const d = ct({
            allowReserved: t,
            explode: !0,
            name: i,
            style: "form",
            value: n,
            ...e
          });
          d && s.push(d);
        } else if (typeof n == "object") {
          const d = ht({
            allowReserved: t,
            explode: !0,
            name: i,
            style: "deepObject",
            value: n,
            ...r
          });
          d && s.push(d);
        } else {
          const d = Ce({
            allowReserved: t,
            name: i,
            value: n
          });
          d && s.push(d);
        }
    }
  return s.join("&");
}, zr = (t) => {
  if (!t)
    return "stream";
  const e = t.split(";")[0]?.trim();
  if (e) {
    if (e.startsWith("application/json") || e.endsWith("+json"))
      return "json";
    if (e === "multipart/form-data")
      return "formData";
    if (["application/", "audio/", "image/", "video/"].some(
      (r) => e.startsWith(r)
    ))
      return "blob";
    if (e.startsWith("text/"))
      return "text";
  }
}, Er = (t, e) => e ? !!(t.headers.has(e) || t.query?.[e] || t.headers.get("Cookie")?.includes(`${e}=`)) : !1, kr = async ({
  security: t,
  ...e
}) => {
  for (const r of t) {
    if (Er(e, r.name))
      continue;
    const o = await $r(r, e.auth);
    if (!o)
      continue;
    const a = r.name ?? "Authorization";
    switch (r.in) {
      case "query":
        e.query || (e.query = {}), e.query[a] = o;
        break;
      case "cookie":
        e.headers.append("Cookie", `${a}=${o}`);
        break;
      default:
        e.headers.set(a, o);
        break;
    }
  }
}, Qe = (t) => xr({
  baseUrl: t.baseUrl,
  path: t.path,
  query: t.query,
  querySerializer: typeof t.querySerializer == "function" ? t.querySerializer : pt(t.querySerializer),
  url: t.url
}), Xe = (t, e) => {
  const r = { ...t, ...e };
  return r.baseUrl?.endsWith("/") && (r.baseUrl = r.baseUrl.substring(0, r.baseUrl.length - 1)), r.headers = mt(t.headers, e.headers), r;
}, Sr = (t) => {
  const e = [];
  return t.forEach((r, o) => {
    e.push([o, r]);
  }), e;
}, mt = (...t) => {
  const e = new Headers();
  for (const r of t) {
    if (!r)
      continue;
    const o = r instanceof Headers ? Sr(r) : Object.entries(r);
    for (const [a, s] of o)
      if (s === null)
        e.delete(a);
      else if (Array.isArray(s))
        for (const i of s)
          e.append(a, i);
      else s !== void 0 && e.set(
        a,
        typeof s == "object" ? JSON.stringify(s) : s
      );
  }
  return e;
};
class Se {
  constructor() {
    this.fns = [];
  }
  clear() {
    this.fns = [];
  }
  eject(e) {
    const r = this.getInterceptorIndex(e);
    this.fns[r] && (this.fns[r] = null);
  }
  exists(e) {
    const r = this.getInterceptorIndex(e);
    return !!this.fns[r];
  }
  getInterceptorIndex(e) {
    return typeof e == "number" ? this.fns[e] ? e : -1 : this.fns.indexOf(e);
  }
  update(e, r) {
    const o = this.getInterceptorIndex(e);
    return this.fns[o] ? (this.fns[o] = r, e) : !1;
  }
  use(e) {
    return this.fns.push(e), this.fns.length - 1;
  }
}
const Ir = () => ({
  error: new Se(),
  request: new Se(),
  response: new Se()
}), Lr = pt({
  allowReserved: !1,
  array: {
    explode: !0,
    style: "form"
  },
  object: {
    explode: !0,
    style: "deepObject"
  }
}), Or = {
  "Content-Type": "application/json"
}, ft = (t = {}) => ({
  ...gr,
  headers: Or,
  parseAs: "auto",
  querySerializer: Lr,
  ...t
}), Tr = (t = {}) => {
  let e = Xe(ft(), t);
  const r = () => ({ ...e }), o = (c) => (e = Xe(e, c), r()), a = Ir(), s = async (c) => {
    const u = {
      ...e,
      ...c,
      fetch: c.fetch ?? e.fetch ?? globalThis.fetch,
      headers: mt(e.headers, c.headers),
      serializedBody: void 0
    };
    u.security && await kr({
      ...u,
      security: u.security
    }), u.requestValidator && await u.requestValidator(u), u.body !== void 0 && u.bodySerializer && (u.serializedBody = u.bodySerializer(u.body)), (u.body === void 0 || u.serializedBody === "") && u.headers.delete("Content-Type");
    const f = Qe(u);
    return { opts: u, url: f };
  }, i = async (c) => {
    const { opts: u, url: f } = await s(c), K = {
      redirect: "follow",
      ...u,
      body: Pr(u)
    };
    let S = new Request(f, K);
    for (const g of a.request.fns)
      g && (S = await g(S, u));
    const ce = u.fetch;
    let h = await ce(S);
    for (const g of a.response.fns)
      g && (h = await g(h, S, u));
    const v = {
      request: S,
      response: h
    };
    if (h.ok) {
      const g = (u.parseAs === "auto" ? zr(h.headers.get("Content-Type")) : u.parseAs) ?? "json";
      if (h.status === 204 || h.headers.get("Content-Length") === "0") {
        let z;
        switch (g) {
          case "arrayBuffer":
          case "blob":
          case "text":
            z = await h[g]();
            break;
          case "formData":
            z = new FormData();
            break;
          case "stream":
            z = h.body;
            break;
          default:
            z = {};
            break;
        }
        return u.responseStyle === "data" ? z : {
          data: z,
          ...v
        };
      }
      let b;
      switch (g) {
        case "arrayBuffer":
        case "blob":
        case "formData":
        case "json":
        case "text":
          b = await h[g]();
          break;
        case "stream":
          return u.responseStyle === "data" ? h.body : {
            data: h.body,
            ...v
          };
      }
      return g === "json" && (u.responseValidator && await u.responseValidator(b), u.responseTransformer && (b = await u.responseTransformer(b))), u.responseStyle === "data" ? b : {
        data: b,
        ...v
      };
    }
    const q = await h.text();
    let ee;
    try {
      ee = JSON.parse(q);
    } catch {
    }
    const B = ee ?? q;
    let $ = B;
    for (const g of a.error.fns)
      g && ($ = await g(B, h, S, u));
    if ($ = $ || {}, u.throwOnError)
      throw $;
    return u.responseStyle === "data" ? void 0 : {
      error: $,
      ...v
    };
  }, n = (c) => (u) => i({ ...u, method: c }), d = (c) => async (u) => {
    const { opts: f, url: K } = await s(u);
    return wr({
      ...f,
      body: f.body,
      headers: f.headers,
      method: c,
      onRequest: async (S, ce) => {
        let h = new Request(S, ce);
        for (const v of a.request.fns)
          v && (h = await v(h, f));
        return h;
      },
      url: K
    });
  };
  return {
    buildUrl: Qe,
    connect: n("CONNECT"),
    delete: n("DELETE"),
    get: n("GET"),
    getConfig: r,
    head: n("HEAD"),
    interceptors: a,
    options: n("OPTIONS"),
    patch: n("PATCH"),
    post: n("POST"),
    put: n("PUT"),
    request: i,
    setConfig: o,
    sse: {
      connect: d("CONNECT"),
      delete: d("DELETE"),
      get: d("GET"),
      head: d("HEAD"),
      options: d("OPTIONS"),
      patch: d("PATCH"),
      post: d("POST"),
      put: d("PUT"),
      trace: d("TRACE")
    },
    trace: n("TRACE")
  };
}, de = Tr(ft()), Ur = (t) => (t?.client ?? de).post({
  security: [
    {
      scheme: "bearer",
      type: "http"
    }
  ],
  url: "/umbraco/management/api/v1/security/forgot-password",
  ...t,
  headers: {
    "Content-Type": "application/json",
    ...t?.headers
  }
}), Dr = (t) => (t?.client ?? de).post({
  security: [
    {
      scheme: "bearer",
      type: "http"
    }
  ],
  url: "/umbraco/management/api/v1/security/forgot-password/reset",
  ...t,
  headers: {
    "Content-Type": "application/json",
    ...t?.headers
  }
}), Ar = (t) => (t?.client ?? de).post({
  url: "/umbraco/management/api/v1/security/forgot-password/verify",
  ...t,
  headers: {
    "Content-Type": "application/json",
    ...t?.headers
  }
}), Mr = (t) => (t?.client ?? de).post({
  url: "/umbraco/management/api/v1/user/invite/create-password",
  ...t,
  headers: {
    "Content-Type": "application/json",
    ...t?.headers
  }
}), qr = (t) => (t?.client ?? de).post({
  url: "/umbraco/management/api/v1/user/invite/verify",
  ...t,
  headers: {
    "Content-Type": "application/json",
    ...t?.headers
  }
});
class Br extends or {
  #e = new ir(this);
  async login(e) {
    try {
      const r = new Request("/umbraco/management/api/v1/security/back-office/login", {
        method: "POST",
        body: JSON.stringify({
          username: e.username,
          password: e.password
        }),
        headers: {
          "Content-Type": "application/json"
        }
      }), o = await fetch(r);
      if (!o.ok) {
        if (o.status === 402) {
          const a = await o.json();
          return {
            status: o.status,
            twoFactorView: a.twoFactorLoginView ?? "",
            twoFactorProviders: a.enabledTwoFactorProviderNames ?? []
          };
        }
        return {
          status: o.status,
          error: await this.#r(o)
        };
      }
      return {
        status: o.status,
        data: {
          username: e.username
        }
      };
    } catch (r) {
      return {
        status: 500,
        error: r instanceof Error ? r.message : this.#e.term("auth_receivedErrorFromServer")
      };
    }
  }
  async validateMfaCode(e, r) {
    try {
      const o = new Request("/umbraco/management/api/v1/security/back-office/verify-2fa", {
        method: "POST",
        body: JSON.stringify({
          code: e,
          provider: r
        }),
        headers: {
          "Content-Type": "application/json"
        }
      }), a = await fetch(o);
      return a.ok ? {} : {
        error: a.status === 400 ? this.#e.term("auth_mfaInvalidCode") : await this.#r(a)
      };
    } catch (o) {
      return {
        error: o instanceof Error ? o.message : this.#e.term("auth_receivedErrorFromServer")
      };
    }
  }
  async resetPassword(e) {
    const { error: r } = await Ur({
      body: {
        email: e
      }
    });
    return r ? {
      error: this.#t(r, "Could not reset the password")
    } : {};
  }
  async validatePasswordResetCode(e, r) {
    const { data: o, error: a } = await Ar({
      body: {
        user: {
          id: e
        },
        resetCode: r
      }
    });
    return a || !o ? {
      error: this.#t(a, "Could not validate the password reset code")
    } : o;
  }
  async newPassword(e, r, o) {
    const { error: a } = await Dr({
      body: {
        password: e,
        resetCode: r,
        user: {
          id: o
        }
      }
    });
    return a ? {
      error: this.#t(a, "Could not reset the password")
    } : {};
  }
  async validateInviteCode(e, r) {
    const { data: o, error: a } = await qr({
      body: {
        token: e,
        user: {
          id: r
        }
      }
    });
    return a || !o ? {
      error: this.#t(a, "Could not validate the invite code")
    } : o;
  }
  async newInvitedUserPassword(e, r, o) {
    const { error: a } = await Mr({
      body: {
        password: e,
        token: r,
        user: {
          id: o
        }
      }
    });
    return a ? {
      error: this.#t(a, "Could not create a password for the invited user")
    } : {};
  }
  #t(e, r) {
    if (sr(e))
      return e.detail ?? e.title ?? void 0;
    if (!(e instanceof Error))
      return r ?? "An unknown error occurred.";
    if (e.name !== "CancelError")
      return e.message;
  }
  async #r(e) {
    switch (e.status) {
      case 400:
      case 401:
        return this.#e.term("auth_userFailedLogin");
      case 402:
        return this.#e.term("auth_mfaText");
      case 403:
        return this.#e.term("auth_userLockedOut");
      default:
        return this.#e.term("auth_receivedErrorFromServer");
    }
  }
}
class Fr extends nr {
  constructor() {
    super(...arguments), this.supportsPersistLogin = !1, this.twoFactorView = "", this.isMfaEnabled = !1, this.mfaProviders = [], this.#e = new Br(this), this.#t = "";
  }
  #e;
  #t;
  set returnPath(e) {
    this.#t = e;
  }
  /**
   * Gets the return path from the query string.
   *
   * It will first look for a `ReturnUrl` parameter, then a `returnPath` parameter, and finally the `returnPath` property.
   *
   * @returns The return path from the query string.
   */
  get returnPath() {
    const e = new URLSearchParams(window.location.search);
    let r = e.get("ReturnUrl") ?? e.get("returnPath") ?? this.#t;
    if (!r)
      return "";
    const o = new URL(r, window.location.origin);
    return o.origin !== window.location.origin ? "" : o.toString();
  }
  login(e) {
    return this.#e.login(e);
  }
  resetPassword(e) {
    return this.#e.resetPassword(e);
  }
  validatePasswordResetCode(e, r) {
    return this.#e.validatePasswordResetCode(e, r);
  }
  newPassword(e, r, o) {
    return this.#e.newPassword(e, r, o);
  }
  newInvitedUserPassword(e, r, o) {
    return this.#e.newInvitedUserPassword(e, r, o);
  }
  validateInviteCode(e, r) {
    return this.#e.validateInviteCode(e, r);
  }
  validateMfaCode(e, r) {
    return this.#e.validateMfaCode(e, r);
  }
}
const j = new lr("UmbAuthContext");
class Wr extends ur {
  constructor(e) {
    super(e), new dr(e, me), new hr().attach(e), e.classList.add("uui-text"), e.classList.add("uui-font");
  }
  async register(e) {
    const r = window.location.origin, o = new pr(e, r);
    new mr(this, {
      backofficePath: "/umbraco",
      serverUrl: r,
      serverConnection: o
    }), await new cr(this, me).registerPublicExtensions().catch((s) => {
      console.error("Failed to register public extensions for the slim backoffice.", s);
    });
    const a = new ar(e, me);
    await fr(a.loaded);
  }
}
const Rr = ".errormessage{color:var(--uui-color-invalid-standalone);display:none;margin-top:var(--uui-size-1)}.errormessage.active{display:block}uui-form-layout-item{margin-top:var(--uui-size-space-4);margin-bottom:var(--uui-size-space-4)}#username-input{width:100%;height:var(--input-height);box-sizing:border-box;display:block;border:1px solid var(--uui-color-border);border-radius:var(--uui-border-radius);background-color:var(--uui-color-surface);padding:var(--uui-size-1, 3px) var(--uui-size-space-4, 9px)}#username-input:focus-within{border-color:var(--uui-input-border-color-focus, var(--uui-color-border-emphasis, #a1a1a1));outline:calc(2px * var(--uui-show-focus-outline, 1)) solid var(--uui-color-focus)}#username-input:hover:not(:focus-within){border-color:var(--uui-input-border-color-hover, var(--uui-color-border-standalone, #c2c2c2))}#password-show-toggle{color:var(--uui-color-default-standalone);display:inline-flex;justify-content:center;align-items:center;vertical-align:middle;min-width:24px;min-height:24px;border-color:transparent;background-color:transparent;padding:0;transition-property:color;transition-duration:.1s;transition-timing-function:linear}#password-show-toggle:hover{color:var(--uui-color-default-emphasis);cursor:pointer}#password-input-span{display:inline-flex;width:100%;align-items:center;flex-wrap:nowrap;position:relative;vertical-align:middle;column-gap:0;height:var(--input-height);box-sizing:border-box;border:1px solid var(--uui-color-border);border-radius:var(--uui-border-radius);background-color:var(--uui-color-surface);padding:var(--uui-size-1, 3px) var(--uui-size-space-4, 9px)}#password-input{flex-grow:1;align-self:stretch;min-width:0;display:block;border-style:none;padding:0;outline-style:none}#password-input-span:focus-within{border-color:var(--uui-input-border-color-focus, var(--uui-color-border-emphasis, #a1a1a1));outline:calc(2px * var(--uui-show-focus-outline, 1)) solid var(--uui-color-focus)}#password-input-span:hover:not(:focus-within){border-color:var(--uui-input-border-color-hover, var(--uui-color-border-standalone, #c2c2c2))}#password-input::-ms-reveal{display:none}", Ye = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\r
	<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>\r
	<circle cx="12" cy="12" r="3"></circle>\r
</svg>`, Vr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\r
	<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>\r
	<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>\r
	<path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>\r
    <line x1="2" x2="22" y1="2" y2="22"></line>\r
</svg>`, jr = [
  {
    name: "Auth Bundle",
    alias: "Umb.Auth.Bundle",
    type: "bundle",
    js: () => import("./manifests-Bs7kpaFX.js")
  }
];
var Nr = Object.defineProperty, Hr = Object.getOwnPropertyDescriptor, gt = (t) => {
  throw TypeError(t);
}, T = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? Hr(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && Nr(e, r, a), a;
}, wt = (t, e, r) => e.has(t) || gt("Cannot " + r), Ie = (t, e, r) => (wt(t, e, "read from private field"), r ? r.call(t) : e.get(t)), Ke = (t, e, r) => e.has(t) ? gt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), et = (t, e, r) => (wt(t, e, "access private method"), r), re, fe, vt, bt;
const tt = (t) => {
  const e = document.createElement("input");
  return e.type = t.type, e.name = t.name, e.autocomplete = t.autocomplete, e.id = t.id, e.required = !0, e.inputMode = t.inputmode, e.setAttribute("aria-errormessage", t.errorId), e.autofocus = t.autofocus || !1, e.className = "input", e;
}, rt = (t) => {
  const e = document.createElement("label"), r = document.createElement("umb-localize");
  return r.key = t.localizeAlias, r.innerHTML = t.localizeFallback, e.htmlFor = t.forId, e.appendChild(r), e;
}, yt = (t) => {
  const e = document.createElement("div");
  return e.className = "errormessage", e.id = t, e.role = "alert", e;
}, Gr = (t) => {
  const e = document.createElement("button");
  return e.id = t.id, e.ariaLabel = t.ariaLabelShowPassword, e.name = t.name, e.type = "button", e.innerHTML = Ye, e.onclick = () => {
    const r = document.getElementById("password-input");
    r.type === "password" ? (r.type = "text", e.ariaLabel = t.ariaLabelHidePassword, e.innerHTML = Vr) : (r.type = "password", e.ariaLabel = t.ariaLabelShowPassword, e.innerHTML = Ye), r.focus();
  }, e;
}, Jr = (t) => {
  const e = document.createElement("span");
  return e.id = "password-show-toggle-span", e.appendChild(t), e;
}, Zr = (t, e, r) => {
  const o = document.createElement("uui-form-layout-item"), a = e.getAttribute("aria-errormessage") || e.id + "-error";
  o.appendChild(t), o.appendChild(e);
  const s = yt(a);
  return o.appendChild(s), e.oninput = () => J(e, s, r), e.onblur = () => J(e, s, r), e.oninvalid = () => J(e, s, r), o;
}, Qr = (t, e, r, o) => {
  const a = document.createElement("uui-form-layout-item"), s = e.getAttribute("aria-errormessage") || e.id + "-error";
  a.appendChild(t);
  const i = document.createElement("span");
  i.id = "password-input-span", i.appendChild(e), i.appendChild(r), a.appendChild(i);
  const n = yt(s);
  return a.appendChild(n), e.oninput = () => J(e, n, o), e.onblur = () => J(e, n, o), e.oninvalid = () => J(e, n, o), a;
}, J = (t, e, r = "") => {
  if (e.innerHTML = "", t.validity.valid)
    t.removeAttribute("aria-invalid"), e.classList.remove("active"), e.ariaLive = "off";
  else {
    t.setAttribute("aria-invalid", "true");
    const o = document.createElement("umb-localize");
    o.innerHTML = t.validationMessage, o.key = r, e.appendChild(o), e.classList.add("active"), e.ariaLive = "assertive";
  }
};
let k = class extends P {
  constructor() {
    super(), Ke(this, fe), this.disableLocalLogin = !1, this.usernameIsEmail = !1, this.allowPasswordReset = !1, this.allowUserInvite = !1, Ke(this, re, new Fr(this, j)), this.addEventListener("umb-login-flow", (t) => {
      if (t instanceof CustomEvent && (this.flow = t.detail.flow || void 0, typeof t.detail.status < "u")) {
        const e = new URLSearchParams(window.location.search);
        t.detail.status === null ? e.delete("status") : e.set("status", t.detail.status);
        const r = window.location.pathname + "?" + e.toString();
        window.history.pushState(null, "", r);
      }
      this.requestUpdate();
    });
  }
  set returnPath(t) {
    Ie(this, re).returnPath = t;
  }
  get returnPath() {
    return Ie(this, re).returnPath;
  }
  async firstUpdated() {
    await new Wr(this).register(this), me.registerMany(jr), await et(this, fe, vt).call(this), et(this, fe, bt).call(this);
  }
  render() {
    return l`
			<umb-auth-layout
				background-image=${ke(this.backgroundImage)}
				logo-image=${ke(this.logoImage)}
				logo-image-alternative=${ke(this.logoImageAlternative)}>
				${this._renderFlowAndStatus()}
			</umb-auth-layout>
		`;
  }
  _renderFlowAndStatus() {
    if (this.disableLocalLogin)
      return l`
				<umb-error-layout no-back-link>
					<umb-localize key="auth_localLoginDisabled"
						>Unfortunately, it is not possible to log in directly. It has been disabled by a login
						provider.</umb-localize
					>
				</umb-error-layout>
			`;
    const t = new URLSearchParams(window.location.search);
    let e = this.flow || t.get("flow")?.toLowerCase();
    const r = t.get("status");
    if (r === "resetCodeExpired")
      return l` <umb-error-layout message=${this.localize.term("auth_resetCodeExpired")}> </umb-error-layout>`;
    if (e === "invite-user" && r === "false")
      return l` <umb-error-layout message=${this.localize.term("auth_userInviteExpiredMessage")}>
			</umb-error-layout>`;
    switch (e && e === "mfa" && !Ie(this, re).isMfaEnabled && (e = void 0), e) {
      case "mfa":
        return l` <umb-mfa-page></umb-mfa-page>`;
      case "reset":
        return l` <umb-reset-password-page></umb-reset-password-page>`;
      case "reset-password":
        return l` <umb-new-password-page></umb-new-password-page>`;
      case "invite-user":
        return l` <umb-invite-page></umb-invite-page>`;
      default:
        return l`
					<umb-login-page ?allow-password-reset=${this.allowPasswordReset} ?username-is-email=${this.usernameIsEmail}>
						<slot></slot>
					</umb-login-page>
				`;
    }
  }
};
re = /* @__PURE__ */ new WeakMap();
fe = /* @__PURE__ */ new WeakSet();
vt = async function() {
  return new Promise((t, e) => {
    let r = 0;
    const o = 40, a = setInterval(() => {
      if (r > o) {
        clearInterval(a), e("Localization not available");
        return;
      }
      if (this.localize.term("auth_showPassword") !== "auth_showPassword") {
        clearInterval(a), t();
        return;
      }
      r++;
    }, 50);
  });
};
bt = function() {
  const t = tt({
    id: "username-input",
    type: "text",
    name: "username",
    autocomplete: "username",
    errorId: "username-input-error",
    inputmode: this.usernameIsEmail ? "email" : "",
    autofocus: !0
  }), e = tt({
    id: "password-input",
    type: "password",
    name: "password",
    autocomplete: "current-password",
    errorId: "password-input-error",
    inputmode: ""
  }), r = Gr({
    id: "password-show-toggle",
    name: "password-show-toggle",
    ariaLabelShowPassword: this.localize.term("auth_showPassword"),
    ariaLabelHidePassword: this.localize.term("auth_hidePassword")
  }), o = Jr(r), a = rt({
    forId: "username-input",
    localizeAlias: this.usernameIsEmail ? "auth_email" : "auth_username",
    localizeFallback: this.usernameIsEmail ? "Email" : "Username"
  }), s = rt({
    forId: "password-input",
    localizeAlias: "auth_password",
    localizeFallback: "Password"
  }), i = Zr(
    a,
    t,
    this.usernameIsEmail ? "auth_requiredEmailValidationMessage" : "auth_requiredUsernameValidationMessage"
  ), n = Qr(
    s,
    e,
    o,
    "auth_requiredPasswordValidationMessage"
  ), d = document.createElement("style");
  d.innerHTML = Rr, document.head.appendChild(d);
  const c = document.createElement("form");
  c.id = "umb-login-form", c.name = "login-form", c.spellcheck = !1, c.setAttribute("novalidate", ""), c.appendChild(i), c.appendChild(n), this.insertAdjacentElement("beforeend", c);
};
T([
  p({ type: Boolean, attribute: "disable-local-login" })
], k.prototype, "disableLocalLogin", 2);
T([
  p({ attribute: "background-image" })
], k.prototype, "backgroundImage", 2);
T([
  p({ attribute: "logo-image" })
], k.prototype, "logoImage", 2);
T([
  p({ attribute: "logo-image-alternative" })
], k.prototype, "logoImageAlternative", 2);
T([
  p({ type: Boolean, attribute: "username-is-email" })
], k.prototype, "usernameIsEmail", 2);
T([
  p({ type: Boolean, attribute: "allow-password-reset" })
], k.prototype, "allowPasswordReset", 2);
T([
  p({ type: Boolean, attribute: "allow-user-invite" })
], k.prototype, "allowUserInvite", 2);
T([
  p({ attribute: "return-url" })
], k.prototype, "returnPath", 1);
k = T([
  x("umb-auth")
], k);
var Xr = Object.defineProperty, Yr = Object.getOwnPropertyDescriptor, _t = (t) => {
  throw TypeError(t);
}, xe = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? Yr(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && Xr(e, r, a), a;
}, Kr = (t, e, r) => e.has(t) || _t("Cannot " + r), ea = (t, e, r) => e.has(t) ? _t("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), at = (t, e, r) => (Kr(t, e, "access private method"), r), ge, Ct, xt;
let Z = class extends P {
  constructor() {
    super(...arguments), ea(this, ge);
  }
  updated(t) {
    super.updated(t), t.has("backgroundImage") && (this.style.setProperty("--logo-alternative-display", this.backgroundImage ? "none" : "unset"), this.style.setProperty("--image", `url('${this.backgroundImage}') no-repeat center center/cover`));
  }
  render() {
    return l`
			<div id=${this.backgroundImage ? "main" : "main-no-image"}>
				${at(this, ge, Ct).call(this)} ${at(this, ge, xt).call(this)}
			</div>
			${ye(
      this.logoImageAlternative,
      (t) => l`<img id="logo-on-background" src=${t} alt="logo" aria-hidden="true" />`
    )}
		`;
  }
};
ge = /* @__PURE__ */ new WeakSet();
Ct = function() {
  return this.backgroundImage ? l`
			<div id="image-container">
				<div id="image">
					<svg
						id="curve-top"
						width="1746"
						height="1374"
						viewBox="0 0 1746 1374"
						fill="none"
						xmlns="http://www.w3.org/2000/svg">
						<path d="M8 1C61.5 722.5 206.5 1366.5 1745.5 1366.5" stroke="currentColor" stroke-width="15" />
					</svg>
					<svg
						id="curve-bottom"
						width="1364"
						height="552"
						viewBox="0 0 1364 552"
						fill="none"
						xmlns="http://www.w3.org/2000/svg">
						<path d="M1 8C387 24 1109 11 1357 548" stroke="currentColor" stroke-width="15" />
					</svg>

					${ye(
    this.logoImage,
    (t) => l`<img id="logo-on-image" src=${t} alt="logo" aria-hidden="true" />`
  )}
				</div>
			</div>
		` : R;
};
xt = function() {
  return l`
			<div id="content-container">
				<div id="content">
					<slot></slot>
				</div>
			</div>
		`;
};
Z.styles = [
  M`
			:host {
				--uui-color-interactive: var(--umb-login-primary-color, #283a97);
				--uui-button-border-radius: var(--umb-login-button-border-radius, 45px);
				--uui-color-default: var(--uui-color-interactive);
				--uui-button-height: 42px;
				--uui-select-height: 38px;

				--input-height: 40px;
				--header-font-size: var(--umb-login-header-font-size, 3rem);
				--header-secondary-font-size: var(--umb-login-header-secondary-font-size, 2.4rem);
				--curves-color: var(--umb-login-curves-color, #f5c1bc);
				--curves-display: var(--umb-login-curves-display, inline);

				display: block;
				background: var(--umb-login-background, #f4f4f4);
				color: var(--umb-login-text-color, #000);
			}

			#main-no-image,
			#main {
				max-width: 1920px;
				display: flex;
				justify-content: center;
				height: 100vh;
				padding: 8px;
				box-sizing: border-box;
				margin: 0 auto;
			}

			#image-container {
				display: var(--umb-login-image-display, none);
				width: 100%;
			}

			#content-container {
				background: var(--umb-login-content-background, none);
				display: var(--umb-login-content-display, flex);
				width: var(--umb-login-content-width, 100%);
				height: var(--umb-login-content-height, 100%);
				box-sizing: border-box;
				overflow: auto;
				border-radius: var(--umb-login-content-border-radius, 0);
			}

			#content {
				max-width: 360px;
				margin: auto;
				width: 100%;
			}

			#image {
				background: var(--umb-login-image, var(--image));
				width: 100%;
				height: 100%;
				border-radius: var(--umb-login-image-border-radius, 38px);
				position: relative;
				overflow: hidden;
				color: var(--curves-color);
			}

			#image svg {
				position: absolute;
				width: 45%;
				height: fit-content;
				display: var(--curves-display);
			}

			#curve-top {
				top: -9%;
				right: -9%;
			}

			#curve-bottom {
				bottom: -0.5%;
				left: -0.1%;
			}

			#logo-on-image,
			#logo-on-background {
				position: absolute;
				display: var(--umb-logo-display, block);
				top: var(--umb-logo-top, 24px);
				left: var(--umb-logo-left, 24px);
				width: var(--umb-logo-width, auto);
				height: var(--umb-logo-height, 55px);
			}

			@media only screen and (min-width: 900px) {
				:host {
					--header-font-size: var(--umb-login-header-font-size-large, 4rem);
				}

				#main {
					padding: 32px;
					padding-right: 0;
					align-items: var(--umb-login-align-items, unset);
				}

				#image-container {
					display: var(--umb-login-image-display, block);
				}

				#content-container {
					display: var(--umb-login-content-display, flex);
					padding: 16px;
				}

				#logo-on-background {
					display: var(--logo-alternative-display);
				}
			}
		`
];
xe([
  p({ attribute: "background-image" })
], Z.prototype, "backgroundImage", 2);
xe([
  p({ attribute: "logo-image" })
], Z.prototype, "logoImage", 2);
xe([
  p({ attribute: "logo-image-alternative" })
], Z.prototype, "logoImageAlternative", 2);
Z = xe([
  x("umb-auth-layout")
], Z);
var ta = Object.defineProperty, ra = Object.getOwnPropertyDescriptor, Me = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? ra(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && ta(e, r, a), a;
};
let se = class extends P {
  constructor() {
    super(...arguments), this.header = "", this.message = "";
  }
  render() {
    return l`
      <header id="header">
        <h1>${this.header}</h1>
        <span>${this.message}</span>
      </header>

      <umb-back-to-login-button></umb-back-to-login-button>

      <slot></slot>
    `;
  }
};
se.styles = [
  M`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-layout-1);
      }

      #header {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-5);
      }

      #header span {
        color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
        font-size: 14px;
      }

      #header h1 {
        margin: 0;
        font-weight: 400;
        font-size: var(--header-secondary-font-size);
        color: var(--uui-color-interactive);
        line-height: 1.2;
      }

      uui-button {
        width: 100%;
        margin-top: var(--uui-size-space-5);
        --uui-button-padding-top-factor: 1.5;
        --uui-button-padding-bottom-factor: 1.5;
      }
    `
];
Me([
  p({ type: String })
], se.prototype, "header", 2);
Me([
  p({ type: String })
], se.prototype, "message", 2);
se = Me([
  x("umb-confirmation-layout")
], se);
var aa = Object.defineProperty, oa = Object.getOwnPropertyDescriptor, Pe = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? oa(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && aa(e, r, a), a;
};
let Q = class extends P {
  constructor() {
    super(...arguments), this.header = "", this.message = "", this.noBackLink = !1;
  }
  render() {
    return l`
      <header id="header">
        <h1>${this.header?.length ? this.header : l`<umb-localize key="auth_friendlyGreeting">Hi there</umb-localize>`}</h1>
        <span>${this.message}</span>
      </header>
      <slot></slot>
      ${this.noBackLink ? "" : l`<umb-back-to-login-button></umb-back-to-login-button>`}
    `;
  }
};
Q.styles = [
  M`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-layout-1);
      }

      #header {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-5);
      }

      #header span {
        color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
        font-size: 14px;
      }

      #header h1 {
        margin: 0;
        font-weight: 400;
        font-size: var(--header-secondary-font-size);
        color: var(--uui-color-interactive);
        line-height: 1.2;
      }

      ::slotted(uui-button) {
        width: 100%;
        margin-top: var(--uui-size-space-5);
        --uui-button-padding-top-factor: 1.5;
        --uui-button-padding-bottom-factor: 1.5;
      }
    `
];
Pe([
  p({ type: String })
], Q.prototype, "header", 2);
Pe([
  p({ type: String })
], Q.prototype, "message", 2);
Pe([
  p({ type: Boolean, attribute: "no-back-link" })
], Q.prototype, "noBackLink", 2);
Q = Pe([
  x("umb-error-layout")
], Q);
var ia = Object.defineProperty, sa = Object.getOwnPropertyDescriptor, Pt = (t) => {
  throw TypeError(t);
}, U = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? sa(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && ia(e, r, a), a;
}, na = (t, e, r) => e.has(t) || Pt("Cannot " + r), ua = (t, e, r) => e.has(t) ? Pt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), ot = (t, e, r) => (na(t, e, "access private method"), r), we, $t, zt;
let C = class extends P {
  constructor() {
    super(), ua(this, we), this.state = void 0, this.error = "", this.userId = "", this.isInvite = !1, this._passwordPattern = "", this.consumeContext(j, (t) => {
      let e = "";
      this._passwordConfiguration = t?.passwordConfiguration, this._passwordConfiguration?.requireDigit && (e += "(?=.*\\d)"), this._passwordConfiguration?.requireLowercase && (e += "(?=.*[a-z])"), this._passwordConfiguration?.requireUppercase && (e += "(?=.*[A-Z])"), this._passwordConfiguration?.requireNonLetterOrDigit && (e += "(?=.*\\W)"), e += `.{${this._passwordConfiguration?.minimumPasswordLength ?? 10},}`, this._passwordPattern = e;
    });
  }
  renderHeader() {
    return this.isInvite ? l`
        <h1>Hi!</h1>
        <span>
          <umb-localize key="auth_userInviteWelcomeMessage">
            Welcome to Umbraco! Just need to get your password setup and then you're good to go
          </umb-localize>
        </span>
      ` : l`
        <h1>
          <umb-localize key="auth_newPassword">New password</umb-localize>
        </h1>
        <span>
            <umb-localize key="auth_setPasswordInstruction">Please provide a new password.</umb-localize>
        </span>
      `;
  }
  render() {
    return l`
      <uui-form>
        <form id="LoginForm" name="login" @submit=${ot(this, we, $t)}>
          <header id="header">${this.renderHeader()}</header>
          <uui-form-layout-item>
            <uui-label id="passwordLabel" for="password" slot="label" required>
              <umb-localize key="auth_newPassword">New password</umb-localize>
            </uui-label>
            <uui-input-password
              type="password"
              id="password"
              name="password"
              autocomplete="new-password"
              pattern="${this._passwordPattern}"
              .minlength=${this._passwordConfiguration?.minimumPasswordLength}
              .minlengthMessage=${this.localize.term("auth_passwordMinLength", this._passwordConfiguration?.minimumPasswordLength ?? 10)}
              .label=${this.localize.term("auth_newPassword")}
              required
              required-message=${this.localize.term("auth_passwordIsBlank")}>
            </uui-input-password>
          </uui-form-layout-item>

          <uui-form-layout-item>
            <uui-label id="confirmPasswordLabel" for="confirmPassword" slot="label" required>
              <umb-localize key="auth_confirmNewPassword">Confirm new password</umb-localize>
            </uui-label>
            <uui-input-password
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              autocomplete="new-password"
              pattern="${this._passwordPattern}"
              .minlength=${this._passwordConfiguration?.minimumPasswordLength}
              .minlengthMessage=${this.localize.term("auth_passwordMinLength", this._passwordConfiguration?.minimumPasswordLength ?? 10)}
              .label=${this.localize.term("auth_confirmNewPassword")}
              required
              required-message=${this.localize.term("auth_required")}></uui-input-password>
          </uui-form-layout-item>

          ${ot(this, we, zt).call(this)}

          <uui-button
            type="submit"
            label=${this.localize.term("auth_continue")}
            look="primary"
            color="default"
            .state=${this.state}></uui-button>
        </form>
      </uui-form>

      <umb-back-to-login-button style="margin-top: var(--uui-size-space-6)"></umb-back-to-login-button>
    `;
  }
};
we = /* @__PURE__ */ new WeakSet();
$t = function(t) {
  if (t.preventDefault(), !this._passwordConfiguration) return;
  const e = t.target;
  if (this.passwordElement.setCustomValidity(""), this.confirmPasswordElement.setCustomValidity(""), !e || !e.checkValidity()) return;
  const r = new FormData(e), o = r.get("password"), a = r.get("confirmPassword");
  let s = !1;
  if (this._passwordConfiguration.minimumPasswordLength > 0 && o.length < this._passwordConfiguration.minimumPasswordLength && (s = !0), this._passwordConfiguration.requireNonLetterOrDigit && (/\W/.test(o) || (s = !0)), this._passwordConfiguration.requireDigit && (/\d/.test(o) || (s = !0)), this._passwordConfiguration.requireLowercase && (/[a-z]/.test(o) || (s = !0)), this._passwordConfiguration.requireUppercase && (/[A-Z]/.test(o) || (s = !0)), s) {
    const i = this.localize.term(
      "auth_errorInPasswordFormat",
      this._passwordConfiguration.minimumPasswordLength,
      this._passwordConfiguration.requireNonLetterOrDigit ? 1 : 0
    ) ?? "The password does not meet the minimum requirements!";
    this.passwordElement.setCustomValidity(i);
    return;
  }
  if (o !== a) {
    const i = this.localize.term(
      "auth_passwordMismatch"
    ) ?? "The confirmed password doesn't match the new password!";
    this.confirmPasswordElement.setCustomValidity(i);
    return;
  }
  this.dispatchEvent(new CustomEvent("submit", { detail: { password: o } }));
};
zt = function() {
  return !this.error || this.state !== "failed" ? R : l`<span class="text-danger">${this.error}</span>`;
};
C.styles = [
  M`
      #header {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-5);
      }

      #header span {
        color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
        font-size: 14px;
      }

      #header h1 {
        margin: 0;
        font-weight: 400;
        font-size: var(--header-secondary-font-size);
        color: var(--uui-color-interactive);
        line-height: 1.2;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-5);
      }

      uui-form-layout-item {
        margin: 0;
      }

      uui-input-password {
        width: 100%;
        height: var(--input-height);
        border-radius: var(--uui-border-radius);
      }

      uui-button {
        width: 100%;
        margin-top: var(--uui-size-space-5);
        --uui-button-padding-top-factor: 1.5;
        --uui-button-padding-bottom-factor: 1.5;
      }

      .text-danger {
        color: var(--uui-color-danger-standalone);
      }
    `
];
U([
  dt("#password")
], C.prototype, "passwordElement", 2);
U([
  dt("#confirmPassword")
], C.prototype, "confirmPasswordElement", 2);
U([
  p()
], C.prototype, "state", 2);
U([
  p()
], C.prototype, "error", 2);
U([
  p()
], C.prototype, "userId", 2);
U([
  p({ type: Boolean, attribute: "is-invite" })
], C.prototype, "isInvite", 2);
U([
  m()
], C.prototype, "_passwordConfiguration", 2);
U([
  m()
], C.prototype, "_passwordPattern", 2);
C = U([
  x("umb-new-password-layout")
], C);
var la = Object.defineProperty, da = Object.getOwnPropertyDescriptor, Et = (t) => {
  throw TypeError(t);
}, $e = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? da(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && la(e, r, a), a;
}, qe = (t, e, r) => e.has(t) || Et("Cannot " + r), _ = (t, e, r) => (qe(t, e, "read from private field"), r ? r.call(t) : e.get(t)), pe = (t, e, r) => e.has(t) ? Et("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), Oe = (t, e, r, o) => (qe(t, e, "write to private field"), e.set(t, r), r), it = (t, e, r) => (qe(t, e, "access private method"), r), ne, X, L, ve, kt, St;
let ue = class extends P {
  constructor() {
    super(), pe(this, ve), pe(this, ne, ""), pe(this, X, ""), this.state = void 0, this.error = "", this.loading = !0, pe(this, L), this.consumeContext(j, (t) => {
      Oe(this, L, t), it(this, ve, kt).call(this);
    });
  }
  render() {
    return this.loading ? l`<uui-loader-bar></uui-loader-bar>` : this.error ? l`
          <umb-error-layout
            header=${this.localize.term("auth_error")}
            message=${this.error ?? this.localize.term("auth_defaultError")}>
          </umb-error-layout>` : l`
        <umb-new-password-layout
          @submit=${it(this, ve, St)}
          is-invite
          .userId=${_(this, X)}
          .state=${this.state}
          .error=${this.error}></umb-new-password-layout>`;
  }
};
ne = /* @__PURE__ */ new WeakMap();
X = /* @__PURE__ */ new WeakMap();
L = /* @__PURE__ */ new WeakMap();
ve = /* @__PURE__ */ new WeakSet();
kt = async function() {
  const t = new URLSearchParams(window.location.search), e = t.get("inviteCode"), r = t.get("userId");
  if (!e || !r) {
    this.error = "The invite has expired or is invalid", this.loading = !1;
    return;
  }
  if (!_(this, L)) return;
  Oe(this, ne, e), Oe(this, X, r);
  const o = await _(this, L).validateInviteCode(_(this, ne), _(this, X));
  if (o.error) {
    this.error = o.error, this.loading = !1;
    return;
  }
  if (!o.passwordConfiguration) {
    this.error = "There is no password configuration for the invite code. Please contact the administrator.", this.loading = !1;
    return;
  }
  _(this, L).passwordConfiguration = o.passwordConfiguration, this.loading = !1;
};
St = async function(t) {
  t.preventDefault();
  const e = t.detail.password;
  if (!e || !_(this, L)) return;
  this.state = "waiting";
  const r = await _(this, L).newInvitedUserPassword(e, _(this, ne), _(this, X));
  if (r.error) {
    this.error = r.error, this.state = "failed";
    return;
  }
  this.state = "success", window.location.href = _(this, L).returnPath;
};
$e([
  m()
], ue.prototype, "state", 2);
$e([
  m()
], ue.prototype, "error", 2);
$e([
  m()
], ue.prototype, "loading", 2);
ue = $e([
  x("umb-invite-page")
], ue);
var ca = Object.defineProperty, ha = Object.getOwnPropertyDescriptor, It = (t) => {
  throw TypeError(t);
}, N = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? ha(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && ca(e, r, a), a;
}, Be = (t, e, r) => e.has(t) || It("Cannot " + r), w = (t, e, r) => (Be(t, e, "read from private field"), r ? r.call(t) : e.get(t)), te = (t, e, r) => e.has(t) ? It("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), Lt = (t, e, r, o) => (Be(t, e, "write to private field"), e.set(t, r), r), Le = (t, e, r) => (Be(t, e, "access private method"), r), W, I, G, Ot, Fe, Tt, _e, Ut, Dt;
let O = class extends P {
  constructor() {
    super(), te(this, G), this.usernameIsEmail = !1, this.allowPasswordReset = !1, this._loginError = "", this.supportPersistLogin = !1, te(this, W), te(this, I), te(this, Fe, async (t) => {
      if (t.preventDefault(), this._loginError = "", this._loginState = void 0, !w(this, I)) return;
      const e = t.target;
      if (!e || !e?.checkValidity())
        return;
      const r = new FormData(e), o = r.get("username"), a = r.get("password"), s = r.has("persist");
      if (!o || !a)
        return;
      this._loginState = "waiting";
      const i = await w(this, I).login({
        username: o,
        password: a,
        persist: s
      });
      if (this._loginError = i.error || "", this._loginState = i.error ? "failed" : "success", i.status === 402) {
        w(this, I).isMfaEnabled = !0, i.twoFactorView && (w(this, I).twoFactorView = i.twoFactorView), i.twoFactorProviders && (w(this, I).mfaProviders = i.twoFactorProviders), this.dispatchEvent(new CustomEvent("umb-login-flow", { composed: !0, detail: { flow: "mfa" } }));
        return;
      }
      if (i.error)
        return;
      const n = w(this, I).returnPath;
      n && (location.href = n);
    }), te(this, _e, () => {
      w(this, W)?.requestSubmit();
    }), this.consumeContext(j, (t) => {
      Lt(this, I, t), this.supportPersistLogin = t?.supportsPersistLogin ?? !1;
    });
  }
  render() {
    return l`
			<header id="header">
				<h1 id="greeting">
					<umb-localize .key=${w(this, G, Tt)}></umb-localize>
				</h1>
				<slot name="subheadline"></slot>
			</header>
			<slot @slotchange=${Le(this, G, Ot)}></slot>
			<div id="secondary-actions">
				${ye(
      this.supportPersistLogin,
      () => l` <uui-form-layout-item>
						<uui-checkbox name="persist" .label=${this.localize.term("auth_rememberMe")}>
							<umb-localize key="auth_rememberMe">Remember me</umb-localize>
						</uui-checkbox>
					</uui-form-layout-item>`
    )}
				${ye(
      this.allowPasswordReset,
      () => l` <button type="button" id="forgot-password" @click=${Le(this, G, Dt)}>
							<umb-localize key="auth_forgottenPassword">Forgotten password?</umb-localize>
						</button>`
    )}
			</div>
			<uui-button
				@click=${w(this, _e)}
				type="submit"
				id="umb-login-button"
				look="primary"
				.label=${this.localize.term("auth_login")}
				color="default"
				.state=${this._loginState}></uui-button>

			${Le(this, G, Ut).call(this)}
		`;
  }
};
W = /* @__PURE__ */ new WeakMap();
I = /* @__PURE__ */ new WeakMap();
G = /* @__PURE__ */ new WeakSet();
Ot = async function() {
  Lt(this, W, this.slottedElements?.find((t) => t.id === "umb-login-form")), w(this, W) && (w(this, W).addEventListener("keypress", (t) => {
    t.key === "Enter" && w(this, _e).call(this);
  }), w(this, W).onsubmit = w(this, Fe));
};
Fe = /* @__PURE__ */ new WeakMap();
Tt = function() {
  return [
    "auth_greeting0",
    "auth_greeting1",
    "auth_greeting2",
    "auth_greeting3",
    "auth_greeting4",
    "auth_greeting5",
    "auth_greeting6"
  ][(/* @__PURE__ */ new Date()).getDay()];
};
_e = /* @__PURE__ */ new WeakMap();
Ut = function() {
  return !this._loginError || this._loginState !== "failed" ? R : l`<span class="text-error text-danger">${this._loginError}</span>`;
};
Dt = function() {
  this.dispatchEvent(new CustomEvent("umb-login-flow", { composed: !0, detail: { flow: "reset" } }));
};
O.styles = [
  M`
			:host {
				display: flex;
				flex-direction: column;
			}

			#header {
				text-align: center;
				display: flex;
				flex-direction: column;
				gap: var(--uui-size-space-5);
			}

			#header span {
				color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
				font-size: 14px;
			}

			#greeting {
				color: var(--uui-color-interactive);
				text-align: center;
				font-weight: 400;
				font-size: var(--header-font-size);
				margin: 0 0 var(--uui-size-layout-1);
				line-height: 1.2;
			}

			#umb-login-button {
				margin-top: var(--uui-size-space-4);
				width: 100%;
			}

			#forgot-password {
				cursor: pointer;
				background: none;
				border: 0;
				height: 1rem;
				color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
				gap: var(--uui-size-space-1);
				align-self: center;
				text-decoration: none;
				display: inline-flex;
				line-height: 1;
				font-size: 14px;
				font-family: var(--uui-font-family), sans-serif;
				margin-left: auto;
				margin-bottom: var(--uui-size-space-3);
			}

			#forgot-password:hover {
				color: var(--uui-color-interactive-emphasis);
			}

			.text-error {
				margin-top: var(--uui-size-space-4);
			}

			.text-danger {
				color: var(--uui-color-danger-standalone);
			}

			#secondary-actions {
				display: flex;
				align-items: center;
				justify-content: space-between;
			}
		`
];
N([
  p({ type: Boolean, attribute: "username-is-email" })
], O.prototype, "usernameIsEmail", 2);
N([
  er({ flatten: !0 })
], O.prototype, "slottedElements", 2);
N([
  p({ type: Boolean, attribute: "allow-password-reset" })
], O.prototype, "allowPasswordReset", 2);
N([
  m()
], O.prototype, "_loginState", 2);
N([
  m()
], O.prototype, "_loginError", 2);
N([
  m()
], O.prototype, "supportPersistLogin", 2);
O = N([
  x("umb-login-page")
], O);
async function pa(t) {
  if (t.endsWith(".html"))
    return fetch(t).then((r) => r.text());
  const e = await import(
    /* @vite-ignore */
    t
  );
  if (!e.default) throw new Error("No default export found");
  return new e.default();
}
function ma(t) {
  return typeof t == "string" ? l`${tr(t)}` : t;
}
var fa = Object.defineProperty, ga = Object.getOwnPropertyDescriptor, At = (t) => {
  throw TypeError(t);
}, ze = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? ga(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && fa(e, r, a), a;
}, We = (t, e, r) => e.has(t) || At("Cannot " + r), V = (t, e, r) => (We(t, e, "read from private field"), r ? r.call(t) : e.get(t)), st = (t, e, r) => e.has(t) ? At("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), wa = (t, e, r, o) => (We(t, e, "write to private field"), e.set(t, r), r), nt = (t, e, r) => (We(t, e, "access private method"), r), E, be, Mt, qt;
let Y = class extends P {
  constructor() {
    super(), st(this, be), this.providers = [], this.error = null, st(this, E), this.consumeContext(j, (t) => {
      wa(this, E, t), nt(this, be, Mt).call(this);
    });
  }
  renderDefaultView() {
    return l`
      <uui-form>
        <form id="LoginForm" @submit=${nt(this, be, qt)} novalidate>
          <header id="header">
            <h1>
              <umb-localize key="auth_mfaTitle">One last step</umb-localize>
            </h1>

            <p>
              <umb-localize key="auth_mfaText">
                You have enabled 2-factor authentication and must verify your identity.
              </umb-localize>
            </p>
          </header>

          <!-- if there's only one provider active, it will skip this step! -->
          ${this.providers.length > 1 ? l`
              <uui-form-layout-item>
                <uui-label id="providerLabel" for="provider" slot="label" required>
                  <umb-localize key="auth_mfaMultipleText">Please choose a 2-factor provider</umb-localize>
                </uui-label>
                <uui-select label=${this.localize.term("auth_mfaMultipleText")} id="provider" name="provider" .options=${this.providers} aria-required="true" required></uui-select>
              </uui-form-layout-item>
            ` : R}

          <uui-form-layout-item>
            <uui-label id="mfacodeLabel" for="mfacode" slot="label" required>
              <umb-localize key="auth_mfaCodeInput">Verification code</umb-localize>
            </uui-label>

            <uui-input
              autofocus
              id="mfacode"
              type="text"
              name="token"
              inputmode="numeric"
              autocomplete="one-time-code"
              placeholder=${this.localize.term("auth_mfaCodeInputHelp")}
              aria-required="true"
              required
              required-message=${this.localize.term("auth_mfaCodeInputHelp")}
              label=${this.localize.term("auth_mfaCodeInput")}
              style="width:100%;">
            </uui-input>
          </uui-form-layout-item>

          ${this.error ? l` <span class="text-danger">${this.error}</span> ` : R}

          <uui-button
            .state=${this.buttonState}
            button-style="success"
            look="primary"
            color="default"
            label=${this.localize.term("auth_validate")}
            type="submit"></uui-button>
        </form>
      </uui-form>

      <umb-back-to-login-button style="margin-top: var(--uui-size-space-6)"></umb-back-to-login-button>
    `;
  }
  async renderCustomView() {
    const t = V(this, E)?.twoFactorView;
    if (!t) return R;
    try {
      const e = await pa(t);
      return typeof e == "object" && (e.providers = this.providers.map((r) => r.value), e.returnPath = V(this, E)?.returnPath ?? ""), ma(e);
    } catch (e) {
      const r = e instanceof Error ? e.message : "Unknown error";
      return console.group("[MFA login] Failed to load custom view"), console.log("Element reference", this), console.log("Custom view", t), console.error("Failed to load custom view:", e), console.groupEnd(), l`<span class="text-danger">${r}</span>`;
    }
  }
  render() {
    return V(this, E)?.twoFactorView ? rr(this.renderCustomView(), l`
          <uui-loader-bar></uui-loader-bar>`) : this.renderDefaultView();
  }
};
E = /* @__PURE__ */ new WeakMap();
be = /* @__PURE__ */ new WeakSet();
Mt = function() {
  this.providers = V(this, E)?.mfaProviders.map((t) => ({ name: t, value: t, selected: !1 })) ?? [], this.providers.length ? this.providers[0].selected = !0 : this.error = "Error: No providers available";
};
qt = async function(t) {
  if (t.preventDefault(), !V(this, E)) return;
  this.error = null;
  const e = t.target;
  if (!e) return;
  const r = e.elements.namedItem("mfacode");
  if (r && (r.error = !1, r.errorMessage = "", r.setCustomValidity("")), !e.checkValidity()) return;
  const o = new FormData(e);
  let a = o.get("provider");
  if (!a) {
    if (!this.providers.length) {
      this.error = "No providers available";
      return;
    }
    a = this.providers[0].value;
  }
  if (!a) {
    this.error = "No provider selected";
    return;
  }
  const s = o.get("token");
  this.buttonState = "waiting";
  const i = await V(this, E).validateMfaCode(s, a);
  if (i.error) {
    r ? (r.error = !0, r.errorMessage = i.error) : this.error = i.error, this.buttonState = "failed";
    return;
  }
  this.buttonState = "success";
  const n = V(this, E).returnPath;
  n && (location.href = n);
};
Y.styles = [
  M`
      #header {
        text-align: center;
      }

      #header h1 {
        font-weight: 400;
        font-size: var(--header-secondary-font-size);
        color: var(--uui-color-interactive);
        line-height: 1.2;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-layout-2);
      }

      #provider {
        width: 100%;
      }

      uui-form-layout-item {
        margin: 0;
      }

      uui-input,
      uui-input-password {
        width: 100%;
        height: var(--input-height);
        border-radius: var(--uui-border-radius);
      }

      uui-input {
        width: 100%;
      }

      uui-button {
        width: 100%;
        --uui-button-padding-top-factor: 1.5;
        --uui-button-padding-bottom-factor: 1.5;
      }

      .text-danger {
        color: var(--uui-color-danger-standalone);
      }
    `
];
ze([
  m()
], Y.prototype, "providers", 2);
ze([
  m()
], Y.prototype, "buttonState", 2);
ze([
  m()
], Y.prototype, "error", 2);
Y = ze([
  x("umb-mfa-page")
], Y);
var va = Object.defineProperty, ba = Object.getOwnPropertyDescriptor, Bt = (t) => {
  throw TypeError(t);
}, H = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? ba(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && va(e, r, a), a;
}, Re = (t, e, r) => e.has(t) || Bt("Cannot " + r), ae = (t, e, r) => (Re(t, e, "read from private field"), e.get(t)), ut = (t, e, r) => e.has(t) ? Bt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), ya = (t, e, r, o) => (Re(t, e, "write to private field"), e.set(t, r), r), Te = (t, e, r) => (Re(t, e, "access private method"), r), D, oe, Ft, Wt, Rt;
let A = class extends P {
  constructor() {
    super(), ut(this, oe), this.state = void 0, this.page = "new", this.error = "", this.userId = "", this.resetCode = "", this.loading = !0, ut(this, D), this.consumeContext(j, (t) => {
      ya(this, D, t), Te(this, oe, Ft).call(this);
    });
  }
  render() {
    return this.loading ? l`<uui-loader-bar></uui-loader-bar>` : Te(this, oe, Rt).call(this);
  }
};
D = /* @__PURE__ */ new WeakMap();
oe = /* @__PURE__ */ new WeakSet();
Ft = async function() {
  const t = new URLSearchParams(window.location.search), e = t.get("resetCode"), r = t.get("userId");
  if (!r || !e) {
    this.page = "error", this.loading = !1;
    return;
  }
  if (!ae(this, D)) return;
  this.resetCode = e, this.userId = r;
  const o = await ae(this, D).validatePasswordResetCode(this.userId, this.resetCode);
  if (o.error) {
    this.page = "error", this.error = o.error, this.loading = !1;
    return;
  }
  if (!o.passwordConfiguration) {
    this.page = "error", this.error = "Password configuration is missing", this.loading = !1;
    return;
  }
  ae(this, D).passwordConfiguration = o.passwordConfiguration, this.loading = !1;
};
Wt = async function(t) {
  if (t.preventDefault(), this.error = "", !ae(this, D)) return;
  const e = t.detail.password;
  this.state = "waiting";
  const r = await ae(this, D).newPassword(e, this.resetCode, this.userId);
  if (r.error) {
    this.state = "failed", this.error = r.error;
    return;
  }
  this.state = "success", this.page = "done";
};
Rt = function() {
  switch (this.page) {
    case "new":
      return l`
          <umb-new-password-layout
            @submit=${Te(this, oe, Wt)}
            .userId=${this.userId}
            .state=${this.state}
            .error=${this.error}></umb-new-password-layout>`;
    case "error":
      return l`
          <umb-error-layout
            header=${this.localize.term("auth_error")}
            message=${this.error ?? this.localize.term("auth_defaultError")}>
          </umb-error-layout>`;
    case "done":
      return l`
          <umb-confirmation-layout
            header=${this.localize.term("auth_success")}
            message=${this.localize.term("auth_setPasswordConfirmation")}>
          </umb-confirmation-layout>`;
  }
};
H([
  m()
], A.prototype, "state", 2);
H([
  m()
], A.prototype, "page", 2);
H([
  m()
], A.prototype, "error", 2);
H([
  m()
], A.prototype, "userId", 2);
H([
  m()
], A.prototype, "resetCode", 2);
H([
  m()
], A.prototype, "loading", 2);
A = H([
  x("umb-new-password-page")
], A);
var _a = Object.defineProperty, Ca = Object.getOwnPropertyDescriptor, Vt = (t) => {
  throw TypeError(t);
}, Ve = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? Ca(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = (o ? i(e, r, a) : i(a)) || a);
  return o && a && _a(e, r, a), a;
}, jt = (t, e, r) => e.has(t) || Vt("Cannot " + r), xa = (t, e, r) => (jt(t, e, "read from private field"), r ? r.call(t) : e.get(t)), lt = (t, e, r) => e.has(t) ? Vt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), Ue = (t, e, r) => (jt(t, e, "access private method"), r), je, ie, Nt, Ht, Gt;
let le = class extends P {
  constructor() {
    super(...arguments), lt(this, ie), this.resetCallState = void 0, this.error = "", lt(this, je, async (t) => {
      t.preventDefault();
      const e = t.target;
      if (!e || !e.checkValidity()) return;
      const o = new FormData(e).get("email");
      this.resetCallState = "waiting";
      const a = await this.getContext(j);
      if (!a) {
        this.resetCallState = "failed", this.error = "Authentication context not available.";
        return;
      }
      const s = await a.resetPassword(o);
      this.resetCallState = s.error ? "failed" : "success", this.error = s.error || "";
    });
  }
  render() {
    return this.resetCallState === "success" ? Ue(this, ie, Gt).call(this) : Ue(this, ie, Nt).call(this);
  }
};
je = /* @__PURE__ */ new WeakMap();
ie = /* @__PURE__ */ new WeakSet();
Nt = function() {
  return l`
			<uui-form>
				<form id="LoginForm" name="login" @submit="${xa(this, je)}">
					<header id="header">
						<h1>
							<umb-localize key="auth_forgottenPassword">Forgotten password?</umb-localize>
						</h1>
						<span>
							<umb-localize key="auth_forgottenPasswordInstruction">
								An email will be sent to the address specified with a link to reset your password
							</umb-localize>
						</span>
					</header>

					<uui-form-layout-item>
						<uui-label for="email" slot="label" required>
							<umb-localize key="auth_email">Email</umb-localize>
						</uui-label>
						<uui-input
							type="email"
							id="email"
							name="email"
							.label=${this.localize.term("auth_email")}
							required
							required-message=${this.localize.term("auth_required")}>
						</uui-input>
					</uui-form-layout-item>

					${Ue(this, ie, Ht).call(this)}

					<uui-button
						type="submit"
						.label=${this.localize.term("auth_submit")}
						look="primary"
						color="default"
						.state=${this.resetCallState}></uui-button>
				</form>
			</uui-form>

			<umb-back-to-login-button style="margin-top: var(--uui-size-space-6)"></umb-back-to-login-button>
		`;
};
Ht = function() {
  return !this.error || this.resetCallState !== "failed" ? R : l`<span class="text-danger">${this.error}</span>`;
};
Gt = function() {
  return l`
			<umb-confirmation-layout
				header=${this.localize.term("auth_forgottenPassword")}
				message=${this.localize.term("auth_requestPasswordResetConfirmation")}>
			</umb-confirmation-layout>
		`;
};
le.styles = [
  M`
			#header {
				text-align: center;
				display: flex;
				flex-direction: column;
				gap: var(--uui-size-space-5);
			}

			#header span {
				color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
				font-size: 14px;
			}

			#header h1 {
				margin: 0;
				font-weight: 400;
				font-size: var(--header-secondary-font-size);
				color: var(--uui-color-interactive);
				line-height: 1.2;
			}

			form {
				display: flex;
				flex-direction: column;
				gap: var(--uui-size-layout-2);
			}

			uui-form-layout-item {
				margin: 0;
			}

			uui-input,
			uui-input-password {
				width: 100%;
				height: var(--input-height);
				border-radius: var(--uui-border-radius);
			}

			uui-input {
				width: 100%;
			}

			uui-button {
				width: 100%;
				--uui-button-padding-top-factor: 1.5;
				--uui-button-padding-bottom-factor: 1.5;
			}

			#resend {
				display: inline-flex;
				font-size: 14px;
				align-self: center;
				gap: var(--uui-size-space-1);
			}

			#resend a {
				color: var(--uui-color-selected);
				font-weight: 600;
				text-decoration: none;
			}

			#resend a:hover {
				color: var(--uui-color-interactive-emphasis);
			}
		`
];
Ve([
  m()
], le.prototype, "resetCallState", 2);
Ve([
  m()
], le.prototype, "error", 2);
le = Ve([
  x("umb-reset-password-page")
], le);
var Pa = Object.getOwnPropertyDescriptor, Jt = (t) => {
  throw TypeError(t);
}, $a = (t, e, r, o) => {
  for (var a = o > 1 ? void 0 : o ? Pa(e, r) : e, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (a = i(a) || a);
  return a;
}, za = (t, e, r) => e.has(t) || Jt("Cannot " + r), Ea = (t, e, r) => e.has(t) ? Jt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), ka = (t, e, r) => (za(t, e, "access private method"), r), De, Zt;
let Ae = class extends P {
  constructor() {
    super(...arguments), Ea(this, De);
  }
  render() {
    return l`
			<button type="button" @click=${ka(this, De, Zt)}>
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
					<path
						fill="currentColor"
						d="M7.82843 10.9999H20V12.9999H7.82843L13.1924 18.3638L11.7782 19.778L4 11.9999L11.7782 4.22168L13.1924 5.63589L7.82843 10.9999Z"></path>
				</svg>
				<span><umb-localize key="auth_returnToLogin">Return to login form</umb-localize></span>
			</button>
		`;
  }
};
De = /* @__PURE__ */ new WeakSet();
Zt = function() {
  this.dispatchEvent(new CustomEvent("umb-login-flow", { composed: !0, detail: { flow: "login", status: null } }));
};
Ae.styles = [
  M`
			:host {
				display: flex;
				align-items: center;
				justify-content: center;
			}
			button {
				cursor: pointer;
				background: none;
				border: 0;
				height: 1rem;
				color: var(--uui-color-text-alt); /* TODO Change to uui color when uui gets a muted text variable */
				gap: var(--uui-size-space-1);
				align-self: center;
				text-decoration: none;
				display: inline-flex;
				line-height: 1;
				font-size: 14px;
				font-family: var(--uui-font-family), sans-serif;
			}
			button svg {
				width: 1rem;
			}
			button:hover {
				color: var(--uui-color-interactive-emphasis);
			}
		`
];
Ae = $a([
  x("umb-back-to-login-button")
], Ae);
export {
  j as UMB_AUTH_CONTEXT,
  Fr as UmbAuthContext,
  Z as UmbAuthLayoutElement,
  Wr as UmbSlimBackofficeController
};
//# sourceMappingURL=login.js.map

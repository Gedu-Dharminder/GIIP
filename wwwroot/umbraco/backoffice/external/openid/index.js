class s {
  constructor(e) {
    this.accessToken = e.access_token, this.tokenType = e.token_type || "bearer", e.expires_in && (this.expiresIn = parseInt(e.expires_in, 10)), this.refreshToken = e.refresh_token, this.scope = e.scope, this.idToken = e.id_token, this.issuedAt = e.issued_at || Math.round(Date.now() / 1e3);
  }
  toJson() {
    return {
      access_token: this.accessToken,
      id_token: this.idToken,
      refresh_token: this.refreshToken,
      scope: this.scope,
      token_type: this.tokenType,
      issued_at: this.issuedAt,
      expires_in: this.expiresIn?.toString()
    };
  }
  isValid(e = 0) {
    return this.expiresIn ? Math.round(Date.now() / 1e3) < this.issuedAt + this.expiresIn + e : !0;
  }
}
class o {
  constructor(e) {
    this.error = e.error, this.errorDescription = e.error_description, this.errorUri = e.error_uri;
  }
  toJson() {
    return {
      error: this.error,
      error_description: this.errorDescription,
      error_uri: this.errorUri
    };
  }
}
class n {
  constructor(e) {
    this.authorizationEndpoint = e.authorization_endpoint, this.tokenEndpoint = e.token_endpoint, this.revocationEndpoint = e.revocation_endpoint, this.userInfoEndpoint = e.userinfo_endpoint, this.endSessionEndpoint = e.end_session_endpoint;
  }
  toJson() {
    return {
      authorization_endpoint: this.authorizationEndpoint,
      token_endpoint: this.tokenEndpoint,
      revocation_endpoint: this.revocationEndpoint,
      end_session_endpoint: this.endSessionEndpoint,
      userinfo_endpoint: this.userInfoEndpoint
    };
  }
}
class i {
  static {
    this.RESPONSE_TYPE_TOKEN = "token";
  }
  static {
    this.RESPONSE_TYPE_CODE = "code";
  }
  constructor(e) {
    this.clientId = e.client_id, this.redirectUri = e.redirect_uri, this.scope = e.scope, this.responseType = e.response_type || i.RESPONSE_TYPE_CODE, this.state = e.state || "", this.extras = e.extras, this.internal = e.internal;
  }
  setupCodeVerifier() {
    return Promise.resolve();
  }
  toJson() {
    return Promise.resolve({
      response_type: this.responseType,
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      scope: this.scope,
      state: this.state,
      extras: this.extras,
      internal: this.internal
    });
  }
}
class c {
  constructor(e) {
    this.code = e.code, this.state = e.state;
  }
}
class a {
  constructor(e) {
    this.error = e.error, this.errorDescription = e.error_description, this.errorUri = e.error_uri, this.state = e.state;
  }
}
const h = "authorization_code", d = "refresh_token";
class _ {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setAuthorizationListener(e) {
  }
}
class p {
  async getItem(e) {
    return localStorage.getItem(e);
  }
  async setItem(e, r) {
    localStorage.setItem(e, r);
  }
  async removeItem(e) {
    localStorage.removeItem(e);
  }
}
class u {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  parse(e, r) {
    return {};
  }
  stringify(e) {
    return new URLSearchParams(e).toString();
  }
}
class l {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  xhr(e) {
    return Promise.reject(new Error("FetchRequestor is deprecated"));
  }
}
class k {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  constructor(...e) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setAuthorizationNotifier(e) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  performAuthorizationRequest(e, r) {
    return Promise.reject(new Error("RedirectRequestHandler is deprecated"));
  }
  completeAuthorizationRequestIfPossible() {
    return Promise.resolve(null);
  }
  cleanupStaleAuthorizationData() {
    return Promise.resolve();
  }
}
class T {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  constructor(...e) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  performTokenRequest(e, r) {
    return Promise.reject(new Error("BaseTokenRequestHandler is deprecated"));
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  performRevokeTokenRequest(e, r) {
    return Promise.reject(new Error("BaseTokenRequestHandler is deprecated"));
  }
}
class E {
  constructor(e) {
    this.clientId = e.client_id, this.redirectUri = e.redirect_uri, this.grantType = e.grant_type, this.code = e.code, this.refreshToken = e.refresh_token, this.extras = e.extras;
  }
}
class R {
  constructor(e) {
    this.token = e.token, this.tokenTypeHint = e.token_type_hint, this.clientId = e.client_id;
  }
}
export {
  a as AuthorizationError,
  _ as AuthorizationNotifier,
  i as AuthorizationRequest,
  c as AuthorizationResponse,
  n as AuthorizationServiceConfiguration,
  T as BaseTokenRequestHandler,
  u as BasicQueryStringUtils,
  l as FetchRequestor,
  h as GRANT_TYPE_AUTHORIZATION_CODE,
  d as GRANT_TYPE_REFRESH_TOKEN,
  p as LocalStorageBackend,
  k as RedirectRequestHandler,
  R as RevokeTokenRequest,
  o as TokenError,
  E as TokenRequest,
  s as TokenResponse
};
//# sourceMappingURL=index.js.map

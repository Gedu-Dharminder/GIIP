const C = "en";
class g {
  constructor() {
    this.connectedControllers = /* @__PURE__ */ new Set(), this.#e = /* @__PURE__ */ new Set(), this.#t = void 0, this.localizations = /* @__PURE__ */ new Map(), this.documentDirection = document.documentElement.dir || "ltr", this.documentLanguage = document.documentElement.lang || navigator.language, this.#i = this.registerLocalization.bind(this), this.updateAll = () => {
      const t = document.documentElement.dir || "ltr", e = document.documentElement.lang || navigator.language;
      this.documentDirection === t && this.documentLanguage === e || (this.documentDirection = t, this.documentLanguage = e, this.connectedControllers.forEach((n) => {
        n.documentUpdate();
      }), this.#t && (cancelAnimationFrame(this.#t), this.#t = void 0), this.#e.clear());
    }, this.#s = () => {
      this.#t = void 0, this.connectedControllers.forEach((t) => {
        t.keysChanged(this.#e);
      }), this.#e.clear();
    }, this.#n = new MutationObserver(this.updateAll), this.#n.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["dir", "lang"]
    });
  }
  #n;
  #e;
  #t;
  get fallback() {
    return this.localizations.get("en");
  }
  appendConsumer(t) {
    this.connectedControllers.has(t) || this.connectedControllers.add(t);
  }
  removeConsumer(t) {
    this.connectedControllers.delete(t);
  }
  /**
   * Registers one or more translations
   * @param t
   */
  registerLocalization(t) {
    const e = t.$code.toLowerCase();
    this.localizations.has(e) ? this.localizations.set(e, { ...this.localizations.get(e), ...t }) : this.localizations.set(e, t);
    const n = Object.keys(t);
    for (const s of n)
      this.#e.add(s);
    this.#o();
  }
  #i;
  registerManyLocalizations(t) {
    t.map(this.#i);
  }
  #s;
  /**
   * Request an update of all consumers of the keys defined in #changedKeys.
   * This waits one frame, which ensures that multiple changes are collected into one.
   */
  #o() {
    this.#t || (this.#t = requestAnimationFrame(this.#s));
  }
}
const a = new g(), p = /* @__PURE__ */ Symbol();
class L {
  constructor(t) {
    this.controllerAlias = p, this.#t = new Array(), this.#n = t, this.#e = t.getHostElement(), this.#n.addUmbController(this);
  }
  #n;
  #e;
  #t;
  hostConnected() {
    a.appendConsumer(this);
  }
  hostDisconnected() {
    a.removeConsumer(this);
  }
  destroy() {
    this.#n?.removeUmbController(this), this.#e = void 0, this.#t.length = 0;
  }
  documentUpdate() {
    this.#e?.requestUpdate?.();
  }
  keysChanged(t) {
    this.#t.find((n) => t.has(n)) && this.#e?.requestUpdate?.();
  }
  /**
   * Gets the host element's directionality as determined by the `dir` attribute. The return value is transformed to
   * lowercase.
   * @returns {string} - the directionality.
   */
  dir() {
    return `${this.#e?.dir || a.documentDirection}`.toLowerCase();
  }
  /**
   * Gets the host element's language as determined by the `lang` attribute. The return value is transformed to
   * lowercase.
   * @returns {string} - the language code.
   */
  lang() {
    return `${this.#e?.lang || a.documentLanguage}`.toLowerCase();
  }
  #i(t) {
    const e = new Intl.Locale(t), n = e?.language.toLowerCase(), s = e?.region?.toLowerCase() ?? "", i = a.localizations.get(`${n}-${s}`), o = a.localizations.get(n);
    return { locale: e, language: n, region: s, primary: i, secondary: o };
  }
  /**
   * Looks up a localization entry for the given key.
   * Searches in order: primary (regional) → secondary (language) → fallback (en).
   * Also tracks the key usage for reactive updates.
   * @param {string} key - the localization key to look up.
   * @returns {any} - the localization entry (string or function), or null if not found.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  #s(t) {
    this.#t.includes(t) || this.#t.push(t);
    const { primary: e, secondary: n } = this.#i(this.lang());
    return e?.[t] ? e[t] : n?.[t] ? n[t] : a.fallback?.[t] ? a.fallback[t] : null;
  }
  /**
   * Processes a localization entry (string or function) with the provided arguments.
   * @param {any} term - the localization entry to process.
   * @param {unknown[]} args - the arguments to apply to the term.
   * @returns {string} - the processed term as a string.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  #o(t, e) {
    return typeof t == "function" ? t(...e) : typeof t == "string" && e.length ? t.replace(/(%(\d+)%|\{(\d+)\})/g, (n, s, i, o) => {
      const r = i || o;
      return typeof e[r] < "u" ? String(e[r]) : n;
    }) : String(t);
  }
  /**
   * Outputs a translated term.
   * @param {string} key - the localization key, the indicator of what localization entry you want to retrieve.
   * @param {unknown[]} args - the arguments to parse for this localization entry.
   * @returns {string} - the translated term as a string.
   * @example
   * Retrieving a term without any arguments:
   * ```ts
   * this.localize.term('area_term');
   * ```
   * Retrieving a term with arguments:
   * ```ts
   * this.localize.term('general_greeting', ['John']);
   * ```
   */
  term(t, ...e) {
    const n = this.#s(t);
    return n === null ? String(t) : this.#o(n, e);
  }
  /**
   * Returns the localized term for the given key, or the default value if not found.
   * This method follows the same resolution order as term() (primary → secondary → fallback),
   * but returns the provided defaultValue instead of the key when no translation is found.
   * @param {string} key - the localization key, the indicator of what localization entry you want to retrieve.
   * @param {string | null} defaultValue - the value to return if the key is not found in any localization set.
   * @param {unknown[]} args - the arguments to parse for this localization entry.
   * @returns {string | null} - the translated term or the default value.
   * @example
   * Retrieving a term with fallback:
   * ```ts
   * this.localize.termOrDefault('general_close', 'X');
   * ```
   * Retrieving a term with fallback and arguments:
   * ```ts
   * this.localize.termOrDefault('general_greeting', 'Hello!', userName);
   * ```
   * Retrieving a term with null as fallback:
   * ```ts
   * this.localize.termOrDefault('general_close', null);
   * ```
   */
  termOrDefault(t, e, ...n) {
    const s = this.#s(t);
    return s === null ? e : this.#o(s, n);
  }
  /**
   * Outputs a localized date in the specified format.
   * @param {Date} dateToFormat - the date to format.
   * @param {Intl.DateTimeFormatOptions} options - the options to use when formatting the date.
   * @returns {string}
   */
  date(t, e) {
    return t = new Date(t), new Intl.DateTimeFormat(this.lang(), e).format(t);
  }
  /**
   * Outputs a localized number in the specified format.
   * @param {number | string} numberToFormat - the number or string to format.
   * @param {Intl.NumberFormatOptions} options - the options to use when formatting the number.
   * @returns {string} - the formatted number.
   */
  number(t, e) {
    return t = Number(t), isNaN(t) ? "" : new Intl.NumberFormat(this.lang(), e).format(t);
  }
  /**
   * Outputs a localized time in relative format.
   * @example "in 2 days"
   * @param {number} value - the value to format.
   * @param {Intl.RelativeTimeFormatUnit} unit - the unit of time to format.
   * @param {Intl.RelativeTimeFormatOptions} options - the options to use when formatting the time.
   * @returns {string} - the formatted time.
   */
  relativeTime(t, e, n) {
    return new Intl.RelativeTimeFormat(this.lang(), n).format(t, e);
  }
  /**
   * Outputs a localized compounded time in a duration format.
   * @example "2 days, 3 hours and 5 minutes"
   * @param {Date} fromDate - the date to compare from.
   * @param {Date} toDate - the date to compare to, usually the current date (default: current date).
   * @param {object} options - the options to use when formatting the time.
   * @returns {string} - the formatted time, example: "2 days, 3 hours, 5 minutes"
   */
  duration(t, e, n) {
    const s = new Date(t), i = new Date(e ?? Date.now()), o = Math.abs(s.getTime() - i.getTime()), r = Math.abs(Math.floor(o / 1e3));
    if (!("DurationFormat" in Intl))
      return `${r} seconds`;
    const l = Math.floor(o / (1e3 * 60 * 60 * 24)), c = Math.floor(o % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60)), h = Math.floor(o % (1e3 * 60 * 60) / (1e3 * 60)), m = Math.floor(o % (1e3 * 60) / 1e3), f = {
      style: "long",
      ...n
    }, u = new Intl.DurationFormat(this.lang(), f);
    return l === 0 && c === 0 && h === 0 ? u.format({ seconds: r }) : u.format({
      days: l,
      hours: c,
      minutes: h,
      seconds: m
    });
  }
  /**
   * Outputs a localized list of values in the specified format.
   * @example "one, two, and three"
   * @param {Iterable<string>} values - the values to format.
   * @param {Intl.ListFormatOptions} options - the options to use when formatting the list.
   * @returns {string} - the formatted list.
   */
  list(t, e) {
    return new Intl.ListFormat(this.lang(), e).format(t);
  }
  /**
   * Translates a string containing one or more terms. The terms should be prefixed with a `#` character.
   * If the term is found in the localization set, it will be replaced with the localized term.
   * If the term is not found, the original term will be returned.
   * @param {string | undefined} text The text to translate.
   * @param {unknown[]} args The arguments to parse for this localization entry.
   * @returns {string} The translated text.
   */
  string(t, ...e) {
    if (typeof t != "string")
      return "";
    const n = /#\w+/g;
    return t.replace(n, (i) => {
      const o = i.slice(1), r = this.#s(o);
      return r === null ? i : this.#o(r, e);
    });
  }
}
export {
  C as UMB_DEFAULT_LOCALIZATION_CULTURE,
  L as UmbLocalizationController,
  g as UmbLocalizationManager,
  a as umbLocalizationManager
};
//# sourceMappingURL=index.js.map

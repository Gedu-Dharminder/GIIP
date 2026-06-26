import { BehaviorSubject as U, map as b, distinctUntilChanged as d, shareReplay as p, combineLatest as g } from "@umbraco-cms/backoffice/external/rxjs";
class q {
  #e;
  #t;
  #s;
  constructor(e, t) {
    this.#e = e, t && (this.#t = t, this.#s = e.subscribe(t));
  }
  /**
   * provides a promise which is resolved ones the observer got a value that is not undefined.
   * Notice this promise will resolve immediately if the Observable holds an empty array or empty string.
   *
   */
  asPromise() {
    return new Promise((e) => {
      let t = !0, i = !1;
      const r = this.#e.subscribe((n) => {
        n !== void 0 && (t ? i = !0 : (r.unsubscribe(), this.#t || this.destroy()), e(n));
      });
      t = !1, i && (r.unsubscribe(), this.#t || this.destroy());
    });
  }
  hostConnected() {
    this.#s?.closed && this.#t && (this.#s = this.#e.subscribe(this.#t));
  }
  hostDisconnected() {
    this.#s?.unsubscribe();
  }
  destroy() {
    this.#s && (this.#s.unsubscribe(), this.#t = void 0, this.#s = void 0), this.#e = void 0;
  }
}
class C extends q {
  #e;
  #t;
  get controllerAlias() {
    return this.#t;
  }
  constructor(e, t, i, r) {
    super(t, i), this.#e = e, this.#t = r, e.addUmbController(this);
  }
  destroy() {
    this.#e?.removeUmbController(this), this.#e = void 0, super.destroy();
  }
}
class o {
  constructor(e) {
    this._subject = new U(e);
  }
  /**
   * @function asObservable
   * @returns {Observable} Observable that the State casts to.
   * @description - Creates a new Observable with this State as the source. Observe this to subscribe to its value and future changes.
   * @example <caption>Example observe the data of a state</caption>
   * const myState = new UmbArrayState('Hello world');
   *
   * this.observe(myState, (latestStateValue) => console.log("Value is: ", latestStateValue));
   */
  asObservable() {
    return this._subject.asObservable();
  }
  /**
   * @property {unknown} value - the value of the State.
   * @description - Holds the current data of this state.
   * @returns {unknown} Observable that
   * @example <caption>Example retrieve the current data of a state</caption>
   * const myState = new UmbArrayState('Hello world');
   * console.log("Value is: ", myState.value);
   */
  get value() {
    return this.getValue();
  }
  /**
   * @function getValue
   * @returns {unknown} The current data of this state.
   * @description - Provides the current data of this state.
   * @example <caption>Example retrieve the current data of a state</caption>
   * const myState = new UmbArrayState('Hello world');
   * console.log("Value is: ", myState.value);
   */
  getValue() {
    return this._subject.getValue();
  }
  /**
   * @function destroy
   * @description - Destroys this state and completes all observations made to it.
   */
  destroy() {
    this._subject?.complete(), this._subject = void 0;
  }
  /**
   * @function setValue
   * @param {unknown} data - The next data for this state to hold.
   * @description - Set the data of this state, if data is different than current this will trigger observations to update.
   * @example <caption>Example change the data of a state</caption>
   * const myState = new UmbArrayState('Good morning');
   * // myState.value is equal 'Good morning'.
   * myState.setValue('Goodnight')
   * // myState.value is equal 'Goodnight'.
   */
  setValue(e) {
    this._subject && e !== this._subject.getValue() && this._subject.next(e);
  }
}
class y extends o {
  constructor(e) {
    super(e);
  }
}
class S extends o {
  constructor(e) {
    super(e);
  }
}
function z(s, e, t) {
  const i = [...s];
  if (t) {
    const r = t(e), n = i.findIndex((u) => t(u) === r);
    n !== -1 ? i[n] = e : i.push(e);
  } else
    i.push(e);
  return i;
}
function A(s, e) {
  return Object.assign(Object.create(Object.getPrototypeOf(s)), s, e);
}
function P(s, e) {
  return s && e && s.equal(e) || s === void 0 && e === void 0;
}
function h(s, e) {
  return s === void 0 && e === void 0 || JSON.stringify(s) === JSON.stringify(e);
}
function m(s, e) {
  return typeof s == "object" && typeof e == "object" ? h(s, e) : s === e;
}
function a(s, e, t) {
  return s.pipe(
    b(e),
    d(t || m),
    p(1)
  );
}
const l = Object.freeze(function(e) {
  return e != null && typeof e == "object" && (Object.freeze(e), Object.getOwnPropertyNames(e)?.forEach(function(t) {
    // eslint-disable-next-line no-prototype-builtins
    e.hasOwnProperty(t) && e[t] != null && typeof e[t] == "object" && !Object.isFrozen(e[t]) && l(e[t]);
  })), e;
});
function T(s, e) {
  return [...s].filter((t) => e(t));
}
function E(s, e, t) {
  return g(s).pipe(
    b(e),
    d(t ?? m),
    p(1)
  );
}
function F(s, e) {
  return new Promise((t, i) => {
    let r = !0, n = !1;
    const u = s.subscribe(async (c) => {
      await e(c).catch(() => {
        r ? n = !0 : u.unsubscribe(), i(c);
      }) === !0 && (r ? n = !0 : u.unsubscribe(), t(c));
    });
    r = !1, n && u.unsubscribe();
  });
}
const I = g;
function j(s, e, t) {
  const i = [...s], r = i.findIndex((n) => t(n));
  return r !== -1 && (i[r] = { ...i[r], ...e }), i;
}
function x(s, e, t, i) {
  const r = t(e), n = s.findIndex((u) => t(u) === r);
  return n !== -1 ? s[n] = e : i === -1 || i >= s.length ? s.push(e) : s.splice(i, 0, e), s;
}
function f(s, e, t) {
  const i = t(e), r = s.findIndex((n) => t(n) === i);
  return r !== -1 ? s[r] = e : s.push(e), s;
}
function v(s, e, t) {
  const i = t(e), r = s.findIndex((n) => t(n) === i);
  return r !== -1 && (s[r] = e), s;
}
function R(s) {
  let e = 0, t = 0;
  const i = s.length;
  for (; t < i; )
    e = (e << 5) - e + s.charCodeAt(t++), e |= 0;
  return e;
}
function w(s, e) {
  return s === e;
}
class D extends o {
  constructor(e) {
    super(e);
  }
  asObservablePart(e, t) {
    return a(this._subject, e, t ?? w);
  }
}
class B extends o {
  constructor(e) {
    super(e);
  }
  /**
   * @function createObservablePart
   * @param {(mappable: UmbClassStateData | undefined) => unknown} mappingFunction - Method to return the part for this Observable to return.
   * @param {(previousResult: unknown, currentResult: unknown) => boolean} [memoizationFunction] - Method to Compare if the data has changed. Should return true when data is different.
   * @returns {Observable<unknown>} - an observable.
   * @description - Creates an Observable from this State.
   */
  asObservablePart(e, t) {
    return a(this._subject, e, t);
  }
  /**
   * @function setValue
   * @param {UmbClassStateData | undefined} data - The next data for this state to hold.
   * @description - Set the data of this state, if data is different than current this will trigger observations to update.
   */
  setValue(e) {
    if (!this._subject) return;
    const t = this._subject.getValue();
    e && t?.equal(e) || this._subject.next(e);
  }
}
class V extends o {
  #e;
  #t;
  constructor(e) {
    super(l(e)), this.#t = this._subject.getValue();
  }
  /**
   * @function createObservablePart
   * @param {(mappable: T) => R} mappingFunction - Method to return the part for this Observable to return.
   * @param {(previousResult: R, currentResult: R) => boolean} [memoizationFunction] - Method to Compare if the data has changed. Should return true when data is different.
   * @returns {Observable<R>}
   * @description - Creates an Observable from this State.
   */
  asObservablePart(e, t) {
    return a(this._subject, e, t ?? h);
  }
  /**
   * @function setValue
   * @param {T} data - The next data for this state to hold.
   * @description - Set the data of this state, if data is different than current this will trigger observations to update.
   */
  setValue(e) {
    if (!this._subject) return;
    const t = l(e);
    this.#t = t, !this.#e && !h(t, this._subject.getValue()) && this._subject.next(t);
  }
  getValue() {
    return this.#t;
  }
  /**
   * @function mute
   * @description - Set mute for this state.
   */
  mute() {
    this.#e || (this.#e = !0);
  }
  /**
   * @function unmute
   * @description - Unset the mute of this state.
   */
  unmute() {
    this.#e && (this.#e = !1, h(this.#t, this._subject.getValue()) || this._subject?.next(this.#t));
  }
  /**
   * @function isMuted
   * @description - Check if the state is muted.
   * @returns {boolean} - Returns true if the state is muted.
   */
  isMuted() {
    return this.#e;
  }
  /**
   * @function getMutePromise
   * @description - Get a promise which resolves when the mute is unset.
   * @returns {Promise<void>}
   */
  getMutePromise() {
    return new Promise((e) => {
      if (!this.#e) {
        e();
        return;
      }
      const t = this._subject.subscribe(() => {
        t.unsubscribe(), e();
      });
    });
  }
}
function M(s, e, t) {
  const i = t(e), r = s.findIndex((n) => t(n) === i);
  return r !== -1 ? s[r] = e : s.unshift(e), s;
}
class N extends V {
  #e;
  constructor(e, t) {
    super(e), this.getUniqueMethod = t;
  }
  /**
   * @function sortBy
   * @param {(a: T, b: T) => number} sortMethod - A method to be used for sorting every time data is set.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - A sort method to this Subject.
   * @example <caption>Example add sort method</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.key);
   * myState.sortBy((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
   */
  sortBy(e) {
    this.#e = e;
    const t = this.getValue();
    return t && super.setValue([...t].sort(this.#e)), this;
  }
  /**
   * @function setValue
   * @param value
   * @param {T} data - The next data for this state to hold.
   * @description - Set the data of this state, if sortBy has been defined for this state the data will be sorted before set. If data is different than current this will trigger observations to update.
   * @example <caption>Example change the data of a state</caption>
   * const myState = new UmbArrayState(['Good morning']);
   * // myState.value is equal ['Good morning'].
   * myState.setValue(['Goodnight'])
   * // myState.value is equal ['Goodnight'].
   */
  setValue(e) {
    e && this.#e ? super.setValue([...e].sort(this.#e)) : super.setValue(e);
  }
  /**
   * @function clear
   * @description - Set the data of this state to an empty array.
   * @example <caption>Example clearing the data of a state</caption>
   * const myState = new UmbArrayState(['Good morning']);
   * // myState.value is equal ['Good morning'].
   * myState.clear()
   * // myState.value is equal [].
   */
  clear() {
    super.setValue([]);
  }
  /**
   * @function getHasOne
   * @param {U} unique - the unique value to compare with.
   * @returns {boolean} Wether it existed
   * @description - Check if a unique value exists in the current data of this Subject.
   * @example <caption>Example check for key to exist.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.key);
   * myState.hasOne(1);
   */
  getHasOne(e) {
    if (this.getUniqueMethod)
      return this.getValue().some((t) => this.getUniqueMethod(t) === e);
    throw new Error("Cannot use hasOne when no unique method provided to check for uniqueness");
  }
  /**
   * @function remove
   * @param {U[]} uniques - The unique values to remove.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Remove some new data of this Subject.
   * @example <caption>Example remove entry with id '1' and '2'</caption>
   * const data = [
   * 	{ id: 1, value: 'foo'},
   * 	{ id: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.id);
   * myState.remove([1, 2]);
   */
  remove(e) {
    if (this.getUniqueMethod) {
      let t = this.getValue();
      if (!t) return this;
      e.forEach((i) => {
        t = t.filter((r) => this.getUniqueMethod(r) !== i);
      }), this.setValue(t);
    }
    return this;
  }
  /**
   * @function removeOne
   * @param {U} unique - The unique value to remove.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Remove some new data of this Subject.
   * @example <caption>Example remove entry with id '1'</caption>
   * const data = [
   * 	{ id: 1, value: 'foo'},
   * 	{ id: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.id);
   * myState.removeOne(1);
   */
  removeOne(e) {
    if (this.getUniqueMethod) {
      let t = this.getValue();
      if (!t) return this;
      t = t.filter((i) => this.getUniqueMethod(i) !== e), this.setValue(t);
    }
    return this;
  }
  /**
   * @function filter
   * @param predicate
   * @param {unknown} filterMethod - The unique value to remove.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Remove some new data of this Subject.
   * @example <caption>Example remove entry with key '1'</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'},
   * 	{ key: 3, value: 'poo'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.key);
   * myState.filter((entry) => entry.key !== 1);
   *
   * Result:
   *  [
   * 		{ key: 2, value: 'bar'},
   * 		{ key: 3, value: 'poo'}
   * ]
   */
  filter(e) {
    const t = this.getValue();
    return t && this.setValue(t.filter(e)), this;
  }
  /**
   * @function appendOne
   * @param {T} entry - new data to be added in this Subject.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Append some new data to this Subject.
   * @example <caption>Example append some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data);
   * myState.append({ key: 1, value: 'replaced-foo'});
   */
  appendOne(e) {
    const t = [...this.getValue()];
    return this.getUniqueMethod ? f(t, e, this.getUniqueMethod) : t.push(e), this.setValue(t), this;
  }
  /**
   * @function appendOneAt
   * @param {T} entry - new data to be added in this Subject.
   * @param {T} index - index of where to append this data into the Subject.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Append some new data to this Subject.
   * @example <caption>Example append some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 3, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data);
   * myState.appendOneAt({ key: 2, value: 'in-between'}, 1);
   */
  appendOneAt(e, t) {
    const i = [...this.getValue()];
    return this.getUniqueMethod ? x(i, e, this.getUniqueMethod, t) : t === -1 || t >= i.length ? i.push(e) : i.splice(t, 0, e), this.setValue(i), this;
  }
  /**
   * @function append
   * @param {T[]} entries - A array of new data to be added in this Subject.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Append some new data to this Subject, if it compares to existing data it will replace it.
   * @example <caption>Example append some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data);
   * myState.append([
   * 	{ key: 1, value: 'replaced-foo'},
   * 	{ key: 3, value: 'another-bla'}
   * ]);
   */
  append(e) {
    if (this.getUniqueMethod) {
      const t = [...this.getValue()];
      e.forEach((i) => {
        f(t, i, this.getUniqueMethod);
      }), this.setValue(t);
    } else
      this.setValue([...this.getValue(), ...e]);
    return this;
  }
  /**
   * @function replace
   * @param {Partial<T>} entires - data of entries to be replaced.
   * @param entries
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Replaces one or more entries, requires the ArrayState to be constructed with a getUnique method.
   * @example <caption>Example append some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.key);
   * const updates = [
   * 	{ key: 1, value: 'foo2'},
   * 	{ key: 3, value: 'bar2'}
   * ];
   * myState.replace(updates);
   * // Only the existing item gets replaced:
   * myState.getValue(); // -> [{ key: 1, value: 'foo2'}, { key: 2, value: 'bar'}]
   */
  replace(e) {
    if (this.getUniqueMethod) {
      const t = [...this.getValue()];
      e.forEach((i) => {
        v(t, i, this.getUniqueMethod);
      }), this.setValue(t);
    } else
      throw new Error("Can't replace entries of an ArrayState without a getUnique method provided when constructed.");
    return this;
  }
  /**
   * @function updateOne
   * @param {U} unique - Unique value to find entry to update.
   * @param {Partial<T>} entry - new data to be added in this Subject.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Update a item with some new data, requires the ArrayState to be constructed with a getUnique method.
   * @example <caption>Example append some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data, (x) => x.key);
   * myState.updateOne(2, {value: 'updated-bar'});
   */
  updateOne(e, t) {
    if (!this.getUniqueMethod)
      throw new Error("Can't partial update an ArrayState without a getUnique method provided when constructed.");
    return this.setValue(j(this.getValue(), t, (i) => e === this.getUniqueMethod(i))), this;
  }
  /**
   * @function prepend
   * @param {T[]} entries - A array of new data to be added in this Subject.
   * @returns {UmbArrayState<T>} Reference to it self.
   * @description - Prepend some new data to this Subject, if it compares to existing data it will replace it.
   * @example <caption>Example prepend some data.</caption>
   * const data = [
   * 	{ key: 1, value: 'foo'},
   * 	{ key: 2, value: 'bar'}
   * ];
   * const myState = new UmbArrayState(data);
   * myState.prepend([
   * 	{ key: 0, value: 'another-bla'},
   * 	{ key: 1, value: 'replaced-foo'},
   * ]);
   */
  prepend(e) {
    if (this.getUniqueMethod) {
      const t = [...this.getValue()];
      e.forEach((i) => {
        M(t, i, this.getUniqueMethod);
      }), this.setValue(t);
    } else
      this.setValue([...e, ...this.getValue()]);
    return this;
  }
  destroy() {
    super.destroy(), this.#e = void 0, this.getUniqueMethod = void 0;
  }
}
class k extends V {
  /**
   * @function update
   * @param {Partial<T>} partialData - A object containing some of the data to update in this Subject.
   * @description - Append some new data to this Object.
   * @returns {UmbObjectState<T>} Reference to it self.
   * @example <caption>Example append some data.</caption>
   * const data = {key: 'myKey', value: 'myInitialValue'};
   * const myState = new UmbObjectState(data);
   * myState.update({value: 'myNewValue'});
   */
  update(e) {
    return this.setValue({ ...this.getValue(), ...e }), this;
  }
}
export {
  N as UmbArrayState,
  o as UmbBasicState,
  y as UmbBooleanState,
  B as UmbClassState,
  V as UmbDeepState,
  S as UmbNumberState,
  k as UmbObjectState,
  q as UmbObserver,
  C as UmbObserverController,
  D as UmbStringState,
  z as appendToFrozenArray,
  A as assignToFrozenObject,
  P as classEqualMemoization,
  a as createObservablePart,
  l as deepFreeze,
  m as defaultMemoization,
  T as filterFrozenArray,
  h as jsonStringComparison,
  E as mergeObservables,
  F as observationAsPromise,
  I as observeMultiple,
  j as partialUpdateFrozenArray,
  x as pushAtToUniqueArray,
  f as pushToUniqueArray,
  v as replaceInUniqueArray,
  R as simpleHashCode,
  w as strictEqualityMemoization
};
//# sourceMappingURL=index.js.map

const r = (o) => {
  class s extends o {
    #e = [];
    #t = !1;
    getHostElement() {
    }
    /**
     * Tests if a controller is assigned to this element.
     * @param {UmbController} ctrl - The controller to check for.
     * @returns {boolean} - true if the controller is assigned
     */
    hasUmbController(e) {
      return this.#e.indexOf(e) !== -1;
    }
    /**
     * Retrieve controllers matching a filter of this element.
     * @param {Function} filterMethod - filter method
     * @returns {Array<UmbController>} - currently assigned controllers passing the filter method.
     */
    getUmbControllers(e) {
      return this.#e.filter(e);
    }
    /**
     * Append a controller to this element.
     * @param {UmbController} ctrl - the controller to append to this host.
     */
    addUmbController(e) {
      this.#e.indexOf(e) === -1 && (this.removeUmbControllerByAlias(e.controllerAlias), this.#e.push(e), this.#t && Promise.resolve().then(() => {
        this.#t && this.#e.includes(e) && e.hostConnected();
      }));
    }
    /**
     * Remove a controller from this element.
     * Notice this will also destroy the controller.
     * @param {UmbController} ctrl - The controller to remove and destroy from this host.
     */
    removeUmbController(e) {
      const t = this.#e.indexOf(e);
      t !== -1 && (this.#e.splice(t, 1), this.#t && e.hostDisconnected(), e.destroy());
    }
    /**
     * Remove a controller from this element by its alias.
     * Notice this will also destroy the controller.
     * @param {string | symbol} controllerAlias
     */
    removeUmbControllerByAlias(e) {
      e && this.#e.forEach((t) => {
        t.controllerAlias === e && this.removeUmbController(t);
      });
    }
    hostConnected() {
      this.#t = !0, this.#e.forEach((e) => e.hostConnected());
    }
    hostDisconnected() {
      this.#t = !1, this.#e.forEach((e) => e.hostDisconnected());
    }
    destroy() {
      let e, t = null;
      for (; e = this.#e[0]; ) {
        if (e.destroy(), e === t)
          throw new Error(
            `Controller with controller alias: '${e.controllerAlias?.toString()}' and class name: '${e.constructor.name}', does not remove it self when destroyed. This can cause memory leaks. Please fix this issue.\r
This usually occurs when you have a destroy() method that doesn't call super.destroy().`
          );
        t = e;
      }
      this.#e.length = 0, this.#t = !1;
    }
  }
  return s;
}, l = (o) => {
  class s extends r(o) {
    getHostElement() {
      return this;
    }
    connectedCallback() {
      super.connectedCallback?.(), this.hostConnected();
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.hostDisconnected();
    }
  }
  return s;
};
class i extends Event {
  constructor(s) {
    super(s, { bubbles: !1, composed: !1, cancelable: !1 });
  }
}
export {
  i as UmbControllerEvent,
  l as UmbControllerHostElementMixin,
  r as UmbControllerHostMixin
};
//# sourceMappingURL=index.js.map

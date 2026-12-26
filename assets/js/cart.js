/* Panier persistant : seules les références et quantités sont stockées; prix et disponibilité sont relus du catalogue. */
(function () {
  "use strict";
  var STORAGE_KEY = "rihal-souss-cart-v1";

  function read() {
    try {
      var parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (line) {
        return line && typeof line.id === "string" && Number.isInteger(line.quantity) && line.quantity > 0;
      });
    } catch (error) {
      console.warn("Panier local illisible; un panier vide sera utilisé.", error);
      return [];
    }
  }

  function save(lines) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    window.dispatchEvent(new CustomEvent("rihal:cartchange"));
  }

  function entries() {
    return read().map(function (line) {
      var product = window.RIHAL_PRODUCTS.find(function (item) { return item.id === line.id; });
      return product ? { product: product, quantity: line.quantity } : null;
    }).filter(Boolean);
  }

  function add(id, quantity) {
    var product = window.RIHAL_PRODUCTS.find(function (item) { return item.id === id; });
    if (!product || !product.available) return false;
    var lines = read();
    var line = lines.find(function (item) { return item.id === id; });
    var next = Math.min(99, (line ? line.quantity : 0) + (quantity || 1));
    if (line) line.quantity = next;
    else lines.push({ id: id, quantity: next });
    save(lines);
    return true;
  }

  function setQuantity(id, quantity) {
    var lines = read();
    var line = lines.find(function (item) { return item.id === id; });
    if (!line) return;
    if (!Number.isInteger(quantity) || quantity <= 0) {
      save(lines.filter(function (item) { return item.id !== id; }));
      return;
    }
    line.quantity = Math.min(quantity, 99);
    save(lines);
  }

  function clear() { save([]); }
  function subtotal() {
    return entries().reduce(function (sum, line) { return sum + line.product.price * line.quantity; }, 0);
  }
  function count() {
    return entries().reduce(function (sum, line) { return sum + line.quantity; }, 0);
  }

  window.RIHAL_CART = Object.freeze({
    entries: entries, add: add, setQuantity: setQuantity, clear: clear,
    subtotal: subtotal, count: count
  });
}());

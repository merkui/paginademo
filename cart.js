// cart.js
export class Cart {
  constructor() {
    this.items = [];
  }
  add(product) {
    const found = this.items.find(item => item.name === product.name);
    if (found) {
      found.qty++;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
  }
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }
  clear() {
    this.items = [];
  }
}

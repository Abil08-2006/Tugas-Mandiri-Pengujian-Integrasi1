
class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (!item || !item.name || typeof item.price !== "number") {
      throw new Error("Invalid item");
    }

    if (item.price < 0) {
      throw new Error("Price cannot be negative");
    }

    const quantity = item.quantity || 1;
    const existingItem = this.items.find(
      (cartItem) => cartItem.name === item.name
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        name: item.name,
        price: item.price,
        quantity
      });
    }
  }

  removeItem(name) {
    const index = this.items.findIndex((item) => item.name === name);

    if (index === -1) {
      throw new Error("Item not found");
    }

    this.items.splice(index, 1);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  calculateTotal(discountRate = 0, taxRate = 0) {
    if (discountRate < 0 || discountRate > 1) {
      throw new Error("Invalid discount rate");
    }

    if (taxRate < 0 || taxRate > 1) {
      throw new Error("Invalid tax rate");
    }

    const subtotal = this.calculateSubtotal();
    const discountedTotal = subtotal * (1 - discountRate);
    const total = discountedTotal * (1 + taxRate);

    return Math.round(total * 100) / 100;
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;

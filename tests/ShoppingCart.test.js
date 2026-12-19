
const ShoppingCart = require("../src/ShoppingCart");

describe("ShoppingCart", () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  // Test 1: Menambahkan barang
  test("should add a valid item", () => {
    // Arrange
    const item = { name: "Buku", price: 10000 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].name).toBe("Buku");
  });

  // Test 2: Menambah jumlah barang yang sama
  test("should increase quantity for the same item", () => {
    // Arrange
    const item = { name: "Buku", price: 10000 };

    // Act
    cart.addItem(item);
    cart.addItem(item);

    // Assert
    expect(cart.items[0].quantity).toBe(2);
  });

  // Test 3: Menolak barang tanpa nama
  test("should reject an item without a name", () => {
    // Arrange
    const item = { price: 10000 };

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow("Invalid item");
  });

  // Test 4: Menolak harga negatif
  test("should reject a negative price", () => {
    // Arrange
    const item = { name: "Buku", price: -5000 };

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow("Price cannot be negative");
  });

  // Test 5: Menghapus barang
  test("should remove an existing item", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000 });

    // Act
    cart.removeItem("Buku");

    // Assert
    expect(cart.items).toHaveLength(0);
  });

  // Test 6: Menghapus barang yang tidak ada
  test("should throw an error when removing a missing item", () => {
    // Arrange
    const itemName = "Pensil";

    // Act & Assert
    expect(() => cart.removeItem(itemName)).toThrow("Item not found");
  });

  // Test 7: Subtotal keranjang kosong
  test("should return zero for an empty subtotal", () => {
    // Arrange
    // Keranjang masih kosong.

    // Act
    const subtotal = cart.calculateSubtotal();

    // Assert
    expect(subtotal).toBe(0);
  });

  // Test 8: Menghitung subtotal
  test("should calculate subtotal correctly", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000, quantity: 2 });
    cart.addItem({ name: "Pensil", price: 5000, quantity: 1 });

    // Act
    const subtotal = cart.calculateSubtotal();

    // Assert
    expect(subtotal).toBe(25000);
  });

  // Test 9: Menghitung total tanpa diskon dan pajak
  test("should calculate total without discount and tax", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000 });

    // Act
    const total = cart.calculateTotal();

    // Assert
    expect(total).toBe(10000);
  });

  // Test 10: Menerapkan diskon
  test("should apply discount correctly", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000 });

    // Act
    const total = cart.calculateTotal(0.1);

    // Assert
    expect(total).toBe(9000);
  });

  // Test 11: Menerapkan pajak setelah diskon
  test("should apply tax after discount", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000 });

    // Act
    const total = cart.calculateTotal(0.1, 0.1);

    // Assert
    expect(total).toBe(9900);
  });

  // Test 12: Menolak diskon tidak valid
  test("should reject an invalid discount rate", () => {
    // Arrange
    const discountRate = 1.5;

    // Act & Assert
    expect(() => cart.calculateTotal(discountRate)).toThrow(
      "Invalid discount rate"
    );
  });

  // Test 13: Menolak pajak tidak valid
  test("should reject an invalid tax rate", () => {
    // Arrange
    const taxRate = -0.1;

    // Act & Assert
    expect(() => cart.calculateTotal(0, taxRate)).toThrow(
      "Invalid tax rate"
    );
  });

  // Test 14: Menghitung jumlah barang pada keranjang kosong
  test("should return zero item count for an empty cart", () => {
    // Arrange
    // Keranjang masih kosong.

    // Act
    const count = cart.getItemCount();

    // Assert
    expect(count).toBe(0);
  });

  // Test 15: Menghitung seluruh kuantitas barang
  test("should calculate total item quantity", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000, quantity: 2 });
    cart.addItem({ name: "Pensil", price: 5000, quantity: 3 });

    // Act
    const count = cart.getItemCount();

    // Assert
    expect(count).toBe(5);
  });

  // Test 16: Mengosongkan keranjang
  test("should clear all items from the cart", () => {
    // Arrange
    cart.addItem({ name: "Buku", price: 10000 });

    // Act
    cart.clear();

    // Assert
    expect(cart.items).toHaveLength(0);
  });
});

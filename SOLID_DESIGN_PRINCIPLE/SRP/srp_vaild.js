// Product class representing any item in eCommerce.
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

// 1. ShoppingCart: Only responsible for cart-related business logic.
class ShoppingCart {
    constructor() {
        this.products = [];
    }

    addProduct(p) {
        this.products.push(p);
    }

    getProducts() {
        return this.products;
    }

    // Calculates total price in cart.
    calculateTotal() {
        let total = 0;

        for (const p of this.products) {
            total += p.price;
        }

        return total;
    }
}

// 2. ShoppingCartPrinter: Only responsible for printing invoices.
class ShoppingCartPrinter {
    constructor(cart) {
        this.cart = cart;
    }

    printInvoice() {
        console.log("Shopping Cart Invoice:");

        for (const p of this.cart.getProducts()) {
            console.log(`${p.name} - Rs ${p.price}`);
        }

        console.log(`Total: Rs ${this.cart.calculateTotal()}`);
    }
}

// 3. ShoppingCartStorage: Only responsible for saving cart to DB.
class ShoppingCartStorage {
    constructor(cart) {
        this.cart = cart;
    }

    saveToDatabase() {
        console.log("Saving shopping cart to database...");
    }
}

// Main execution
const cart = new ShoppingCart();

cart.addProduct(new Product("Laptop", 50000));
cart.addProduct(new Product("Mouse", 2000));
console.log("orang",cart)
const printer = new ShoppingCartPrinter(cart);
printer.printInvoice();

const db = new ShoppingCartStorage(cart);
db.saveToDatabase();
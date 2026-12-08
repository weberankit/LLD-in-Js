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

    addProduct(product) {
        this.products.push(product);
    }

    getProducts() {
        return this.products;
    }

    calculateTotal() {
        let total = 0;

        for (const product of this.products) {
            total += product.price;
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

        for (const product of this.cart.getProducts()) {
            console.log(`${product.name} - Rs ${product.price}`);
        }

        console.log(`Total: Rs ${this.cart.calculateTotal()}`);
    }
}

// 3. ShoppingCartStorage: Only responsible for saving cart data.
class ShoppingCartStorage {
    constructor(cart) {
        this.cart = cart;
    }
//so here it break as we have added new features in existing class which is violating open close principle
    saveToSQLDatabase() {
        console.log("Saving shopping cart to SQL DB...");
    }

    saveToMongoDatabase() {
        console.log("Saving shopping cart to Mongo DB...");
    }

    saveToFile() {
        console.log("Saving shopping cart to File...");
    }
}

// Main execution
const cart = new ShoppingCart();

cart.addProduct(new Product("Laptop", 50000));
cart.addProduct(new Product("Mouse", 2000));

const printer = new ShoppingCartPrinter(cart);
printer.printInvoice();

const storage = new ShoppingCartStorage(cart);
storage.saveToSQLDatabase();
storage.saveToMongoDatabase();
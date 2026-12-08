// Product class representing any item in eCommerce.
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

// 1. ShoppingCart: Responsible for cart-related business logic.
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

    // Calculates total price in cart.
    calculateTotal() {
        let total = 0;

        for (const product of this.products) {
            total += product.price;
        }

        return total;
    }
}

// 2. ShoppingCartPrinter: Responsible for printing invoices.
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

// 3. Persistence contract (interface-like structure).
class Persistence {
    save(cart) {
        throw new Error("save() method must be implemented");
    }
}

// SQL Persistence
class SQLPersistence extends Persistence {
    save(cart) {
        console.log("Saving shopping cart to SQL DB...");
    }
}

// MongoDB Persistence
class MongoPersistence extends Persistence {
    save(cart) {
        console.log("Saving shopping cart to MongoDB...");
    }
}

// File Persistence
class FilePersistence extends Persistence {
    save(cart) {
        console.log("Saving shopping cart to a file...");
    }
}

// Main execution
const cart = new ShoppingCart();

cart.addProduct(new Product("Laptop", 50000));
cart.addProduct(new Product("Mouse", 2000));

const printer = new ShoppingCartPrinter(cart);
printer.printInvoice();

// Different persistence implementations
const db = new SQLPersistence();
const mongo = new MongoPersistence();
const file = new FilePersistence();

db.save(cart);
mongo.save(cart);
file.save(cart);
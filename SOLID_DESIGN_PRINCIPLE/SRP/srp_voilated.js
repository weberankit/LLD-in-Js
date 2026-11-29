// Product class representing any item of an e-commerce application.
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

// Violating SRP: ShoppingCart handles multiple responsibilities.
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

    // 1. Calculates total price in the cart.
    calculateTotal() {
        let total = 0;

        for (const p of this.products) {
            total += p.price;
        }

        return total;
    }

    // 2. Violating SRP - Prints invoice.
    // This responsibility should belong to a separate class.
    printInvoice() {
        console.log("Shopping Cart Invoice:");

        for (const p of this.products) {
            console.log(`${p.name} - Rs ${p.price}`);
        }

        console.log(`Total: Rs ${this.calculateTotal()}`);
    }

    // 3. Violating SRP - Saves to database.
    // This responsibility should belong to a separate class.
    saveToDatabase() {
        console.log("Saving shopping cart to database...");
    }
}

// Main execution
const cart = new ShoppingCart();

cart.addProduct(new Product("Laptop", 50000));
cart.addProduct(new Product("Mouse", 2000));
console.log("Products in cart:", cart.getProducts());
cart.printInvoice();
cart.saveToDatabase();
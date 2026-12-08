class Product{
    constructor(name,price){
    this.name=name;
    this.price=price
    }
}

class Shop{
    constructor(product){
        this.product=[];
    }
    addProduct(product){
        this.product.push(product
        )
    }
    getProducts(){
        return this.product
    }

}

class shoppingcartPrinter{
    constructor(cart){
        this.cart=cart;
    }
    printInvoice(){
        console.log("Shopping Cart Invoice:");
        for(const product of this.cart.getProducts()){
            console.log(`${product.name} - Rs ${product.price}`);
        }
        let total=0;
        for(const product of this.cart.getProducts()){
            total+=product.price;
        }
        console.log(`Total: Rs ${total}`);
    }

}

const product1=new Product("Product 1",100);
const product2=new Product("Product 2",200);

const cart=new Shop();
cart.addProduct(product1);
cart.addProduct(product2);

const printer=new shoppingcartPrinter(cart);
console.log("Shopping Cart Invoice:",printer);
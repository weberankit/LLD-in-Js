Single Responsibility Principle (SRP)
These notes focus on the Single Responsibility Principle, the first principle in SOLID.

Definition
A class should have only one reason to change.

Another way to express the idea is: a class should do only one thing—it should have one responsibility.

A class should not take on multiple unrelated responsibilities. Its attributes and methods should work together to serve the same responsibility.
Real-world analogy: TV remote
A TV remote's responsibility is to control the TV. Its buttons and functions are designed for that purpose.

If the same remote also controlled the refrigerator and air conditioner, it would have to manage many unrelated functions. It would become more complicated to maintain, and a change or problem in one function could make the remote harder to manage.
                 SRP: one focused responsibility

       ┌─────────────────────┐
       │      TV Remote       │
       ├─────────────────────┤
       │ TV power            │
       │ Volume              │
       │ Channel              │
       └──────────┬──────────┘
                  │ controls
                  ▼
              ┌───────┐
              │  TV   │
              └───────┘

  Avoid mixing unrelated controls into the same responsibility:
  TV + Refrigerator + AC control → unnecessary complexity
The same idea applies to classes: design them so their methods and attributes support one focused responsibility, rather than mixing unrelated work.
Example: E-commerce shopping cart
Imagine an e-commerce application with two classes:
- Product — stores the product's name and price.
- ShoppingCart — maintains a collection of products added by the user.
A shopping cart can contain multiple products. In UML, 1..* means one or more (multiple) products.
Sketch: classes and relationship
┌──────────────────┐           ┌──────────────────────┐
│     Product      │           │     ShoppingCart     │
├──────────────────┤           ├──────────────────────┤
│ name             │           │ products             │
│ price            │           ├──────────────────────┤
└──────────────────┘           │ addProduct()         │
         ▲                     │ getProducts()        │
         │                     │ calculateTotalPrice()│
         │  1        1..*       │ printInvoice()       │
         └───────────────────── │ saveToDatabase()     │
                               └──────────────────────┘
      ShoppingCart contains multiple Products
The Product class represents a product and keeps its name and price. ShoppingCart keeps a list of products and can add products to that list.
What responsibilities might ShoppingCart have?
The lecture introduces these methods in ShoppingCart:
Method	What it does	Responsibility
calculateTotalPrice()	Iterates over products and adds their prices	Price calculation
printInvoice()	Prints the cart's invoice/details	Invoice or presentation
saveToDatabase()	Saves cart information to the database	Persistence/storage


At first, these methods may seem convenient to keep together. But they represent three different reasons for the class to change.
Why is this a violation of SRP?
ShoppingCart now has multiple responsibilities:
                 ShoppingCart
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
  Price calculation  Invoice       Database
  (calculation)      (printing)    (storage)
Each responsibility can change for a different reason:
1. Price calculation changes — business rules for calculating totals may change.
2. Invoice changes — the invoice layout or printing format may change.
3. Database changes — how or where cart data is stored may change.
Therefore, ShoppingCart has multiple reasons to change, which violates the Single Responsibility Principle.
Refactoring the design to follow SRP
Separate each responsibility into a focused class:
- ShoppingCart — maintains products and calculates the cart total.
- ShoppingCartInvoicePrinter — handles invoice printing.
- ShoppingCartDBStorage — handles database storage.
The printer and storage classes can receive or keep a reference to the ShoppingCart so they can use its cart data. The important point is that printing and persistence logic are no longer responsibilities of the cart itself.
Sketch: after separation
                  ┌──────────────────────────┐
                  │      ShoppingCart       │
                  ├──────────────────────────┤
                  │ products               │
                  │ addProduct()          │
                  │ getProducts()         │
                  │ calculateTotalPrice() │
                  └────────────┬─────────────┘
                               │ cart data / reference
                  ┌────────────┴────────────┐
                  │                         │
                  ▼                         ▼
       ┌──────────────────────┐  ┌──────────────────────┐
       │ InvoicePrinter       │  │ ShoppingCartDBStorage│
       ├──────────────────────┤  ├──────────────────────┤
       │ printInvoice()      │  │ saveToDatabase()    │
       └──────────────────────┘  └──────────────────────┘
             Printing                  Persistence
Now each class has a focused responsibility and a more limited reason to change.
Responsibilities after refactoring
Class	Responsibility	Example reason to change
ShoppingCart	Manage cart products and calculate totals	Cart or pricing rules change
ShoppingCartInvoicePrinter	Print/display the invoice	Invoice format or presentation changes
ShoppingCartDBStorage	Persist cart data	Database/storage implementation changes


Benefits of applying SRP
- Easier maintenance: a change in one responsibility is less likely to require editing unrelated logic.
- Easier debugging: when something goes wrong, the relevant class is easier to locate.
- Better readability: each class has a clearer purpose.
- Safer feature changes: invoice or storage changes do not need to be mixed into cart logic.
- Less tightly coupled code: unrelated concerns are separated instead of bundled together.
Does SRP mean a class should have only one method?
No. SRP does not mean “one method per class.” A class may contain several methods as long as they support the same responsibility.
Example: a price-calculation class
These methods can all belong together because they support the responsibility of calculating prices:
PriceCalculator
├── calculateTotalPrice()
├── calculateDiscount()
├── calculateTax()
└── helper methods for calculations
Example: a database-storage class
These methods can all belong together because they support the responsibility of storing/retrieving data:
ShoppingCartDBStorage
├── connect()
├── prepareQuery()
├── executeQuery()
└── handleDatabaseError()
The key is not the number of methods. The key is whether those methods belong to one cohesive responsibility.
Quick recap
- SOLID is a group of five design principles intended to make software easier to maintain, understand, and extend.
- SRP stands for Single Responsibility Principle.
- SRP says: a class should have only one reason to change.
- Keep a class focused on one responsibility; its methods and attributes should support that responsibility.
- ShoppingCart should not be responsible for cart management, invoice printing, and database storage all at once.
- Separate responsibilities into focused classes, such as ShoppingCart, ShoppingCartInvoicePrinter, and ShoppingCartDBStorage.
- SRP does not mean one method per class. Several cohesive methods can belong to the same responsibility.
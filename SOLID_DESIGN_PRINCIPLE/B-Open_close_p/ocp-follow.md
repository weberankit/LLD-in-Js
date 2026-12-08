OCP – Small Notes
We create one common abstraction (Persistence) for all storage methods.

SQL, MongoDB, and File persistence implement the same save() method.

Why do we use this?
- We can use the existing Persistence abstraction to support different databases.
- If we want to add a new database, such as PostgreSQL, we simply create a new class implementing Persistence.
- We don't need to modify the existing ShoppingCart or other persistence classes.
In simple words: We can extend existing functionality by adding new implementations without modifying existing working code. This is the Open/Closed Principle (OCP).
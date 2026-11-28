# SOLID Design Principles

> Five design principles that help developers write cleaner, more manageable code and architecture.

## Table of Contents

- [Introduction to SOLID](#introduction-to-solid)
- [A wiring analogy](#a-wiring-analogy)
- [Who introduced these principles?](#who-introduced-these-principles)
- [What does SOLID stand for?](#what-does-solid-stand-for)

---

## Introduction to SOLID

In real-world applications, we may create thousands of classes. Managing all of them becomes difficult if the code is poorly organized or the classes are tightly coupled.

Poorly designed code can lead to:

- 🔧 **Maintainability problems** — adding a new feature may require changing many places and can introduce new bugs.
- 📖 **Readability problems** — new engineers may struggle to understand complicated, tightly coupled code.
- 🐞 **Debugging problems** — finding the source of a bug and fixing it can take a lot of time.
- 🧩 **Feature-integration problems** — new functionality becomes difficult to add safely.
- 💸 **Cost** — bugs and difficult maintenance can cause business and monetary losses, not only technical problems.

---

## A wiring analogy

Imagine a house where electrical wires, internet cables, and pipes are all tangled together. If one wire has a fault, it is difficult to identify and replace the correct one because everything is mixed together.

**Poorly organized wiring (highly tangled):**

```mermaid
flowchart LR
    E["Electricity"] --> T["Everything tangled"]
    I["Internet"] --> T
    P["Pipes"] --> T
    T --> F["Finding one fault is hard"]
```

Code can become similarly tangled when classes are tightly coupled and have too many responsibilities. Design principles help organize code so it is cleaner, easier to understand, maintain, debug, and extend.

---

## Who introduced these principles?

The lecture attributes the design principles to **Robert C. Martin (Uncle Bob)** and discusses his paper from 2000.

---

## What does SOLID stand for?

| Letter | Principle | Short name |
| :---: | --- | :---: |
| **S** | Single Responsibility Principle | SRP |
| **O** | Open/Closed Principle | OCP |
| **L** | Liskov Substitution Principle | LSP |
| **I** | Interface Segregation Principle | ISP |
| **D** | Dependency Inversion Principle | DIP |

These five principles are intended to help developers design cleaner, more manageable code and architecture. Each principle addresses a different design concern, and they can be studied separately in more detail.

This document focuses on **S — Single Responsibility Principle**. See [single-responsibility-principle.md](single-responsibility-principle.md).
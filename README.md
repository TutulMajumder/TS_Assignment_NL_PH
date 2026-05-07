# Assignment: Advanced Problem Solving with TypeScript & OOP

---

## Overview

This assignment comprises various problems that demonstrate fundamental TypeScript concepts, including data typing, interfaces for objects, class usage with inheritance, type checking, and manipulation of data structures. The solutions aim to showcase efficient and clear problem-solving techniques using TypeScript, adhering to best coding practices.

Additionally, two blog articles are included to deepen your knowledge of type safety and object-oriented programming (OOP) in TypeScript.

---

## Table of Contents
- [Overview](#overview)
- [How to Run](#how-to-run)
- [Problems & Solutions](#problems--solutions)
- [Key Learnings](#key-learnings)
- [References](#references)


---

## Problems & Solutions

The main logic is implemented in [solution.ts](solution.ts):

### 1. Filter Even Numbers
- **Task:** Filter even numbers from an array.
- **Solution:** Uses `Array.prototype.filter` with a modulus check to return only even numbers.

### 2. Reverse a String
- **Task:** Reverse the characters in a string.
- **Solution:** Splits the string into an array, reverses it, and joins it back into a string.

### 3. Type Checking with Union Types
- **Task:** Check if a value is a string or a number.
- **Solution:** Uses a union type (`string | number`) and the `typeof` operator to determine the type at runtime.

### 4. Generic Property Getter
- **Task:** Get a property value from an object in a type-safe way.
- **Solution:** Uses generics and `keyof` to ensure only valid property keys are accessed, returning the correct type.

### 5. Book Interface & Array Filtering
- **Task:** Define a `Book` interface and filter books by author.
- **Solution:** Uses an interface to type book objects and `Array.prototype.filter` to select books by a specific author.

### 6. Class Inheritance and Method Overriding
- **Task:** Create a base class and extend it with subclasses, demonstrating inheritance and method overriding.
- **Solution:** Implements a parent class and child classes, showing how subclasses can override or extend parent methods.

### 7. Type Assertion and Function Overloading
- **Task:** Demonstrate type assertion and function overloading in TypeScript.
- **Solution:** Uses type assertions to inform the compiler of a variable's type and function overloading to define multiple signatures for a function.

---

## Key Learnings

### Type Safety: `any` vs `unknown`
- Using `any` disables type checking, which can lead to runtime errors.
- Prefer `unknown` for uncertain data and use type narrowing to safely access values.
- See [blog-1.md](blog-1.md) for a detailed explanation and examples.

### Object-Oriented Programming (OOP) in TypeScript
- OOP principles (Inheritance, Polymorphism, Abstraction, Encapsulation) help manage complexity in large projects.
- TypeScript supports OOP with classes, interfaces, and access modifiers.
- See [blog-2.md](blog-2.md) for practical OOP examples in TypeScript.

---

## References
- [solution.ts](solution.ts): Main assignment solutions
- [blog-1.md](blog-1.md): Article on type safety (`any` vs `unknown`)
- [blog-2.md](blog-2.md): Article on OOP pillars in TypeScript
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

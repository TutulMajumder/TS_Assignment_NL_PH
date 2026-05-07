# Why `any` is a Type Safety Hole — and Why `unknown` is the Safer Choice

## Introduction

The goal of TypeScript is to make JavaScript safe through types. But what do you do when you're not sure what kind of data you're getting (e.g. from an API, from a user entering data, or from a 3rd party lib)? Most developers will reach for `any` as a quick solution; however, you should know that the `any` type is basically a hole in the TypeScript type system.

In this article, we'll discuss why the `any` type is dangerous, why the `unknown` type is less risky, and how to safely deal with uncertain data using **type narrowing**.

---

## The Problem with `any`

When we type something as `any`, we are telling TypeScript: *"Trust me, I know what this is — stop checking."* TypeScript obeys, and that's exactly the problem.

```typescript
function processInput(input: any) {
    console.log(input.toUpperCase()); // No error at compile time
    console.log(input.someMethod()); // Still no error!
    console.log(input * 42);         // TypeScript doesn't care
}

processInput(123); // Runtime crash: input.toUpperCase is not a function
```

There is **No errors** shown above by TypeScript, but at run-time, the code will crash. TypeScript throws away all type checking, and turns your TypeScript code into plain old unsafe JavaScript. This is exactly opposite to what we are trying to accomplish with TypeScript in the first place.

### Reason behind developers use `any` (and why it's tempting)

- Moving a JS Code Base to a TS Codebase
- Dealing with APIs and not knowing how They Will Respond 
- Type Definitions Are Complex and Time is Short 

In each of the Above, While There Are Good Reasons for Using any, The `any` Keyword Hides All Type Errors (They Will Only Show Up Later When You Have a Runtime Error) and You End Up With a False Sense That Your Code is Safe by Using `any`.

---

## `unknown` the Safer Alternative

The `unknown` type was introduced in TypeScript 3.0 as a **type-safe counterpart** to `any`. Like `any`, it can hold any value. But unlike `any`, TypeScript **refuses to let you use it** until you prove what type it actually is.

```typescript
function processInput(input: unknown) {
    console.log(input.toUpperCase()); // Error: Object is of type 'unknown'
    console.log(input * 42);         // Error: Object is of type 'unknown'
}
```

TypeScript forces you to check the type before using the value. This is exactly what we want — the compiler acts as a safety net.

---

## Type Narrowing: Proving the Type to TypeScript

**Type narrowing** is the process of writing checks that help TypeScript understand what type a value actually is at a specific point in the code. After narrowing, TypeScript allows you to use the value safely.

### Using `typeof` for primitives

```typescript
function processInput(input: unknown): string {
    if (typeof input === "string") {
        // TypeScript now knows input is a string here
        return input.toUpperCase(); // Safe
    }

    if (typeof input === "number") {
        // TypeScript now knows input is a number here
        return (input * 2).toString(); // Safe
    }

    return "Unsupported type";
}

console.log(processInput("hello")); // "HELLO"
console.log(processInput(21));      // "42"
```

### Using `instanceof` for objects and classes

```typescript
class Dog {
    bark() { return "Woof!"; }
}

class Cat {
    meow() { return "Meow!"; }
}

function makeSound(animal: unknown): string {
    if (animal instanceof Dog) {
        return animal.bark(); // TypeScript knows it's a Dog
    }
    if (animal instanceof Cat) {
        return animal.meow(); // TypeScript knows it's a Cat
    }
    return "Unknown animal";
}
```

### Using custom type guards

For complex objects (like API responses), you can write a **custom type guard function**:

```typescript
interface User {
    id: number;
    name: string;
    email: string;
}

// The return type "input is User" tells TypeScript this is a type guard
function isUser(input: unknown): input is User {
    return (
        typeof input === "object" &&
        input !== null &&
        "id" in input &&
        "name" in input &&
        "email" in input
    );
}

function greetUser(data: unknown): string {
    if (isUser(data)) {
        return `Hello, ${data.name}!`; // Fully type-safe
    }
    return "Invalid user data";
}

const apiResponse = { id: 1, name: "Jane Doe", email: "jane@example.com" };
console.log(greetUser(apiResponse)); // "Hello, Jane Doe!"
```

---

## `any` vs `unknown` — Side by Side

| Feature | `any` | `unknown` |
|---|---|---|
| Can assign any value | Yes | Yes |
| Can use without checking | Yes (dangerous) | No (must narrow first) |
| TypeScript checks usages |  No | Yes |
| Runtime safety | Crashes possible | Forced to handle |
| Recommended for unknown data | No | Yes |

---

## Real-World Example: Handling API Responses

```typescript
async function fetchUserData(url: string): Promise<string> {
    const response = await fetch(url);
    const data: unknown = await response.json(); // Use unknown, not any

    if (isUser(data)) {
        return `Welcome back, ${data.name}!`;
    }

    throw new Error("Unexpected data format from API");
}
```

By typing `data` as `unknown` instead of `any`, we are forced to validate the data before using it. This makes the code far more robust and protects against unexpected API changes.

---

## Conclusion

Using the `any` type can be deceptive. It appears to solve problems, but in reality, it negates one of TypeScript's main advantages, which is error detection prior to deployment on production systems. The type `unknown`, along with type narrowing, allows for flexibility in processing dynamic data while preserving type safety.

A good rule of thumb is this: **if we do not know what type we have, use `unknown` and narrow the type; do not use `any`.**

TypeScript's advantage is its type system; do not create holes in this system! 
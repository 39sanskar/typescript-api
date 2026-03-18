interface User {
  name: string;
  age: number;
}

function sumOfAge(user1: User, user2: User) {
  return user1.age + user2.age;
}

const age = sumOfAge({ name: "Aman", age: 21 }, { name: "Rahul", age: 30 });
console.log(age);

// npm install -D typescript
// npx tsc --init
// tsc -b  or npx tsc -b
// node dist/index.js


/*

- In TypeScript, an interface is used to define the structure (shape) of an object. It tells TypeScript what properties and types an object must have.
- Think of an interface as a blueprint or contract for objects.

// Interfaces can also be implemented by classes.

interface Animal {
  name: string
  makeSound(): void
}

class Dog implements Animal {
  name: string

  constructor(name: string) {
    this.name = name
  }

  makeSound() {
    console.log("Bark")
  }
}

Summary

| Concept   | Meaning                           |
| --------- | --------------------------------- |
| Interface | Defines structure of an object    |
| Purpose   | Type safety                       |
| Used for  | Objects, functions, classes, APIs |

*/

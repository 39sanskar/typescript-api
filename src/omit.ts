// Example using your User interface

interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  password: string;
}

// Suppose we want a type for updating a user, but without using the password or id.

type UserUpdate = Omit<User, 'password' | 'id'>

const updateUser = (user: UserUpdate) => {
  console.log(`Name: ${user.name}, Email: ${user.email}, Age: ${user.age}`)
}

// Create an object of type UserUpdate

const updated: UserUpdate = {
  name: 'Sanskar',
  age: 23,
  email: "sanskar@gmail.com"
}

updateUser(updated);

/*

Tip:
- Use Pick when you want only a few keys.
- Use Omit when you want everything except some keys.

*/
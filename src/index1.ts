/*
Pick: Pick<T, K> allows you to select specific properties from a type.

Syntax:  Pick<Type, Keys>
- Type → the original type
- Keys → properties you want to select

- Pick allows you to create a new type by selecting a set of properties (Keys) from an existing type (Type.)
- Creates a new type by selecting specific properties from an existing type/interface.
- Helps reduce function arguments or object shapes without repeating the full interface.
- Keeps type safety, so you can’t pass properties that aren’t part of the picked keys.
- Imagine you have a User model with several properties, but for a user profile display, you only need a subset of these properties.

*/

// general rule of thumb is every function not more than 5 or 6 arguments
// function looks very ugly if many arguments
interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  password: string;
  createdAt: Date;
}

// For a profile display, only pick 'name' and 'email'
type UserProfile = Pick<User, 'name' | 'email'>;

const displayUserProfile = (user: UserProfile) => {
  console.log(`Name: ${user.name}, Email: ${user.email}`);
}

// Create a user object matching UserProfile 
const userProfile: UserProfile = {
  name: "Aman",
  email: "aman@gmail.com"
};

// Call the function 
displayUserProfile(userProfile); // Name: Aman, Email: aman@gmail.com


// Example: 2
type UpdateProps = Pick<User, 'name' | 'age' | 'email'>

const displayUserUpdate = (user: UpdateProps) => {
  console.log(`Name: ${user.name}, Email: ${user.email}, Age: ${user.age}`);
}

// Create a user object matching UpdateProps
const userUpdate: UpdateProps = {
  name: "Sanskar",
  age: 23,
  email: "sanskar@gmail.com"
};

// Call the function
displayUserUpdate(userUpdate); // Name: Sanskar, Email: sanskar@gmail.com, Age: 23




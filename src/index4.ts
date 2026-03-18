/*

Record<K, T> is a utility type that constructs an object type whose keys are K and values are T.

Syntax: Record<Keys, Type>
- Keys (K) → set of allowed keys (string | number | union)
- Type (T) → type of values for each key
- It is basically a typed object.

*/

// Example 1 – Basic Example
type UserRoles = Record<string, string>;

const roles: UserRoles = {
  ajay: "admin",
  rahul: "editor",
  priya: "viewer"
};

console.log(roles.ajay);  // admin

// Keys → string,  Values → string

// Example 2 – Union Keys (Most Useful)
type Role = "admin" | "user" | "guest";

const permissions: Record<Role, boolean> = {
  admin: true,
  user: true,
  guest: false
};

console.log(permissions.guest); // false
// admin → boolean, user → boolean, guest → boolean

/*

- Map is a built-in JavaScript data structure (supported by TypeScript types).
- A Map is a collection of key-value pairs where:
- Each key is unique
- Keys can be any type
- Maintains insertion order
- Has built-in methods

- Syntax:  Map<KeyType, ValueType>

*/

// Example 1 – Basic Example

const userAges = new Map<string, number>();

userAges.set("Aman", 25);
userAges.set("Rahul", 30);

console.log(userAges.get("Aman")); // 25
// set(), get(), delete(), has(), clear()

// Example 2 – Object Keys (Impossible with Record)
const user1 = { id: 1 };
const user2 = { id: 2 };

const map = new Map<object, string>();

map.set(user1, "Admin");
map.set(user2, "User");

console.log(map.get(user1)); // Admin

// Example 3 – Iteration
const scores = new Map<string, number>([
  ["Aman", 90],
  ["Rahul", 80]
]);

for (const [name, score] of scores) {
  console.log(name, score);
}

// Aman 90
// Rahul 80

/*

Record vs Map (Important Difference)

| Feature     | Record                    | Map                       |
| ----------- | ------------------------- | ------------------------- |
| Type        | TypeScript utility type   | JavaScript data structure |
| Key type    | string / number / union   | any type                  |
| Iteration   | Object methods            | built-in iteration        |
| Performance | Faster for simple lookups | Better for dynamic keys   |
| Order       | Not guaranteed            | Maintains insertion order |

- Important Map Methods

| Method            | Description           |
| ----------------- | --------------------- |
| `set(key, value)` | Adds or updates a key |
| `get(key)`        | Returns value         |
| `has(key)`        | Checks if key exists  |
| `delete(key)`     | Removes key           |
| `clear()`         | Removes all entries   |

*/

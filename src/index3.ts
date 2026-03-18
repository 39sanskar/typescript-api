const user = {
  name: "sanskar",
  age: 21
}
user.name = "aman";
console.log(user.name); // aman

const a = [1, 2, 3];
a[0] = 4;  // if you change the value inside array a that typescript doesnt complain.
console.log(a[0]); // 4
console.log(a); // [ 4, 2, 3 ]


// Why error is not throw in above code ? => if update internal value we are not chainging the reference of an array so it will not throw any error

// (neither the object can change, neither can the internal can change) Readonly => When you have a configuration object that should not be altered after initialization, making it Readonly ensures its properties cannot be changed.

interface Config {
  readonly endpoint: string;
  readonly apiKey: string;
}

const config: Readonly<Config> = {
  endpoint: "https://api.example.com",
  apiKey: 'abcdaman2345',
};

// config.apiKey = 'newKey'; // (Error) : Cannot assign to 'apiKey' because it is a read-only property.



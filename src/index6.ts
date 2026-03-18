// Record it is a typescript things, in javascript it is not avilable.

type Users = Record<string, {age: number; name: string}>;

const users: Users = {
  "ras@qd1": {age: 21, name: 'aman'},
  "ras1dr@": {age: 33, name: 'naman'},
}


// Maps (it is a Javascript concept) => maps gives you an even fancier way to deal with objects. Vry similar to Maps in C++

interface User {
  id: string;
  name: string;
}

// Initialize an empty map
const usersMap = new Map<string, User>();

// Add users to the map using .set

usersMap.set('abc123', { id: 'abc123', name: 'John Doe' });
usersMap.set('xyz789', { id: 'xyz789', name: 'Jane Doe' });

// Accessing a value using .get

console.log(usersMap.get('abc123')); // Output: { id: 'abc123', name: 'John Doe' 


// Exclude => In a fnction that can accept several types of inputs but you want to exclude specific types from being passed to it.

type EventType = 'click' | 'scroll' | 'mousemove';

type ExcludeEvent = Exclude<EventType, 'scroll'>; 

const handleEvent = (event: ExcludeEvent) => {
  console.log(`Handling event: ${event}`);
}

handleEvent('click');  // OK
// handleEvent('scroll')  // scroll is exclude
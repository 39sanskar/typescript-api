/*
Partial<Type>
- Partial takes a type (or interface) and makes all its properties optional.
- Useful when you want to update objects without requiring all fields.

- Partial => makes all properties of a type optional, creating a type with the same properties, but each marked as optional.

*/

interface UserSettings {
  themeColor: string;
  sendNotifications: boolean;
  trackLocation: boolean;
}

interface User {
  name?: string;
  age: number;
  interests: string[];
  settings: UserSettings;
  dob: Date;
  password: string;
}

const dummy_user: User = {
  name: "Sanskar",
  age: 24,
  interests: ['programming'],
  settings: { themeColor: "red", sendNotifications: true, trackLocation: false },
  dob: new Date(),
  password: "uajay"
}

// Partial take all of the parent property and make them optional.
const updateSetting = (settingToUpdate: Partial<UserSettings>): User => {
  let user_copy: User = { ...dummy_user };
  // This uses the spread operator.
  // It creates a copy of the user object instead of modifying the original.
  user_copy = {
    ...user_copy, // Copies all user properties.
    settings: {
      ...user_copy.settings, // Copies current settings.
      ...settingToUpdate // Overrides the values you passed.
    }
  }
  return user_copy;
}

const updatedUser = updateSetting({
  themeColor: "blue",
  sendNotifications: false,
})

console.log(updatedUser);

/*

{
  name: 'Sanskar',
  age: 24,
  interests: [ 'programming' ],
  settings: {
    themeColor: 'blue',
    sendNotifications: false,
    trackLocation: false
  },
  dob: 2026-03-14T21:44:17.804Z,
  password: 'uajay'
}

*/

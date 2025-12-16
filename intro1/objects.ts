const User = {
  name: "John Doe",
  age: 30,
  occupation: "Software Engineer",
  isActive: true,
};

function createUser({ name: string, isPaid: boolean }) {}

createUser({ name: "Aaron", isPaid: true });

//Another definition of function return an object
function createCourse(): { name: string; isPaid: boolean } {
  return { name: "Aaron", isPaid: true };
}

//odd behavior in ts which is should have thrown an error
let newUser = {
  name: "Aaron",
  isPaid: true,
  email: "koFi@gmail",
};
createUser(newUser);
// In the above example noticed that the property email is not defined in the function definition but still it is working

//TYPE ALIASES
type Admin = {
  name: string;
  privileges: string[];
  key: string;
};

function createAdmin(admin: Admin): Admin {
  return admin;
}
createAdmin({ name: "John", privileges: ["read", "write"], key: "123" });

// Readonly and Optional key words  ?

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  creditCardDetails?: string;
};

let user: User = {
  _id: "123",
  name: "John",
  email: "john@gmail.com",
  isActive: true,
};

//You can't change readonly property
//user._id = 'you'  ❌

user.email = "you@gmail.com"; // ✅

//So below shows how to create a new type based on other types
type cardNumber = {
  cardNumber: string;
};

type cardDate = {
  cardNumber: string;
};
type cardDetails = cardDate & cardNumber & { cvv: number };

export {};

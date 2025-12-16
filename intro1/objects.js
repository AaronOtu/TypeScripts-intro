"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var User = {
    name: 'John Doe',
    age: 30,
    occupation: 'Software Engineer',
    isActive: true
};
function createUser(_a) {
    var string = _a.name, boolean = _a.isPaid;
}
createUser({ name: "Aaron", isPaid: true });
//Another definition of function return an object 
function createCourse() {
    return { name: "Aaron", isPaid: true };
}
//odd behavior in ts which is should have thrown an error
var newUser = {
    name: "Aaron",
    isPaid: true,
    email: "koFi@gmail"
};
createUser(newUser);
function createAdmin(admin) {
    return admin;
}
createAdmin({ name: "John", privileges: ["read", "write"], key: "123" });
var user = {
    _id: "123",
    name: "John",
    email: "john@gmail.com",
    isActive: true
};
//You can't change readonly property
//user._id = 'you'  ❌
user.email = "you@gmail.com"; // ✅

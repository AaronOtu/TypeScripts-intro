//This lesson is talking about union in typeScript and how it's being  used

let score: string | number;

score = 20;
score = "89";

type User = {
  id: number;
  name: string;
  age: number;
};

type Admin = {
  id: number;
  name: string;
  username: string;
};

let person: User | Admin = { name: "Aaron", id: 223, age: 25 };

person = { name: "Aaron", id: 223, username: "aaron123" };

function getDbId(id: number | string) {
  if (typeof id === "string") {
    return id.length;
  }
}

getDbId(34);
getDbId("hello");

//Arrays
const data: number[] = [1, 2, 3];
const data1: string[] = ["hello", "world"];
//const data2 : string[]|number[]=[1,2,4,5,"hello"] ❌ this throws an error because it tells typeScript that the array can be either string or number but it can't be both at the same time
const data3: (number | string)[] = [1, "hello", 2, 3, "world"]; //✅

let seatAllotment: "aisle" | "window" | "middle";

//so below also helps your app really secure and safe
//seatAllotment ="crew"



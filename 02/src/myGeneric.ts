const score: Array<number> = [1, 2, 3, 4, 5];
const names: Array<string> = ["Aaron", "Otu", "John", "Doe"];
const mixed: Array<string | number> = [
  1,
  "Aaron",
  2,
  "Otu",
  3,
  "John",
  4,
  "Doe",
];

function identityOne(val: boolean | number): boolean | number {
  return val;
}
function identityTwo(val: any): any {
  return val;
}

function identityThree<Type>(val: Type): Type {
  return val;
}
function identityFour<T>(val: T): T {
  return val;
}

identityFour("Hello World");

interface Bootle {
  brand: string;
  type: number;
  price: number;
}
identityFour<Bootle>({} as Bootle);

function getSearchProducts<T>(products: T[]): T {
  const myIndex = 3;
  return products[myIndex];
}
const getMoreSearchProducts = <T>(products: T[]): T[] => {
  const myIndex = 2;
  return products.slice(myIndex, myIndex + 3);
};
const getMoreSearchProductsTwo = <T, U>(products: T[], user: U): T[] => {
  const myIndex = 2;
  console.log(user);
  return products.slice(myIndex, myIndex + 3);
};

interface Database {
  connection: string;
  username: string;
  password: string;
}

function anotherFunction<T, U extends Database>(arg1: T, arg2: U): object {
  return {
    arg1,
    arg2,
  };
}

interface Quiz {
  name: string;
  type: string;
}

interface Quiz {
  name: string;
  author: string;
  subject: string;
}

class Sellable<T> {
  public cart: T[] = [];

  addToCart(products: T): void {
    this.cart.push(products);
  }

  getItems(): T[] {
    return this.cart;
  }
}

anotherFunction("Hello", {
  connection: "myConnection",
  username: "myUsername",
  password: "myPassword",
});

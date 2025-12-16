interface User {
  readonly id: number;
  email: string;
  password: string;
  googleId?: string;
  startTrail: () => string;
  start(): string;
  getCoupon(couponName: string): number;
}

// reopening of the interface
// so we can add new properties without breaking existing code
interface User {
  githubToken: string;
}

//interface, can also have inheritance property

const enum Role {
  ADMIN = "admin",
  MODERATOR = "moderator",
  USER = "user",
}

interface Profile extends User {
  role: Role;
}

const personnel: Profile = {
  id: 1,
  email: "test@gmail.com",
  password: "test123",
  startTrail: () => "trail started",
  start: () => {
    return "trail started";
  },
  getCoupon: (couponName: string) => 89,
  githubToken: "1234567890",
  role: Role.ADMIN,
};

personnel.email;
console.log(personnel.start());
 
class NewBorn implements Profile {
  role: Role;
  id: number;
  email: string;
  password: string;
  googleId?: string | undefined;

  // constructor(
  //   role: Role,
  //   id: number,
  //   email: string,
  //   password: string,
  //   googleId?: string | undefined
  // ) {}

  startTrail: () => string;
  start(): string {
    throw new Error("Method not implemented.");
  }
  getCoupon(couponName: string): number {
    console.log(`${couponName} number is`);
    return 9;
  }
  githubToken: string;
}

var child = new NewBorn();
child.email = "aaronotu";
console.log(`${child.getCoupon("Football Coupon")}`);
export {};

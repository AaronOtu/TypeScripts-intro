console.log("This is a TypeScript project.");
/*
class User {
  public email: string;
  public username: string;
  private readonly city: string = "Accra";
  constructor(email: string, username: string) {
    this.email = email;
    this.username = username;
  }
   greet(user: User): string {
    return `Hello, ${user.username}! Your email is ${user.email}.`;
  }
}*/
// The above is a normal way to define a class in TypeScript.
// However, we can use TypeScript's access modifiers to make it more concise and secure.
// Access Modifiers in TypeScript: public, private, protected, readonly
// public: accessible from anywhere
// private: accessible only within the class    
// protected: accessible within the class and its subclasses
// readonly: can only be assigned once, either in the declaration or in the constructor




class User {
  private readonly city: string = "Accra";
  protected _courseCount: number = 1;
  constructor(private readonly email: string, public username: string) {}

  get getAppleEmail(): string {
    return ` your email: ${this.email.replace("@", "_apple@")}`;
  }

  greet(user: User): string {
    return `Hello, ${user.username}! Your email is ${user.email}.`;
  }

  private deleteToken() {
    console.log("Token deleted");
  }

  get courseCount(): number {
    return this._courseCount;
  }

  set courseCount(courseCount: number) {
    if (courseCount <= 1) {
      throw new Error("Course count should be greater than 1");
    }
    this._courseCount = courseCount;
  }
}


class SubUser extends User {
    isFamily: boolean = true;
    changeCourseCount(){
        this._courseCount = 5; 
    }
   
    
}



const user = new User("aaronotu99@gmail.com", "Aaron Otu");
let u = user.username.substring(0, 5);
console.log(user.courseCount = 0);

//user.city = "Lagos";
console.log(user.username);
console.log(user.greet(user));
console.log(user.getAppleEmail);
console.log(u);

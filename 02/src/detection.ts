function detectType(val: number | string) {
  if (typeof val === "string") {
    return val.toLowerCase();
  }
  return val + 3;
}

function provideId(id: string | null) {
  if (!id) {
    console.log("Please provide an ID");
    return;
  }
  id.toLowerCase();
}

interface User {
  name: string;
  emails: string;
}

interface Admin {
  name: string;
  email: string;
  isAdmin: boolean;
}


function isAdminAccount(account: User | Admin): boolean {
  if ("isAdmin" in account) {
    return account.isAdmin;
  }
  return false;
}


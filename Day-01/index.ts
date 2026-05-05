interface IAccount {
  dateOfOpening: Date;
  addCustomer(name: string): void;
  removeCustomer(name: string): void;
}

class Account implements IAccount {
  private customers: string[] = [];

  constructor(
    public acc_no: number,
    protected balance: number,
    public dateOfOpening: Date,
  ) {}

  addCustomer(name: string): void {
    this.customers.push(name);
  }

  removeCustomer(name: string): void {
    this.customers = this.customers.filter((c) => c !== name);
  }

  debitAmount(amount: number): void {
    if (amount > this.balance) {
      console.log("Insufficient balance");
      return;
    }
    this.balance -= amount;
  }

  creditAmount(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

class SavingAccount extends Account {
  constructor(
    acc_no: number,
    balance: number,
    dateOfOpening: Date,
    public minBalance: number,
  ) {
    super(acc_no, balance, dateOfOpening);
  }

  override debitAmount(amount: number): void {
    if (this.getBalance() - amount < this.minBalance) {
      console.log("Cannot go below minimum balance");
      return;
    }
    super.debitAmount(amount);
  }
}

class CurrentAccount extends Account {
  constructor(
    acc_no: number,
    balance: number,
    dateOfOpening: Date,
    public interestRate: number,
  ) {
    super(acc_no, balance, dateOfOpening);
  }

  calculateInterest(): number {
    return this.getBalance() * this.interestRate;
  }
}

const saving = new SavingAccount(1, 1000, new Date(), 500);

saving.addCustomer("Ziad");
saving.creditAmount(200);
saving.debitAmount(800);
saving.debitAmount(300);

console.log("Saving Balance:", saving.getBalance());

const current = new CurrentAccount(2, 2000, new Date(), 0.1);

current.addCustomer("Nour");
current.creditAmount(500);

console.log("Current Balance:", current.getBalance());
console.log("Interest:", current.calculateInterest());

interface Person {
  id: number;
  firstName: string;
  lastName: string;
  password: string;
  age: number;
}

const usersData: { Admin: Person; User: Person } = {
  Admin: {
    id: 1,
    firstName: "Ziad",
    lastName: "Hani",
    password: "332003",
    age: 23,
  },
  User: {
    id: 2,
    firstName: "Nour",
    lastName: "Mohammed",
    password: "222004",
    age: 22,
  },
};

type PersonWithoutAge = Omit<Person, "age">;

const usersWithoutAge: { Admin: PersonWithoutAge; User: PersonWithoutAge } = {
  Admin: {
    id: 1,
    firstName: "Ziad",
    lastName: "Hani",
    password: "332003",
  },
  User: {
    id: 2,
    firstName: "Nour",
    lastName: "Mohammed",
    password: "222004",
  },
};

type SafePerson = Readonly<Partial<Person>>;

const readonlyUser: SafePerson = {
  id: 1,
  firstName: "Ziad",
};

"use strict";
class Account {
    acc_no;
    balance;
    dateOfOpening;
    customers = [];
    constructor(acc_no, balance, dateOfOpening) {
        this.acc_no = acc_no;
        this.balance = balance;
        this.dateOfOpening = dateOfOpening;
    }
    addCustomer(name) {
        this.customers.push(name);
    }
    removeCustomer(name) {
        this.customers = this.customers.filter((c) => c !== name);
    }
    debitAmount(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
            return;
        }
        this.balance -= amount;
    }
    creditAmount(amount) {
        this.balance += amount;
    }
    getBalance() {
        return this.balance;
    }
}
class SavingAccount extends Account {
    minBalance;
    constructor(acc_no, balance, dateOfOpening, minBalance) {
        super(acc_no, balance, dateOfOpening);
        this.minBalance = minBalance;
    }
    debitAmount(amount) {
        if (this.getBalance() - amount < this.minBalance) {
            console.log("Cannot go below minimum balance");
            return;
        }
        super.debitAmount(amount);
    }
}
class CurrentAccount extends Account {
    interestRate;
    constructor(acc_no, balance, dateOfOpening, interestRate) {
        super(acc_no, balance, dateOfOpening);
        this.interestRate = interestRate;
    }
    calculateInterest() {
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
const usersData = {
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
const usersWithoutAge = {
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
const readonlyUser = {
    id: 1,
    firstName: "Ziad",
};

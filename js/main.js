import users from "../data/users.js";
import Bank from "../classes/Bank.js";
import ATM from "../classes/ATM.js";

const bank = new Bank(users);

const atm = new ATM(bank);

console.log(atm.login("104", "4567"));
console.log(atm.currentUser);
console.log(atm.balanceEnquiry());
atm.withdraw(5000);
// console.log(atm.currentUser);

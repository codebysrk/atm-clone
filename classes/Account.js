import Transaction from "./Transaction.js";

class Account {
  constructor(data) {
    this.accountNumber = data.accountNumber;
    this.pin = data.pin;
    this.name = data.name;
    this.accountType = data.accountType;
    this.branch = data.branch;
    this.mobile = data.mobile;
    this.balance = Number(data.balance);
    this.transactions = data.transactions;
  }

  getBalance() {
    return {
      success: true,
      message: "Your current Balance",
      balance: this.balance,
    };
  }

  deposit(amount, type = "Deposit", note = "") {
    if (amount <= 0) {
      return {
        success: false,
        message: "Invalid Amount!",
      };
    }

    const transaction = new Transaction(type, amount, note);

    this.transactions.unshift(transaction);

    this.balance += amount;

    return {
      success: true,
      message: "Deposit Successful",
      balance: this.balance,
    };
  }

  withdraw(amount, type = "Withdraw", note = "") {
    if (amount <= 0) {
      return {
        success: false,
        message: "Invalid Amount",
      };
    }

    if (amount > this.balance) {
      return {
        success: false,
        message: "Insufficient Balance",
      };
    }

    if (amount % 100 !== 0) {
      return {
        success: false,
        message: "Amount should be multiple of 100",
      };
    }

    const transaction = new Transaction(type, amount, note);

    this.transactions.unshift(transaction);

    this.balance -= amount;

    return {
      success: true,
      message: "Withdraw Successful",
      balance: this.balance,
    };
  }
  changePin(oldPin, newPin) {
    if (oldPin !== this.pin) {
      return {
        success: false,
        message: "Incorrect Old PIN",
      };
    }

    if (!/^\d{4}$/.test(newPin)) {
      return {
        success: false,
        message: "PIN must be exactly 4 digits",
      };
    }

    if (oldPin === newPin) {
      return {
        success: false,
        message: "New PIN cannot be same as old PIN",
      };
    }

    this.pin = newPin;

    return {
      success: true,
      message: "PIN Changed Successfully",
    };
  }
}

export default Account;

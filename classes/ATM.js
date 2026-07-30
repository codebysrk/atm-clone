import Storage from "./Storage";

class ATM {
  constructor(bank) {
    this.bank = bank;
    this.currentUser = null;
  }
  login(accountNumber, pin) {
    const account = this.bank.findAccount(accountNumber);
    if (!account) {
      return {
        success: false,
        message: "Account Not Found!",
      };
    }
    if (account.pin !== pin) {
      return {
        success: false,
        message: "Wrong PIN!",
      };
    }
    this.currentUser = account;
    return {
      success: true,
      message: "Login Successful.",
    };
  }
  withdraw(amount) {
    if (!this.currentUser) {
      return {
        success: false,
        message: "Please Login First",
      };
    }
    const result = this.currentUser.withdraw(amount);
    if (result.success) {
      Storage.saveAccounts(this.bank.accounts);
    }
    return result;
  }
  deposit(amount) {
    if (!this.currentUser) {
      return {
        success: false,
        message: "Please Login First",
      };
    }
    const result = this.currentUser.deposit(amount);
    if (result.success) {
      Storage.saveAccounts(this.bank.accounts);
    }
    return result;
  }
  transfer(receiverAccountNumber, amount) {
    if (!this.currentUser) {
      return {
        success: false,
        message: "Please Login First",
      };
    }
    const result = this.bank.transfer(
      this.currentUser,
      receiverAccountNumber,
      amount,
    );
    if (result.success) {
      Storage.saveAccounts(this.bank.accounts);
    }
    return result;
  }
  balanceEnquiry() {
    if (!this.currentUser) {
      return {
        success: false,
        message: "Please Login First",
      };
    }
    return this.currentUser.getBalance();
  }
  changePin(oldPin, newPin, confirmPin) {
    if (!this.currentUser) {
      return {
        success: false,
        message: "Please Login First",
      };
    }

    if (newPin !== confirmPin) {
      return {
        success: false,
        message: "New PIN and Confirm PIN do not match",
      };
    }
    const result = this.currentUser.changePin(oldPin, newPin);
    if (result.success) {
      Storage.saveAccounts(this.bank.accounts);
    }
    return result;
  }
  logout() {
    this.currentUser = null;
    return {
      success: true,
      message: "Logout Successful",
    };
  }
}

export default ATM;

import Account from "./Account.js";

class Bank {
  constructor(accounts) {
    this.accounts = accounts.map((account) => {
      return new Account(account);
    });
  }
  findAccount(accountNumber) {
    return this.accounts.find((account) => {
      return account.accountNumber === accountNumber;
    });
  }
  transfer(sender, receiverAccountNumber, amount) {
    const receiver = this.findAccount(receiverAccountNumber);
    if (!receiver) {
      return {
        success: false,
        message: "Receiver account not found!",
      };
    }
    if (sender.accountNumber === receiver.accountNumber) {
      return {
        success: false,
        message: "Cannot transfer to same account.",
      };
    }
    const result = sender.withdraw(amount, "Transfer", `To ${receiver.name}`);

    if (!result.success) {
      return result;
    }
    receiver.deposit(amount, "Received", `From ${sender.name}`);
    return {
      success: true,
      message: "Transfer Successful",
    };
  }
}

export default Bank;

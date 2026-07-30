class Transaction {
  constructor(type, amount, note = "") {
    this.id = crypto.randomUUID();
    this.type = type;
    this.amount = amount;
    this.note = note;
    this.date = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
  }
}

export default Transaction;


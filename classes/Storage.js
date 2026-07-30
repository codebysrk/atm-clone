class Storage {
  static KEY = "atm-accounts";

  static saveAccounts(accounts) {
    localStorage.setItem(this.KEY, JSON.stringify(accounts));
  }
  static loadAccounts() {
    const data = localStorage.getItem(this.KEY);
    if (!data) {
      return null;
    }
    return JSON.parse(data);
  }

  static clearAccounts() {
    localStorage.removeItem(this.KEY);
  }
}

export default Storage;
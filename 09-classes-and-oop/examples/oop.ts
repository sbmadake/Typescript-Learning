export {};

abstract class BankAccount {
  private balance: number;

  constructor(
    public readonly accountNumber: string,
    public readonly holderName: string,
    openingBalance: number
  ) {
    if (openingBalance < 0) throw new Error("Opening balance cannot be negative");
    this.balance = openingBalance;
  }

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.balance += amount;
  }

  protected get currentBalance(): number {
    return this.balance;
  }

  protected debit(amount: number): void {
    this.balance -= amount;
  }

  getBalance(): number {
    return this.balance;
  }

  abstract withdraw(amount: number): void;
  abstract accountType(): string;
}

class SavingsAccount extends BankAccount {
  constructor(accountNo: string, holder: string, opening: number,
              private readonly minimumBalance: number) {
    super(accountNo, holder, opening);
  }

  override withdraw(amount: number): void {
    if (amount <= 0) throw new Error("Withdrawal must be positive");
    if (this.currentBalance - amount < this.minimumBalance) {
      throw new Error("Minimum balance requirement would be violated");
    }
    this.debit(amount);
  }

  override accountType(): string {
    return "Savings";
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNo: string, holder: string, opening: number,
              private readonly overdraftLimit: number) {
    super(accountNo, holder, opening);
  }

  override withdraw(amount: number): void {
    if (amount <= 0) throw new Error("Withdrawal must be positive");
    if (this.currentBalance - amount < -this.overdraftLimit) {
      throw new Error("Overdraft limit exceeded");
    }
    this.debit(amount);
  }

  override accountType(): string {
    return "Current";
  }
}

const accounts: BankAccount[] = [
  new SavingsAccount("SB1001", "Asha", 10000, 2000),
  new CurrentAccount("CA2001", "Ravi", 5000, 3000)
];

for (const account of accounts) {
  account.withdraw(1000);
  console.log(account.accountType(), account.accountNumber, account.getBalance());
}

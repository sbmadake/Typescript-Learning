export {};

abstract class Account {
  private transactions: string[] = [];

  constructor(
    public readonly accountNumber: string,
    public readonly owner: string,
    protected balance: number
  ) {}

  deposit(amount: number): void {
    this.validateAmount(amount);
    this.balance += amount;
    this.transactions.push(`Deposit: ${amount}`);
  }

  protected validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Amount must be a positive number");
    }
  }

  protected recordWithdrawal(amount: number): void {
    this.balance -= amount;
    this.transactions.push(`Withdrawal: ${amount}`);
  }

  getBalance(): number {
    return this.balance;
  }

  getTransactions(): readonly string[] {
    return this.transactions;
  }

  abstract withdraw(amount: number): void;
  abstract getType(): string;
}

class SavingsAccount extends Account {
  constructor(no: string, owner: string, balance: number,
              private readonly minimumBalance: number) {
    super(no, owner, balance);
  }

  override withdraw(amount: number): void {
    this.validateAmount(amount);
    if (this.balance - amount < this.minimumBalance) {
      throw new Error("Minimum balance would be breached");
    }
    this.recordWithdrawal(amount);
  }

  override getType(): string { return "Savings"; }
}

class CurrentAccount extends Account {
  constructor(no: string, owner: string, balance: number,
              private readonly overdraftLimit: number) {
    super(no, owner, balance);
  }

  override withdraw(amount: number): void {
    this.validateAmount(amount);
    if (this.balance - amount < -this.overdraftLimit) {
      throw new Error("Overdraft limit exceeded");
    }
    this.recordWithdrawal(amount);
  }

  override getType(): string { return "Current"; }
}

const accounts: Account[] = [
  new SavingsAccount("SB1001", "Asha", 10000, 2000),
  new CurrentAccount("CA2001", "Ravi", 5000, 3000)
];

for (const account of accounts) {
  account.deposit(500);
  account.withdraw(1000);
  console.log(`${account.getType()} ${account.accountNumber}: ${account.getBalance()}`);
  console.log(account.getTransactions());
}

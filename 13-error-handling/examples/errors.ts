export {};

class InsufficientFundsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InsufficientFundsError";
  }
}

function withdraw(balance: number, amount: number): number {
  if (amount <= 0) throw new Error("Amount must be positive");
  if (amount > balance) throw new InsufficientFundsError("Insufficient funds");
  return balance - amount;
}

try {
  console.log(withdraw(1000, 1500));
} catch (error: unknown) {
  if (error instanceof InsufficientFundsError) {
    console.error("Business error:", error.message);
  } else if (error instanceof Error) {
    console.error("Unexpected error:", error.message);
  }
} finally {
  console.log("Transaction attempt completed");
}

export {};

function calculateDiscount(price: number, percentage: number): number {
  if (price < 0 || percentage < 0 || percentage > 100) {
    throw new Error("Invalid price or percentage");
  }
  return price - (price * percentage / 100);
}

function assertEqual(actual: number, expected: number, message: string): void {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${expected}, got ${actual}`);
  }
}

assertEqual(calculateDiscount(200, 10), 180, "10% discount");
console.log("All example tests passed");

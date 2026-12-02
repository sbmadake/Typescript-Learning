export {};

function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string, title = "Learner"): string {
  return `Hello ${title} ${name}`;
}

function total(...values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

type Calculator = (x: number, y: number) => number;
const multiply: Calculator = (x, y) => x * y;

console.log(add(10, 20));
console.log(greet("Asha"));
console.log(total(10, 20, 30));
console.log(multiply(4, 5));

// Overload signatures provide multiple supported call shapes.
function format(value: number): string;
function format(value: Date): string;
function format(value: number | Date): string {
  return value instanceof Date ? value.toISOString() : value.toFixed(2);
}

console.log(format(12.5));
console.log(format(new Date("2026-01-01")));

export {};

// Exercise: Return the average of a list of numbers.
function average(values: number[]): number {
  if (values.length === 0) throw new Error("At least one value is required");
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
console.log(average([10, 20, 30]));

export {};

const learnerName: string = "Asha";
const learnerAge: number = 28;
const isEnrolled: boolean = true;
const largeNumber: bigint = 9007199254740993n;

console.log(learnerName, learnerAge, isEnrolled, largeNumber);

// Type inference
let city = "Pune";
// city = 100; // Error: number is not assignable to string

// unknown requires checking before use
function printValue(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log("Not a string:", value);
  }
}
printValue("typescript");
printValue(100);

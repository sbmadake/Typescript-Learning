export {};

const score: number = 76;

if (score >= 85) {
  console.log("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
} else {
  console.log("Needs improvement");
}

const role: string = "trainer";
switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "trainer":
    console.log("Course access");
    break;
  default:
    console.log("Learner access");
}

for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day}`);
}

const displayName: string | null = null;
console.log(displayName ?? "Guest");

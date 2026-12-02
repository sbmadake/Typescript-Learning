export {};

type Address = {
  city: string;
  country: string;
  postalCode?: string;
};

type Learner = {
  readonly id: number;
  name: string;
  age: number;
  address: Address;
};

const learner: Learner = {
  id: 101,
  name: "Meera",
  age: 27,
  address: { city: "Pune", country: "India" }
};

console.log(`${learner.name} lives in ${learner.address.city}`);
// learner.id = 102; // Error: readonly property

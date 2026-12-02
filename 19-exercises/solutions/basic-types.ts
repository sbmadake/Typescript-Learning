export {};

// Exercise: Create a typed profile and print a formatted summary.
type Profile = { name: string; age: number; isActive: boolean };

const profile: Profile = { name: "Nisha", age: 25, isActive: true };
console.log(`${profile.name} (${profile.age}) active=${profile.isActive}`);

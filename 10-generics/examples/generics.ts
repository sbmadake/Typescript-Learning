export {};

function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("TypeScript"));
console.log(identity<number>(42));

interface ApiResponse<T> {
  data: T;
  success: boolean;
}

type Product = { id: number; name: string; price: number };
const response: ApiResponse<Product> = {
  success: true,
  data: { id: 1, name: "Keyboard", price: 1500 }
};
console.log(response.data.name);

function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}
console.log(getProperty(response.data, "price"));

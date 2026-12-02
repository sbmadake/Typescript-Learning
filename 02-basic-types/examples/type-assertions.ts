export {};

const inputElement = document.querySelector("#email");

// Non-null assertion (!) should only be used when you know the element exists.
const emailInput = inputElement as HTMLInputElement | null;

if (emailInput) {
  console.log(emailInput.value);
}

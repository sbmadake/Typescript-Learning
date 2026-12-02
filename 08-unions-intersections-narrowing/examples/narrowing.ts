export {};

type CardPayment = { kind: "card"; lastFour: string };
type CashPayment = { kind: "cash"; received: number };
type Payment = CardPayment | CashPayment;

function describePayment(payment: Payment): string {
  if (payment.kind === "card") {
    return `Card ending ${payment.lastFour}`;
  }
  return `Cash received: ${payment.received}`;
}

console.log(describePayment({ kind: "card", lastFour: "1234" }));
console.log(describePayment({ kind: "cash", received: 500 }));

type HasName = { name: string };
type HasEmail = { email: string };
type Contact = HasName & HasEmail;

const contact: Contact = { name: "Anu", email: "anu@example.com" };
console.log(contact);

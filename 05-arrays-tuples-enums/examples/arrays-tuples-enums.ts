export {};

const marks: number[] = [78, 85, 91];
marks.push(88);

const learner: [string, number] = ["Ravi", 30];
console.log(learner[0], learner[1]);

enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED"
}

const status: OrderStatus = OrderStatus.Shipped;
console.log(marks, status);

type PaymentStatus = "initiated" | "success" | "failed";
const payment: PaymentStatus = "success";
console.log(payment);

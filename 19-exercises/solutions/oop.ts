export {};

abstract class Shape {
  abstract area(): number;
}
class Rectangle extends Shape {
  constructor(private width: number, private height: number) { super(); }
  override area(): number { return this.width * this.height; }
}
console.log(new Rectangle(5, 4).area());

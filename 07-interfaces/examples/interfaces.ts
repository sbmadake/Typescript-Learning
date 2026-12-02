export {};

interface Person {
  id: number;
  name: string;
}

interface Trainer extends Person {
  skills: string[];
  teach(topic: string): string;
}

const trainer: Trainer = {
  id: 1,
  name: "Kiran",
  skills: ["TypeScript", "Node.js"],
  teach(topic) {
    return `${this.name} is teaching ${topic}`;
  }
};

console.log(trainer.teach("Interfaces"));

interface Printable {
  print(): void;
}

class Report implements Printable {
  constructor(private readonly title: string) {}
  print(): void {
    console.log(`Report: ${this.title}`);
  }
}

new Report("Monthly Learning").print();
